package access

import (
	"net/url"
	"strings"

	"go.laravel.com/web"

	"app/models"
)

const (
	AdminArea    = "admin"
	CustomerArea = "customer"
)

// Customer middleware allows customers into customer-area routes and sends
// guests to login and admins to their own home.
type Customer struct{}

func (Customer) Handle(r *web.Request, next web.Next) *web.Response {
	user := models.CurrentUser(r)
	if user == nil {
		return web.Redirect("/login")
	}
	if user.IsAdmin() {
		return web.Redirect(user.HomePath())
	}

	return next(r)
}

// Admin middleware allows admins into admin-area routes and sends guests to
// login and customers to their own home.
type Admin struct{}

func (Admin) Handle(r *web.Request, next web.Next) *web.Response {
	user := models.CurrentUser(r)
	if user == nil {
		return web.Redirect("/login")
	}
	if !user.IsAdmin() {
		return web.Redirect(user.HomePath())
	}

	return next(r)
}

// AllowedPath reports whether a post-login redirect to a previously intended
// URL stays inside the user's area.
func AllowedPath(intended string, isAdmin bool) bool {
	parsed, err := url.Parse(intended)
	if err != nil {
		return false
	}

	switch {
	case parsed.Path == "/login" || parsed.Path == "/sign-up":
		return false
	case AreaForPath(parsed.Path) == AdminArea:
		return isAdmin
	case AreaForPath(parsed.Path) == CustomerArea:
		return !isAdmin
	}

	return true
}

// AreaForPath returns the area that owns path, or an empty string when the
// path is outside both protected areas.
func AreaForPath(path string) string {
	switch {
	case path == "/admin" || strings.HasPrefix(path, "/admin/"):
		return AdminArea
	case path == "/dashboard" ||
		path == "/agent" ||
		strings.HasPrefix(path, "/agent/") ||
		path == "/storage" ||
		strings.HasPrefix(path, "/storage/") ||
		path == "/deployments" ||
		strings.HasPrefix(path, "/deployments/"):
		return CustomerArea
	}

	return ""
}
