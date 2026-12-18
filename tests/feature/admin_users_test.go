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

func TestAdminUsersArePaginated(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	for range 26 {
		client.Create(factories.User)
	}

	client.ActingAs(&admin).Get("/admin/users").AssertOK().
		AssertProp("pagination.current_page", 1).
		AssertProp("pagination.last_page", 2).
		AssertProp("pagination.total", 27).
		AssertProp("users.0.email", admin.Email)

	page := client.ActingAs(&admin).Get("/admin/users").AssertOK().
		Prop[[]map[string]any]("users")
	if len(page) != 25 {
		t.Fatalf("expected 25 users on the first page, got %d", len(page))
	}

	client.ActingAs(&admin).Get("/admin/users?page=2").AssertOK().
		AssertProp("pagination.current_page", 2)
	second := client.ActingAs(&admin).Get("/admin/users?page=2").AssertOK().
		Prop[[]map[string]any]("users")
	if len(second) != 2 {
		t.Fatalf("expected 2 users on the second page, got %d", len(second))
	}
}
