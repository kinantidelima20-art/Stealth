package migrations

import (
	"context"

	"go.laravel.com/db"
	"go.laravel.com/schema"
)

func addPublicIDToAIThreads(ctx context.Context) error {
	if err := schema.Alter(ctx, "ai_threads", func(table *schema.Blueprint) {
		table.String("public_id").Default("")
	}); err != nil {
		return err
	}

	if _, err := db.Exec(ctx, "UPDATE ai_threads SET public_id = gen_random_uuid()::text WHERE public_id = ''"); err != nil {
		return err
	}
	_, err := db.Exec(ctx, "CREATE UNIQUE INDEX IF NOT EXISTS ai_threads_public_id_unique ON ai_threads (public_id)")
	return err
}
