package bootstrap

import (
	"time"

	laravel "go.laravel.com"
	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/db"
	"go.laravel.com/db/postgres"
	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/database/migrations"
	"app/database/schema"
	"app/database/seeders"
	"app/jobs"
	"app/models"
	"app/resources"
	"app/routes"
	"app/services"
)

func Options() laravel.Options {
	return laravel.Options{
		Routes: laravel.Routes{
			Web:    routes.Web,
			API:    routes.API,
			Health: "/up",
		},
		Middleware: func(m *laravel.Middleware, cfg *config.Config) {
			// Traefik runs on the stealth-edge Docker network (see docker-compose.yml).
			m.Proxies = []string{"172.30.0.0/24"}

			m.Web.Append(auth.Session[models.User]{})

			m.Web.Append(inertia.Middleware{
				Share:     share,
				ErrorPage: "Error",
			})
		},
		Views: resources.Views,

		Drivers:    []db.Driver{postgres.Driver},
		Migrations: migrations.All,
		Schema:     schema.Dumps,
		Seeders:    seeders.All,
		Jobs:       jobs.All,

		Ticks: []laravel.Tick{
			{
				Name:        "recover-orphaned-streams",
				Every:       30 * time.Second,
				Immediately: true,
				Run:         jobs.RecoverOrphanedStreams,
			},
		},

		Services: laravel.BuildServices(services.New),
	}
}

func share(r *web.Request) (inertia.Props, error) {
	props := inertia.Props{
		"name":   config.From(r).App.Name,
		"status": r.Session().Get("status"),
	}

	if user := models.CurrentUser(r); user != nil {
		props["auth"] = inertia.Props{
			"name":      user.Name,
			"email":     user.Email,
			"role":      user.Role,
			"avatarUrl": user.AvatarURL(),
		}
	}

	return props, nil
}
