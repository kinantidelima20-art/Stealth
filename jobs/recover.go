package jobs

import (
	"context"
	"time"

	"go.laravel.com/model"

	"app/models"
	agentlog "app/services/agent"
	aiservice "app/services/ai"
)

// RecoverOrphanedStreams finalizes streaming replies whose worker lease expired
// or was never recorded, releasing the thread for new messages after a crash.
func RecoverOrphanedStreams(ctx context.Context) error {
	rows, err := model.Query[models.AIMessage]().
		WhereEq("role", "assistant").
		WhereEq("status", streamStatusStreaming).
		Get(ctx)
	if err != nil {
		return err
	}
	now := time.Now().UTC()
	for _, row := range rows {
		if row.LeaseExpiresAt != nil {
			if row.LeaseExpiresAt.After(now) {
				continue
			}
		} else if now.Sub(row.UpdatedAt) < 5*time.Minute {
			continue
		}

		cancelled := row.CancelRequested
		affected, err := agentlog.Terminalize(ctx, row.ID, now, cancelled)
		if err != nil {
			return err
		}
		if affected == 0 {
			continue
		}
		status := models.AIMessageStatusError
		errorMessage := agentlog.InterruptedText
		if cancelled {
			status = models.AIMessageStatusCancelled
			errorMessage = ""
		}

		thread, err := model.Find[models.AIThread](ctx, row.ThreadID)
		if err != nil {
			continue
		}
		row.Status = status
		row.ErrorMessage = errorMessage
		row.CancelRequested = false
		row.LeaseExpiresAt = nil
		threadPayload := aiservice.ThreadRowFrom(thread)
		assistantPayload := aiservice.MessagePayload(row, nil)
		if status == streamStatusCancelled {
			_ = agentlog.Append(ctx, row.ID, "done", map[string]any{
				"thread":  threadPayload,
				"message": assistantPayload,
			})
		} else {
			_ = agentlog.Append(ctx, row.ID, "error", map[string]any{
				"message":   errorMessage,
				"thread":    threadPayload,
				"assistant": assistantPayload,
			})
		}
	}
	return nil
}
