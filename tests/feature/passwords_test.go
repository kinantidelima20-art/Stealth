package feature_test

import (
	"fmt"
	"net/url"
	"strings"
	"testing"

	"go.laravel.com/auth"
	"go.laravel.com/mailtest"

	"app/database/factories"
	"app/tests"
)

func TestTheForgotPasswordPageRenders(t *testing.T) {
	client := tests.New(t)

	client.Get("/forgot-password").AssertOK().AssertInertia("auth/ForgotPassword")
}

func TestUsersCanResetTheirPassword(t *testing.T) {
	client := tests.New(t)
	emails := mailtest.New(client)
	user := client.Create(factories.User)

	client.From("/forgot-password").Post("/forgot-password", url.Values{"email": {user.Email}}).
		AssertRedirectBack().
		AssertFlash("status", "If that email has an account, we've sent it a reset link.")

	sent := emails.Queued[auth.ResetPasswordEmail]()
	link, _ := url.Parse(sent[0].Mailable.URL)
	token := strings.TrimPrefix(link.Path, "/reset-password/")

	client.Get("/reset-password/" + token + "?email=" + url.QueryEscape(user.Email)).
		AssertOK().AssertInertia("auth/ResetPassword")

	client.Post("/reset-password", url.Values{
		"token":                 {token},
		"email":                 {user.Email},
		"password":              {"new-password"},
		"password_confirmation": {"new-password"},
	}).AssertRedirect("/login").AssertGuest()

	client.Post("/login", url.Values{
		"email":    {user.Email},
		"password": {"new-password"},
	}).AssertRedirect("/dashboard").AssertAuthenticatedAs(&user)
}

func TestAnExpiredResetLinkShowsTheForgotPasswordPage(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.Get("/reset-password/invalid-token?email=" + url.QueryEscape(user.Email)).
		AssertOK().AssertInertia("auth/ForgotPassword")
}

func TestForgotPasswordThrottlesPerEmail(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	for range 3 {
		client.From("/forgot-password").Post("/forgot-password", url.Values{"email": {user.Email}}).
			AssertRedirectBack()
	}

	client.From("/forgot-password").Post("/forgot-password", url.Values{"email": {user.Email}}).
		AssertRedirectBackWithErrors("email")
}

func TestForgotPasswordThrottlesPerAddress(t *testing.T) {
	client := tests.New(t)

	for i := range 5 {
		client.From("/forgot-password").Post("/forgot-password", url.Values{
			"email": {fmt.Sprintf("user%d@example.com", i)},
		}).AssertRedirectBack()
	}

	client.From("/forgot-password").Post("/forgot-password", url.Values{
		"email": {"blocked@example.com"},
	}).AssertRedirectBackWithErrors("email")
}
