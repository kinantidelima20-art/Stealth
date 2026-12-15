package users

import (
	"time"

	"go.laravel.com/auth"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
	"app/services"
)

type userRow struct {
	ID              int64      `json:"id"`
	Name            string     `json:"name"`
	Email           string     `json:"email"`
	Role            string     `json:"role"`
	EmailVerifiedAt *time.Time `json:"email_verified_at"`
	CreatedAt       time.Time  `json:"created_at"`
	StorageBytes    int64      `json:"storage_bytes"`
}

func Show(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	if err := auth.Authorize(r, models.AdminArea()); err != nil {
		return web.Redirect(user.HomePath())
	}

	list, err := model.Query[models.User]().OrderBy("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	rows := make([]userRow, 0, len(list))
	for _, member := range list {
		rows = append(rows, userRow{
			ID:              member.ID,
			Name:            member.Name,
			Email:           member.Email,
			Role:            member.Role,
			EmailVerifiedAt: member.EmailVerifiedAt,
			CreatedAt:       member.CreatedAt,
			StorageBytes:    storageUsage(r, member.ID),
		})
	}

	return inertia.Render("admin/Users", inertia.Props{"users": rows})
}

// storageUsage totals a user's stored bytes for the admin overview. It is
// best effort: Garage being unreachable shows as zero rather than breaking
// the user list.
func storageUsage(r *web.Request, userID int64) int64 {
	buckets, err := model.Query[models.StorageBucket]().WhereEq("user_id", userID).Get(r)
	if err != nil {
		return 0
	}

	var total int64
	for _, bucket := range buckets {
		usage, err := services.From(r).Storage.Usage(r, bucket.Bucket)
		if err == nil {
			total += usage
		}
	}

	return total
}
