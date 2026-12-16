package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createDeploymentServicesTable(ctx context.Context) error {
	return schema.Create(ctx, "deployment_services", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("user_id").Constrained().CascadeOnDelete()
		table.String("name")
		table.String("kind")
		table.Integer("x").Default(0)
		table.Integer("y").Default(0)
		table.String("status").Default("draft")
		table.String("connection")
		table.Timestamps()

		table.Index("user_id")
	})
}
