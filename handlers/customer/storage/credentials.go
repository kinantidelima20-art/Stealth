package storage

import (
	"go.laravel.com/web"

	"app/models"
	"app/services"
)

func RotateCredential(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	rotated, err := module(r).RotateCredential(r, user.ID)
	if err != nil {
		return errorResponse(err)
	}

	svc := services.From(r)

	return web.JSON(map[string]string{
		"accessKey": rotated.AccessKey,
		"secretKey": rotated.SecretKey,
		"endpoint":  svc.StorageEndpoint,
		"region":    svc.StorageRegion,
	})
}

func RevokeCredential(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	if err := module(r).RevokeCredential(r, user.ID); err != nil {
		return errorResponse(err)
	}

	return web.JSON(map[string]any{"ok": true})
}
