package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createAITables(ctx context.Context) error {
	if err := schema.Create(ctx, "ai_providers", func(table *schema.Blueprint) {
		table.ID()
		table.String("name")
		table.String("type")
		table.String("base_url")
		table.Text("api_key")
		table.String("key_hint")
		table.Boolean("active").Default(true)
		table.Timestamps()
	}); err != nil {
		return err
	}

	return schema.Create(ctx, "ai_models", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("provider_id").References("ai_providers").CascadeOnDelete()
		table.String("model_id")
		table.String("display_name")
		table.Boolean("enabled").Default(false)
		table.Boolean("is_default").Default(false)
		table.Boolean("manual").Default(false)
		table.Timestamps()

		table.Unique("provider_id", "model_id")
		table.Index("provider_id")
	})
}
