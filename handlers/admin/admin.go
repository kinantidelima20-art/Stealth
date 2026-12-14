package admin

import (
	"go.laravel.com/auth"
	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	if err := auth.Authorize(r, models.AdminArea()); err != nil {
		return web.Redirect(user.HomePath())
	}

	return inertia.Render("admin/Admin", inertia.Props{"avatarUrl": user.AvatarURL()})
}
