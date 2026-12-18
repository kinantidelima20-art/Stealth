package agent

import (
	"context"
	"io"
	"net/http"
	"strconv"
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
	Thread string `json:"thread"`
}

type threadsQuery struct {
	Page int `json:"page"`
}

type messagesQuery struct {
	Before int64 `json:"before"`
	Limit  int   `json:"limit"`
}

const (
	threadPageSize  = 30
	messagePageSize = 50
)

type threadRow struct {
	ID        int64     `json:"id"`
	PublicID  string    `json:"public_id"`
	Title     string    `json:"title"`
	ModelID   int64     `json:"model_id"`
	UpdatedAt time.Time `json:"updated_at"`
}

func threadRowFrom(thread models.AIThread) threadRow {
	return threadRow{
		ID:        thread.ID,
		PublicID:  thread.PublicID,
		Title:     thread.Title,
		ModelID:   thread.ModelID,
		UpdatedAt: thread.UpdatedAt,
	}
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

	threadRows, hasMoreThreads, err := loadThreads(r, user.ID, threadPageSize, 0)
	if err != nil {
		return web.Fail(err)
	}

	var activeThread *threadRow
	messages := []messageRow{}
	hasMoreMessages := false
	identifier := strings.TrimSpace(r.PathValue("id"))
	if identifier == "" {
		identifier = strings.TrimSpace(query.Thread)
	}
	if identifier != "" {
		thread, err := findOwnedThread(r, user.ID, identifier)
		if err != nil {
			if db.IsNotFound(err) {
				return web.Abort(http.StatusNotFound)
			}
			return web.Fail(err)
		}
		row := threadRowFrom(thread)
		activeThread = &row

		messages, hasMoreMessages, err = loadMessages(r, thread.ID, 0, messagePageSize)
		if err != nil {
			return web.Fail(err)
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
		"threads":         threadRows,
		"hasMoreThreads":  hasMoreThreads,
		"activeThread":    activeThread,
		"messages":        messages,
		"hasMoreMessages": hasMoreMessages,
		"models":          modelOptions,
		"defaultModelId":  defaultModelID,
	})
}

func loadThreads(ctx context.Context, userID int64, limit, offset int) ([]threadRow, bool, error) {
	threads, err := model.Query[models.AIThread]().
		WhereEq("user_id", userID).
		OrderByDesc("updated_at").
		OrderByDesc("id").
		Limit(limit + 1).
		Offset(offset).
		Get(ctx)
	if err != nil {
		return nil, false, err
	}
	hasMore := len(threads) > limit
	if hasMore {
		threads = threads[:limit]
	}
	rows := make([]threadRow, 0, len(threads))
	for _, thread := range threads {
		rows = append(rows, threadRowFrom(thread))
	}
	return rows, hasMore, nil
}

func loadMessages(ctx context.Context, threadID, before int64, limit int) ([]messageRow, bool, error) {
	if limit <= 0 || limit > 100 {
		limit = messagePageSize
	}
	query := model.Query[models.AIMessage]().WhereEq("thread_id", threadID)
	if before > 0 {
		query = query.Where("id", "<", before)
	}
	saved, err := query.OrderByDesc("id").Limit(limit + 1).Get(ctx)
	if err != nil {
		return nil, false, err
	}
	hasMore := len(saved) > limit
	if hasMore {
		saved = saved[:limit]
	}
	for left, right := 0, len(saved)-1; left < right; left, right = left+1, right-1 {
		saved[left], saved[right] = saved[right], saved[left]
	}

	ids := make([]int64, 0, len(saved))
	for _, message := range saved {
		ids = append(ids, message.ID)
	}
	artifactsByMessage := map[int64][]artifactRow{}
	if len(ids) > 0 {
		artifacts, err := model.Query[models.AIArtifact]().
			WhereIn("message_id", ids).
			OrderBy("id").
			Get(ctx)
		if err != nil {
			return nil, false, err
		}
		for _, artifact := range artifacts {
			artifactsByMessage[artifact.MessageID] = append(artifactsByMessage[artifact.MessageID], artifactRow{
				ID:        artifact.ID,
				MessageID: artifact.MessageID,
				Kind:      artifact.Kind,
				Title:     artifact.Title,
				Content:   artifact.Content,
				CreatedAt: artifact.CreatedAt,
			})
		}
	}

	rows := make([]messageRow, 0, len(saved))
	for _, message := range saved {
		artifacts := artifactsByMessage[message.ID]
		if artifacts == nil {
			artifacts = []artifactRow{}
		}
		rows = append(rows, messageRow{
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
	return rows, hasMore, nil
}

func Threads(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	query, err := r.Query[threadsQuery]()
	if err != nil {
		return web.Fail(err)
	}
	page := query.Page
	if page < 1 {
		page = 1
	}
	rows, hasMore, err := loadThreads(r, user.ID, threadPageSize, (page-1)*threadPageSize)
	if err != nil {
		return web.Fail(err)
	}
	return web.JSON(map[string]any{
		"threads":  rows,
		"has_more": hasMore,
	})
}

func Messages(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	thread, failure := loadOwnedThread(r, user.ID)
	if failure != nil {
		return failure
	}
	query, err := r.Query[messagesQuery]()
	if err != nil {
		return web.Fail(err)
	}
	rows, hasMore, err := loadMessages(r, thread.ID, query.Before, query.Limit)
	if err != nil {
		return web.Fail(err)
	}
	return web.JSON(map[string]any{
		"messages": rows,
		"has_more": hasMore,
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
	identifier := strings.TrimSpace(r.PathValue("id"))
	if identifier == "" {
		return models.AIThread{}, respond.JSONError("Chat not found.", http.StatusNotFound)
	}
	thread, err := findOwnedThread(r, userID, identifier)
	if err != nil {
		if db.IsNotFound(err) {
			return models.AIThread{}, respond.JSONError("Chat not found.", http.StatusNotFound)
		}
		return models.AIThread{}, web.Fail(err)
	}
	return thread, nil
}

func findOwnedThread(ctx context.Context, userID int64, identifier string) (models.AIThread, error) {
	query := model.Query[models.AIThread]().WhereEq("user_id", userID)
	if id, err := strconv.ParseInt(identifier, 10, 64); err == nil {
		query = query.WhereEq("id", id)
	} else {
		query = query.WhereEq("public_id", identifier)
	}
	return query.First(ctx)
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
