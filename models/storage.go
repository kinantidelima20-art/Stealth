package models

import "time"

const (
	// StorageQuotaBytes caps each user's total stored bytes across all of
	// their buckets. The VPS disk is small and shared with Postgres, so
	// uploads are rejected before a presigned URL is issued past the cap.
	StorageQuotaBytes = 512 << 20
	// StorageMaxBuckets caps buckets per user; byte quota alone would let
	// empty buckets accumulate as metadata spam.
	StorageMaxBuckets = 20
	// StorageMaxFileBytes caps a single upload at the size of a full quota.
	StorageMaxFileBytes = StorageQuotaBytes
)

// StorageBucket is one Garage bucket owned by a user. Bucket is the global
// Garage name (prefixed with the owner's id so names cannot collide across
// users); BucketID is Garage's internal id, needed for admin API calls.
type StorageBucket struct {
	ID        int64     `json:"id"`
	UserID    int64     `json:"user_id"`
	Name      string    `json:"name"`
	Bucket    string    `json:"bucket"`
	BucketID  string    `json:"bucket_id"`
	Public    bool      `json:"public" db:",default"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

// StorageCredential holds a user's single active S3 access key id. The
// secret is never stored: it exists only in Garage and in the one response
// that shows it to the user after generation or rotation.
type StorageCredential struct {
	ID        int64     `json:"id"`
	UserID    int64     `json:"user_id"`
	AccessKey string    `json:"access_key"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}
