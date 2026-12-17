package customer

import (
	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/models"
	"app/services"
	deploymentmodule "app/services/deployments"
	storagemodule "app/services/storage"
)

type summary struct {
	Buckets    int   `json:"buckets"`
	Services   int   `json:"services"`
	UsageBytes int64 `json:"usageBytes"`
	QuotaBytes int64 `json:"quotaBytes"`
}

func Show(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	storage, err := storagemodule.New(services.From(r).Storage).Overview(r, user.ID)
	if err != nil {
		return web.Fail(err)
	}
	servicesList, err := deploymentmodule.New().Services(r, user.ID)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("customer/Customer", inertia.Props{
		"summary": summary{
			Buckets:    len(storage.Buckets),
			Services:   len(servicesList),
			UsageBytes: storage.UsageBytes,
			QuotaBytes: storage.QuotaBytes,
		},
	})
}
