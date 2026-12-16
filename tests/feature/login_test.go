package feature_test

import (
	"net/url"
	"testing"

	"app/database/factories"
	"app/tests"
)

func TestTheLoginPageRenders(t *testing.T) {
	client := tests.New(t)

	client.Get("/login").AssertOK().AssertInertia("auth/Login")
}

func TestUsersCanLogIn(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.Post("/login", url.Values{
		"email":    {user.Email},
		"password": {"password"},
		"remember": {"true"},
	}).AssertRedirect("/dashboard").AssertAuthenticatedAs(&user).AssertCookiePresent("remember_web")

	client.Get("/login").AssertRedirect("/dashboard")
}

func TestLoginFailsWithWrongPassword(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.From("/login").Post("/login", url.Values{
		"email":    {user.Email},
		"password": {"wrong-password"},
	}).AssertRedirectBackWithErrors("email").AssertGuest()
}
