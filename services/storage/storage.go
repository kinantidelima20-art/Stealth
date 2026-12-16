package storage

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"regexp"
	"strings"
	"time"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/models"
	"app/objstore"
)

var ErrNotFound = errors.New("storage: not found")

// Problem is a domain validation or request error the HTTP handlers map to a response.
type Problem struct {
	Field   string
	Message string
	Status  int
}

func (p *Problem) Error() string { return p.Message }

type BucketRow struct {
	ID         int64     `json:"id"`
	Name       string    `json:"name"`
	Bucket     string    `json:"bucket"`
	Public     bool      `json:"public"`
	UsageBytes int64     `json:"usage_bytes"`
	CreatedAt  time.Time `json:"created_at"`
}

type CredentialRow struct {
	AccessKey string    `json:"access_key"`
	CreatedAt time.Time `json:"created_at"`
}

type Overview struct {
	Buckets    []BucketRow
	Credential *CredentialRow
	UsageBytes int64
	QuotaBytes int64
}

type BucketPage struct {
	Bucket     BucketRow
	Entries    []objstore.Entry
	Folder     string
	Query      string
	UsageBytes int64
	QuotaBytes int64
}

type RotatedCredential struct {
	AccessKey string
	SecretKey string
}

type Module struct {
	store objstore.Storage
}

func New(store objstore.Storage) *Module {
	return &Module{store: store}
}

func (m *Module) Overview(ctx context.Context, userID int64) (Overview, error) {
	buckets, err := m.userBuckets(ctx, userID)
	if err != nil {
		return Overview{}, err
	}

	rows := make([]BucketRow, 0, len(buckets))
	var total int64
	for _, bucket := range buckets {
		usage, err := m.store.Usage(ctx, bucket.Bucket)
		if err != nil {
			return Overview{}, err
		}
		total += usage
		rows = append(rows, bucketRow(bucket, usage))
	}

	credential, err := m.userCredential(ctx, userID)
	if err != nil {
		return Overview{}, err
	}

	var cred *CredentialRow
	if credential != nil {
		cred = &CredentialRow{AccessKey: credential.AccessKey, CreatedAt: credential.CreatedAt}
	}

	return Overview{
		Buckets:    rows,
		Credential: cred,
		UsageBytes: total,
		QuotaBytes: models.StorageQuotaBytes,
	}, nil
}

func (m *Module) ShowBucket(ctx context.Context, userID int64, globalBucket, folder, query string) (BucketPage, error) {
	bucket, err := m.ownedBucket(ctx, userID, globalBucket)
	if err != nil {
		return BucketPage{}, err
	}

	cleanedFolder, problem := cleanFolder(folder)
	if problem != "" {
		return BucketPage{}, &Problem{Message: problem, Status: http.StatusBadRequest}
	}

	var entries []objstore.Entry
	if strings.TrimSpace(query) != "" {
		entries, err = m.store.Search(ctx, bucket.Bucket, query)
	} else {
		entries, err = m.store.List(ctx, bucket.Bucket, cleanedFolder)
	}
	if err != nil {
		return BucketPage{}, err
	}

	buckets, err := m.userBuckets(ctx, userID)
	if err != nil {
		return BucketPage{}, err
	}
	total, err := m.totalUsage(ctx, buckets)
	if err != nil {
		return BucketPage{}, err
	}

	usage, err := m.store.Usage(ctx, bucket.Bucket)
	if err != nil {
		return BucketPage{}, err
	}

	return BucketPage{
		Bucket:     bucketRow(bucket, usage),
		Entries:    entries,
		Folder:     cleanedFolder,
		Query:      query,
		UsageBytes: total,
		QuotaBytes: models.StorageQuotaBytes,
	}, nil
}

func (m *Module) CreateBucket(ctx context.Context, userID int64, name string, public bool) error {
	if len(name) < 3 || !bucketNamePattern.MatchString(name) {
		return &Problem{
			Field:   "name",
			Message: "Use 3-42 lowercase letters, numbers, and hyphens, starting and ending with a letter or number.",
		}
	}

	existing, err := model.Query[models.StorageBucket]().WhereEq("user_id", userID).Count(ctx)
	if err != nil {
		return err
	}
	if existing >= models.StorageMaxBuckets {
		return &Problem{
			Field:   "name",
			Message: fmt.Sprintf("Bucket limit reached (%d per user).", models.StorageMaxBuckets),
		}
	}

	full := fmt.Sprintf("u%d-%s", userID, name)
	if _, err := model.Query[models.StorageBucket]().WhereEq("bucket", full).First(ctx); err == nil {
		return &Problem{Field: "name", Message: "A bucket with this name already exists."}
	} else if !db.IsNotFound(err) {
		return err
	}

	bucketID, err := m.store.CreateBucket(ctx, full, public)
	if err != nil {
		return err
	}

	bucket := models.StorageBucket{
		UserID:   userID,
		Name:     name,
		Bucket:   full,
		BucketID: bucketID,
		Public:   public,
	}
	if err := model.Create(ctx, &bucket); err != nil {
		if rollbackErr := m.store.DeleteBucket(ctx, full, bucketID); rollbackErr != nil {
			return errors.Join(err, fmt.Errorf("storage: roll back bucket %s: %w", full, rollbackErr))
		}
		return err
	}

	return nil
}

func (m *Module) DeleteBucket(ctx context.Context, userID int64, globalBucket string) error {
	bucket, err := m.ownedBucket(ctx, userID, globalBucket)
	if err != nil {
		return err
	}

	if err := m.store.DeleteBucket(ctx, bucket.Bucket, bucket.BucketID); err != nil {
		return err
	}

	return model.Delete(ctx, &bucket)
}

func (m *Module) TogglePublic(ctx context.Context, userID int64, globalBucket string) error {
	bucket, err := m.ownedBucket(ctx, userID, globalBucket)
	if err != nil {
		return err
	}

	previous := bucket.Public
	if err := m.store.SetPublic(ctx, bucket.BucketID, !previous); err != nil {
		return err
	}

	bucket.Public = !previous
	if err := model.Save(ctx, &bucket); err != nil {
		if rollbackErr := m.store.SetPublic(ctx, bucket.BucketID, previous); rollbackErr != nil {
			return errors.Join(err, fmt.Errorf("storage: roll back public flag for %s: %w", bucket.Bucket, rollbackErr))
		}
		return err
	}

	return nil
}

func (m *Module) UploadURL(ctx context.Context, userID int64, globalBucket, folder, name string, size int64) (objstore.Signed, error) {
	bucket, err := m.ownedBucket(ctx, userID, globalBucket)
	if err != nil {
		return objstore.Signed{}, err
	}

	key, problem := objectKey(folder, name)
	if problem != "" {
		return objstore.Signed{}, &Problem{Message: problem, Status: http.StatusBadRequest}
	}
	if size < 0 {
		return objstore.Signed{}, &Problem{Message: "Invalid file size.", Status: http.StatusBadRequest}
	}
	if size > models.StorageMaxFileBytes {
		return objstore.Signed{}, &Problem{Message: "This file is larger than the 512 MB per-file limit.", Status: http.StatusRequestEntityTooLarge}
	}

	exists, err := m.store.Exists(ctx, bucket.Bucket, key)
	if err != nil {
		return objstore.Signed{}, err
	}
	if exists {
		return objstore.Signed{}, &Problem{Message: "A file with this name already exists in this folder.", Status: http.StatusConflict}
	}

	buckets, err := m.userBuckets(ctx, userID)
	if err != nil {
		return objstore.Signed{}, err
	}
	usage, err := m.totalUsage(ctx, buckets)
	if err != nil {
		return objstore.Signed{}, err
	}
	if usage+size > models.StorageQuotaBytes {
		return objstore.Signed{}, &Problem{Message: "Storage quota exceeded. Delete some files or choose smaller ones.", Status: http.StatusRequestEntityTooLarge}
	}

	return m.store.UploadURL(ctx, bucket.Bucket, key)
}

func (m *Module) DownloadURL(ctx context.Context, userID int64, globalBucket, key string) (string, bool, error) {
	bucket, err := m.ownedBucket(ctx, userID, globalBucket)
	if err != nil {
		return "", false, err
	}

	cleaned, problem := cleanKey(key)
	if problem != "" {
		return "", false, &Problem{Message: problem, Status: http.StatusBadRequest}
	}

	var link string
	if bucket.Public {
		link, err = m.store.PublicURL(ctx, bucket.Bucket, cleaned)
	} else {
		link, err = m.store.DownloadURL(ctx, bucket.Bucket, cleaned)
	}
	if err != nil {
		return "", false, err
	}

	return link, bucket.Public, nil
}

func (m *Module) DeleteObject(ctx context.Context, userID int64, globalBucket, key string, folder bool) error {
	bucket, err := m.ownedBucket(ctx, userID, globalBucket)
	if err != nil {
		return err
	}

	cleaned, problem := cleanKey(key)
	if problem != "" {
		return &Problem{Message: problem, Status: http.StatusBadRequest}
	}

	if folder {
		return m.store.DeletePrefix(ctx, bucket.Bucket, cleaned)
	}

	return m.store.DeleteObject(ctx, bucket.Bucket, cleaned)
}

// RotateCredential creates a fresh key, grants it on every user bucket, then
// revokes the previous key. The new secret is returned once and never stored.
func (m *Module) RotateCredential(ctx context.Context, userID int64) (RotatedCredential, error) {
	accessKey, secret, err := m.store.CreateKey(ctx, fmt.Sprintf("u%d", userID))
	if err != nil {
		return RotatedCredential{}, err
	}

	cleanup := func(cause error) error {
		if cleanupErr := m.store.DeleteKey(ctx, accessKey); cleanupErr != nil {
			return errors.Join(cause, fmt.Errorf("storage: clean up key %s: %w", accessKey, cleanupErr))
		}
		return cause
	}

	buckets, err := m.userBuckets(ctx, userID)
	if err != nil {
		return RotatedCredential{}, cleanup(err)
	}
	for _, bucket := range buckets {
		if err := m.store.AllowKey(ctx, bucket.BucketID, accessKey, true, true, false); err != nil {
			return RotatedCredential{}, cleanup(err)
		}
	}

	previous, err := m.userCredential(ctx, userID)
	if err != nil {
		return RotatedCredential{}, cleanup(err)
	}

	var oldKey string
	if previous != nil {
		oldKey = previous.AccessKey
	}

	if previous == nil {
		credential := models.StorageCredential{UserID: userID, AccessKey: accessKey}
		err = model.Create(ctx, &credential)
	} else {
		previous.AccessKey = accessKey
		err = model.Save(ctx, previous)
	}
	if err != nil {
		return RotatedCredential{}, cleanup(err)
	}

	if oldKey != "" {
		_ = m.store.DeleteKey(ctx, oldKey)
	}

	return RotatedCredential{AccessKey: accessKey, SecretKey: secret}, nil
}

func (m *Module) RevokeCredential(ctx context.Context, userID int64) error {
	credential, err := m.userCredential(ctx, userID)
	if err != nil {
		return err
	}
	if credential == nil {
		return nil
	}

	if err := m.store.DeleteKey(ctx, credential.AccessKey); err != nil {
		return err
	}

	return model.Delete(ctx, credential)
}

func (m *Module) userBuckets(ctx context.Context, userID int64) ([]models.StorageBucket, error) {
	return model.Query[models.StorageBucket]().
		WhereEq("user_id", userID).
		OrderBy("created_at").OrderBy("id").
		Get(ctx)
}

func (m *Module) userCredential(ctx context.Context, userID int64) (*models.StorageCredential, error) {
	credential, err := model.Query[models.StorageCredential]().WhereEq("user_id", userID).First(ctx)
	if db.IsNotFound(err) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}

	return &credential, nil
}

func (m *Module) ownedBucket(ctx context.Context, userID int64, globalBucket string) (models.StorageBucket, error) {
	bucket, err := model.Query[models.StorageBucket]().
		WhereEq("bucket", globalBucket).
		WhereEq("user_id", userID).
		First(ctx)
	if db.IsNotFound(err) {
		return models.StorageBucket{}, ErrNotFound
	}
	if err != nil {
		return models.StorageBucket{}, err
	}

	return bucket, nil
}

func (m *Module) totalUsage(ctx context.Context, buckets []models.StorageBucket) (int64, error) {
	var total int64
	for _, bucket := range buckets {
		usage, err := m.store.Usage(ctx, bucket.Bucket)
		if err != nil {
			return 0, err
		}
		total += usage
	}

	return total, nil
}

func bucketRow(bucket models.StorageBucket, usage int64) BucketRow {
	return BucketRow{
		ID:         bucket.ID,
		Name:       bucket.Name,
		Bucket:     bucket.Bucket,
		Public:     bucket.Public,
		UsageBytes: usage,
		CreatedAt:  bucket.CreatedAt,
	}
}

var bucketNamePattern = regexp.MustCompile(`^[a-z0-9][a-z0-9-]*[a-z0-9]$|^[a-z0-9]$`)
