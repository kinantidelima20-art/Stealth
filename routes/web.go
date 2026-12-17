package routes

import (
	"net/http"
	"time"

	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/admin"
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
		})

		route.Middleware(access.Customer{}).Group(func(route *routing.Router) {
			route.Get("/dashboard", customer.Show).Name("dashboard")
			route.Get("/agent", agent.Show).Name("agent")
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
