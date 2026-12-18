package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func addThinkingToAIMessages(ctx context.Context) error {
	return schema.Alter(ctx, "ai_messages", func(table *schema.Blueprint) {
		table.Text("thinking").Default("")
	})
}
