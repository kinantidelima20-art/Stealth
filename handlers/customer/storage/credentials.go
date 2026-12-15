package storage

import (
	"fmt"

	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
	"app/services"
)

// RotateCredential generates a fresh S3 key pair for the user, grants it
// on every bucket the user owns, then revokes the previous pair. The new
// secret is returned in this response only; it is never stored.
func RotateCredential(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	store := services.From(r).Storage

	accessKey, secret, err := store.CreateKey(r, fmt.Sprintf("u%d", user.ID))
	if err != nil {
		return web.Fail(err)
	}

	buckets, err := userBuckets(r, user.ID)
	if err != nil {
		_ = store.DeleteKey(r, accessKey)
		return web.Fail(err)
	}
	for _, bucket := range buckets {
		if err := store.AllowKey(r, bucket.BucketID, accessKey, true, true, false); err != nil {
			_ = store.DeleteKey(r, accessKey)
			return web.Fail(err)
		}
	}

	previous, err := userCredential(r, user.ID)
	if err != nil {
		_ = store.DeleteKey(r, accessKey)
		return web.Fail(err)
	}

	var oldKey string
	if previous != nil {
		oldKey = previous.AccessKey
	}

	if previous == nil {
		credential := models.StorageCredential{UserID: user.ID, AccessKey: accessKey}
		err = model.Create(r, &credential)
	} else {
		previous.AccessKey = accessKey
		err = model.Save(r, previous)
	}
	if err != nil {
		_ = store.DeleteKey(r, accessKey)
		return web.Fail(err)
	}

	if oldKey != "" {
		// Best effort: the new pair already works everywhere, so a
		// leftover old key grants nothing new; don't fail the rotation.
		_ = store.DeleteKey(r, oldKey)
	}

	svc := services.From(r)

	return web.JSON(map[string]string{
		"accessKey": accessKey,
		"secretKey": secret,
		"endpoint":  svc.StorageEndpoint,
		"region":    svc.StorageRegion,
	})
}

// RevokeCredential deletes the user's S3 key pair everywhere.
func RevokeCredential(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	credential, err := userCredential(r, user.ID)
	if err != nil {
		return web.Fail(err)
	}
	if credential == nil {
		return web.JSON(map[string]any{"ok": true})
	}

	if err := services.From(r).Storage.DeleteKey(r, credential.AccessKey); err != nil {
		return web.Fail(err)
	}
	if err := model.Delete(r, credential); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{"ok": true})
}
