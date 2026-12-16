package models

import (
	"context"
	"strconv"
	"time"

	"go.laravel.com/auth"
	"go.laravel.com/mail"
)

const (
	RoleCustomer = "customer"
	RoleAdmin    = "admin"
)

type User struct {
	ID              int64      `json:"id"`
	Name            string     `json:"name"`
	Email           string     `json:"email"`
	Role            string     `json:"role"`
	EmailVerifiedAt *time.Time `json:"email_verified_at"`
	Password        string     `json:"-"`
	RememberToken   *string    `json:"-"`
	CreatedAt       time.Time  `json:"created_at"`
	UpdatedAt       time.Time  `json:"updated_at"`
}

func (u *User) IsAdmin() bool {
	return u != nil && u.Role == RoleAdmin
}

// HomePath is where the user lands after login, based on their role.
func (u *User) HomePath() string {
	if u.IsAdmin() {
		return "/admin"
	}

	return "/dashboard"
}

const inkfolkBaseURL = "https://ink-folk.vercel.app/api/v1"

// AvatarURL is the user's profile image. Users have no uploaded photo yet,
// so it falls back to a generated Inkfolk face seeded by their ID — the
// same face every time, with nothing stored.
func (u *User) AvatarURL() string {
	return inkfolkBaseURL + "/folk/svg?seed=" + u.AuthIdentifier()
}

func (u User) AuthIdentifier() string {
	return strconv.FormatInt(u.ID, 10)
}

func (u User) AuthPassword() string {
	return u.Password
}

func (u User) AuthRememberToken() string {
	if u.RememberToken == nil {
		return ""
	}

	return *u.RememberToken
}

func (u User) MailAddress() mail.Address {
	return mail.Address{Name: u.Name, Email: u.Email}
}

func CurrentUser(ctx context.Context) *User {
	return auth.User[User](ctx)
}

// AdminArea allows only admins into the admin area.
func AdminArea() auth.Ability[User] {
	return func(_ context.Context, user *User) error {
		return auth.Allow(user.IsAdmin())
	}
}
