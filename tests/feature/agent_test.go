package feature_test

import (
	"testing"

	"app/database/factories"
	"app/tests"
)

func TestAgentPageRendersForCustomer(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/customer/agent").AssertOK().
		AssertInertia("customer/Agent")
}

func TestGuestIsRedirectedFromAgentPageToLogin(t *testing.T) {
	client := tests.New(t)

	client.Get("/customer/agent").AssertRedirect("/login")
}

func TestAdminIsRedirectedFromAgentPageToAdminPage(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))

	client.ActingAs(&admin).Get("/customer/agent").AssertRedirect("/admin")
}
