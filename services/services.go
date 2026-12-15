package services

import (
	"context"
	"strings"

	laravel "go.laravel.com"
	"go.laravel.com/config"

	"app/objstore"
)

type Services struct {
	Storage         objstore.Storage
	StorageEndpoint string
	StorageRegion   string
}

func New(env *config.Env, app *laravel.App) Services {
	endpoint := env.String("STORAGE_PUBLIC_ENDPOINT", "https://s3.nazxf.my.id")
	region := env.String("STORAGE_REGION", "garage")

	origins := splitOrigins(env.String("STORAGE_CORS_ORIGINS", ""))
	if len(origins) == 0 {
		if appURL := env.String("APP_URL", ""); appURL != "" {
			origins = []string{strings.TrimRight(appURL, "/")}
		}
	}

	return Services{
		Storage: objstore.NewGarage(objstore.Config{
			AdminURL:         env.String("GARAGE_ADMIN_URL", "http://garage:3903"),
			AdminToken:       env.String("GARAGE_ADMIN_TOKEN", ""),
			InternalEndpoint: env.String("STORAGE_INTERNAL_ENDPOINT", "http://garage:3900"),
			PublicEndpoint:   endpoint,
			WebHost:          env.String("STORAGE_WEB_HOST", "files.nazxf.my.id"),
			Region:           region,
			AppAccessKey:     env.String("GARAGE_APP_ACCESS_KEY", ""),
			AppSecretKey:     env.String("GARAGE_APP_SECRET_KEY", ""),
			CORSOrigins:      origins,
		}),
		StorageEndpoint: endpoint,
		StorageRegion:   region,
	}
}

func From(ctx context.Context) *Services {
	return laravel.ServicesOf[*Services](ctx)
}

func splitOrigins(raw string) []string {
	origins := []string{}
	for _, origin := range strings.Split(raw, ",") {
		if origin = strings.TrimSpace(origin); origin != "" {
			origins = append(origins, strings.TrimRight(origin, "/"))
		}
	}

	return origins
}
