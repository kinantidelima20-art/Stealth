package agent

import (
	"context"
	"time"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/models"
)

// Recover finalizes every streaming reply whose worker lease expired or was
// never recorded, releasing the thread for new messages after a crash. It is
// the deepened twin of the handler-side staleness rule: one query, one
// transition, one terminal event per orphaned message.
func Recover(ctx context.Context, streamingStatus string) error {
	rows, err := model.Query[models.AIMessage]().
		WhereEq("role", "assistant").
		WhereEq("status", streamingStatus).
		Get(ctx)
	if err != nil {
		return err
	}
	now := time.Now().UTC()
	for _, row := range rows {
		if !IsStale(row, now) {
			continue
		}

		cancelled := row.CancelRequested
		affected, err := Terminalize(ctx, row.ID, now, cancelled)
		if err != nil {
			return err
		}
		if affected == 0 {
			continue
		}
		errorMessage := InterruptedText
		if cancelled {
			errorMessage = ""
		}

		thread, err := model.Find[models.AIThread](ctx, row.ThreadID)
		if err != nil {
			continue
		}
		row.Status = models.AIMessageStatusError
		row.ErrorMessage = errorMessage
		row.CancelRequested = false
		row.LeaseExpiresAt = nil
		if cancelled {
			row.Status = models.AIMessageStatusCancelled
			_ = Append(ctx, row.ID, "done", DoneData(ThreadPayload(thread), MessagePayload(row, nil), nil))
		} else {
			_ = Append(ctx, row.ID, "error", ErrorData(errorMessage, ThreadPayload(thread), MessagePayload(row, nil), nil))
		}
	}
	return nil
}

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
