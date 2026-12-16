package feature_test

import (
	"testing"

	"app/database/factories"
	"app/tests"
)

func TestAdminCanListUsers(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	customer := client.Create(factories.User)

	client.ActingAs(&admin).Get("/admin/users").AssertOK().AssertInertia("admin/Users").
		AssertProp("users.0.email", admin.Email).
		AssertProp("users.0.role", "admin").
		AssertProp("users.1.email", customer.Email).
		AssertProp("users.1.role", "customer")
}

func TestCustomerIsRedirectedFromUsersPageToCustomerPage(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/admin/users").AssertRedirect("/dashboard")
}

func TestGuestIsRedirectedFromUsersPageToLogin(t *testing.T) {
	client := tests.New(t)

	client.Get("/admin/users").AssertRedirect("/login")
}
