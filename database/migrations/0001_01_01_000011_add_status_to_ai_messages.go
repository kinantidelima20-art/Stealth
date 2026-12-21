package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func addStatusToAIMessages(ctx context.Context) error {
	return schema.Alter(ctx, "ai_messages", func(table *schema.Blueprint) {
		table.String("status").Default("done")
		table.Text("error_message").Default("")
	})
}
