package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createAgentTables(ctx context.Context) error {
	if err := schema.Create(ctx, "ai_threads", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("user_id").Constrained().CascadeOnDelete()
		table.String("title")
		table.BigInteger("model_id").Default(0)
		table.Timestamps()

		table.Index("user_id")
	}); err != nil {
		return err
	}

	if err := schema.Create(ctx, "ai_messages", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("thread_id").References("ai_threads").CascadeOnDelete()
		table.String("role")
		table.Text("content")
		table.Text("raw_content")
		table.String("model_name")
		table.Integer("prompt_tokens").Default(0)
		table.Integer("completion_tokens").Default(0)
		table.Integer("total_tokens").Default(0)
		table.Timestamps()

		table.Index("thread_id")
	}); err != nil {
		return err
	}

	return schema.Create(ctx, "ai_artifacts", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("thread_id").References("ai_threads").CascadeOnDelete()
		table.ForeignID("message_id").References("ai_messages").CascadeOnDelete()
		table.String("kind")
		table.String("title")
		table.Text("content")
		table.Timestamps()

		table.Index("thread_id")
	})
}
