// Package sites turns the AI chat into a small website builder: the model
// writes files into one Garage bucket per site, and a public bucket is served
// by Garage at <slug>.<web host>.
package sites

import (
	"context"
	"errors"
	"fmt"
	"path"
	"regexp"
	"strings"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/models"
	"app/objstore"
)

// ErrNotFound is returned when the user has no site with that slug.
var ErrNotFound = errors.New("sites: not found")

var (
	slugPattern = regexp.MustCompile(`^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$`)
	// userBucketPattern matches storage buckets named u<id>-<name>; a site
	// slug must never shadow one, since both share Garage's bucket namespace.
	userBucketPattern = regexp.MustCompile(`^u[0-9]+-`)
	// allowedExtensions keeps a site static: HTML, CSS, JS, images, fonts,
	// and the small text files a page links to. No server-side code.
	allowedExtensions = map[string]bool{
		".html": true, ".htm": true, ".css": true, ".js": true, ".mjs": true,
		".json": true, ".txt": true, ".xml": true, ".svg": true, ".png": true,
		".jpg": true, ".jpeg": true, ".gif": true, ".webp": true, ".ico": true,
		".woff": true, ".woff2": true, ".ttf": true, ".map": true, ".md": true,
	}
)

// Module owns site buckets for the agent tools.
type Module struct {
	store objstore.Storage
	host  string
}

func New(store objstore.Storage, host string) *Module {
	return &Module{store: store, host: host}
}

// Ensure returns the user's site for slug, creating the bucket on first use.
func (m *Module) Ensure(ctx context.Context, userID int64, slug string) (models.Site, error) {
	slug = strings.ToLower(strings.TrimSpace(slug))
	if problem := ValidateSlug(slug); problem != "" {
		return models.Site{}, errors.New(problem)
	}

	site, err := model.Query[models.Site]().WhereEq("slug", slug).First(ctx)
	switch {
	case err == nil:
		if site.UserID != userID {
			return models.Site{}, errors.New("That name is already taken. Choose another slug.")
		}
		return site, nil
	case !db.IsNotFound(err):
		return models.Site{}, err
	}

	count, err := model.Query[models.Site]().WhereEq("user_id", userID).Count(ctx)
	if err != nil {
		return models.Site{}, err
	}
	if count >= models.SiteMaxPerUser {
		return models.Site{}, fmt.Errorf("You can have at most %d sites.", models.SiteMaxPerUser)
	}

	// Private until publish, so a half-written site is never served.
	bucketID, err := m.store.CreateBucket(ctx, slug, false)
	if err != nil {
		return models.Site{}, err
	}
	site = models.Site{UserID: userID, Slug: slug, BucketID: bucketID}
	if err := model.Create(ctx, &site); err != nil {
		if rollbackErr := m.store.DeleteBucket(ctx, slug, bucketID); rollbackErr != nil {
			return models.Site{}, errors.Join(err, rollbackErr)
		}
		return models.Site{}, err
	}

	return site, nil
}

// Owned loads a site the user owns, so tools cannot touch another user's bucket.
func (m *Module) Owned(ctx context.Context, userID int64, slug string) (models.Site, error) {
	site, err := model.Query[models.Site]().
		WhereEq("slug", strings.ToLower(strings.TrimSpace(slug))).
		WhereEq("user_id", userID).
		First(ctx)
	if db.IsNotFound(err) {
		return models.Site{}, ErrNotFound
	}

	return site, err
}

// URL is the public address of the site's home page.
func (m *Module) URL(slug string) string {
	return "https://" + slug + "." + m.host + "/"
}

func (m *Module) List(ctx context.Context, site models.Site) ([]string, error) {
	entries, err := m.listFiles(ctx, site.Slug)
	if err != nil {
		return nil, err
	}
	keys := make([]string, 0, len(entries))
	for _, entry := range entries {
		keys = append(keys, entry.Path)
	}

	return keys, nil
}

// listFiles walks every folder so files in subdirectories are listed and
// counted the same way as top-level files.
func (m *Module) listFiles(ctx context.Context, bucket string) ([]objstore.Entry, error) {
	var files []objstore.Entry
	var walk func(dir string) error
	walk = func(dir string) error {
		entries, err := m.store.List(ctx, bucket, dir)
		if err != nil {
			return err
		}
		for _, entry := range entries {
			if entry.Folder {
				if err := walk(entry.Path); err != nil {
					return err
				}
				continue
			}
			files = append(files, entry)
		}
		return nil
	}
	if err := walk(""); err != nil {
		return nil, err
	}

	return files, nil
}

func (m *Module) Read(ctx context.Context, site models.Site, key string) (string, error) {
	clean, problem := CleanKey(key)
	if problem != "" {
		return "", errors.New(problem)
	}
	data, err := m.store.GetObject(ctx, site.Slug, clean)
	if err != nil {
		return "", errors.New("That file does not exist. Use list_files to see the site files.")
	}

	return string(data), nil
}

func (m *Module) Write(ctx context.Context, site models.Site, key, content string) error {
	clean, problem := CleanKey(key)
	if problem != "" {
		return errors.New(problem)
	}
	if len(content) > models.SiteMaxFileBytes {
		return fmt.Errorf("A file must be %d KB or smaller.", models.SiteMaxFileBytes>>10)
	}
	if err := m.checkBudget(ctx, site, clean, int64(len(content))); err != nil {
		return err
	}

	return m.store.PutObject(ctx, site.Slug, clean, strings.NewReader(content))
}

// Publish makes sure the bucket has a home page and returns the public URL.
func (m *Module) Publish(ctx context.Context, site models.Site) (string, error) {
	exists, err := m.store.Exists(ctx, site.Slug, "index.html")
	if err != nil {
		return "", err
	}
	if !exists {
		return "", errors.New("Write index.html before publishing.")
	}
	if err := m.store.SetPublic(ctx, site.BucketID, true); err != nil {
		return "", err
	}

	return m.URL(site.Slug), nil
}

// checkBudget caps the file count and total bytes of one site, plus the
// combined size of all of the user's sites. Replacing an existing file only
// counts the new size.
func (m *Module) checkBudget(ctx context.Context, site models.Site, key string, size int64) error {
	entries, err := m.listFiles(ctx, site.Slug)
	if err != nil {
		return err
	}
	var total int64
	files := 0
	replacing := false
	for _, entry := range entries {
		files++
		total += entry.Size
		if entry.Path == key {
			replacing = true
			total -= entry.Size
		}
	}
	if replacing {
		files--
	}
	if files >= models.SiteMaxFiles {
		return fmt.Errorf("A site can hold at most %d files.", models.SiteMaxFiles)
	}
	if total+size > models.SiteMaxBytes {
		return fmt.Errorf("This site has reached its %d MB limit.", models.SiteMaxBytes>>20)
	}

	sites, err := model.Query[models.Site]().WhereEq("user_id", site.UserID).Get(ctx)
	if err != nil {
		return err
	}
	userTotal := total + size
	for _, other := range sites {
		if other.ID == site.ID {
			continue
		}
		used, err := m.store.Usage(ctx, other.Slug)
		if err != nil {
			return err
		}
		userTotal += used
	}
	if userTotal > models.SiteUserMaxBytes {
		return fmt.Errorf("Your sites can store at most %d MB in total.", models.SiteUserMaxBytes>>20)
	}

	return nil
}

// Delete removes the site's bucket and row so the slug and space are freed.
func (m *Module) Delete(ctx context.Context, site models.Site) error {
	if err := m.store.DeleteBucket(ctx, site.Slug, site.BucketID); err != nil {
		return err
	}

	return model.Delete(ctx, &site)
}

// CleanKey validates a site-relative path and returns its canonical form.
func CleanKey(key string) (string, string) {
	key = strings.TrimSpace(strings.ReplaceAll(key, "\\", "/"))
	key = strings.TrimPrefix(key, "/")
	if key == "" || strings.HasSuffix(key, "/") {
		return "", "Use a file path such as index.html."
	}
	for _, segment := range strings.Split(key, "/") {
		if segment == "" || segment == "." || segment == ".." {
			return "", "Invalid file path."
		}
	}
	clean := path.Clean(key)
	if !allowedExtensions[strings.ToLower(path.Ext(clean))] {
		return "", "Only HTML, CSS, JavaScript, images, fonts, and text files are supported."
	}

	return clean, ""
}

// ValidateSlug checks a site name that doubles as a subdomain and bucket name.
func ValidateSlug(slug string) string {
	if !slugPattern.MatchString(slug) {
		return "Use 3-32 lowercase letters, numbers, and hyphens, starting and ending with a letter or number."
	}
	if userBucketPattern.MatchString(slug) {
		return "That name is reserved. Choose another."
	}
	for _, reserved := range models.SiteReservedSlugs {
		if slug == reserved {
			return "That name is reserved. Choose another."
		}
	}

	return ""
}
