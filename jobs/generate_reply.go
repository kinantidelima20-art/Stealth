package jobs

import (
	"context"
	"encoding/json"
	"errors"
	"strings"
	"sync/atomic"
	"time"
	"unicode/utf8"

	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/queue"

	"app/models"
	"app/services"
	agentlog "app/services/agent"
	aiservice "app/services/ai"
	"app/services/sites"
)

// userMessageData returns the canonical JSON for the user message attached
// to start/done/error payloads, or nil when the run has none.
func userMessageData(userMessage *aiservice.MessageRow) json.RawMessage {
	if userMessage == nil {
		return nil
	}
	raw, err := json.Marshal(userMessage)
	if err != nil {
		return nil
	}
	return raw
}

const (
	streamLeaseRenewInterval  = 5 * time.Second
	streamCancelPollInterval  = 400 * time.Millisecond
	streamSnapshotInterval    = 500 * time.Millisecond
	unavailableModelMessage   = "The selected model is unavailable."
	responseSaveFailedMessage = "Could not save the response."
)

// GenerateReply streams one assistant reply in the background and records its
// events in the shared stream log while snapshotting progress to the database.
type GenerateReply struct {
	MessageID       int64  `json:"message_id"`
	ThreadID        int64  `json:"thread_id"`
	ModelID         int64  `json:"model_id"`
	Thinking        string `json:"thinking"`
	RunID           string `json:"run_id"`
	UserMessageID   int64  `json:"user_message_id"`
	HistoryBeforeID int64  `json:"history_before_id"`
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
	if assistant.Role != "assistant" || assistant.Status != models.AIMessageStatusStreaming || assistant.RunID != j.RunID {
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
	lease := now.Add(agentlog.LeaseDuration)
	if _, err := db.Table("ai_messages").
		WhereEq("id", assistant.ID).
		WhereEq("run_id", j.RunID).
		WhereEq("status", models.AIMessageStatusStreaming).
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

	emit := func(name string, data json.RawMessage) {
		_ = agentlog.Append(baseCtx, assistant.ID, name, json.RawMessage(data))
	}
	threadPayload := func() json.RawMessage {
		return agentlog.ThreadPayload(thread)
	}
	startData := agentlog.StartData(threadPayload(), agentlog.MessagePayload(assistant, nil), userMessageData(userMessage))
	emit("start", startData)

	if assistant.CancelRequested {
		return j.finishCancelled(baseCtx, emit, thread, assistant, userMessage, "", "", aiservice.Usage{})
	}

	var rawContent, thinking strings.Builder
	var stepText, stepThinking strings.Builder
	var lastSnapshot time.Time
	persistPartial := func() {
		if !lastSnapshot.IsZero() && time.Since(lastSnapshot) < streamSnapshotInterval {
			return
		}
		lastSnapshot = time.Now()
		_, _ = db.Table("ai_messages").
			WhereEq("id", assistant.ID).
			WhereEq("run_id", j.RunID).
			WhereEq("status", models.AIMessageStatusStreaming).
			Update(baseCtx, db.Values{
				"content":     rawContent.String() + stepText.String(),
				"raw_content": rawContent.String() + stepText.String(),
				"thinking":    thinking.String() + stepThinking.String(),
				"updated_at":  time.Now().UTC(),
			})
	}

	target, err := loadGenerationTarget(baseCtx, j.ModelID, j.Thinking)
	if err != nil {
		return j.finishError(baseCtx, emit, thread, assistant, userMessage, "", "", aiservice.Usage{}, err)
	}

	historyBeforeID := assistant.ID
	if j.HistoryBeforeID > 0 {
		historyBeforeID = j.HistoryBeforeID
	}
	history, err := aiservice.LoadThreadHistory(baseCtx, thread.ID, historyBeforeID)
	if err != nil {
		return j.finishError(baseCtx, emit, thread, assistant, userMessage, "", "", aiservice.Usage{}, errors.New("Could not load the conversation."))
	}

	servicesConfig := services.From(baseCtx)
	maxOutputTokens := servicesConfig.AIMaxOutputTokens
	if maxOutputTokens <= 0 {
		maxOutputTokens = 4096
	}
	// tokenBudget is what is left of the user's daily budget; each tool round
	// spends from it, so a tool loop cannot outrun the cap.
	budgetLimited := false
	tokenBudget := int64(0)
	if servicesConfig.AIDailyTokenBudget > 0 {
		if used, err := aiservice.TokensUsedToday(baseCtx, thread.UserID); err == nil {
			budgetLimited = true
			tokenBudget = int64(servicesConfig.AIDailyTokenBudget) - used
		}
	}
	if budgetLimited && tokenBudget <= 0 {
		return j.finishError(baseCtx, emit, thread, assistant, userMessage, "", "", aiservice.Usage{}, errors.New("Daily token budget reached. Try again tomorrow."))
	}
	if budgetLimited && tokenBudget < int64(maxOutputTokens) {
		maxOutputTokens = int(tokenBudget)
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
			if current.RunID != j.RunID || current.Status != models.AIMessageStatusStreaming {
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
				nextLease := lastRenew.Add(agentlog.LeaseDuration)
				_, _ = db.Table("ai_messages").
					WhereEq("id", assistant.ID).
					WhereEq("run_id", j.RunID).
					WhereEq("status", models.AIMessageStatusStreaming).
					Update(baseCtx, db.Values{"lease_expires_at": nextLease})
			}
		}
	}()

	streamOptions := aiservice.StreamOptions{
		MaxOutputTokens: maxOutputTokens,
		Timeout:         servicesConfig.AIProviderTimeout,
		SystemPrompt:    aiservice.ToolsSystemPrompt(),
	}
	siteTools := sites.NewSiteTools(sites.New(servicesConfig.Storage, servicesConfig.StorageWebHost), thread.UserID)
	toolSpecs := siteTools.Specs()
	maxToolSteps := servicesConfig.AIMaxToolSteps
	if maxToolSteps <= 0 {
		maxToolSteps = 8
	}
	// A provider that rejects the tools parameter still gets a plain answer:
	// toolsEnabled turns off for the rest of the run after a 400/422.
	toolsEnabled := true
	historyLen := len(history)

	var usage aiservice.Usage
	var streamErr error
	for step := 0; step <= maxToolSteps; step++ {
		stepText.Reset()
		stepThinking.Reset()
		var result aiservice.ChatResult
		var err error
		fellBack := false
		for {
			// Rebuilt per attempt: a provider that rejected tools gets a
			// tool-free retry without consuming the fallback attempt.
			activeTools := []aiservice.ToolSpec(nil)
			stepOptions := streamOptions
			if toolsEnabled {
				activeTools = toolSpecs
			} else {
				stepOptions.SystemPrompt = ""
			}
			if budgetLimited && tokenBudget < int64(stepOptions.MaxOutputTokens) {
				stepOptions.MaxOutputTokens = max(1, int(tokenBudget))
			}
			result, err = aiservice.StreamChatWithTools(runCtx, target, history, activeTools, stepOptions,
				func(delta string) error {
					stepText.WriteString(delta)
					_ = agentlog.Append(baseCtx, assistant.ID, "token", map[string]string{"text": delta})
					persistPartial()
					return nil
				},
				func(delta string) error {
					stepThinking.WriteString(delta)
					_ = agentlog.Append(baseCtx, assistant.ID, "thinking", map[string]string{"text": delta})
					persistPartial()
					return nil
				},
			)
			if err == nil || runCtx.Err() != nil || stepText.Len() > 0 || stepThinking.Len() > 0 ||
				result.Usage.CompletionTokens > 0 {
				if err == nil || result.Usage.CompletionTokens > 0 || stepText.Len() > 0 || stepThinking.Len() > 0 {
					usage.PromptTokens += result.Usage.PromptTokens
					usage.CompletionTokens += result.Usage.CompletionTokens
					usage.TotalTokens += result.Usage.TotalTokens
				}
				break
			}
			if toolsEnabled && aiservice.IsBadRequest(err) {
				toolsEnabled = false
				history = history[:historyLen]
				continue
			}
			if fellBack {
				break
			}
			fallback, fallbackErr := aiservice.LoadFallbackTarget(baseCtx, target.Model.ID, j.Thinking)
			if fallbackErr != nil {
				break
			}
			fellBack = true
			target = fallback
			assistant.ModelName = target.Model.ModelID
			_, _ = db.Table("ai_messages").
				WhereEq("id", assistant.ID).
				WhereEq("run_id", j.RunID).
				WhereEq("status", models.AIMessageStatusStreaming).
				Update(baseCtx, db.Values{"model_name": assistant.ModelName, "updated_at": time.Now().UTC()})
			emit("snapshot", agentlog.SnapshotData(agentlog.MessagePayload(assistant, nil)))
		}
		if err != nil {
			streamErr = err
			break
		}
		rawContent.WriteString(stepText.String())
		thinking.WriteString(stepThinking.String())
		stepText.Reset()
		stepThinking.Reset()
		if budgetLimited {
			tokenBudget -= int64(result.Usage.TotalTokens)
		}
		if len(result.ToolCalls) == 0 {
			streamErr = nil
			break
		}
		if !toolsEnabled || step == maxToolSteps {
			streamErr = errors.New("The model kept calling tools without finishing the reply.")
			break
		}
		if budgetLimited && tokenBudget <= 0 {
			streamErr = errors.New("Daily token budget reached. Try again tomorrow.")
			break
		}
		history = append(history, aiservice.AssistantTurn(result))
		for _, call := range result.ToolCalls {
			_ = agentlog.Append(baseCtx, assistant.ID, "tool", agentlog.ToolData(call.Name, "running"))
			output, failed := siteTools.Execute(runCtx, call)
			_ = agentlog.Append(baseCtx, assistant.ID, "tool", agentlog.ToolData(call.Name, toolStatus(output, failed)))
			history = append(history, aiservice.ToolResult(call, clipToolOutput(output), failed))
		}
		// A blank line between tool rounds keeps the visible reply readable.
		if rawContent.Len() > 0 {
			rawContent.WriteString("\n\n")
			thinking.WriteString("\n\n")
		}
	}

	// Text streamed before a failure or a cancel still belongs to the reply.
	rawContent.WriteString(stepText.String())
	thinking.WriteString(stepThinking.String())

	cancelRun()
	<-watcherDone
	if lostOwnership.Load() {
		return nil
	}
	if userCancelled.Load() {
		return j.finishCancelled(baseCtx, emit, thread, assistant, userMessage, rawContent.String(), thinking.String(), usage)
	}
	if streamErr != nil {
		if ctx.Err() != nil && !userCancelled.Load() {
			streamErr = errors.New(agentlog.InterruptedText)
		}
		return j.finishError(baseCtx, emit, thread, assistant, userMessage, rawContent.String(), thinking.String(), usage, streamErr)
	}

	display, artifacts := aiservice.ParseArtifacts(rawContent.String())
	if display == "" {
		display = rawContent.String()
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
			return j.finishError(baseCtx, emit, thread, assistant, userMessage, rawContent.String(), thinking.String(), usage, errors.New(responseSaveFailedMessage))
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
	assistant.RawContent = rawContent.String()
	assistant.Thinking = thinking.String()
	assistant.Status = models.AIMessageStatusDone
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
		"status":            models.AIMessageStatusDone,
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

	emit("done", agentlog.DoneData(threadPayload(), agentlog.MessagePayload(assistant, artifactRows), userMessageData(userMessage)))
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

func toolStatus(_ string, failed bool) string {
	if failed {
		return "error"
	}

	return "done"
}

// clipToolOutput caps what a tool sends back to the model without splitting a
// UTF-8 rune. The limit matches the largest file a site may store, so a
// read_file result is never cut short.
func clipToolOutput(output string) string {
	const limit = models.SiteMaxFileBytes
	if len(output) <= limit {
		return output
	}
	cut := limit
	for cut > 0 && !utf8.RuneStart(output[cut]) {
		cut--
	}

	return output[:cut] + "\n[output truncated]"
}

func updateFinalMessage(ctx context.Context, messageID int64, runID string, values db.Values) (int64, error) {
	return db.Table("ai_messages").
		WhereEq("id", messageID).
		WhereEq("run_id", runID).
		WhereEq("status", models.AIMessageStatusStreaming).
		Update(ctx, values)
}

func (j GenerateReply) finishCancelled(
	ctx context.Context,
	emit func(string, json.RawMessage),
	thread models.AIThread,
	assistant models.AIMessage,
	userMessage *aiservice.MessageRow,
	raw, thinking string,
	usage aiservice.Usage,
) error {
	now := time.Now().UTC()
	assistant.Content = raw
	assistant.RawContent = raw
	assistant.Thinking = thinking
	assistant.Status = models.AIMessageStatusCancelled
	assistant.ErrorMessage = ""
	assistant.CancelRequested = false
	assistant.LeaseExpiresAt = nil
	assistant.PromptTokens = usage.PromptTokens
	assistant.CompletionTokens = usage.CompletionTokens
	assistant.TotalTokens = usage.TotalTokens
	affected, err := updateFinalMessage(ctx, assistant.ID, j.RunID, db.Values{
		"content":           raw,
		"raw_content":       raw,
		"thinking":          thinking,
		"status":            models.AIMessageStatusCancelled,
		"error_message":     "",
		"cancel_requested":  false,
		"lease_expires_at":  nil,
		"prompt_tokens":     usage.PromptTokens,
		"completion_tokens": usage.CompletionTokens,
		"total_tokens":      usage.TotalTokens,
		"updated_at":        now,
	})
	if err != nil {
		return err
	}
	if affected == 0 {
		return nil
	}
	emit("done", agentlog.DoneData(agentlog.ThreadPayload(thread), agentlog.MessagePayload(assistant, nil), userMessageData(userMessage)))
	return nil
}

func (j GenerateReply) finishError(
	ctx context.Context,
	emit func(string, json.RawMessage),
	thread models.AIThread,
	assistant models.AIMessage,
	userMessage *aiservice.MessageRow,
	raw, thinking string,
	usage aiservice.Usage,
	cause error,
) error {
	threadPayload := agentlog.ThreadPayload(thread)
	if raw == "" && thinking == "" && usage.TotalTokens == 0 {
		_, _ = db.Table("ai_messages").
			WhereEq("id", assistant.ID).
			WhereEq("run_id", j.RunID).
			WhereEq("status", models.AIMessageStatusStreaming).
			Delete(ctx)
		emit("error", agentlog.ErrorData(cause.Error(), threadPayload, nil, userMessageData(userMessage)))
		return nil
	}

	now := time.Now().UTC()
	assistant.Content = raw
	assistant.RawContent = raw
	assistant.Thinking = thinking
	assistant.Status = models.AIMessageStatusError
	assistant.ErrorMessage = cause.Error()
	assistant.CancelRequested = false
	assistant.LeaseExpiresAt = nil
	assistant.PromptTokens = usage.PromptTokens
	assistant.CompletionTokens = usage.CompletionTokens
	assistant.TotalTokens = usage.TotalTokens
	affected, err := updateFinalMessage(ctx, assistant.ID, j.RunID, db.Values{
		"content":           raw,
		"raw_content":       raw,
		"thinking":          thinking,
		"status":            models.AIMessageStatusError,
		"error_message":     cause.Error(),
		"cancel_requested":  false,
		"lease_expires_at":  nil,
		"prompt_tokens":     usage.PromptTokens,
		"completion_tokens": usage.CompletionTokens,
		"total_tokens":      usage.TotalTokens,
		"updated_at":        now,
	})
	if err != nil {
		return err
	}
	if affected == 0 {
		return nil
	}
	emit("error", agentlog.ErrorData(cause.Error(), threadPayload, agentlog.MessagePayload(assistant, nil), userMessageData(userMessage)))
	return nil
}
