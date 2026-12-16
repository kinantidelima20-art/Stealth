package storage

import (
	"context"
	"net/http"
	"strings"
	"time"

	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
	"app/objstore"
	"app/services"
)

type bucketRow struct {
	ID         int64     `json:"id"`
	Name       string    `json:"name"`
	Bucket     string    `json:"bucket"`
	Public     bool      `json:"public"`
	UsageBytes int64     `json:"usage_bytes"`
	CreatedAt  time.Time `json:"created_at"`
}

type credentialRow struct {
	AccessKey string    `json:"access_key"`
	CreatedAt time.Time `json:"created_at"`
}

type pageQuery struct {
	Folder string `json:"folder"`
	Q      string `json:"q"`
}

// customer returns the signed-in customer, or the response that sends
// anyone else to their own home: admins forward to the admin area, guests
// to login.
func customer(r *web.Request) (*models.User, *web.Response) {
	user := models.CurrentUser(r)
	if user == nil {
		return nil, web.Redirect("/login")
	}
	if user.IsAdmin() {
		return nil, web.Redirect(user.HomePath())
	}

	return user, nil
}

func Index(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	buckets, err := userBuckets(r, user.ID)
	if err != nil {
		return web.Fail(err)
	}

	rows := make([]bucketRow, 0, len(buckets))
	var total int64
	for _, bucket := range buckets {
		usage, err := services.From(r).Storage.Usage(r, bucket.Bucket)
		if err != nil {
			return web.Fail(err)
		}
		total += usage
		rows = append(rows, row(bucket, usage))
	}

	credential, err := userCredential(r, user.ID)
	if err != nil {
		return web.Fail(err)
	}

	var cred *credentialRow
	if credential != nil {
		cred = &credentialRow{AccessKey: credential.AccessKey, CreatedAt: credential.CreatedAt}
	}

	return inertia.Render("customer/Storage", inertia.Props{
		"buckets":    rows,
		"credential": cred,
		"usageBytes": total,
		"quotaBytes": models.StorageQuotaBytes,
		"endpoint":   services.From(r).StorageEndpoint,
		"region":     services.From(r).StorageRegion,
	})
}

func Show(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	bucket, found := ownedBucket(r, user.ID)
	if found != nil {
		return found
	}

	query, err := r.Query[pageQuery]()
	if err != nil {
		return web.Fail(err)
	}
	if query.Folder == "/" {
		query.Folder = ""
	}

	store := services.From(r).Storage
	var entries []entryRow
	if strings.TrimSpace(query.Q) != "" {
		entries, err = store.Search(r, bucket.Bucket, query.Q)
	} else {
		entries, err = store.List(r, bucket.Bucket, query.Folder)
	}
	if err != nil {
		return web.Fail(err)
	}

	buckets, err := userBuckets(r, user.ID)
	if err != nil {
		return web.Fail(err)
	}
	total, err := totalUsage(r, buckets)
	if err != nil {
		return web.Fail(err)
	}

	usage, err := store.Usage(r, bucket.Bucket)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("customer/StorageBucket", inertia.Props{
		"bucket":     row(bucket, usage),
		"entries":    entries,
		"folder":     query.Folder,
		"query":      query.Q,
		"usageBytes": total,
		"quotaBytes": models.StorageQuotaBytes,
	})
}

func userBuckets(ctx context.Context, userID int64) ([]models.StorageBucket, error) {
	return model.Query[models.StorageBucket]().
		WhereEq("user_id", userID).
		OrderBy("created_at").OrderBy("id").
		Get(ctx)
}

func userCredential(ctx context.Context, userID int64) (*models.StorageCredential, error) {
	credential, err := model.Query[models.StorageCredential]().WhereEq("user_id", userID).First(ctx)
	if db.IsNotFound(err) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}

	return &credential, nil
}

func ownedBucket(r *web.Request, userID int64) (models.StorageBucket, *web.Response) {
	bucket, err := model.Query[models.StorageBucket]().
		WhereEq("bucket", r.PathValue("bucket")).
		WhereEq("user_id", userID).
		First(r)
	if db.IsNotFound(err) {
		return models.StorageBucket{}, web.Abort(http.StatusNotFound)
	}
	if err != nil {
		return models.StorageBucket{}, web.Fail(err)
	}

	return bucket, nil
}

func totalUsage(ctx context.Context, buckets []models.StorageBucket) (int64, error) {
	var total int64
	for _, bucket := range buckets {
		usage, err := services.From(ctx).Storage.Usage(ctx, bucket.Bucket)
		if err != nil {
			return 0, err
		}
		total += usage
	}

	return total, nil
}

func row(bucket models.StorageBucket, usage int64) bucketRow {
	return bucketRow{
		ID:         bucket.ID,
		Name:       bucket.Name,
		Bucket:     bucket.Bucket,
		Public:     bucket.Public,
		UsageBytes: usage,
		CreatedAt:  bucket.CreatedAt,
	}
}

func jsonError(message string, status int) *web.Response {
	return web.JSON(map[string]string{"error": message}).WithStatus(status)
}

// entryRow is the listing row type from objstore.
type entryRow = objstore.Entry
