package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createSitesTable(ctx context.Context) error {
	return schema.Create(ctx, "sites", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("user_id").Constrained().CascadeOnDelete()
		table.String("slug").Unique()
		table.String("bucket_id")
		table.Timestamps()
	})
}
