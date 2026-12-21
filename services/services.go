package services

import (
	"context"
	"strings"
	"time"

	laravel "go.laravel.com"
	"go.laravel.com/config"

	"app/objstore"
)

type Services struct {
	Storage         objstore.Storage
	StorageEndpoint string
	StorageRegion   string
	StorageWebHost  string

	AIPerMinute        int
	AIPerDay           int
	AIDailyTokenBudget int
	AIProviderTimeout  time.Duration
	AIMaxOutputTokens  int
	// AIMaxToolSteps caps tool-calling rounds per reply so a tool loop cannot
	// run forever or spend unbounded tokens.
	AIMaxToolSteps int
}

func New(env *config.Env, app *laravel.App) Services {
	endpoint := env.String("STORAGE_PUBLIC_ENDPOINT", "https://s3.nazxf.my.id")
	region := env.String("STORAGE_REGION", "garage")
	webHost := env.String("STORAGE_WEB_HOST", "files.nazxf.my.id")

	origins := splitOrigins(env.String("STORAGE_CORS_ORIGINS", ""))
	if len(origins) == 0 {
		if appURL := env.String("APP_URL", ""); appURL != "" {
			origins = []string{strings.TrimRight(appURL, "/")}
		}
	}

	return Services{
		AIPerMinute:        env.Int("AGENT_RATE_PER_MINUTE", 10),
		AIPerDay:           env.Int("AGENT_RATE_PER_DAY", 100),
		AIDailyTokenBudget: env.Int("AGENT_DAILY_TOKEN_BUDGET", 100000),
		AIProviderTimeout:  env.Value("AI_PROVIDER_TIMEOUT", 5*time.Minute, time.ParseDuration),
		AIMaxOutputTokens:  env.Int("AI_MAX_OUTPUT_TOKENS", 4096),
		AIMaxToolSteps:     env.Int("AGENT_MAX_TOOL_STEPS", 8),
		StorageWebHost:     webHost,
		Storage: objstore.NewGarage(objstore.Config{
			AdminURL:         env.String("GARAGE_ADMIN_URL", "http://garage:3903"),
			AdminToken:       env.String("GARAGE_ADMIN_TOKEN", ""),
			InternalEndpoint: env.String("STORAGE_INTERNAL_ENDPOINT", "http://garage:3900"),
			PublicEndpoint:   endpoint,
			WebHost:          webHost,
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
