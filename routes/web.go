package routes

import (
	"net/http"
	"time"

	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/admin"
	adminai "app/handlers/admin/ai"
	adminusers "app/handlers/admin/users"
	"app/handlers/customer"
	"app/handlers/customer/agent"
	"app/handlers/customer/deployments"
	"app/handlers/customer/storage"
	"app/handlers/passwords"
	"app/handlers/sessions"
	"app/handlers/signups"
	"app/handlers/welcome"
	"app/middleware/access"
	"app/models"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", welcome.Show)

	// GET /login stays outside RedirectIfAuthenticated: its redirect target
	// depends on the signed-in user's role, which the middleware cannot know.
	route.Get("/login", sessions.Create).Name("login")
	route.Get("/sign-up", signups.Create).Name("signup")

	route.Middleware(auth.RedirectIfAuthenticated{}).Group(func(route *routing.Router) {
		route.Post("/login", sessions.Store)
		route.Post("/sign-up", signups.Store)
		route.Get("/forgot-password", passwords.ShowForgotPassword)
		route.Post("/forgot-password", passwords.SendResetLink)
		route.Get("/reset-password/{token}", passwords.ShowResetPassword).Name("password.reset")
		route.Post("/reset-password", passwords.ResetPassword)
	})

	route.Middleware(auth.Authenticate{}).Group(func(route *routing.Router) {
		route.Post("/logout", sessions.Destroy).Name("logout")

		route.Middleware(access.Admin{}).Group(func(route *routing.Router) {
			route.Get("/admin", admin.Show).Name("admin")
			route.Get("/admin/users", adminusers.Show).Name("admin.users")
			route.Get("/admin/ai", adminai.Show).Name("admin.ai")
			route.Post("/admin/ai/providers", adminai.StoreProvider)
			route.Post("/admin/ai/providers/{id}", adminai.UpdateProvider)
			route.Post("/admin/ai/providers/{id}/toggle-active", adminai.ToggleProvider)
			route.Post("/admin/ai/providers/{id}/test", adminai.TestProvider)
			route.Post("/admin/ai/providers/{id}/refresh", adminai.RefreshProvider)
			route.Post("/admin/ai/providers/{id}/delete", adminai.DestroyProvider)
			route.Post("/admin/ai/models", adminai.StoreModel)
			route.Post("/admin/ai/models/{id}/display-name", adminai.UpdateModelDisplayName)
			route.Post("/admin/ai/models/{id}/thinking", adminai.UpdateModelThinking)
			route.Post("/admin/ai/models/{id}/toggle-enabled", adminai.ToggleModel)
			route.Post("/admin/ai/models/{id}/default", adminai.SetDefaultModel)
			route.Post("/admin/ai/models/{id}/delete", adminai.DestroyModel)
		})

		route.Middleware(access.Customer{}).Group(func(route *routing.Router) {
			route.Get("/dashboard", customer.Show).Name("dashboard")
			route.Get("/agent", agent.Show).Name("agent")
			route.Get("/agent/chat/{id}", agent.Show)
			route.Get("/agent/threads", agent.Threads)
			route.Post("/agent/messages", agent.SendMessage).Limits(web.Limits{Body: 12 << 20})
			route.Post("/agent/messages/{id}/edit", agent.EditMessage)
			route.Post("/agent/threads/{id}/regenerate", agent.RegenerateMessage)
			route.Get("/agent/threads/{id}/messages", agent.Messages)
			route.Get("/agent/threads/{id}/stream", agent.StreamThread)
			route.Post("/agent/threads/{id}/stop", agent.StopThread)
			route.Post("/agent/threads/{id}/delete", agent.DestroyThread)
			route.Get("/agent/artifacts/{id}/download", agent.DownloadArtifact)
			route.Get("/storage", storage.Index).Name("storage")
			route.Get("/deployments", deployments.Index).Name("deployments")
			route.Post("/deployments/services", deployments.Store)
			route.Post("/deployments/services/{id}/move", deployments.Move)
			route.Post("/deployments/services/{id}/delete", deployments.Destroy)
			route.Post("/storage/buckets", storage.StoreBucket)
			route.Post("/storage/buckets/{bucket}/toggle-public", storage.TogglePublic)
			route.Post("/storage/buckets/{bucket}/delete", storage.DestroyBucket)
			route.Get("/storage/{bucket}", storage.Show).Name("storage.show")
			route.Post("/storage/{bucket}/uploads", storage.Upload).Limits(web.Limits{Uploads: models.StorageMaxFileBytes + 1<<20}).Timeout(10 * time.Minute)
			route.Post("/storage/{bucket}/downloads", storage.DownloadURL)
			route.Post("/storage/{bucket}/delete-object", storage.DeleteObject)
			route.Post("/storage/credentials/rotate", storage.RotateCredential)
			route.Post("/storage/credentials/revoke", storage.RevokeCredential)
		})
	})

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
