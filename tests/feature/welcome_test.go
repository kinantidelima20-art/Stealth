package feature_test

import (
	"testing"

	laravel "go.laravel.com"

	"app/database/factories"
	"app/tests"
)

func TestTheWelcomePageRenders(t *testing.T) {
	client := tests.New(t)

	client.Get("/").AssertOK().AssertInertia("Welcome").AssertProp("laravelVersion", laravel.Version)
}

func TestSignedInCustomerIsRedirectedFromWelcomeToCustomerPage(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/").AssertRedirect("/dashboard")
}

func TestSignedInAdminIsRedirectedFromWelcomeToAdminPage(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))

	client.ActingAs(&admin).Get("/").AssertRedirect("/admin")
}
