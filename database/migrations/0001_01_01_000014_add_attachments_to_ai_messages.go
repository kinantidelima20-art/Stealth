package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func addAttachmentsToAIMessages(ctx context.Context) error {
	return schema.Alter(ctx, "ai_messages", func(table *schema.Blueprint) {
		table.Text("attachments").Default("")
	})
}
