package storage

import (
	"net/http"

	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/handlers/respond"
	"app/models"
)

type uploadRequest struct {
	Folder string      `json:"folder"`
	File   *web.Upload `json:"file"`
}

type pathRequest struct {
	Path   string `json:"path"`
	Folder bool   `json:"folder"`
}

func Upload(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	input, err := r.Bind[uploadRequest]()
	if err != nil {
		return web.Fail(err)
	}
	if input.File == nil {
		return respond.JSONError("Choose a file to upload.", http.StatusBadRequest)
	}

	file, err := input.File.Open()
	if err != nil {
		return web.Fail(err)
	}
	defer file.Close()

	if err := module(r).Upload(r, user.ID, r.PathValue("bucket"), input.Folder, input.File.Name, input.File.Size, file); err != nil {
		return errorResponse(err)
	}

	inertia.Flash(r, "toast", "Uploaded "+input.File.Name+".")

	return web.JSON(map[string]any{"ok": true})
}

func DownloadURL(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	input, err := r.JSON[pathRequest]()
	if err != nil {
		return respond.JSONError("Invalid download request.", http.StatusBadRequest)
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
		return respond.JSONError("Invalid delete request.", http.StatusBadRequest)
	}

	if err := module(r).DeleteObject(r, user.ID, r.PathValue("bucket"), input.Path, input.Folder); err != nil {
		return errorResponse(err)
	}

	inertia.Flash(r, "toast", "Deleted.")

	return web.JSON(map[string]any{"ok": true})
}
