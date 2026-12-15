package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createStorageTables(ctx context.Context) error {
	if err := schema.Create(ctx, "storage_buckets", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("user_id").Constrained().CascadeOnDelete()
		table.String("name")
		table.String("bucket").Unique()
		table.String("bucket_id")
		table.Boolean("public").Default(false)
		table.Timestamps()
	}); err != nil {
		return err
	}

	return schema.Create(ctx, "storage_credentials", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("user_id").Unique().Constrained().CascadeOnDelete()
		table.String("access_key")
		table.Timestamps()
	})
}
