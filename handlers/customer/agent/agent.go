package agent

import (
	"io"
	"net/http"
	"strings"
	"time"

	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/handlers/respond"
	"app/models"
	aiservice "app/services/ai"
)

type pageQuery struct {
	Thread int64 `json:"thread"`
}

type threadRow struct {
	ID        int64     `json:"id"`
	Title     string    `json:"title"`
	ModelID   int64     `json:"model_id"`
	UpdatedAt time.Time `json:"updated_at"`
}

type modelOption struct {
	ID           int64  `json:"id"`
	ModelID      string `json:"model_id"`
	Name         string `json:"name"`
	ProviderName string `json:"provider_name"`
	ProviderType string `json:"provider_type"`
	IsDefault    bool   `json:"is_default"`
}

type artifactRow struct {
	ID        int64     `json:"id"`
	MessageID int64     `json:"message_id"`
	Kind      string    `json:"kind"`
	Title     string    `json:"title"`
	Content   string    `json:"content"`
	CreatedAt time.Time `json:"created_at"`
}

type messageRow struct {
	ID           int64         `json:"id"`
	Role         string        `json:"role"`
	Content      string        `json:"content"`
	Thinking     string        `json:"thinking"`
	Status       string        `json:"status"`
	ErrorMessage string        `json:"error_message"`
	ModelName    string        `json:"model_name"`
	CreatedAt    time.Time     `json:"created_at"`
	Artifacts    []artifactRow `json:"artifacts"`
}

func Show(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	query, err := r.Query[pageQuery]()
	if err != nil {
		return web.Fail(err)
	}

	threads, err := model.Query[models.AIThread]().
		WhereEq("user_id", user.ID).
		OrderByDesc("updated_at").
		OrderByDesc("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	threadRows := make([]threadRow, 0, len(threads))
	for _, thread := range threads {
		threadRows = append(threadRows, threadRow{ID: thread.ID, Title: thread.Title, ModelID: thread.ModelID, UpdatedAt: thread.UpdatedAt})
	}

	var activeThread *threadRow
	messages := []messageRow{}
	if query.Thread > 0 {
		thread, err := model.Query[models.AIThread]().
			WhereEq("id", query.Thread).
			WhereEq("user_id", user.ID).
			First(r)
		if err != nil {
			if db.IsNotFound(err) {
				return web.Abort(http.StatusNotFound)
			}
			return web.Fail(err)
		}
		row := threadRow{ID: thread.ID, Title: thread.Title, ModelID: thread.ModelID, UpdatedAt: thread.UpdatedAt}
		activeThread = &row

		savedMessages, err := model.Query[models.AIMessage]().
			WhereEq("thread_id", thread.ID).
			OrderBy("id").
			Get(r)
		if err != nil {
			return web.Fail(err)
		}
		savedArtifacts, err := model.Query[models.AIArtifact]().
			WhereEq("thread_id", thread.ID).
			OrderBy("id").
			Get(r)
		if err != nil {
			return web.Fail(err)
		}

		artifactsByMessage := map[int64][]artifactRow{}
		for _, artifact := range savedArtifacts {
			artifactsByMessage[artifact.MessageID] = append(artifactsByMessage[artifact.MessageID], artifactRow{
				ID:        artifact.ID,
				MessageID: artifact.MessageID,
				Kind:      artifact.Kind,
				Title:     artifact.Title,
				Content:   artifact.Content,
				CreatedAt: artifact.CreatedAt,
			})
		}
		for _, message := range savedMessages {
			artifacts := artifactsByMessage[message.ID]
			if artifacts == nil {
				artifacts = []artifactRow{}
			}
			messages = append(messages, messageRow{
				ID:           message.ID,
				Role:         message.Role,
				Content:      message.Content,
				Thinking:     message.Thinking,
				Status:       message.Status,
				ErrorMessage: message.ErrorMessage,
				ModelName:    message.ModelName,
				CreatedAt:    message.CreatedAt,
				Artifacts:    artifacts,
			})
		}
	}

	modelOptions, err := availableModels(r)
	if err != nil {
		return web.Fail(err)
	}
	defaultModelID := int64(0)
	for _, option := range modelOptions {
		if option.IsDefault {
			defaultModelID = option.ID
			break
		}
	}
	if defaultModelID == 0 && len(modelOptions) > 0 {
		defaultModelID = modelOptions[0].ID
	}

	return inertia.Render("customer/Agent", inertia.Props{
		"threads":        threadRows,
		"activeThread":   activeThread,
		"messages":       messages,
		"models":         modelOptions,
		"defaultModelId": defaultModelID,
	})
}

func availableModels(r *web.Request) ([]modelOption, error) {
	providers, err := model.Query[models.AIProvider]().
		WhereEq("active", true).
		OrderBy("id").
		Get(r)
	if err != nil {
		return nil, err
	}
	providerByID := make(map[int64]models.AIProvider, len(providers))
	for _, provider := range providers {
		providerByID[provider.ID] = provider
	}

	aiModels, err := model.Query[models.AIModel]().
		WhereEq("enabled", true).
		OrderBy("id").
		Get(r)
	if err != nil {
		return nil, err
	}

	options := make([]modelOption, 0, len(aiModels))
	defaultOption := -1
	for _, aiModel := range aiModels {
		provider, ok := providerByID[aiModel.ProviderID]
		if !ok {
			continue
		}
		name := aiModel.DisplayName
		if name == "" {
			name = aiModel.ModelID
		}
		if aiModel.IsDefault && defaultOption < 0 {
			defaultOption = len(options)
		}
		options = append(options, modelOption{
			ID:           aiModel.ID,
			ModelID:      aiModel.ModelID,
			Name:         name,
			ProviderName: provider.Name,
			ProviderType: provider.Type,
			IsDefault:    aiModel.IsDefault,
		})
	}
	if defaultOption > 0 {
		options[0], options[defaultOption] = options[defaultOption], options[0]
	}

	return options, nil
}

func DestroyThread(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	thread, failure := loadOwnedThread(r, user.ID)
	if failure != nil {
		return failure
	}
	if failure := ensureThreadIdle(r, thread.ID); failure != nil {
		return failure
	}

	if err := model.Delete(r, &thread); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Chat deleted.")

	return web.JSON(map[string]any{"ok": true})
}

func DownloadArtifact(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	id, err := r.PathInt("id")
	if err != nil {
		return web.Abort(http.StatusNotFound)
	}

	artifact, err := model.Find[models.AIArtifact](r, id)
	if err != nil {
		if db.IsNotFound(err) {
			return web.Abort(http.StatusNotFound)
		}
		return web.Fail(err)
	}
	thread, err := model.Find[models.AIThread](r, artifact.ThreadID)
	if err != nil || thread.UserID != user.ID {
		if err != nil && !db.IsNotFound(err) {
			return web.Fail(err)
		}
		return web.Abort(http.StatusNotFound)
	}

	name := safeFilename(artifact.Title)
	if artifact.Kind == aiservice.ArtifactDOCX {
		data, err := aiservice.BuildDOCX(artifact.Content)
		if err != nil {
			return web.Fail(err)
		}
		return web.StreamDownload(name+".docx", func(w io.Writer) error {
			_, err := w.Write(data)
			return err
		}).WithHeader("Content-Type", "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
	}

	return web.HTML(artifact.Content).
		WithHeader("Content-Disposition", `attachment; filename="`+name+`.html"`)
}

func loadOwnedThread(r *web.Request, userID int64) (models.AIThread, *web.Response) {
	id, err := r.PathInt("id")
	if err != nil {
		return models.AIThread{}, respond.JSONError("Chat not found.", http.StatusNotFound)
	}
	thread, err := model.Query[models.AIThread]().
		WhereEq("id", id).
		WhereEq("user_id", userID).
		First(r)
	if err != nil {
		if db.IsNotFound(err) {
			return models.AIThread{}, respond.JSONError("Chat not found.", http.StatusNotFound)
		}
		return models.AIThread{}, web.Fail(err)
	}
	return thread, nil
}

func safeFilename(title string) string {
	var out strings.Builder
	lastDash := false
	for _, r := range strings.ToLower(strings.TrimSpace(title)) {
		if (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') {
			out.WriteRune(r)
			lastDash = false
		} else if !lastDash && out.Len() > 0 {
			out.WriteByte('-')
			lastDash = true
		}
	}
	name := strings.Trim(out.String(), "-")
	if name == "" {
		return "artifact"
	}
	if len(name) > 80 {
		name = strings.TrimRight(name[:80], "-")
	}
	return name
}
