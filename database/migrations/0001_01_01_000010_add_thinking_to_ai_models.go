package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func addThinkingToAIModels(ctx context.Context) error {
	return schema.Alter(ctx, "ai_models", func(table *schema.Blueprint) {
		table.String("thinking").Default("default")
	})
}
