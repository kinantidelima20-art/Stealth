package feature_test

import (
	"fmt"
	"net/url"
	"testing"

	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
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
		AssertProp("auth.avatarUrl", fmt.Sprintf("https://ink-folk.vercel.app/api/v1/folk/svg?seed=%d", admin.ID)).
		AssertProp("stats.users", 1).
		AssertProp("stats.admins", 1).
		AssertProp("stats.buckets", 0).
		AssertProp("stats.services", 0)
	client.Get("/login").AssertRedirect("/admin")
}

func TestAdminOverviewIncludesRealDailyActivity(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	acting := client.ActingAs(&admin)

	bucket := models.StorageBucket{UserID: admin.ID, Name: "photos", Bucket: "admin-photos", BucketID: "bucket-1"}
	if err := model.Create(acting.Context(), &bucket); err != nil {
		t.Fatal(err)
	}
	service := models.DeploymentService{UserID: admin.ID, Name: "api", Kind: models.DeploymentKindApp}
	if err := model.Create(acting.Context(), &service); err != nil {
		t.Fatal(err)
	}

	acting.Get("/admin").AssertOK().
		AssertInertia("admin/Admin").
		AssertProp("activity.users.59", 1).
		AssertProp("activity.buckets.59", 1).
		AssertProp("activity.services.59", 1)
}

func TestCustomerPageRendersForCustomer(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/dashboard").AssertOK().AssertInertia("customer/Customer").
		AssertProp("auth.name", user.Name).
		AssertProp("auth.role", "customer").
		AssertProp("auth.avatarUrl", fmt.Sprintf("https://ink-folk.vercel.app/api/v1/folk/svg?seed=%d", user.ID)).
		AssertProp("summary.buckets", 0).
		AssertProp("summary.services", 0)
}

func TestCustomerIsRedirectedFromAdminPageToCustomerPage(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/admin").AssertRedirect("/dashboard")
}

func TestAdminIsRedirectedFromCustomerPageToAdminPage(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))

	client.ActingAs(&admin).Get("/dashboard").AssertRedirect("/admin")
}

func TestGuestIntendedAdminPageIsNotHonouredForCustomerLogin(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.Get("/admin").AssertRedirect("/login")

	client.Post("/login", url.Values{
		"email":    {user.Email},
		"password": {"password"},
	}).AssertRedirect("/dashboard").AssertAuthenticatedAs(&user)
}

func TestGuestIntendedCustomerPageIsHonouredForCustomerLogin(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.Get("/storage").AssertRedirect("/login")

	client.Post("/login", url.Values{
		"email":    {user.Email},
		"password": {"password"},
	}).AssertRedirect("/storage").AssertAuthenticatedAs(&user)
}

func TestGuestIntendedCustomerPageIsNotHonouredForAdminLogin(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))

	client.Get("/storage").AssertRedirect("/login")

	client.Post("/login", url.Values{
		"email":    {admin.Email},
		"password": {"password"},
	}).AssertRedirect("/admin").AssertAuthenticatedAs(&admin)
}

func TestGuestIntendedAgentThreadIsHonouredForCustomerLogin(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.Get("/agent/chat/01a291ca-515d-7e38-bc6d-50aeb2edb111").AssertRedirect("/login")

	client.Post("/login", url.Values{
		"email":    {user.Email},
		"password": {"password"},
	}).AssertRedirect("/agent/chat/01a291ca-515d-7e38-bc6d-50aeb2edb111").AssertAuthenticatedAs(&user)
}

func TestGuestIntendedAgentThreadIsNotHonouredForAdminLogin(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))

	client.Get("/agent/chat/01a291ca-515d-7e38-bc6d-50aeb2edb111").AssertRedirect("/login")

	client.Post("/login", url.Values{
		"email":    {admin.Email},
		"password": {"password"},
	}).AssertRedirect("/admin").AssertAuthenticatedAs(&admin)
}

func TestGuestIsRedirectedFromCustomerPageToLogin(t *testing.T) {
	client := tests.New(t)

	client.Get("/dashboard").AssertRedirect("/login")
}

func TestUsersCanLogOut(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Post("/logout", url.Values{}).AssertRedirect("/login").AssertGuest()
}
