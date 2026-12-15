package welcome

import (
	laravel "go.laravel.com"
	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	if user := models.CurrentUser(r); user != nil {
		return web.Redirect(user.HomePath())
	}

	return inertia.Render("Welcome", inertia.Props{"laravelVersion": laravel.Version})
}
