package agent

import (
	"context"
	"time"

	"go.laravel.com/db"

	"app/models"
)

// Terminalize flips a streaming assistant message to its terminal state in
// one conditional update and returns the affected row count. The WHERE
// clause guards against racing a still-live worker: only the caller whose
// update matches a message still in "streaming" wins the transition.
// Cancelled marks the run cancelled; any other outcome is an error.
func Terminalize(ctx context.Context, messageID int64, now time.Time, cancelled bool) (int64, error) {
	status := models.AIMessageStatusError
	errorMessage := InterruptedText
	if cancelled {
		status = models.AIMessageStatusCancelled
		errorMessage = ""
	}
	values := db.Values{
		"status":           status,
		"error_message":    errorMessage,
		"cancel_requested": false,
		"lease_expires_at": nil,
		"updated_at":       now,
	}
	affected, err := db.Table("ai_messages").
		WhereEq("id", messageID).
		WhereEq("status", models.AIMessageStatusStreaming).
		Update(ctx, values)
	if err != nil {
		return 0, err
	}
	if affected == 0 {
		return 0, nil
	}
	return affected, nil
}

// TerminalEvent builds the stream event that ends an SSE run for a finished
// assistant message. Cancelled replies end in "done" so the client renders
// the partial reply instead of an error banner.
func TerminalEvent(thread models.AIThread, message models.AIMessage, payload func(models.AIMessage) []byte) Event {
	switch message.Status {
	case models.AIMessageStatusDone, models.AIMessageStatusCancelled:
		return Event{Name: "done", Data: payload(message)}
	default:
		return Event{Name: "error", Data: payload(message)}
	}
}
