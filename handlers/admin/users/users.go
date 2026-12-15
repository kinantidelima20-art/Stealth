package users

import (
	"go.laravel.com/auth"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	if err := auth.Authorize(r, models.AdminArea()); err != nil {
		return web.Redirect(user.HomePath())
	}

	list, err := model.Query[models.User]().OrderBy("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("admin/Users", inertia.Props{"users": list})
}
