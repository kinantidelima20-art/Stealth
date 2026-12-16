package sessions

import (
	"errors"
	"net/url"
	"strings"

	"go.laravel.com/auth"
	"go.laravel.com/inertia"
	"go.laravel.com/rate"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type Login struct {
	Email    string `json:"email" transform:"lowercase"`
	Password string `json:"password"`
	Remember bool   `json:"remember"`
}

func (f *Login) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Email, rule.Required, rule.Email),
		rule.Field(&f.Password, rule.Required),
	)
}

func Create(r *web.Request) *web.Response {
	if user := models.CurrentUser(r); user != nil {
		return web.Redirect(user.HomePath())
	}

	return inertia.Render("auth/Login", inertia.Props{})
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[Login]()
	if err != nil {
		return web.Fail(err)
	}

	limit := rate.PerMinute(5)
	key := "login:" + strings.ToLower(form.Email) + "|" + r.IP()

	if _, err := rate.Check(r, key, limit); err != nil {
		if tooMany, ok := errors.AsType[*rate.TooManyAttemptsError](err); ok {
			return web.Fail(tooMany.On("email", "Too many login attempts. Please try again later."))
		}

		return web.Fail(err)
	}

	user, err := auth.Validate[models.User](r, form.Email, form.Password)
	if err != nil {
		return web.Fail(err)
	}
	if user == nil {
		_ = rate.Hit(r, key, limit)

		return web.Invalid("email", "These credentials do not match our records.")
	}

	if err := auth.Login(r, user, form.Remember); err != nil {
		return web.Fail(err)
	}

	_ = rate.Clear(r, key)

	if intended, ok := r.Session().Pull[string]("url.intended"); ok && intendedAllowed(intended, user.IsAdmin()) {
		return web.Redirect(intended)
	}

	return web.Redirect(user.HomePath())
}

func Destroy(r *web.Request) *web.Response {
	if err := auth.Logout(r); err != nil {
		return web.Fail(err)
	}

	inertia.ClearHistory(r)

	return web.Redirect("/")
}

// intendedAllowed reports whether a post-login redirect to a previously
// intended URL stays inside the role's own area.
func intendedAllowed(intended string, isAdmin bool) bool {
	parsed, err := url.Parse(intended)
	if err != nil {
		return false
	}

	switch {
	case parsed.Path == "/login" || parsed.Path == "/sign-up":
		return false
	case parsed.Path == "/admin" || strings.HasPrefix(parsed.Path, "/admin/"):
		return isAdmin
	case parsed.Path == "/dashboard" ||
		parsed.Path == "/agent" ||
		parsed.Path == "/storage" ||
		strings.HasPrefix(parsed.Path, "/storage/") ||
		parsed.Path == "/deployments" ||
		strings.HasPrefix(parsed.Path, "/deployments/"):
		return !isAdmin
	}

	return true
}
