package agent

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"net/http"
	"strconv"
	"strings"
	"time"
	"unicode/utf8"

	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/queue"
	"go.laravel.com/rate"
	"go.laravel.com/web"

	"app/handlers/respond"
	"app/jobs"
	"app/models"
	"app/services"
	agentlog "app/services/agent"
	aiservice "app/services/ai"
)

type messageRow = aiservice.MessageRow

const (
	maxMessageRunes         = 20000
	maxAttachments          = 10
	maxAttachmentBytes      = 1 << 20
	maxAttachmentTotalBytes = 4 << 20
	maxAttachmentNameRunes  = 240
	messageStatusStreaming  = models.AIMessageStatusStreaming
	messageStatusDone       = models.AIMessageStatusDone
	messageStatusError      = models.AIMessageStatusError
	messageStatusCancelled  = models.AIMessageStatusCancelled
	streamPollInterval      = 100 * time.Millisecond
	streamLogPollInterval   = 80 * time.Millisecond
	streamLogWait           = 1500 * time.Millisecond
	genericProviderFailText = "The model request failed."
)

type messageInput struct {
	ThreadID    int64                  `json:"thread_id"`
	ModelID     int64                  `json:"model_id"`
	Content     string                 `json:"content"`
	Thinking    string                 `json:"thinking"`
	Attachments []aiservice.Attachment `json:"attachments"`
}

type regenerateInput struct {
	ModelID  int64  `json:"model_id"`
	Thinking string `json:"thinking"`
}

type editInput struct {
	ModelID  int64  `json:"model_id"`
	Content  string `json:"content"`
	Thinking string `json:"thinking"`
}

func SendMessage(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	input, err := r.JSON[messageInput]()
	if err != nil {
		return respond.JSONError("Invalid message request.", http.StatusBadRequest)
	}
	attachments, failure := validateAttachments(input.Attachments)
	if failure != nil {
		return failure
	}
	content, failure := validateContent(input.Content, len(attachments) > 0)
	if failure != nil {
		return failure
	}

	target, failure := resolveTarget(r, input.ModelID, input.Thinking)
	if failure != nil {
		return failure
	}

	var thread models.AIThread
	if input.ThreadID > 0 {
		thread, err = model.Query[models.AIThread]().
			WhereEq("id", input.ThreadID).
			WhereEq("user_id", user.ID).
			First(r)
		if err != nil {
			if db.IsNotFound(err) {
				return respond.JSONError("Chat not found.", http.StatusNotFound)
			}
			return web.Fail(err)
		}
		if failure := ensureThreadIdle(r, thread.ID); failure != nil {
			return failure
		}
		if failure := ensureAgentLimits(r, user.ID); failure != nil {
			return failure
		}
		thread.ModelID = target.Model.ID
		if strings.TrimSpace(thread.Title) == "" || thread.Title == "New chat" {
			thread.Title = threadTitle(titleSource(content, attachments))
		}
		if err := model.Save(r, &thread); err != nil {
			return web.Fail(err)
		}
	} else {
		if failure := ensureAgentLimits(r, user.ID); failure != nil {
			return failure
		}
		thread = models.AIThread{
			UserID:  user.ID,
			Title:   threadTitle(titleSource(content, attachments)),
			ModelID: target.Model.ID,
		}
		if err := model.Create(r, &thread); err != nil {
			return web.Fail(err)
		}
	}

	userMessage := models.AIMessage{
		ThreadID:    thread.ID,
		Role:        "user",
		Content:     content,
		RawContent:  aiservice.BuildMessageRawContent(content, attachments),
		Attachments: aiservice.EncodeAttachmentRows(attachments),
		ModelName:   target.Model.ModelID,
	}
	if err := model.Create(r, &userMessage); err != nil {
		return web.Fail(err)
	}

	return startGeneration(r, thread, target, userMessage.ID, 0)
}

func RegenerateMessage(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	thread, failure := loadOwnedThread(r, user.ID)
	if failure != nil {
		return failure
	}
	if failure := ensureThreadIdle(r, thread.ID); failure != nil {
		return failure
	}
	input, err := r.JSON[regenerateInput]()
	if err != nil {
		return respond.JSONError("Invalid regenerate request.", http.StatusBadRequest)
	}
	target, failure := resolveThreadTarget(r, input.ModelID, thread.ModelID, input.Thinking)
	if failure != nil {
		return failure
	}

	last, err := model.Query[models.AIMessage]().
		WhereEq("thread_id", thread.ID).
		OrderByDesc("id").
		First(r)
	if err != nil {
		if db.IsNotFound(err) {
			return respond.JSONError("Nothing to regenerate.", http.StatusUnprocessableEntity)
		}
		return web.Fail(err)
	}
	if last.Role != "assistant" && last.Role != "user" {
		return respond.JSONError("Nothing to regenerate.", http.StatusUnprocessableEntity)
	}
	if last.Role == "user" {
		history, err := aiservice.LoadThreadHistory(r, thread.ID, 0)
		if err != nil {
			return web.Fail(err)
		}
		if len(history) == 0 {
			return respond.JSONError("Nothing to regenerate.", http.StatusUnprocessableEntity)
		}
	}
	if failure := ensureAgentLimits(r, user.ID); failure != nil {
		return failure
	}

	var replacedID int64
	if last.Role == "assistant" {
		replacedID = last.ID
	}

	return startGeneration(r, thread, target, 0, replacedID)
}

func EditMessage(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	messageID, err := r.PathInt("id")
	if err != nil {
		return respond.JSONError("Message not found.", http.StatusNotFound)
	}
	input, err := r.JSON[editInput]()
	if err != nil {
		return respond.JSONError("Invalid edit request.", http.StatusBadRequest)
	}
	content, failure := validateContent(input.Content, false)
	if failure != nil {
		return failure
	}

	message, err := model.Find[models.AIMessage](r, messageID)
	if err != nil {
		if db.IsNotFound(err) {
			return respond.JSONError("Message not found.", http.StatusNotFound)
		}
		return web.Fail(err)
	}
	thread, err := model.Find[models.AIThread](r, message.ThreadID)
	if err != nil || thread.UserID != user.ID {
		if err != nil && !db.IsNotFound(err) {
			return web.Fail(err)
		}
		return respond.JSONError("Message not found.", http.StatusNotFound)
	}
	if message.Role != "user" {
		return respond.JSONError("Only your own messages can be edited.", http.StatusUnprocessableEntity)
	}
	if failure := ensureThreadIdle(r, thread.ID); failure != nil {
		return failure
	}

	target, failure := resolveThreadTarget(r, input.ModelID, thread.ModelID, input.Thinking)
	if failure != nil {
		return failure
	}
	if failure := ensureAgentLimits(r, user.ID); failure != nil {
		return failure
	}

	message.Content = content
	message.RawContent = content
	message.Attachments = ""

	var assistant models.AIMessage
	var job jobs.GenerateReply
	err = db.Transaction(r, func(ctx context.Context) error {
		if err := model.Save(ctx, &message); err != nil {
			return err
		}
		if _, err := model.Query[models.AIMessage]().
			WhereEq("thread_id", thread.ID).
			Where("id", ">", message.ID).
			Delete(ctx); err != nil {
			return err
		}
		assistant, job, err = newGeneration(ctx, thread, target, message.ID, 0)
		return err
	})
	if err != nil {
		return web.Fail(err)
	}

	return dispatchGeneration(r, thread, assistant, job, 0)
}

func ensureAgentLimits(r *web.Request, userID int64) *web.Response {
	cfg := services.From(r)
	if _, err := rate.Attempt(
		r,
		"agent:"+strconv.FormatInt(userID, 10),
		rate.PerMinute(max(1, cfg.AIPerMinute)),
		rate.PerDay(max(1, cfg.AIPerDay)),
	); err != nil {
		if tooMany, ok := errors.AsType[*rate.TooManyAttemptsError](err); ok {
			res := respond.JSONError("Too many requests. Please wait and try again.", http.StatusTooManyRequests)
			for key, values := range tooMany.Header() {
				for _, value := range values {
					res.Header.Add(key, value)
				}
			}
			return res
		}
		return web.Fail(err)
	}

	budget := max(1, cfg.AIDailyTokenBudget)
	used, err := aiservice.TokensUsedToday(r, userID)
	if err != nil {
		return web.Fail(err)
	}
	if used >= int64(budget) {
		return respond.JSONError("Daily token budget reached. Try again tomorrow.", http.StatusTooManyRequests)
	}
	return nil
}

func validateContent(raw string, allowEmpty bool) (string, *web.Response) {
	content := strings.TrimSpace(raw)
	if content == "" && !allowEmpty {
		return "", respond.JSONError("Write a message first.", http.StatusUnprocessableEntity)
	}
	if utf8.RuneCountInString(content) > maxMessageRunes {
		return "", respond.JSONError("Message is too long.", http.StatusUnprocessableEntity)
	}
	return content, nil
}

func validateAttachments(input []aiservice.Attachment) ([]aiservice.Attachment, *web.Response) {
	if len(input) == 0 {
		return nil, nil
	}
	if len(input) > maxAttachments {
		return nil, respond.JSONError("Attach up to 10 files per message.", http.StatusUnprocessableEntity)
	}
	attachments := make([]aiservice.Attachment, 0, len(input))
	total := 0
	for _, item := range input {
		name := strings.TrimSpace(item.Name)
		if name == "" || utf8.RuneCountInString(name) > maxAttachmentNameRunes || strings.ContainsAny(name, "\x00\r\n") {
			return nil, respond.JSONError("Invalid file name.", http.StatusUnprocessableEntity)
		}
		if len(item.Content) > maxAttachmentBytes {
			return nil, respond.JSONError("Each attached file must be 1 MB or smaller.", http.StatusUnprocessableEntity)
		}
		total += len(item.Content)
		if total > maxAttachmentTotalBytes {
			return nil, respond.JSONError("Attached files are too large. Keep the total under 4 MB.", http.StatusUnprocessableEntity)
		}
		attachments = append(attachments, aiservice.Attachment{Name: name, Content: item.Content})
	}
	return attachments, nil
}

func titleSource(content string, attachments []aiservice.Attachment) string {
	if content != "" {
		return content
	}
	if len(attachments) > 0 {
		return attachments[0].Name
	}
	return content
}

func resolveTarget(r *web.Request, modelID int64, thinking string) (aiservice.ChatTarget, *web.Response) {
	target, err := aiservice.LoadChatTarget(r, modelID)
	if err != nil {
		if errors.Is(err, aiservice.ErrModelUnavailable) {
			return aiservice.ChatTarget{}, respond.JSONError("Choose an available model.", http.StatusUnprocessableEntity)
		}
		return aiservice.ChatTarget{}, respond.JSONError("Could not load the selected model.", http.StatusInternalServerError)
	}
	target.Thinking = aiservice.EffectiveThinking(target.Model.Thinking, thinking)
	return target, nil
}

func resolveThreadTarget(r *web.Request, modelID, threadModelID int64, thinking string) (aiservice.ChatTarget, *web.Response) {
	if modelID == 0 {
		modelID = threadModelID
	}
	target, err := aiservice.LoadChatTarget(r, modelID)
	if err != nil && errors.Is(err, aiservice.ErrModelUnavailable) {
		target, err = aiservice.LoadChatTarget(r, 0)
	}
	if err != nil {
		if errors.Is(err, aiservice.ErrModelUnavailable) {
			return aiservice.ChatTarget{}, respond.JSONError("Choose an available model.", http.StatusUnprocessableEntity)
		}
		return aiservice.ChatTarget{}, respond.JSONError("Could not load the selected model.", http.StatusInternalServerError)
	}
	target.Thinking = aiservice.EffectiveThinking(target.Model.Thinking, thinking)
	return target, nil
}

func startGeneration(r *web.Request, thread models.AIThread, target aiservice.ChatTarget, userMessageID, replacedMessageID int64) *web.Response {
	assistant, job, err := newGeneration(r, thread, target, userMessageID, replacedMessageID)
	if err != nil {
		if failure := ensureThreadIdle(r, thread.ID); failure != nil {
			return failure
		}
		return web.Fail(err)
	}

	return dispatchGeneration(r, thread, assistant, job, replacedMessageID)
}

// newGeneration records the assistant message that will stream the reply. The
// caller may run it inside a transaction so the message commits with the rest
// of the thread change.
func newGeneration(ctx context.Context, thread models.AIThread, target aiservice.ChatTarget, userMessageID, historyBeforeID int64) (models.AIMessage, jobs.GenerateReply, error) {
	runID, err := newRunID()
	if err != nil {
		return models.AIMessage{}, jobs.GenerateReply{}, err
	}
	lease := time.Now().UTC().Add(agentlog.PickupLease)
	assistant := models.AIMessage{
		ThreadID:       thread.ID,
		Role:           "assistant",
		Status:         messageStatusStreaming,
		ModelName:      target.Model.ModelID,
		RunID:          runID,
		LeaseExpiresAt: &lease,
	}
	if err := model.Create(ctx, &assistant); err != nil {
		return models.AIMessage{}, jobs.GenerateReply{}, err
	}

	return assistant, jobs.GenerateReply{
		MessageID:       assistant.ID,
		ThreadID:        thread.ID,
		ModelID:         target.Model.ID,
		Thinking:        target.Thinking,
		RunID:           runID,
		UserMessageID:   userMessageID,
		HistoryBeforeID: historyBeforeID,
	}, nil
}

func dispatchGeneration(r *web.Request, thread models.AIThread, assistant models.AIMessage, job jobs.GenerateReply, replacedMessageID int64) *web.Response {
	dispatchCtx := context.WithoutCancel(r)
	if _, err := queue.Dispatch(dispatchCtx, job); err != nil {
		_, _ = db.Table("ai_messages").WhereEq("id", assistant.ID).Delete(dispatchCtx)
		return web.Fail(err)
	}
	// The old reply stays readable until its replacement is queued, so a
	// failed dispatch never leaves the thread without an answer.
	if replacedMessageID > 0 {
		_, _ = db.Table("ai_messages").WhereEq("id", replacedMessageID).Delete(dispatchCtx)
	}
	return streamAssistant(r, thread, assistant)
}

func streamAssistant(r *web.Request, thread models.AIThread, assistant models.AIMessage) *web.Response {
	threadID := thread.ID
	initialThread := aiservice.ThreadRowFrom(thread)

	return web.StreamEvents(func(send func(web.Event) error) error {
		sendEvent := func(name string, data any) error {
			return send(web.Event{Name: name, Data: data})
		}

		deadline := time.Now().Add(streamLogWait)
		for {
			events, err := agentlog.Events(r, assistant.ID, 0)
			if err == nil && len(events) > 0 {
				return forwardStreamEvents(r, assistant.ID, initialThread, 0, events, sendEvent)
			}
			current, findErr := model.Find[models.AIMessage](r, assistant.ID)
			if findErr == nil && current.Status != messageStatusStreaming {
				return streamFromDatabase(r, threadID, initialThread, current, sendEvent)
			}
			if findErr != nil && db.IsNotFound(findErr) && time.Now().After(deadline) {
				_ = sendEvent("error", agentlog.ErrorData(genericProviderFailText, agentlog.ThreadPayloadFrom(initialThread), nil, nil))
				return nil
			}
			if time.Now().After(deadline) {
				break
			}
			if r.Context().Err() != nil {
				return nil
			}
			timer := time.NewTimer(50 * time.Millisecond)
			select {
			case <-r.Context().Done():
				timer.Stop()
				return nil
			case <-timer.C:
			}
		}

		current, err := model.Find[models.AIMessage](r, assistant.ID)
		if err != nil {
			if db.IsNotFound(err) {
				_ = sendEvent("error", agentlog.ErrorData(genericProviderFailText, agentlog.ThreadPayloadFrom(initialThread), nil, nil))
				return nil
			}
			return err
		}
		return streamFromDatabase(r, threadID, initialThread, current, sendEvent)
	})
}

func forwardStreamEvents(
	r *web.Request,
	messageID int64,
	fallbackThread aiservice.ThreadRow,
	index int,
	events []agentlog.Event,
	sendEvent func(string, any) error,
) error {
	lastDBCheck := time.Now()
	for {
		for _, event := range events {
			index++
			if err := sendEvent(event.Name, event.Data); err != nil {
				return nil
			}
			if event.Name == "done" || event.Name == "error" {
				return nil
			}
		}
		if r.Context().Err() != nil {
			return nil
		}
		if time.Since(lastDBCheck) >= time.Second {
			lastDBCheck = time.Now()
			current, err := model.Find[models.AIMessage](r, messageID)
			if err == nil && current.Status != messageStatusStreaming {
				more, logErr := agentlog.Events(r, messageID, index)
				if logErr == nil && len(more) > 0 {
					events = more
					continue
				}
				return sendTerminalState(r, fallbackThread, current, sendEvent)
			}
			if err != nil && db.IsNotFound(err) {
				more, logErr := agentlog.Events(r, messageID, index)
				if logErr == nil && len(more) > 0 {
					events = more
					continue
				}
				return sendEvent("error", agentlog.ErrorData(agentlog.InterruptedText, agentlog.ThreadPayloadFrom(fallbackThread), nil, nil))
			}
		}

		timer := time.NewTimer(streamLogPollInterval)
		select {
		case <-r.Context().Done():
			timer.Stop()
			return nil
		case <-timer.C:
		}
		next, err := agentlog.Events(r, messageID, index)
		if err != nil {
			current, findErr := model.Find[models.AIMessage](r, messageID)
			if findErr == nil {
				return streamFromDatabase(r, current.ThreadID, fallbackThread, current, sendEvent)
			}
			return nil
		}
		events = next
	}
}

func streamFromDatabase(
	r *web.Request,
	threadID int64,
	fallbackThread aiservice.ThreadRow,
	current models.AIMessage,
	sendEvent func(string, any) error,
) error {
	threadRowValue := fallbackThread
	if storedThread, err := model.Find[models.AIThread](r, threadID); err == nil {
		threadRowValue = aiservice.ThreadRowFrom(storedThread)
	}
	if current.Status != messageStatusStreaming {
		return sendTerminalState(r, threadRowValue, current, sendEvent)
	}
	thread := agentlog.ThreadPayloadFrom(threadRowValue)
	if err := sendEvent("snapshot", agentlog.SnapshotWithThread(thread, agentlog.MessagePayload(current, nil))); err != nil {
		return nil
	}

	lastContent := current.Content
	lastThinking := current.Thinking
	for {
		if r.Context().Err() != nil {
			return nil
		}
		reloaded, err := model.Find[models.AIMessage](r, current.ID)
		if err != nil {
			if db.IsNotFound(err) {
				_ = sendEvent("error", agentlog.ErrorData(agentlog.InterruptedText, thread, nil, nil))
				return nil
			}
			if r.Context().Err() != nil {
				return nil
			}
			return err
		}
		current = reloaded
		if current.Status == messageStatusStreaming && streamIsStale(current, time.Now().UTC()) {
			now := time.Now().UTC()
			_, _ = agentlog.Terminalize(r, current.ID, now, false)
			current.Status = messageStatusError
			current.ErrorMessage = agentlog.InterruptedText
			current.LeaseExpiresAt = nil
		}
		if current.Content != lastContent || current.Thinking != lastThinking {
			contentGrew := strings.HasPrefix(current.Content, lastContent)
			thinkingGrew := strings.HasPrefix(current.Thinking, lastThinking)
			if contentGrew && thinkingGrew {
				if current.Content != lastContent {
					if err := sendEvent("token", map[string]string{"text": current.Content[len(lastContent):]}); err != nil {
						return nil
					}
				}
				if current.Thinking != lastThinking {
					if err := sendEvent("thinking", map[string]string{"text": current.Thinking[len(lastThinking):]}); err != nil {
						return nil
					}
				}
			} else if err := sendEvent("snapshot", agentlog.SnapshotData(agentlog.MessagePayload(current, nil))); err != nil {
				return nil
			}
			lastContent = current.Content
			lastThinking = current.Thinking
		}

		if current.Status != messageStatusStreaming {
			return sendTerminalState(r, threadRowValue, current, sendEvent)
		}

		timer := time.NewTimer(streamPollInterval)
		select {
		case <-r.Context().Done():
			timer.Stop()
			return nil
		case <-timer.C:
		}
	}
}

func sendTerminalState(r *web.Request, threadRowValue aiservice.ThreadRow, current models.AIMessage, sendEvent func(string, any) error) error {
	if storedThread, err := model.Find[models.AIThread](r, current.ThreadID); err == nil {
		threadRowValue = aiservice.ThreadRowFrom(storedThread)
	}
	thread := agentlog.ThreadPayloadFrom(threadRowValue)
	switch current.Status {
	case messageStatusDone:
		artifacts, err := artifactsForMessage(r, current.ID)
		if err != nil {
			return err
		}
		return sendEvent("done", agentlog.DoneData(thread, agentlog.MessagePayload(current, artifacts), nil))
	case messageStatusCancelled:
		return sendEvent("done", agentlog.DoneData(thread, agentlog.MessagePayload(current, nil), nil))
	case messageStatusError:
		message := current.ErrorMessage
		if message == "" {
			message = agentlog.InterruptedText
		}
		return sendEvent("error", agentlog.ErrorData(message, thread, agentlog.MessagePayload(current, nil), nil))
	}
	return nil
}

func StreamThread(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	thread, failure := loadOwnedThread(r, user.ID)
	if failure != nil {
		return failure
	}
	active, err := streamingAssistant(r, thread.ID)
	if err != nil {
		return web.Fail(err)
	}
	if active == nil {
		return web.NoContent()
	}
	assistant := *active
	threadRowValue := aiservice.ThreadRowFrom(thread)

	return web.StreamEvents(func(send func(web.Event) error) error {
		sendEvent := func(name string, data any) error {
			return send(web.Event{Name: name, Data: data})
		}
		events, err := agentlog.Events(r, assistant.ID, 0)
		if err == nil && len(events) > 0 {
			return forwardStreamEvents(r, assistant.ID, threadRowValue, 0, events, sendEvent)
		}
		return streamFromDatabase(r, thread.ID, threadRowValue, assistant, sendEvent)
	})
}

func StopThread(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	thread, failure := loadOwnedThread(r, user.ID)
	if failure != nil {
		return failure
	}
	active, err := streamingAssistant(r, thread.ID)
	if err != nil {
		return web.Fail(err)
	}
	if active == nil {
		return web.JSON(map[string]any{"ok": true})
	}
	now := time.Now().UTC()
	if active.RunID == "" || streamIsStale(*active, now) {
		if _, err := agentlog.Terminalize(r, active.ID, now, true); err != nil {
			return web.Fail(err)
		}
		active.Status = messageStatusCancelled
		active.ErrorMessage = ""
		active.CancelRequested = false
		active.LeaseExpiresAt = nil
		threadRowValue := aiservice.ThreadRowFrom(thread)
		_ = agentlog.Append(r, active.ID, "done", agentlog.DoneData(agentlog.ThreadPayloadFrom(threadRowValue), agentlog.MessagePayload(*active, nil), nil))
		return web.JSON(map[string]any{"ok": true})
	}
	if _, err := db.Table("ai_messages").
		WhereEq("id", active.ID).
		WhereEq("status", messageStatusStreaming).
		Update(r, db.Values{
			"cancel_requested": true,
			"updated_at":       now,
		}); err != nil {
		return web.Fail(err)
	}
	return web.JSON(map[string]any{"ok": true})
}

func ensureThreadIdle(r *web.Request, threadID int64) *web.Response {
	active, err := streamingAssistant(r, threadID)
	if err != nil {
		return web.Fail(err)
	}
	if active == nil {
		return nil
	}
	now := time.Now().UTC()
	if streamIsStale(*active, now) {
		if _, err := agentlog.Terminalize(r, active.ID, now, false); err != nil {
			return web.Fail(err)
		}
		return nil
	}
	return respond.JSONError("A response is still being generated. Wait for it to finish.", http.StatusConflict)
}

func streamIsStale(message models.AIMessage, now time.Time) bool {
	return agentlog.IsStale(message, now)
}

func streamingAssistant(ctx context.Context, threadID int64) (*models.AIMessage, error) {
	message, err := model.Query[models.AIMessage]().
		WhereEq("thread_id", threadID).
		WhereEq("role", "assistant").
		WhereEq("status", messageStatusStreaming).
		OrderByDesc("id").
		First(ctx)
	if err != nil {
		if db.IsNotFound(err) {
			return nil, nil
		}
		return nil, err
	}
	return &message, nil
}

func artifactsForMessage(ctx context.Context, messageID int64) ([]aiservice.ArtifactRow, error) {
	saved, err := model.Query[models.AIArtifact]().
		WhereEq("message_id", messageID).
		OrderBy("id").
		Get(ctx)
	if err != nil {
		return nil, err
	}
	rows := make([]aiservice.ArtifactRow, 0, len(saved))
	for _, artifact := range saved {
		rows = append(rows, aiservice.ArtifactRow{
			ID:        artifact.ID,
			MessageID: artifact.MessageID,
			Kind:      artifact.Kind,
			Title:     artifact.Title,
			Content:   artifact.Content,
			CreatedAt: artifact.CreatedAt,
		})
	}
	return rows, nil
}

func newRunID() (string, error) {
	buf := make([]byte, 16)
	if _, err := rand.Read(buf); err != nil {
		return "", err
	}
	return hex.EncodeToString(buf), nil
}

func threadTitle(content string) string {
	title := strings.Join(strings.Fields(content), " ")
	if utf8.RuneCountInString(title) > 60 {
		runes := []rune(title)
		title = strings.TrimSpace(string(runes[:60])) + "…"
	}
	if title == "" {
		return "New chat"
	}
	return title
}
