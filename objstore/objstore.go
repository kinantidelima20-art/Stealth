// Package objstore is the application's S3-compatible object storage:
// Garage runs self-hosted next to the app (the official MinIO container
// image was withdrawn from Docker Hub), and every bucket, key, and file
// operation the customer storage pages need goes through this interface so
// tests can swap in a fake.
package objstore

import (
	"context"
	"time"
)

// Entry is one file or folder row in a bucket listing.
type Entry struct {
	Name        string     `json:"name"`
	Path        string     `json:"path"`
	Folder      bool       `json:"folder"`
	Size        int64      `json:"size"`
	ContentType string     `json:"content_type,omitempty"`
	UpdatedAt   *time.Time `json:"updated_at,omitempty"`
}

// Signed is a presigned request a browser sends straight to Garage.
type Signed struct {
	URL     string            `json:"url"`
	Method  string            `json:"method"`
	Headers map[string]string `json:"headers"`
}

// Storage abstracts the Garage admin API and the S3 file operations.
type Storage interface {
	// CreateBucket creates a bucket, grants the application key owner
	// access, sets CORS for browser uploads, and returns Garage's bucket
	// id. A public bucket also gets website access enabled.
	CreateBucket(ctx context.Context, bucket string, public bool) (string, error)
	// DeleteBucket empties the bucket and deletes it.
	DeleteBucket(ctx context.Context, bucket, bucketID string) error
	// SetPublic toggles anonymous website access to the bucket's files.
	SetPublic(ctx context.Context, bucketID string, public bool) error
	// CreateKey creates an access key and returns its id and secret. The
	// secret cannot be read back afterwards.
	CreateKey(ctx context.Context, name string) (accessKey, secret string, err error)
	// DeleteKey removes an access key, revoking it immediately.
	DeleteKey(ctx context.Context, accessKey string) error
	// AllowKey grants a key permissions on one bucket.
	AllowKey(ctx context.Context, bucketID, accessKey string, read, write, owner bool) error

	List(ctx context.Context, bucket, dir string) ([]Entry, error)
	Search(ctx context.Context, bucket, query string) ([]Entry, error)
	Usage(ctx context.Context, bucket string) (int64, error)
	Exists(ctx context.Context, bucket, key string) (bool, error)
	DeleteObject(ctx context.Context, bucket, key string) error
	DeletePrefix(ctx context.Context, bucket, prefix string) error

	// UploadURL presigns a PUT of key straight to Garage.
	UploadURL(ctx context.Context, bucket, key string) (Signed, error)
	// DownloadURL presigns a GET of key straight from Garage.
	DownloadURL(ctx context.Context, bucket, key string) (string, error)
	// PublicURL returns the anonymous website URL of a public object.
	PublicURL(ctx context.Context, bucket, key string) (string, error)

	// PublicEndpoint is the S3 endpoint customers point their clients at.
	PublicEndpoint() string
	// Region is the S3 region customers configure.
	Region() string
}
