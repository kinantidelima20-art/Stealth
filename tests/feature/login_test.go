package feature_test

import (
	"fmt"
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

func TestLoginThrottlesPerEmailAndAddress(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	for range 5 {
		client.From("/login").Post("/login", url.Values{
			"email":    {user.Email},
			"password": {"wrong-password"},
		}).AssertRedirectBackWithErrors("email")
	}

	client.From("/login").Post("/login", url.Values{
		"email":    {user.Email},
		"password": {"password"},
	}).AssertRedirectBackWithErrors("email").AssertGuest()
}

func TestLoginThrottlesSprayedEmailsPerAddress(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	for i := range 20 {
		client.From("/login").Post("/login", url.Values{
			"email":    {fmt.Sprintf("wrong%d@example.com", i)},
			"password": {"wrong-password"},
		}).AssertRedirectBackWithErrors("email")
	}

	client.From("/login").Post("/login", url.Values{
		"email":    {user.Email},
		"password": {"password"},
	}).AssertRedirectBackWithErrors("email").AssertGuest()
}
