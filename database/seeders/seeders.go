package seeders

import (
	"context"
	"os"
	"strings"

	laravel "go.laravel.com"
	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
)

var All = []laravel.Seeder{
	{Name: "database", Run: database, WithoutEvents: true},
}

func database(ctx context.Context) error {
	if _, err := findUser(ctx, "test@example.com"); db.IsNotFound(err) {
		if _, err := factories.User.Create(ctx, func(user *models.User) {
			user.Name = "Test User"
			user.Email = "test@example.com"
		}); err != nil {
			return err
		}
	} else if err != nil {
		return err
	}

	if err := seedAccount(ctx, "ADMIN_EMAIL", "ADMIN_PASSWORD", "ADMIN_NAME", "Admin", models.RoleAdmin); err != nil {
		return err
	}

	return seedAccount(ctx, "CUSTOMER_EMAIL", "CUSTOMER_PASSWORD", "CUSTOMER_NAME", "Customer", models.RoleCustomer)
}

func findUser(ctx context.Context, email string) (models.User, error) {
	return model.Query[models.User]().WhereEq("email", email).First(ctx)
}

// seedAccount creates the user for the given env credentials with the given
// role. An existing account with that email only gets its role corrected;
// its password is never reset by seeding.
func seedAccount(ctx context.Context, emailEnv, passwordEnv, nameEnv, defaultName, role string) error {
	email := strings.ToLower(strings.TrimSpace(os.Getenv(emailEnv)))
	password := os.Getenv(passwordEnv)
	if email == "" || password == "" {
		return nil
	}

	existing, err := findUser(ctx, email)
	if err == nil {
		if existing.Role == role {
			return nil
		}

		return model.Update(ctx, &existing, db.Values{"role": role})
	}
	if !db.IsNotFound(err) {
		return err
	}

	hashed, err := hash.Make(ctx, password)
	if err != nil {
		return err
	}

	name := os.Getenv(nameEnv)
	if name == "" {
		name = defaultName
	}

	_, err = factories.User.Create(ctx, func(user *models.User) {
		user.Name = name
		user.Email = email
		user.Role = role
		user.Password = hashed
	})

	return err
}
