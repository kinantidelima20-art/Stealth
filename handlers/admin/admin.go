package admin

import (
	"time"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

const activityDays = 60

type stats struct {
	Users    int `json:"users"`
	Admins   int `json:"admins"`
	Buckets  int `json:"buckets"`
	Services int `json:"services"`
}

type activity struct {
	EndDate  string `json:"end_date"`
	Users    []int  `json:"users"`
	Buckets  []int  `json:"buckets"`
	Services []int  `json:"services"`
}

func Show(r *web.Request) *web.Response {
	users, err := model.Query[models.User]().Count(r)
	if err != nil {
		return web.Fail(err)
	}
	admins, err := model.Query[models.User]().WhereEq("role", models.RoleAdmin).Count(r)
	if err != nil {
		return web.Fail(err)
	}
	buckets, err := model.Query[models.StorageBucket]().Count(r)
	if err != nil {
		return web.Fail(err)
	}
	services, err := model.Query[models.DeploymentService]().Count(r)
	if err != nil {
		return web.Fail(err)
	}

	activity, err := loadActivity(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("admin/Admin", inertia.Props{
		"stats": stats{
			Users:    users,
			Admins:   admins,
			Buckets:  buckets,
			Services: services,
		},
		"activity": activity,
	})
}

func loadActivity(r *web.Request) (activity, error) {
	now := time.Now().UTC()
	today := time.Date(now.Year(), now.Month(), now.Day(), 0, 0, 0, 0, time.UTC)
	start := today.AddDate(0, 0, -(activityDays - 1))
	days := make([]time.Time, activityDays)
	for i := range days {
		days[i] = start.AddDate(0, 0, i)
	}

	users, err := model.Query[models.User]().Where("created_at", ">=", start).Get(r)
	if err != nil {
		return activity{}, err
	}
	buckets, err := model.Query[models.StorageBucket]().Where("created_at", ">=", start).Get(r)
	if err != nil {
		return activity{}, err
	}
	services, err := model.Query[models.DeploymentService]().Where("created_at", ">=", start).Get(r)
	if err != nil {
		return activity{}, err
	}

	userTimes := make([]time.Time, len(users))
	for i, user := range users {
		userTimes[i] = user.CreatedAt
	}
	bucketTimes := make([]time.Time, len(buckets))
	for i, bucket := range buckets {
		bucketTimes[i] = bucket.CreatedAt
	}
	serviceTimes := make([]time.Time, len(services))
	for i, service := range services {
		serviceTimes[i] = service.CreatedAt
	}

	return activity{
		EndDate:  today.Format("2006-01-02"),
		Users:    countsByDay(userTimes, days),
		Buckets:  countsByDay(bucketTimes, days),
		Services: countsByDay(serviceTimes, days),
	}, nil
}

func countsByDay(times, days []time.Time) []int {
	index := make(map[string]int, len(days))
	for i, day := range days {
		index[day.Format("2006-01-02")] = i
	}
	counts := make([]int, len(days))
	for _, ts := range times {
		if i, ok := index[ts.UTC().Format("2006-01-02")]; ok {
			counts[i]++
		}
	}
	return counts
}
