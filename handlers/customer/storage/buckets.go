package storage

import (
	"fmt"
	"regexp"

	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/services"
)

type newBucket struct {
	Name   string `json:"name"`
	Public string `json:"public"`
}

func (f *newBucket) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(42)),
	)
}

var bucketNamePattern = regexp.MustCompile(`^[a-z0-9][a-z0-9-]*[a-z0-9]$|^[a-z0-9]$`)

func (f *newBucket) publicBool() bool {
	return f.Public == "1" || f.Public == "true" || f.Public == "on"
}

func StoreBucket(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	form, err := r.Validate[newBucket]()
	if err != nil {
		return web.Fail(err)
	}
	if len(form.Name) < 3 || !bucketNamePattern.MatchString(form.Name) {
		return web.Invalid("name", "Use 3-42 lowercase letters, numbers, and hyphens, starting and ending with a letter or number.")
	}

	existing, err := model.Query[models.StorageBucket]().WhereEq("user_id", user.ID).Count(r)
	if err != nil {
		return web.Fail(err)
	}
	if existing >= models.StorageMaxBuckets {
		return web.Invalid("name", fmt.Sprintf("Bucket limit reached (%d per user).", models.StorageMaxBuckets))
	}

	full := fmt.Sprintf("u%d-%s", user.ID, form.Name)
	if _, err := model.Query[models.StorageBucket]().WhereEq("bucket", full).First(r); err == nil {
		return web.Invalid("name", "A bucket with this name already exists.")
	} else if !db.IsNotFound(err) {
		return web.Fail(err)
	}

	bucketID, err := services.From(r).Storage.CreateBucket(r, full, form.publicBool())
	if err != nil {
		return web.Fail(err)
	}

	bucket := models.StorageBucket{
		UserID:   user.ID,
		Name:     form.Name,
		Bucket:   full,
		BucketID: bucketID,
		Public:   form.publicBool(),
	}
	if err := model.Create(r, &bucket); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Bucket created.")

	return web.Redirect("/customer/storage")
}

func DestroyBucket(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	bucket, found := ownedBucket(r, user.ID)
	if found != nil {
		return found
	}

	if err := services.From(r).Storage.DeleteBucket(r, bucket.Bucket, bucket.BucketID); err != nil {
		return web.Fail(err)
	}
	if err := model.Delete(r, &bucket); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Bucket deleted.")

	return web.Redirect("/customer/storage")
}

func TogglePublic(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	bucket, found := ownedBucket(r, user.ID)
	if found != nil {
		return found
	}

	if err := services.From(r).Storage.SetPublic(r, bucket.BucketID, !bucket.Public); err != nil {
		return web.Fail(err)
	}

	bucket.Public = !bucket.Public
	if err := model.Save(r, &bucket); err != nil {
		return web.Fail(err)
	}

	return web.Back()
}
