package users

import (
	"time"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
	"app/services"
)

const pageSize = 25

type userRow struct {
	ID              int64      `json:"id"`
	Name            string     `json:"name"`
	Email           string     `json:"email"`
	Role            string     `json:"role"`
	EmailVerifiedAt *time.Time `json:"email_verified_at"`
	CreatedAt       time.Time  `json:"created_at"`
	StorageBytes    int64      `json:"storage_bytes"`
}

type pageInfo struct {
	CurrentPage int    `json:"current_page"`
	LastPage    int    `json:"last_page"`
	Total       int    `json:"total"`
	PrevPageURL string `json:"prev_page_url"`
	NextPageURL string `json:"next_page_url"`
}

func Show(r *web.Request) *web.Response {
	paginator, err := model.Query[models.User]().OrderBy("id").Paginate(r, r.Page(pageSize))
	if err != nil {
		return web.Fail(err)
	}

	list := paginator.Items()
	usages := storageUsages(r, list)

	rows := make([]userRow, 0, len(list))
	for _, member := range list {
		rows = append(rows, userRow{
			ID:              member.ID,
			Name:            member.Name,
			Email:           member.Email,
			Role:            member.Role,
			EmailVerifiedAt: member.EmailVerifiedAt,
			CreatedAt:       member.CreatedAt,
			StorageBytes:    usages[member.ID],
		})
	}

	return inertia.Render("admin/Users", inertia.Props{
		"users": rows,
		"pagination": pageInfo{
			CurrentPage: paginator.CurrentPage(),
			LastPage:    paginator.LastPage(),
			Total:       paginator.Total(),
			PrevPageURL: paginator.PreviousPageURL(),
			NextPageURL: paginator.NextPageURL(),
		},
	})
}

// storageUsages totals each listed user's stored bytes with one bucket query
// and one object-store usage call. It is best effort: Garage being unreachable
// shows as zero rather than breaking the user list.
func storageUsages(r *web.Request, list []models.User) map[int64]int64 {
	totals := make(map[int64]int64, len(list))
	if len(list) == 0 {
		return totals
	}

	ids := make([]int64, len(list))
	for i, member := range list {
		ids[i] = member.ID
	}

	buckets, err := model.Query[models.StorageBucket]().WhereIn("user_id", ids).Get(r)
	if err != nil || len(buckets) == 0 {
		return totals
	}

	names := make([]string, len(buckets))
	owners := make(map[string]int64, len(buckets))
	for i, bucket := range buckets {
		names[i] = bucket.Bucket
		owners[bucket.Bucket] = bucket.UserID
	}

	usages, err := services.From(r).Storage.Usages(r, names)
	if err != nil {
		return totals
	}
	for bucket, usage := range usages {
		totals[owners[bucket]] += usage
	}

	return totals
}
