package ai

import (
	"context"
	"time"

	"go.laravel.com/db"
)

// TokensUsedToday sums the tokens recorded on messages across all of a user's
// threads since the start of the current UTC day.
func TokensUsedToday(ctx context.Context, userID int64) (int64, error) {
	start := time.Now().UTC().Truncate(24 * time.Hour)
	return db.Table("ai_messages").
		Join("ai_threads", "ai_threads.id", "=", "ai_messages.thread_id").
		WhereEq("ai_threads.user_id", userID).
		Where("ai_messages.created_at", ">=", start).
		Sum[int64](ctx, "ai_messages.total_tokens")
}
