package agent

import (
	"errors"
	"net/http"
	"strings"
	"unicode/utf8"

	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/handlers/respond"
	"app/models"
	aiservice "app/services/ai"
)

const maxMessageRunes = 20000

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

	return web.StreamEvents(func(send func(web.Event) error) error {
		sendEvent := func(name string, data any) error {
			return send(web.Event{Name: name, Data: data})
		}

		raw, thinking, usage, err := aiservice.StreamChat(r, target, history, func(delta string) error {
			return sendEvent("token", map[string]string{"text": delta})
		}, func(delta string) error {
			return sendEvent("thinking", map[string]string{"text": delta})
		})
		if err != nil {
			payload := map[string]any{
				"message": err.Error(),
				"thread":  threadRowValue,
			}
			if userMessage != nil {
				payload["user_message"] = *userMessage
			}
			return sendEvent("error", payload)
		}

		display, artifacts := aiservice.ParseArtifacts(raw)
		if display == "" {
			display = raw
		}
		assistant := models.AIMessage{
			ThreadID:         threadID,
			Role:             "assistant",
			Content:          display,
			RawContent:       raw,
			Thinking:         thinking,
			ModelName:        target.Model.ModelID,
			PromptTokens:     usage.PromptTokens,
			CompletionTokens: usage.CompletionTokens,
			TotalTokens:      usage.TotalTokens,
		}
		if err := model.Create(r, &assistant); err != nil {
			return err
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
			if err := model.Create(r, &saved); err != nil {
				return err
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

		if storedThread, err := model.Find[models.AIThread](r, threadID); err == nil {
			storedThread.ModelID = target.Model.ID
			if err := model.Save(r, &storedThread); err == nil {
				threadRowValue.Title = storedThread.Title
				threadRowValue.ModelID = storedThread.ModelID
				threadRowValue.UpdatedAt = storedThread.UpdatedAt
			}
		}

		payload := map[string]any{
			"thread": threadRowValue,
			"message": messageRow{
				ID:        assistant.ID,
				Role:      assistant.Role,
				Content:   assistant.Content,
				Thinking:  assistant.Thinking,
				ModelName: assistant.ModelName,
				CreatedAt: assistant.CreatedAt,
				Artifacts: artifactRows,
			},
		}
		if userMessage != nil {
			payload["user_message"] = *userMessage
		}

		return sendEvent("done", payload)
	})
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
