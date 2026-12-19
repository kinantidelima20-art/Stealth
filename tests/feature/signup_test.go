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

func signupForm(name, email, password string) url.Values {
	return url.Values{
		"name":                  {name},
		"email":                 {email},
		"password":              {password},
		"password_confirmation": {password},
	}
}

func TestSignUpPageRenders(t *testing.T) {
	client := tests.New(t)

	client.Get("/sign-up").AssertOK().AssertInertia("auth/SignUp")
}

func TestUsersCanSignUp(t *testing.T) {
	client := tests.New(t)

	client.Post("/sign-up", signupForm("New Person", "New@Example.com", "password123")).
		AssertRedirect("/dashboard").AssertAuthenticated()

	user, err := model.Query[models.User]().WhereEq("email", "new@example.com").First(client.Context())
	if err != nil {
		t.Fatal(err)
	}
	if user.Role != models.RoleCustomer {
		t.Fatalf("expected a customer account, got role %q", user.Role)
	}
	if user.Password == "password123" {
		t.Fatal("expected the password to be stored hashed")
	}
}

func TestSignUpRejectsDuplicateEmail(t *testing.T) {
	client := tests.New(t)
	existing := client.Create(factories.User)

	client.From("/sign-up").Post("/sign-up", signupForm("Copy Cat", existing.Email, "password123")).
		AssertRedirectBackWithErrors("email").AssertGuest()
}

func TestSignUpRejectsShortPassword(t *testing.T) {
	client := tests.New(t)

	client.From("/sign-up").Post("/sign-up", signupForm("Short Pass", "short@example.com", "short")).
		AssertRedirectBackWithErrors("password").AssertGuest()
}

func TestSignedInUserIsRedirectedFromSignUp(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/sign-up").AssertRedirect("/dashboard")
}

func TestSignUpThrottlesPerAddress(t *testing.T) {
	client := tests.New(t)

	for i := range 5 {
		client.From("/sign-up").Post("/sign-up", signupForm(
			fmt.Sprintf("Person %d", i),
			fmt.Sprintf("person%d@example.com", i),
			"password123",
		)).AssertRedirect("/dashboard").AssertAuthenticated()
		client.Post("/logout", url.Values{}).AssertRedirect("/login")
	}

	client.From("/sign-up").Post("/sign-up", signupForm(
		"Blocked Person",
		"blocked@example.com",
		"password123",
	)).AssertRedirectBackWithErrors("email").AssertGuest()
}
