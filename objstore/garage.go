package objstore

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"iter"
	"net/http"
	"net/url"
	"path"
	"sort"
	"strings"
	"sync"
	"time"

	"go.laravel.com/config"
	"go.laravel.com/storage"
)

// signedLifetime bounds presigned browser URLs. Fifteen minutes is long
// enough for a slow upload to start and finish, short enough that a copied
// link stops working soon after the page that issued it is gone.
const signedLifetime = 15 * time.Minute

// Config wires the Garage client to one deployment.
type Config struct {
	// AdminURL is Garage's admin API base, e.g. http://garage:3903.
	AdminURL string
	// AdminToken authenticates admin API calls.
	AdminToken string
	// InternalEndpoint is the S3 endpoint the app itself uses.
	InternalEndpoint string
	// PublicEndpoint is the S3 endpoint browsers and customer clients use.
	PublicEndpoint string
	// WebHost is the wildcard host public buckets are served from, so a
	// public file lives at https://<bucket>.<WebHost>/<key>.
	WebHost string
	// Region is the S3 region Garage answers to.
	Region string
	// AppAccessKey and AppSecretKey are the application's own Garage key,
	// imported into Garage on first use so it survives restarts.
	AppAccessKey string
	AppSecretKey string
	// CORSOrigins are the browser origins allowed to presign-upload.
	CORSOrigins []string
}

// Garage is the real Storage implementation against a self-hosted Garage.
type Garage struct {
	cfg  Config
	http *http.Client

	mu       sync.Mutex
	appReady bool
}

func NewGarage(cfg Config) *Garage {
	return &Garage{cfg: cfg, http: &http.Client{Timeout: 30 * time.Second}}
}

func (g *Garage) PublicEndpoint() string { return g.cfg.PublicEndpoint }

func (g *Garage) Region() string { return g.cfg.Region }

// ensureAppKey imports the application key pair from the environment into
// Garage. Importing is what makes the key stable across restarts: Garage
// only ever shows a generated secret once, so a generated key's secret
// would be lost on the first restart.
func (g *Garage) ensureAppKey(ctx context.Context) error {
	g.mu.Lock()
	defer g.mu.Unlock()

	if g.appReady {
		return nil
	}
	if g.cfg.AppAccessKey == "" || g.cfg.AppSecretKey == "" {
		return errors.New("objstore: GARAGE_APP_ACCESS_KEY and GARAGE_APP_SECRET_KEY are not set")
	}

	err := g.admin(ctx, http.MethodPost, "/v2/ImportKey", map[string]any{
		"accessKeyId":     g.cfg.AppAccessKey,
		"secretAccessKey": g.cfg.AppSecretKey,
		"name":            "stealth-app",
	}, nil)
	if err != nil {
		// Already imported on a previous boot: being able to read the
		// key back means the environment pair is the live one.
		var info struct {
			AccessKeyID string `json:"accessKeyId"`
		}
		if lookupErr := g.admin(ctx, http.MethodGet, "/v2/GetKeyInfo?id="+url.QueryEscape(g.cfg.AppAccessKey), nil, &info); lookupErr != nil {
			return fmt.Errorf("objstore: import app key: %w (lookup: %v)", err, lookupErr)
		}
	}

	g.appReady = true

	return nil
}

func (g *Garage) admin(ctx context.Context, method, path string, body any, out any) error {
	var reader io.Reader
	if body != nil {
		raw, err := json.Marshal(body)
		if err != nil {
			return err
		}
		reader = bytes.NewReader(raw)
	}

	req, err := http.NewRequestWithContext(ctx, method, strings.TrimRight(g.cfg.AdminURL, "/")+path, reader)
	if err != nil {
		return err
	}
	req.Header.Set("Authorization", "Bearer "+g.cfg.AdminToken)
	if body != nil {
		req.Header.Set("Content-Type", "application/json")
	}

	res, err := g.http.Do(req)
	if err != nil {
		return fmt.Errorf("objstore: %s %s: %w", method, path, err)
	}
	defer res.Body.Close()

	raw, _ := io.ReadAll(io.LimitReader(res.Body, 1<<20))
	if res.StatusCode < 200 || res.StatusCode >= 300 {
		return fmt.Errorf("objstore: %s %s: %s: %s", method, path, res.Status, strings.TrimSpace(string(raw)))
	}
	if out != nil && len(raw) > 0 {
		if err := json.Unmarshal(raw, out); err != nil {
			return fmt.Errorf("objstore: decode %s %s: %w", method, path, err)
		}
	}

	return nil
}

func (g *Garage) disk(ctx context.Context, bucket, endpoint string) (*storage.Disk, error) {
	if err := g.ensureAppKey(ctx); err != nil {
		return nil, err
	}

	return storage.Build(ctx, config.S3Disk{
		Bucket:    bucket,
		Region:    g.cfg.Region,
		Endpoint:  endpoint,
		PathStyle: true,
		Credentials: config.AWSCredentials{
			AccessKeyID:     g.cfg.AppAccessKey,
			SecretAccessKey: g.cfg.AppSecretKey,
		},
	})
}

func (g *Garage) internalDisk(ctx context.Context, bucket string) (*storage.Disk, error) {
	return g.disk(ctx, bucket, g.cfg.InternalEndpoint)
}

func (g *Garage) publicDisk(ctx context.Context, bucket string) (*storage.Disk, error) {
	return g.disk(ctx, bucket, g.cfg.PublicEndpoint)
}

func (g *Garage) CreateBucket(ctx context.Context, bucket string, public bool) (string, error) {
	if err := g.ensureAppKey(ctx); err != nil {
		return "", err
	}

	var created struct {
		ID string `json:"id"`
	}
	if err := g.admin(ctx, http.MethodPost, "/v2/CreateBucket", map[string]any{"globalAlias": bucket}, &created); err != nil {
		return "", fmt.Errorf("objstore: create bucket %s: %w", bucket, err)
	}

	if err := g.AllowKey(ctx, created.ID, g.cfg.AppAccessKey, true, true, true); err != nil {
		return "", err
	}

	cors := map[string]any{
		"corsRules": []map[string]any{{
			"AllowedOrigin": g.cfg.CORSOrigins,
			"AllowedMethod": []string{"PUT", "GET", "HEAD", "DELETE"},
			"AllowedHeader": []string{"*"},
			"ExposeHeader":  []string{"ETag"},
			"MaxAgeSeconds": 3600,
		}},
	}
	if err := g.admin(ctx, http.MethodPost, "/v2/UpdateBucket?id="+url.QueryEscape(created.ID), cors, nil); err != nil {
		return "", fmt.Errorf("objstore: set bucket CORS %s: %w", bucket, err)
	}

	if public {
		if err := g.SetPublic(ctx, created.ID, true); err != nil {
			return "", err
		}
	}

	return created.ID, nil
}

func (g *Garage) DeleteBucket(ctx context.Context, bucket, bucketID string) error {
	disk, err := g.internalDisk(ctx, bucket)
	if err != nil {
		return err
	}

	keys, err := collect(disk.AllFiles(ctx, ""))
	if err != nil {
		return fmt.Errorf("objstore: list bucket %s for deletion: %w", bucket, err)
	}
	for _, key := range keys {
		if err := disk.Delete(ctx, key); err != nil {
			return fmt.Errorf("objstore: delete object %s/%s: %w", bucket, key, err)
		}
	}

	if err := g.admin(ctx, http.MethodPost, "/v2/DeleteBucket?id="+url.QueryEscape(bucketID), nil, nil); err != nil {
		return fmt.Errorf("objstore: delete bucket %s: %w", bucket, err)
	}

	return nil
}

func (g *Garage) SetPublic(ctx context.Context, bucketID string, public bool) error {
	body := map[string]any{
		"websiteAccess": map[string]any{"enabled": public, "indexDocument": "index.html"},
	}
	if err := g.admin(ctx, http.MethodPost, "/v2/UpdateBucket?id="+url.QueryEscape(bucketID), body, nil); err != nil {
		return fmt.Errorf("objstore: set bucket website access: %w", err)
	}

	return nil
}

func (g *Garage) CreateKey(ctx context.Context, name string) (string, string, error) {
	if err := g.ensureAppKey(ctx); err != nil {
		return "", "", err
	}

	var created struct {
		AccessKeyID     string `json:"accessKeyId"`
		SecretAccessKey string `json:"secretAccessKey"`
	}
	if err := g.admin(ctx, http.MethodPost, "/v2/CreateKey", map[string]any{"name": name}, &created); err != nil {
		return "", "", fmt.Errorf("objstore: create key: %w", err)
	}
	if created.SecretAccessKey == "" {
		return "", "", errors.New("objstore: Garage returned no secret for the new key")
	}

	return created.AccessKeyID, created.SecretAccessKey, nil
}

func (g *Garage) DeleteKey(ctx context.Context, accessKey string) error {
	if err := g.admin(ctx, http.MethodPost, "/v2/DeleteKey?id="+url.QueryEscape(accessKey), nil, nil); err != nil {
		return fmt.Errorf("objstore: delete key: %w", err)
	}

	return nil
}

func (g *Garage) AllowKey(ctx context.Context, bucketID, accessKey string, read, write, owner bool) error {
	body := map[string]any{
		"bucketId":    bucketID,
		"accessKeyId": accessKey,
		"permissions": map[string]bool{"read": read, "write": write, "owner": owner},
	}
	if err := g.admin(ctx, http.MethodPost, "/v2/AllowBucketKey", body, nil); err != nil {
		return fmt.Errorf("objstore: allow key on bucket: %w", err)
	}

	return nil
}

func (g *Garage) List(ctx context.Context, bucket, dir string) ([]Entry, error) {
	disk, err := g.internalDisk(ctx, bucket)
	if err != nil {
		return nil, err
	}

	entries := []Entry{}

	dirs, err := collect(disk.Directories(ctx, dir))
	if err != nil {
		return nil, fmt.Errorf("objstore: list directories: %w", err)
	}
	for _, d := range dirs {
		clean := strings.TrimSuffix(d, "/")
		entries = append(entries, Entry{Name: path.Base(clean), Path: clean, Folder: true})
	}

	files, err := collect(disk.Files(ctx, dir))
	if err != nil {
		return nil, fmt.Errorf("objstore: list files: %w", err)
	}
	for _, file := range files {
		if path.Base(file) == ".keep" {
			// Placeholder objects that make empty folders exist in S3.
			continue
		}
		entry, err := g.entry(ctx, disk, file)
		if err != nil {
			return nil, err
		}
		entries = append(entries, entry)
	}

	sortEntries(entries)

	return entries, nil
}

func (g *Garage) Search(ctx context.Context, bucket, query string) ([]Entry, error) {
	disk, err := g.internalDisk(ctx, bucket)
	if err != nil {
		return nil, err
	}

	keys, err := collect(disk.AllFiles(ctx, ""))
	if err != nil {
		return nil, fmt.Errorf("objstore: search bucket: %w", err)
	}

	needle := strings.ToLower(query)
	entries := []Entry{}
	for _, key := range keys {
		if path.Base(key) == ".keep" || !strings.Contains(strings.ToLower(key), needle) {
			continue
		}
		entry, err := g.entry(ctx, disk, key)
		if err != nil {
			return nil, err
		}
		entries = append(entries, entry)
		if len(entries) >= 200 {
			break
		}
	}

	sortEntries(entries)

	return entries, nil
}

func (g *Garage) entry(ctx context.Context, disk *storage.Disk, key string) (Entry, error) {
	meta, err := disk.Stat(ctx, key)
	if err != nil {
		return Entry{}, fmt.Errorf("objstore: stat %s: %w", key, err)
	}

	entry := Entry{Name: path.Base(key), Path: key, Size: meta.Size, ContentType: meta.ContentType}
	if !meta.LastModified.IsZero() {
		modified := meta.LastModified
		entry.UpdatedAt = &modified
	}

	return entry, nil
}

func (g *Garage) Usage(ctx context.Context, bucket string) (int64, error) {
	disk, err := g.internalDisk(ctx, bucket)
	if err != nil {
		return 0, err
	}

	keys, err := collect(disk.AllFiles(ctx, ""))
	if err != nil {
		return 0, fmt.Errorf("objstore: usage of %s: %w", bucket, err)
	}

	var total int64
	for _, key := range keys {
		meta, err := disk.Stat(ctx, key)
		if errors.Is(err, fs.ErrNotExist) {
			continue
		}
		if err != nil {
			return 0, fmt.Errorf("objstore: stat %s for usage: %w", key, err)
		}
		total += meta.Size
	}

	return total, nil
}

func (g *Garage) Exists(ctx context.Context, bucket, key string) (bool, error) {
	disk, err := g.internalDisk(ctx, bucket)
	if err != nil {
		return false, err
	}

	exists, err := disk.Exists(ctx, key)
	if err != nil {
		return false, fmt.Errorf("objstore: exists %s: %w", key, err)
	}

	return exists, nil
}

func (g *Garage) DeleteObject(ctx context.Context, bucket, key string) error {
	disk, err := g.internalDisk(ctx, bucket)
	if err != nil {
		return err
	}
	if err := disk.Delete(ctx, key); err != nil {
		return fmt.Errorf("objstore: delete %s: %w", key, err)
	}

	return nil
}

func (g *Garage) DeletePrefix(ctx context.Context, bucket, prefix string) error {
	disk, err := g.internalDisk(ctx, bucket)
	if err != nil {
		return err
	}

	dir := strings.TrimSuffix(prefix, "/")
	if dir != "" {
		dir += "/"
	}

	keys, err := collect(disk.AllFiles(ctx, dir))
	if err != nil {
		return fmt.Errorf("objstore: list prefix %s: %w", prefix, err)
	}
	for _, key := range keys {
		if err := disk.Delete(ctx, key); err != nil {
			return fmt.Errorf("objstore: delete %s: %w", key, err)
		}
	}

	return nil
}

func (g *Garage) UploadURL(ctx context.Context, bucket, key string) (Signed, error) {
	disk, err := g.publicDisk(ctx, bucket)
	if err != nil {
		return Signed{}, err
	}

	signed, err := disk.TemporaryUploadURL(ctx, key, signedLifetime)
	if err != nil {
		return Signed{}, fmt.Errorf("objstore: presign upload %s: %w", key, err)
	}

	headers := map[string]string{}
	for name, values := range signed.Header {
		if len(values) > 0 {
			headers[name] = values[0]
		}
	}

	return Signed{URL: signed.URL, Method: signed.Method, Headers: headers}, nil
}

func (g *Garage) DownloadURL(ctx context.Context, bucket, key string) (string, error) {
	disk, err := g.publicDisk(ctx, bucket)
	if err != nil {
		return "", err
	}

	link, err := disk.TemporaryURL(ctx, key, signedLifetime)
	if err != nil {
		return "", fmt.Errorf("objstore: presign download %s: %w", key, err)
	}

	return link, nil
}

func (g *Garage) PublicURL(_ context.Context, bucket, key string) (string, error) {
	parts := strings.Split(key, "/")
	for i, part := range parts {
		parts[i] = url.PathEscape(part)
	}

	return "https://" + bucket + "." + g.cfg.WebHost + "/" + strings.Join(parts, "/"), nil
}

func collect(seq iter.Seq2[string, error]) ([]string, error) {
	items := []string{}
	for path, err := range seq {
		if err != nil {
			return nil, err
		}
		items = append(items, path)
	}

	return items, nil
}

func sortEntries(entries []Entry) {
	sort.Slice(entries, func(i, j int) bool {
		if entries[i].Folder != entries[j].Folder {
			return entries[i].Folder
		}
		return entries[i].Name < entries[j].Name
	})
}
