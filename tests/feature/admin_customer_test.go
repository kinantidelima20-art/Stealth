package feature_test

import (
	"fmt"
	"net/url"
	"testing"

	"app/database/factories"
	"app/tests"
)

func TestAdminLoginRedirectsToAdminPage(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))

	client.Post("/login", url.Values{
		"email":    {admin.Email},
		"password": {"password"},
	}).AssertRedirect("/admin").AssertAuthenticatedAs(&admin)

	client.Get("/admin").AssertOK().AssertInertia("admin/Admin").
		AssertProp("auth.name", admin.Name).
		AssertProp("auth.role", "admin").
		AssertProp("auth.avatarUrl", fmt.Sprintf("https://ink-folk.vercel.app/api/v1/folk/svg?seed=%d", admin.ID))
	client.Get("/login").AssertRedirect("/admin")
}

func TestCustomerPageRendersForCustomer(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/customer").AssertOK().AssertInertia("customer/Customer").
		AssertProp("auth.name", user.Name).
		AssertProp("auth.role", "customer").
		AssertProp("auth.avatarUrl", fmt.Sprintf("https://ink-folk.vercel.app/api/v1/folk/svg?seed=%d", user.ID))
}

func TestCustomerIsRedirectedFromAdminPageToCustomerPage(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/admin").AssertRedirect("/customer")
}

func TestAdminIsRedirectedFromCustomerPageToAdminPage(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))

	client.ActingAs(&admin).Get("/customer").AssertRedirect("/admin")
}

func TestGuestIntendedAdminPageIsNotHonouredForCustomerLogin(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.Get("/admin").AssertRedirect("/login")

	client.Post("/login", url.Values{
		"email":    {user.Email},
		"password": {"password"},
	}).AssertRedirect("/customer").AssertAuthenticatedAs(&user)
}

func TestGuestIsRedirectedFromCustomerPageToLogin(t *testing.T) {
	client := tests.New(t)

	client.Get("/customer").AssertRedirect("/login")
}

func TestUsersCanLogOut(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Post("/logout", url.Values{}).AssertRedirect("/").AssertGuest()
}
