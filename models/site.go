package models

import "time"

const (
	// SiteMaxFileBytes caps one generated file. Generated pages are text and
	// rarely exceed a few hundred KB.
	SiteMaxFileBytes = 256 << 10
	// SiteMaxFiles caps the number of objects in one site bucket.
	SiteMaxFiles = 100
	// SiteMaxBytes caps the total size of one site.
	SiteMaxBytes = 64 << 20
	// SiteMaxPerUser caps how many sites one user can create, matching the
	// per-user bucket limit of the storage module.
	SiteMaxPerUser = 20
	// SiteUserMaxBytes caps the total size of all of one user's sites. Sites
	// share the storage quota so they cannot bypass it.
	SiteUserMaxBytes = StorageQuotaBytes
)

// Site is one AI-built static website. Slug is both the subdomain and the
// Garage bucket name, because Garage serves a public bucket at
// <bucket>.<web host>.
type Site struct {
	ID        int64     `json:"id"`
	UserID    int64     `json:"user_id"`
	Slug      string    `json:"slug"`
	BucketID  string    `json:"bucket_id"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

func (Site) TableName() string { return "sites" }

// SiteReservedSlugs are names already used by the platform or by common DNS
// records, so a customer site can never shadow them.
var SiteReservedSlugs = []string{
	"www", "api", "admin", "app", "mail", "dashboard", "stealth",
	"s3", "files", "ftp", "ns1", "ns2", "smtp", "imap", "pop", "webmail",
	"cdn", "static", "assets", "docs", "status", "blog",
}
