package admin

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

type stats struct {
	Users    int `json:"users"`
	Admins   int `json:"admins"`
	Buckets  int `json:"buckets"`
	Services int `json:"services"`
}

func Show(r *web.Request) *web.Response {
	users, err := model.Query[models.User]().Count(r)
	if err != nil {
		return web.Fail(err)
	}
	admins, err := model.Query[models.User]().WhereEq("role", models.RoleAdmin).Count(r)
	if err != nil {
		return web.Fail(err)
	}
	buckets, err := model.Query[models.StorageBucket]().Count(r)
	if err != nil {
		return web.Fail(err)
	}
	services, err := model.Query[models.DeploymentService]().Count(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("admin/Admin", inertia.Props{
		"stats": stats{
			Users:    users,
			Admins:   admins,
			Buckets:  buckets,
			Services: services,
		},
	})
}
