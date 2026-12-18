package jobs

import (
	"context"
	"errors"
	"strings"
	"sync/atomic"
	"time"

	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/queue"

	"app/models"
	"app/services"
	aiservice "app/services/ai"
)

const (
	streamLeaseDuration       = 30 * time.Second
	streamLeaseRenewInterval  = 5 * time.Second
	streamCancelPollInterval  = 400 * time.Millisecond
	streamSnapshotInterval    = 500 * time.Millisecond
	streamStatusStreaming     = models.AIMessageStatusStreaming
	streamStatusDone          = models.AIMessageStatusDone
	streamStatusError         = models.AIMessageStatusError
	streamStatusCancelled     = models.AIMessageStatusCancelled
	interruptedResponseText   = "The response was interrupted."
	unavailableModelMessage   = "The selected model is unavailable."
	responseSaveFailedMessage = "Could not save the response."
)

// GenerateReply streams one assistant reply in the background and records its
// events in the shared stream log while snapshotting progress to the database.
type GenerateReply struct {
	MessageID     int64  `json:"message_id"`
	ThreadID      int64  `json:"thread_id"`
	ModelID       int64  `json:"model_id"`
	Thinking      string `json:"thinking"`
	RunID         string `json:"run_id"`
	UserMessageID int64  `json:"user_message_id"`
}

func (GenerateReply) JobOptions() queue.Options {
	return queue.Options{Tries: 1, Timeout: 15 * time.Minute}
}

func (j GenerateReply) Handle(ctx context.Context) error {
	baseCtx := context.WithoutCancel(ctx)

	assistant, err := model.Find[models.AIMessage](baseCtx, j.MessageID)
	if err != nil {
		if db.IsNotFound(err) {
			return queue.Delete()
		}
		return err
	}
	if assistant.Role != "assistant" || assistant.Status != streamStatusStreaming || assistant.RunID != j.RunID {
		return nil
	}

	thread, err := model.Find[models.AIThread](baseCtx, j.ThreadID)
	if err != nil {
		if db.IsNotFound(err) {
			return queue.Delete()
		}
		return err
	}

	now := time.Now().UTC()
	lease := now.Add(streamLeaseDuration)
	if _, err := db.Table("ai_messages").
		WhereEq("id", assistant.ID).
		WhereEq("run_id", j.RunID).
		WhereEq("status", streamStatusStreaming).
		Update(baseCtx, db.Values{"lease_expires_at": lease}); err != nil {
		return err
	}
	assistant.LeaseExpiresAt = &lease

	var userMessage *aiservice.MessageRow
	if j.UserMessageID > 0 {
		if saved, err := model.Find[models.AIMessage](baseCtx, j.UserMessageID); err == nil {
			row := aiservice.MessagePayload(saved, nil)
			userMessage = &row
		}
	}

	emit := func(name string, data any) {
		_ = aiservice.AppendStreamEvent(baseCtx, assistant.ID, name, data)
	}
	threadPayload := func() aiservice.ThreadRow {
		return aiservice.ThreadRowFrom(thread)
	}
	startPayload := map[string]any{
		"thread":  threadPayload(),
		"message": aiservice.MessagePayload(assistant, nil),
	}
	if userMessage != nil {
		startPayload["user_message"] = *userMessage
	}
	emit("start", startPayload)

	if assistant.CancelRequested {
		return j.finishCancelled(baseCtx, emit, thread, assistant, userMessage, "", "")
	}

	var rawContent, thinking strings.Builder
	var lastSnapshot time.Time
	persistPartial := func() {
		if !lastSnapshot.IsZero() && time.Since(lastSnapshot) < streamSnapshotInterval {
			return
		}
		lastSnapshot = time.Now()
		_, _ = db.Table("ai_messages").
			WhereEq("id", assistant.ID).
			WhereEq("run_id", j.RunID).
			WhereEq("status", streamStatusStreaming).
			Update(baseCtx, db.Values{
				"content":     rawContent.String(),
				"raw_content": rawContent.String(),
				"thinking":    thinking.String(),
				"updated_at":  time.Now().UTC(),
			})
	}

	target, err := loadGenerationTarget(baseCtx, j.ModelID, j.Thinking)
	if err != nil {
		return j.finishError(baseCtx, emit, thread, assistant, userMessage, "", "", err)
	}

	history, err := aiservice.LoadThreadHistory(baseCtx, thread.ID, assistant.ID)
	if err != nil {
		return j.finishError(baseCtx, emit, thread, assistant, userMessage, "", "", errors.New("Could not load the conversation."))
	}

	servicesConfig := services.From(baseCtx)
	maxOutputTokens := servicesConfig.AIMaxOutputTokens
	if maxOutputTokens <= 0 {
		maxOutputTokens = 4096
	}
	if servicesConfig.AIDailyTokenBudget > 0 {
		if used, err := aiservice.TokensUsedToday(baseCtx, thread.UserID); err == nil {
			remaining := int64(servicesConfig.AIDailyTokenBudget) - used
			if remaining < 1 {
				remaining = 1
			}
			if remaining < int64(maxOutputTokens) {
				maxOutputTokens = int(remaining)
			}
		}
	}

	runCtx, cancelRun := context.WithCancel(ctx)
	var userCancelled atomic.Bool
	var lostOwnership atomic.Bool
	watcherDone := make(chan struct{})
	go func() {
		defer close(watcherDone)
		ticker := time.NewTicker(streamCancelPollInterval)
		defer ticker.Stop()
		lastRenew := time.Now()
		for {
			select {
			case <-runCtx.Done():
				return
			case <-ticker.C:
			}
			current, err := model.Find[models.AIMessage](baseCtx, assistant.ID)
			if err != nil {
				if db.IsNotFound(err) {
					lostOwnership.Store(true)
					cancelRun()
					return
				}
				continue
			}
			if current.RunID != j.RunID || current.Status != streamStatusStreaming {
				lostOwnership.Store(true)
				cancelRun()
				return
			}
			if current.CancelRequested {
				userCancelled.Store(true)
				cancelRun()
				return
			}
			if time.Since(lastRenew) >= streamLeaseRenewInterval {
				lastRenew = time.Now()
				nextLease := lastRenew.Add(streamLeaseDuration)
				_, _ = db.Table("ai_messages").
					WhereEq("id", assistant.ID).
					WhereEq("run_id", j.RunID).
					WhereEq("status", streamStatusStreaming).
					Update(baseCtx, db.Values{"lease_expires_at": nextLease})
			}
		}
	}()

	streamOptions := aiservice.StreamOptions{
		MaxOutputTokens: maxOutputTokens,
		Timeout:         servicesConfig.AIProviderTimeout,
	}
	var raw, returnedThinking string
	var usage aiservice.Usage
	var streamErr error
	for attempt := 0; attempt < 2; attempt++ {
		raw, returnedThinking, usage, streamErr = aiservice.StreamChat(runCtx, target, history, streamOptions,
			func(delta string) error {
				rawContent.WriteString(delta)
				_ = aiservice.AppendStreamEvent(baseCtx, assistant.ID, "token", map[string]string{"text": delta})
				persistPartial()
				return nil
			},
			func(delta string) error {
				thinking.WriteString(delta)
				_ = aiservice.AppendStreamEvent(baseCtx, assistant.ID, "thinking", map[string]string{"text": delta})
				persistPartial()
				return nil
			},
		)
		if streamErr == nil || runCtx.Err() != nil || rawContent.Len() > 0 || thinking.Len() > 0 {
			break
		}
		fallback, err := aiservice.LoadFallbackTarget(baseCtx, target.Model.ID, j.Thinking)
		if err != nil {
			break
		}
		target = fallback
		assistant.ModelName = target.Model.ModelID
		_, _ = db.Table("ai_messages").
			WhereEq("id", assistant.ID).
			WhereEq("run_id", j.RunID).
			WhereEq("status", streamStatusStreaming).
			Update(baseCtx, db.Values{"model_name": assistant.ModelName, "updated_at": time.Now().UTC()})
		emit("snapshot", map[string]any{"message": aiservice.MessagePayload(assistant, nil)})
	}

	cancelRun()
	<-watcherDone
	if lostOwnership.Load() {
		return nil
	}
	if userCancelled.Load() {
		return j.finishCancelled(baseCtx, emit, thread, assistant, userMessage, rawContent.String(), thinking.String())
	}
	if streamErr != nil {
		if ctx.Err() != nil && !userCancelled.Load() {
			streamErr = errors.New(interruptedResponseText)
		}
		return j.finishError(baseCtx, emit, thread, assistant, userMessage, rawContent.String(), thinking.String(), streamErr)
	}

	display, artifacts := aiservice.ParseArtifacts(raw)
	if display == "" {
		display = raw
	}
	artifactRows := make([]aiservice.ArtifactRow, 0, len(artifacts))
	for _, artifact := range artifacts {
		saved := models.AIArtifact{
			ThreadID:  thread.ID,
			MessageID: assistant.ID,
			Kind:      artifact.Kind,
			Title:     artifact.Title,
			Content:   artifact.Content,
		}
		if err := model.Create(baseCtx, &saved); err != nil {
			return j.finishError(baseCtx, emit, thread, assistant, userMessage, raw, returnedThinking, errors.New(responseSaveFailedMessage))
		}
		artifactRows = append(artifactRows, aiservice.ArtifactRow{
			ID:        saved.ID,
			MessageID: saved.MessageID,
			Kind:      saved.Kind,
			Title:     saved.Title,
			Content:   saved.Content,
			CreatedAt: saved.CreatedAt,
		})
	}

	now = time.Now().UTC()
	assistant.Content = display
	assistant.RawContent = raw
	assistant.Thinking = returnedThinking
	assistant.Status = streamStatusDone
	assistant.ErrorMessage = ""
	assistant.CancelRequested = false
	assistant.LeaseExpiresAt = nil
	assistant.PromptTokens = usage.PromptTokens
	assistant.CompletionTokens = usage.CompletionTokens
	assistant.TotalTokens = usage.TotalTokens
	affected, err := updateFinalMessage(baseCtx, assistant.ID, j.RunID, db.Values{
		"content":           assistant.Content,
		"raw_content":       assistant.RawContent,
		"thinking":          assistant.Thinking,
		"status":            streamStatusDone,
		"error_message":     "",
		"cancel_requested":  false,
		"lease_expires_at":  nil,
		"prompt_tokens":     assistant.PromptTokens,
		"completion_tokens": assistant.CompletionTokens,
		"total_tokens":      assistant.TotalTokens,
		"updated_at":        now,
	})
	if err != nil {
		return err
	}
	if affected == 0 {
		return nil
	}
	if _, err := db.Table("ai_threads").WhereEq("id", thread.ID).Update(baseCtx, db.Values{
		"model_id":   target.Model.ID,
		"updated_at": now,
	}); err == nil {
		thread.ModelID = target.Model.ID
		thread.UpdatedAt = now
	}

	payload := map[string]any{
		"thread":  threadPayload(),
		"message": aiservice.MessagePayload(assistant, artifactRows),
	}
	if userMessage != nil {
		payload["user_message"] = *userMessage
	}
	emit("done", payload)
	return nil
}

func loadGenerationTarget(ctx context.Context, modelID int64, thinking string) (aiservice.ChatTarget, error) {
	target, err := aiservice.LoadChatTarget(ctx, modelID)
	if err == nil {
		target.Thinking = aiservice.EffectiveThinking(target.Model.Thinking, thinking)
		return target, nil
	}
	if !errors.Is(err, aiservice.ErrModelUnavailable) {
		return aiservice.ChatTarget{}, errors.New(unavailableModelMessage)
	}
	fallback, fallbackErr := aiservice.LoadFallbackTarget(ctx, modelID, thinking)
	if fallbackErr == nil {
		return fallback, nil
	}
	return aiservice.ChatTarget{}, errors.New(unavailableModelMessage)
}

func updateFinalMessage(ctx context.Context, messageID int64, runID string, values db.Values) (int64, error) {
	return db.Table("ai_messages").
		WhereEq("id", messageID).
		WhereEq("run_id", runID).
		WhereEq("status", streamStatusStreaming).
		Update(ctx, values)
}

func (j GenerateReply) finishCancelled(
	ctx context.Context,
	emit func(string, any),
	thread models.AIThread,
	assistant models.AIMessage,
	userMessage *aiservice.MessageRow,
	raw, thinking string,
) error {
	now := time.Now().UTC()
	assistant.Content = raw
	assistant.RawContent = raw
	assistant.Thinking = thinking
	assistant.Status = streamStatusCancelled
	assistant.ErrorMessage = ""
	assistant.CancelRequested = false
	assistant.LeaseExpiresAt = nil
	affected, err := updateFinalMessage(ctx, assistant.ID, j.RunID, db.Values{
		"content":          raw,
		"raw_content":      raw,
		"thinking":         thinking,
		"status":           streamStatusCancelled,
		"error_message":    "",
		"cancel_requested": false,
		"lease_expires_at": nil,
		"updated_at":       now,
	})
	if err != nil {
		return err
	}
	if affected == 0 {
		return nil
	}
	payload := map[string]any{
		"thread":  aiservice.ThreadRowFrom(thread),
		"message": aiservice.MessagePayload(assistant, nil),
	}
	if userMessage != nil {
		payload["user_message"] = *userMessage
	}
	emit("done", payload)
	return nil
}

func (j GenerateReply) finishError(
	ctx context.Context,
	emit func(string, any),
	thread models.AIThread,
	assistant models.AIMessage,
	userMessage *aiservice.MessageRow,
	raw, thinking string,
	cause error,
) error {
	threadPayload := aiservice.ThreadRowFrom(thread)
	if raw == "" && thinking == "" {
		_, _ = db.Table("ai_messages").
			WhereEq("id", assistant.ID).
			WhereEq("run_id", j.RunID).
			WhereEq("status", streamStatusStreaming).
			Delete(ctx)
		payload := map[string]any{
			"message": cause.Error(),
			"thread":  threadPayload,
		}
		if userMessage != nil {
			payload["user_message"] = *userMessage
		}
		emit("error", payload)
		return nil
	}

	now := time.Now().UTC()
	assistant.Content = raw
	assistant.RawContent = raw
	assistant.Thinking = thinking
	assistant.Status = streamStatusError
	assistant.ErrorMessage = cause.Error()
	assistant.CancelRequested = false
	assistant.LeaseExpiresAt = nil
	affected, err := updateFinalMessage(ctx, assistant.ID, j.RunID, db.Values{
		"content":          raw,
		"raw_content":      raw,
		"thinking":         thinking,
		"status":           streamStatusError,
		"error_message":    cause.Error(),
		"cancel_requested": false,
		"lease_expires_at": nil,
		"updated_at":       now,
	})
	if err != nil {
		return err
	}
	if affected == 0 {
		return nil
	}
	payload := map[string]any{
		"message":   cause.Error(),
		"thread":    threadPayload,
		"assistant": aiservice.MessagePayload(assistant, nil),
	}
	if userMessage != nil {
		payload["user_message"] = *userMessage
	}
	emit("error", payload)
	return nil
}
