package storage

import (
	"net/http"

	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/models"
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

func UploadURL(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	input, err := r.JSON[uploadRequest]()
	if err != nil {
		return jsonError("Invalid upload request.", http.StatusBadRequest)
	}

	signed, err := module(r).UploadURL(r, user.ID, r.PathValue("bucket"), input.Folder, input.Name, input.Size)
	if err != nil {
		return errorResponse(err)
	}

	return web.JSON(map[string]any{
		"url":     signed.URL,
		"method":  signed.Method,
		"headers": signed.Headers,
	})
}

func DownloadURL(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	input, err := r.JSON[pathRequest]()
	if err != nil {
		return jsonError("Invalid download request.", http.StatusBadRequest)
	}

	link, public, err := module(r).DownloadURL(r, user.ID, r.PathValue("bucket"), input.Path)
	if err != nil {
		return errorResponse(err)
	}

	return web.JSON(map[string]any{"url": link, "public": public})
}

func DeleteObject(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	input, err := r.JSON[pathRequest]()
	if err != nil {
		return jsonError("Invalid delete request.", http.StatusBadRequest)
	}

	if err := module(r).DeleteObject(r, user.ID, r.PathValue("bucket"), input.Path, input.Folder); err != nil {
		return errorResponse(err)
	}

	inertia.Flash(r, "toast", "Deleted.")

	return web.JSON(map[string]any{"ok": true})
}
