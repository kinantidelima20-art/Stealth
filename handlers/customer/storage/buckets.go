package storage

import (
	"go.laravel.com/inertia"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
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

func (f *newBucket) publicBool() bool {
	return f.Public == "1" || f.Public == "true" || f.Public == "on"
}

func StoreBucket(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	form, err := r.Validate[newBucket]()
	if err != nil {
		return web.Fail(err)
	}

	if err := module(r).CreateBucket(r, user.ID, form.Name, form.publicBool()); err != nil {
		return errorResponse(err)
	}

	inertia.Flash(r, "toast", "Bucket created.")

	return web.Redirect("/storage")
}

func DestroyBucket(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	if err := module(r).DeleteBucket(r, user.ID, r.PathValue("bucket")); err != nil {
		return errorResponse(err)
	}

	inertia.Flash(r, "toast", "Bucket deleted.")

	return web.Redirect("/storage")
}

func TogglePublic(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	if err := module(r).TogglePublic(r, user.ID, r.PathValue("bucket")); err != nil {
		return errorResponse(err)
	}

	return web.Back()
}
