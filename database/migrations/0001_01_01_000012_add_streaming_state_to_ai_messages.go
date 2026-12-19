package migrations

import (
	"context"

	"go.laravel.com/db"
	"go.laravel.com/schema"
)

func addStreamingStateToAIMessages(ctx context.Context) error {
	if err := schema.Alter(ctx, "ai_messages", func(table *schema.Blueprint) {
		table.String("run_id").Default("")
		table.TimestampTZ("lease_expires_at").Nullable()
		table.Boolean("cancel_requested").Default(false)
	}); err != nil {
		return err
	}

	// One active stream per thread, enforced by the database so concurrent
	// sends cannot both start a reply.
	_, err := db.Exec(ctx, "CREATE UNIQUE INDEX IF NOT EXISTS ai_messages_streaming_thread_unique ON ai_messages (thread_id) WHERE status = 'streaming'")
	return err
}
