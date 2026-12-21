package objstore

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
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

// signedLifetime bounds presigned download URLs. Fifteen minutes is long
// enough for a browser to start a download, short enough that a copied link
// stops working soon after the page that issued it is gone.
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

	cleanup := func(cause error) (string, error) {
		if deleteErr := g.admin(ctx, http.MethodPost, "/v2/DeleteBucket?id="+url.QueryEscape(created.ID), nil, nil); deleteErr != nil {
			return "", errors.Join(cause, fmt.Errorf("objstore: roll back bucket %s: %w", bucket, deleteErr))
		}
		return "", cause
	}

	if err := g.AllowKey(ctx, created.ID, g.cfg.AppAccessKey, true, true, true); err != nil {
		return cleanup(err)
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
		return cleanup(fmt.Errorf("objstore: set bucket CORS %s: %w", bucket, err))
	}

	if public {
		if err := g.SetPublic(ctx, created.ID, true); err != nil {
			return cleanup(err)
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
	if err := g.ensureAppKey(ctx); err != nil {
		return nil, err
	}

	prefix := ""
	if dir != "" {
		prefix = dir + "/"
	}
	query := url.Values{"prefix": {prefix}, "delimiter": {"/"}}
	entries := []Entry{}
	for {
		page, err := g.listPage(ctx, bucket, query)
		if err != nil {
			return nil, err
		}
		for _, common := range page.CommonPrefixes {
			clean := strings.TrimSuffix(common.Prefix, "/")
			entries = append(entries, Entry{Name: path.Base(clean), Path: clean, Folder: true})
		}
		for _, object := range page.Contents {
			if strings.HasSuffix(object.Key, "/") || path.Base(object.Key) == ".keep" {
				continue
			}
			entries = append(entries, Entry{
				Name:      path.Base(object.Key),
				Path:      object.Key,
				Size:      object.Size,
				UpdatedAt: parseS3Time(object.LastModified),
			})
		}
		if !page.IsTruncated || page.NextContinuationToken == "" {
			break
		}
		query.Set("continuation-token", page.NextContinuationToken)
	}

	sortEntries(entries)

	return entries, nil
}

func (g *Garage) Search(ctx context.Context, bucket, query string) ([]Entry, error) {
	if err := g.ensureAppKey(ctx); err != nil {
		return nil, err
	}

	needle := strings.ToLower(query)
	entries := []Entry{}
	params := url.Values{"prefix": {""}}
	for {
		page, err := g.listPage(ctx, bucket, params)
		if err != nil {
			return nil, err
		}
		for _, object := range page.Contents {
			if strings.HasSuffix(object.Key, "/") || path.Base(object.Key) == ".keep" ||
				!strings.Contains(strings.ToLower(object.Key), needle) {
				continue
			}
			entries = append(entries, Entry{
				Name:      path.Base(object.Key),
				Path:      object.Key,
				Size:      object.Size,
				UpdatedAt: parseS3Time(object.LastModified),
			})
			if len(entries) >= 200 {
				sortEntries(entries)
				return entries, nil
			}
		}
		if !page.IsTruncated || page.NextContinuationToken == "" {
			break
		}
		params.Set("continuation-token", page.NextContinuationToken)
	}

	sortEntries(entries)

	return entries, nil
}

func (g *Garage) Usage(ctx context.Context, bucket string) (int64, error) {
	if err := g.ensureAppKey(ctx); err != nil {
		return 0, err
	}

	var info struct {
		Bytes int64 `json:"bytes"`
	}
	if err := g.admin(ctx, http.MethodGet, "/v2/GetBucketInfo?globalAlias="+url.QueryEscape(bucket), nil, &info); err != nil {
		return 0, fmt.Errorf("objstore: usage of %s: %w", bucket, err)
	}

	return info.Bytes, nil
}

func (g *Garage) Usages(ctx context.Context, buckets []string) (map[string]int64, error) {
	result := make(map[string]int64, len(buckets))
	if len(buckets) == 0 {
		return result, nil
	}
	if len(buckets) == 1 {
		usage, err := g.Usage(ctx, buckets[0])
		if err != nil {
			return nil, err
		}
		result[buckets[0]] = usage
		return result, nil
	}
	if err := g.ensureAppKey(ctx); err != nil {
		return nil, err
	}

	var infos []struct {
		GlobalAliases []string `json:"globalAliases"`
		Bytes         int64    `json:"bytes"`
	}
	if err := g.admin(ctx, http.MethodGet, "/v2/ListBucketsInfo", nil, &infos); err != nil {
		return nil, fmt.Errorf("objstore: list bucket usage: %w", err)
	}
	byAlias := make(map[string]int64, len(infos))
	for _, info := range infos {
		for _, alias := range info.GlobalAliases {
			byAlias[alias] = info.Bytes
		}
	}
	for _, bucket := range buckets {
		usage, ok := byAlias[bucket]
		if !ok {
			return nil, fmt.Errorf("objstore: usage of %s: bucket not found", bucket)
		}
		result[bucket] = usage
	}

	return result, nil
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

func (g *Garage) PutObject(ctx context.Context, bucket, key string, r io.Reader) error {
	disk, err := g.internalDisk(ctx, bucket)
	if err != nil {
		return err
	}
	if err := disk.WriteStream(ctx, key, r); err != nil {
		return fmt.Errorf("objstore: put %s/%s: %w", bucket, key, err)
	}

	return nil
}

func (g *Garage) GetObject(ctx context.Context, bucket, key string) ([]byte, error) {
	disk, err := g.internalDisk(ctx, bucket)
	if err != nil {
		return nil, err
	}
	data, err := disk.Get(ctx, key)
	if err != nil {
		return nil, fmt.Errorf("objstore: get %s/%s: %w", bucket, key, err)
	}

	return data, nil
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
