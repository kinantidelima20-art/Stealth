package storage

import (
	"net/http"
	"path"
	"strings"

	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/models"
	"app/services"
)

type uploadRequest struct {
	Folder string `json:"folder"`
	Name   string `json:"name"`
	Size   int64  `json:"size"`
}

type pathRequest struct {
	Path   string `json:"path"`
	Folder bool   `json:"folder"`
}

// UploadURL issues a presigned PUT for one file the browser uploads
// straight to Garage. Quota and duplicate checks happen here, before the
// browser sends any bytes.
func UploadURL(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	bucket, found := ownedBucket(r, user.ID)
	if found != nil {
		return found
	}

	input, err := r.JSON[uploadRequest]()
	if err != nil {
		return jsonError("Invalid upload request.", http.StatusBadRequest)
	}

	key, problem := objectKey(input.Folder, input.Name)
	if problem != "" {
		return jsonError(problem, http.StatusBadRequest)
	}
	if input.Size < 0 {
		return jsonError("Invalid file size.", http.StatusBadRequest)
	}
	if input.Size > models.StorageMaxFileBytes {
		return jsonError("This file is larger than the 512 MB per-file limit.", http.StatusRequestEntityTooLarge)
	}

	store := services.From(r).Storage

	exists, err := store.Exists(r, bucket.Bucket, key)
	if err != nil {
		return web.Fail(err)
	}
	if exists {
		return jsonError("A file with this name already exists in this folder.", http.StatusConflict)
	}

	buckets, err := userBuckets(r, user.ID)
	if err != nil {
		return web.Fail(err)
	}
	usage, err := totalUsage(r, buckets)
	if err != nil {
		return web.Fail(err)
	}
	if usage+input.Size > models.StorageQuotaBytes {
		return jsonError("Storage quota exceeded. Delete some files or choose smaller ones.", http.StatusRequestEntityTooLarge)
	}

	signed, err := store.UploadURL(r, bucket.Bucket, key)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"url":     signed.URL,
		"method":  signed.Method,
		"headers": signed.Headers,
	})
}

// DownloadURL returns the URL the browser should open: the public website
// URL for public buckets, a 15-minute presigned URL otherwise.
func DownloadURL(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	bucket, found := ownedBucket(r, user.ID)
	if found != nil {
		return found
	}

	input, err := r.JSON[pathRequest]()
	if err != nil {
		return jsonError("Invalid download request.", http.StatusBadRequest)
	}
	key, problem := cleanKey(input.Path)
	if problem != "" {
		return jsonError(problem, http.StatusBadRequest)
	}

	store := services.From(r).Storage
	var link string
	if bucket.Public {
		link, err = store.PublicURL(r, bucket.Bucket, key)
	} else {
		link, err = store.DownloadURL(r, bucket.Bucket, key)
	}
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{"url": link, "public": bucket.Public})
}

func DeleteObject(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	bucket, found := ownedBucket(r, user.ID)
	if found != nil {
		return found
	}

	input, err := r.JSON[pathRequest]()
	if err != nil {
		return jsonError("Invalid delete request.", http.StatusBadRequest)
	}
	key, problem := cleanKey(input.Path)
	if problem != "" {
		return jsonError(problem, http.StatusBadRequest)
	}

	store := services.From(r).Storage
	if input.Folder {
		err = store.DeletePrefix(r, bucket.Bucket, key)
	} else {
		err = store.DeleteObject(r, bucket.Bucket, key)
	}
	if err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Deleted.")

	return web.JSON(map[string]any{"ok": true})
}

// objectKey joins a folder and a file name into a bucket key, rejecting
// anything that would escape the bucket or the chosen folder.
func objectKey(folder, name string) (string, string) {
	if name == "" || strings.ContainsAny(name, "/\\") || name == "." || name == ".." {
		return "", "Enter a valid file name."
	}

	cleanFolder, problem := cleanFolder(folder)
	if problem != "" {
		return "", problem
	}
	if cleanFolder == "" {
		return name, ""
	}

	return cleanFolder + "/" + name, ""
}

func cleanKey(key string) (string, string) {
	cleaned, problem := cleanFolder(key)
	if cleaned == "" && problem == "" {
		return "", "Invalid path."
	}

	return cleaned, problem
}

func cleanFolder(folder string) (string, string) {
	folder = strings.Trim(folder, "/")
	if folder == "" {
		return "", ""
	}
	if strings.Contains(folder, "\\") {
		return "", "Invalid folder path."
	}

	for _, segment := range strings.Split(folder, "/") {
		if segment == ".." {
			return "", "Invalid folder path."
		}
	}

	cleaned := path.Clean(folder)
	if cleaned == "." {
		return "", ""
	}

	return cleaned, ""
}
