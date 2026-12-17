package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func uniquifyDeploymentServices(ctx context.Context) error {
	return schema.Alter(ctx, "deployment_services", func(table *schema.Blueprint) {
		table.DropColumn("connection")
		table.DropColumn("status")
		table.Unique("user_id", "name")
	})
}
