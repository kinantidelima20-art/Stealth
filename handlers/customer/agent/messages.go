package agent

import (
	"context"
	"errors"
	"net/http"
	"strings"
	"time"
	"unicode/utf8"

	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/handlers/respond"
	"app/models"
	aiservice "app/services/ai"
)

const (
	maxMessageRunes        = 20000
	messageStatusStreaming = "streaming"
	messageStatusDone      = "done"
	messageStatusError     = "error"
	streamFlushInterval    = 150 * time.Millisecond
	streamPollInterval     = 100 * time.Millisecond
	streamStaleAfter       = 5 * time.Minute
	streamInterruptedText  = "The response was interrupted."
)

type messageInput struct {
	ThreadID int64  `json:"thread_id"`
	ModelID  int64  `json:"model_id"`
	Content  string `json:"content"`
	Thinking string `json:"thinking"`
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
	content, failure := validateContent(input.Content)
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
		thread.ModelID = target.Model.ID
		if strings.TrimSpace(thread.Title) == "" || thread.Title == "New chat" {
			thread.Title = threadTitle(content)
		}
		if err := model.Save(r, &thread); err != nil {
			return web.Fail(err)
		}
	} else {
		thread = models.AIThread{
			UserID:  user.ID,
			Title:   threadTitle(content),
			ModelID: target.Model.ID,
		}
		if err := model.Create(r, &thread); err != nil {
			return web.Fail(err)
		}
	}

	userMessage := models.AIMessage{
		ThreadID:   thread.ID,
		Role:       "user",
		Content:    content,
		RawContent: content,
		ModelName:  target.Model.ModelID,
	}
	if err := model.Create(r, &userMessage); err != nil {
		return web.Fail(err)
	}

	history, err := loadHistory(r, thread.ID)
	if err != nil {
		return web.Fail(err)
	}
	savedUser := messageRow{
		ID:        userMessage.ID,
		Role:      userMessage.Role,
		Content:   userMessage.Content,
		ModelName: userMessage.ModelName,
		CreatedAt: userMessage.CreatedAt,
		Artifacts: []artifactRow{},
	}

	return streamAssistant(r, thread, target, history, &savedUser)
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
	if last.Role == "assistant" {
		if err := model.Delete(r, &last); err != nil {
			return web.Fail(err)
		}
	} else if last.Role != "user" {
		return respond.JSONError("Nothing to regenerate.", http.StatusUnprocessableEntity)
	}

	history, err := loadHistory(r, thread.ID)
	if err != nil {
		return web.Fail(err)
	}
	if len(history) == 0 {
		return respond.JSONError("Nothing to regenerate.", http.StatusUnprocessableEntity)
	}

	return streamAssistant(r, thread, target, history, nil)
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
	content, failure := validateContent(input.Content)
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

	message.Content = content
	message.RawContent = content
	if err := model.Save(r, &message); err != nil {
		return web.Fail(err)
	}
	if _, err := model.Query[models.AIMessage]().
		WhereEq("thread_id", thread.ID).
		Where("id", ">", message.ID).
		Delete(r); err != nil {
		return web.Fail(err)
	}

	history, err := loadHistory(r, thread.ID)
	if err != nil {
		return web.Fail(err)
	}
	savedUser := messageRow{
		ID:        message.ID,
		Role:      message.Role,
		Content:   message.Content,
		ModelName: message.ModelName,
		CreatedAt: message.CreatedAt,
		Artifacts: []artifactRow{},
	}

	return streamAssistant(r, thread, target, history, &savedUser)
}

func validateContent(raw string) (string, *web.Response) {
	content := strings.TrimSpace(raw)
	if content == "" {
		return "", respond.JSONError("Write a message first.", http.StatusUnprocessableEntity)
	}
	if utf8.RuneCountInString(content) > maxMessageRunes {
		return "", respond.JSONError("Message is too long.", http.StatusUnprocessableEntity)
	}
	return content, nil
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

func loadHistory(r *web.Request, threadID int64) ([]aiservice.ChatMessage, error) {
	savedMessages, err := model.Query[models.AIMessage]().
		WhereEq("thread_id", threadID).
		OrderBy("id").
		Get(r)
	if err != nil {
		return nil, err
	}
	history := make([]aiservice.ChatMessage, 0, len(savedMessages))
	for _, message := range savedMessages {
		if message.Role != "user" && message.Role != "assistant" {
			continue
		}
		content := message.RawContent
		if content == "" {
			content = message.Content
		}
		history = append(history, aiservice.ChatMessage{Role: message.Role, Content: content})
	}
	return history, nil
}

func streamAssistant(r *web.Request, thread models.AIThread, target aiservice.ChatTarget, history []aiservice.ChatMessage, userMessage *messageRow) *web.Response {
	threadID := thread.ID
	threadRowValue := threadRow{ID: thread.ID, Title: thread.Title, ModelID: thread.ModelID, UpdatedAt: thread.UpdatedAt}
	assistant := models.AIMessage{
		ThreadID:  threadID,
		Role:      "assistant",
		Status:    messageStatusStreaming,
		ModelName: target.Model.ModelID,
	}
	if err := model.Create(r, &assistant); err != nil {
		return web.Fail(err)
	}
	// Keep generating even if the browser refreshes or closes the stream.
	dbCtx := context.WithoutCancel(r)

	return web.StreamEvents(func(send func(web.Event) error) error {
		sendEvent := func(name string, data any) error {
			return send(web.Event{Name: name, Data: data})
		}

		startPayload := map[string]any{
			"thread":  threadRowValue,
			"message": messagePayload(assistant, nil),
		}
		if userMessage != nil {
			startPayload["user_message"] = *userMessage
		}
		_ = sendEvent("start", startPayload)

		var rawContent, thinking strings.Builder
		lastFlush := time.Time{}
		persistPartial := func() {
			assistant.Content = rawContent.String()
			assistant.RawContent = assistant.Content
			assistant.Thinking = thinking.String()
			_ = model.Save(dbCtx, &assistant)
		}
		flush := func() {
			if !lastFlush.IsZero() && time.Since(lastFlush) < streamFlushInterval {
				return
			}
			lastFlush = time.Now()
			persistPartial()
		}

		raw, returnedThinking, usage, err := aiservice.StreamChat(dbCtx, target, history,
			func(delta string) error {
				rawContent.WriteString(delta)
				_ = sendEvent("token", map[string]string{"text": delta})
				flush()
				return nil
			},
			func(delta string) error {
				thinking.WriteString(delta)
				_ = sendEvent("thinking", map[string]string{"text": delta})
				flush()
				return nil
			},
		)
		if err != nil {
			return failAssistant(dbCtx, sendEvent, &assistant, threadRowValue, userMessage, rawContent.String(), thinking.String(), err)
		}

		display, artifacts := aiservice.ParseArtifacts(raw)
		if display == "" {
			display = raw
		}
		artifactRows := make([]artifactRow, 0, len(artifacts))
		for _, artifact := range artifacts {
			saved := models.AIArtifact{
				ThreadID:  threadID,
				MessageID: assistant.ID,
				Kind:      artifact.Kind,
				Title:     artifact.Title,
				Content:   artifact.Content,
			}
			if err := model.Create(dbCtx, &saved); err != nil {
				return failAssistant(dbCtx, sendEvent, &assistant, threadRowValue, userMessage, raw, returnedThinking, errors.New("Could not save the response."))
			}
			artifactRows = append(artifactRows, artifactRow{
				ID:        saved.ID,
				MessageID: saved.MessageID,
				Kind:      saved.Kind,
				Title:     saved.Title,
				Content:   saved.Content,
				CreatedAt: saved.CreatedAt,
			})
		}

		assistant.Content = display
		assistant.RawContent = raw
		assistant.Thinking = returnedThinking
		assistant.Status = messageStatusDone
		assistant.ErrorMessage = ""
		assistant.PromptTokens = usage.PromptTokens
		assistant.CompletionTokens = usage.CompletionTokens
		assistant.TotalTokens = usage.TotalTokens
		if err := model.Save(dbCtx, &assistant); err != nil {
			return err
		}

		if storedThread, err := model.Find[models.AIThread](dbCtx, threadID); err == nil {
			storedThread.ModelID = target.Model.ID
			if err := model.Save(dbCtx, &storedThread); err == nil {
				threadRowValue.Title = storedThread.Title
				threadRowValue.ModelID = storedThread.ModelID
				threadRowValue.UpdatedAt = storedThread.UpdatedAt
			}
		}

		payload := map[string]any{
			"thread":  threadRowValue,
			"message": messagePayload(assistant, artifactRows),
		}
		if userMessage != nil {
			payload["user_message"] = *userMessage
		}
		_ = sendEvent("done", payload)
		return nil
	})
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
	threadRowValue := threadRow{ID: thread.ID, Title: thread.Title, ModelID: thread.ModelID, UpdatedAt: thread.UpdatedAt}

	return web.StreamEvents(func(send func(web.Event) error) error {
		sendEvent := func(name string, data any) error {
			return send(web.Event{Name: name, Data: data})
		}
		if err := sendEvent("snapshot", map[string]any{
			"thread":  threadRowValue,
			"message": messagePayload(assistant, nil),
		}); err != nil {
			return nil
		}

		lastContent := assistant.Content
		lastThinking := assistant.Thinking
		for {
			if r.Context().Err() != nil {
				return nil
			}
			current, err := model.Find[models.AIMessage](r, assistant.ID)
			if err != nil {
				if db.IsNotFound(err) {
					_ = sendEvent("error", map[string]any{
						"message": streamInterruptedText,
						"thread":  threadRowValue,
					})
					return nil
				}
				if r.Context().Err() != nil {
					return nil
				}
				return err
			}
			if current.Status == messageStatusStreaming && time.Since(current.UpdatedAt) > streamStaleAfter {
				current.Status = messageStatusError
				current.ErrorMessage = streamInterruptedText
				if err := model.Save(r, &current); err != nil {
					return err
				}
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
				} else if err := sendEvent("snapshot", map[string]any{
					"message": messagePayload(current, nil),
				}); err != nil {
					return nil
				}
				lastContent = current.Content
				lastThinking = current.Thinking
			}

			switch current.Status {
			case messageStatusDone:
				artifacts, err := artifactsForMessage(r, current.ID)
				if err != nil {
					return err
				}
				if storedThread, err := model.Find[models.AIThread](r, thread.ID); err == nil {
					threadRowValue = threadRow{ID: storedThread.ID, Title: storedThread.Title, ModelID: storedThread.ModelID, UpdatedAt: storedThread.UpdatedAt}
				}
				_ = sendEvent("done", map[string]any{
					"thread":  threadRowValue,
					"message": messagePayload(current, artifacts),
				})
				return nil
			case messageStatusError:
				_ = sendEvent("error", map[string]any{
					"message":   current.ErrorMessage,
					"thread":    threadRowValue,
					"assistant": messagePayload(current, nil),
				})
				return nil
			}

			timer := time.NewTimer(streamPollInterval)
			select {
			case <-r.Context().Done():
				timer.Stop()
				return nil
			case <-timer.C:
			}
		}
	})
}

func ensureThreadIdle(r *web.Request, threadID int64) *web.Response {
	active, err := streamingAssistant(r, threadID)
	if err != nil {
		return web.Fail(err)
	}
	if active == nil {
		return nil
	}
	if time.Since(active.UpdatedAt) > streamStaleAfter {
		active.Status = messageStatusError
		active.ErrorMessage = streamInterruptedText
		if err := model.Save(r, active); err != nil {
			return web.Fail(err)
		}
		return nil
	}
	return respond.JSONError("A response is still being generated. Wait for it to finish.", http.StatusConflict)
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

func artifactsForMessage(ctx context.Context, messageID int64) ([]artifactRow, error) {
	saved, err := model.Query[models.AIArtifact]().
		WhereEq("message_id", messageID).
		OrderBy("id").
		Get(ctx)
	if err != nil {
		return nil, err
	}
	rows := make([]artifactRow, 0, len(saved))
	for _, artifact := range saved {
		rows = append(rows, artifactRow{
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

func failAssistant(
	ctx context.Context,
	sendEvent func(string, any) error,
	assistant *models.AIMessage,
	thread threadRow,
	userMessage *messageRow,
	raw, thinking string,
	cause error,
) error {
	if raw == "" && thinking == "" {
		_ = model.Delete(ctx, assistant)
		payload := map[string]any{
			"message": cause.Error(),
			"thread":  thread,
		}
		if userMessage != nil {
			payload["user_message"] = *userMessage
		}
		_ = sendEvent("error", payload)
		return nil
	}

	assistant.Content = raw
	assistant.RawContent = raw
	assistant.Thinking = thinking
	assistant.Status = messageStatusError
	assistant.ErrorMessage = cause.Error()
	_ = model.Save(ctx, assistant)
	payload := map[string]any{
		"message":   cause.Error(),
		"thread":    thread,
		"assistant": messagePayload(*assistant, nil),
	}
	if userMessage != nil {
		payload["user_message"] = *userMessage
	}
	_ = sendEvent("error", payload)
	return nil
}

func messagePayload(message models.AIMessage, artifacts []artifactRow) messageRow {
	if artifacts == nil {
		artifacts = []artifactRow{}
	}
	return messageRow{
		ID:           message.ID,
		Role:         message.Role,
		Content:      message.Content,
		Thinking:     message.Thinking,
		Status:       message.Status,
		ErrorMessage: message.ErrorMessage,
		ModelName:    message.ModelName,
		CreatedAt:    message.CreatedAt,
		Artifacts:    artifacts,
	}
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
