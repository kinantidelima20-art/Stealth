package storage

import (
	"errors"
	"net/http"

	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/models"
	"app/services"
	storagemodule "app/services/storage"
)

type pageQuery struct {
	Folder string `json:"folder"`
	Q      string `json:"q"`
}

func module(r *web.Request) *storagemodule.Module {
	return storagemodule.New(services.From(r).Storage)
}

func Index(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	view, err := module(r).Overview(r, user.ID)
	if err != nil {
		return web.Fail(err)
	}

	svc := services.From(r)

	return inertia.Render("customer/Storage", inertia.Props{
		"buckets":    view.Buckets,
		"credential": view.Credential,
		"usageBytes": view.UsageBytes,
		"quotaBytes": view.QuotaBytes,
		"endpoint":   svc.StorageEndpoint,
		"region":     svc.StorageRegion,
	})
}

func Show(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	query, err := r.Query[pageQuery]()
	if err != nil {
		return web.Fail(err)
	}

	page, err := module(r).ShowBucket(r, user.ID, r.PathValue("bucket"), query.Folder, query.Q)
	if err != nil {
		var problem *storagemodule.Problem
		if errors.As(err, &problem) {
			return web.Abort(problem.Status)
		}
		if errors.Is(err, storagemodule.ErrNotFound) {
			return web.Abort(http.StatusNotFound)
		}
		return web.Fail(err)
	}

	return inertia.Render("customer/StorageBucket", inertia.Props{
		"bucket":     page.Bucket,
		"entries":    page.Entries,
		"folder":     page.Folder,
		"query":      page.Query,
		"usageBytes": page.UsageBytes,
		"quotaBytes": page.QuotaBytes,
	})
}

func errorResponse(err error) *web.Response {
	var problem *storagemodule.Problem
	if errors.As(err, &problem) {
		if problem.Field != "" {
			return web.Invalid(problem.Field, problem.Message)
		}
		return jsonError(problem.Message, problem.Status)
	}
	if errors.Is(err, storagemodule.ErrNotFound) {
		return web.Abort(http.StatusNotFound)
	}

	return web.Fail(err)
}

func jsonError(message string, status int) *web.Response {
	return web.JSON(map[string]string{"error": message}).WithStatus(status)
}
