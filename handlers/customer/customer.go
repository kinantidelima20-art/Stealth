package customer

import (
	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	if user.IsAdmin() {
		return web.Redirect(user.HomePath())
	}

	return inertia.Render("customer/Customer", inertia.Props{"avatarUrl": user.AvatarURL()})
}
