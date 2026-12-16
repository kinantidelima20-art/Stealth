package routes

import (
	"net/http"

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
		route.Get("/admin", admin.Show).Name("admin")
		route.Get("/admin/users", adminusers.Show).Name("admin.users")
		route.Get("/customer", customer.Show).Name("dashboard")
		route.Get("/customer/agent", agent.Show).Name("customer.agent")
		route.Get("/customer/storage", storage.Index).Name("customer.storage")
		route.Get("/customer/deployments", deployments.Index).Name("customer.deployments")
		route.Post("/customer/deployments/services", deployments.Store)
		route.Post("/customer/deployments/services/{id}/move", deployments.Move)
		route.Post("/customer/deployments/services/{id}/delete", deployments.Destroy)
		route.Post("/customer/deployments/deploy", deployments.Deploy)
		route.Post("/customer/storage/buckets", storage.StoreBucket)
		route.Post("/customer/storage/buckets/{bucket}/toggle-public", storage.TogglePublic)
		route.Post("/customer/storage/buckets/{bucket}/delete", storage.DestroyBucket)
		route.Get("/customer/storage/{bucket}", storage.Show).Name("customer.storage.show")
		route.Post("/customer/storage/{bucket}/uploads", storage.UploadURL)
		route.Post("/customer/storage/{bucket}/downloads", storage.DownloadURL)
		route.Post("/customer/storage/{bucket}/delete-object", storage.DeleteObject)
		route.Post("/customer/storage/credentials/rotate", storage.RotateCredential)
		route.Post("/customer/storage/credentials/revoke", storage.RevokeCredential)
	})

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
