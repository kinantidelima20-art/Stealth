package ai

import (
	"context"
	"fmt"
	"net/http"
	"strings"
	"unicode/utf8"

	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/handlers/respond"
	"app/models"
	aiservice "app/services/ai"
)

type providerRow struct {
	ID           int64  `json:"id"`
	Name         string `json:"name"`
	Type         string `json:"type"`
	BaseURL      string `json:"base_url"`
	KeyHint      string `json:"key_hint"`
	Active       bool   `json:"active"`
	ModelCount   int    `json:"model_count"`
	EnabledCount int    `json:"enabled_count"`
}

type modelRow struct {
	ID           int64  `json:"id"`
	ProviderID   int64  `json:"provider_id"`
	ProviderName string `json:"provider_name"`
	ProviderType string `json:"provider_type"`
	ModelID      string `json:"model_id"`
	DisplayName  string `json:"display_name"`
	Enabled      bool   `json:"enabled"`
	IsDefault    bool   `json:"is_default"`
	Manual       bool   `json:"manual"`
	Thinking     string `json:"thinking"`
}

type providerInput struct {
	Name    string `json:"name"`
	Type    string `json:"type"`
	BaseURL string `json:"base_url"`
	APIKey  string `json:"api_key"`
}

type modelInput struct {
	ProviderID  int64  `json:"provider_id"`
	ModelID     string `json:"model_id"`
	DisplayName string `json:"display_name"`
}

type displayNameInput struct {
	DisplayName string `json:"display_name"`
}

type thinkingInput struct {
	Thinking string `json:"thinking"`
}

func Show(r *web.Request) *web.Response {
	providers, err := model.Query[models.AIProvider]().OrderBy("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}
	aiModels, err := model.Query[models.AIModel]().OrderBy("provider_id").OrderBy("model_id").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	providerRows := make([]providerRow, 0, len(providers))
	providerIndex := make(map[int64]int, len(providers))
	providerByID := make(map[int64]models.AIProvider, len(providers))
	for _, provider := range providers {
		providerByID[provider.ID] = provider
		providerIndex[provider.ID] = len(providerRows)
		providerRows = append(providerRows, providerRow{
			ID:      provider.ID,
			Name:    provider.Name,
			Type:    provider.Type,
			BaseURL: provider.BaseURL,
			KeyHint: provider.KeyHint,
			Active:  provider.Active,
		})
	}

	modelRows := make([]modelRow, 0, len(aiModels))
	for _, aiModel := range aiModels {
		provider, ok := providerByID[aiModel.ProviderID]
		if !ok {
			continue
		}
		modelRows = append(modelRows, modelRow{
			ID:           aiModel.ID,
			ProviderID:   aiModel.ProviderID,
			ProviderName: provider.Name,
			ProviderType: provider.Type,
			ModelID:      aiModel.ModelID,
			DisplayName:  aiModel.DisplayName,
			Enabled:      aiModel.Enabled,
			IsDefault:    aiModel.IsDefault,
			Manual:       aiModel.Manual,
			Thinking:     aiservice.NormalizeThinking(aiModel.Thinking),
		})
		row := &providerRows[providerIndex[provider.ID]]
		row.ModelCount++
		if aiModel.Enabled {
			row.EnabledCount++
		}
	}

	return inertia.Render("admin/AI", inertia.Props{
		"providers": providerRows,
		"models":    modelRows,
	})
}

func StoreProvider(r *web.Request) *web.Response {
	input, err := r.JSON[providerInput]()
	if err != nil {
		return respond.JSONError("Invalid provider request.", http.StatusBadRequest)
	}

	input, message := validateProvider(input)
	if message != "" {
		return respond.JSONError(message, http.StatusUnprocessableEntity)
	}

	encrypted, hint, err := encryptProviderKey(r, input.APIKey)
	if err != nil {
		return respond.JSONError("Could not store the API key.", http.StatusInternalServerError)
	}

	provider := models.AIProvider{
		Name:    input.Name,
		Type:    input.Type,
		BaseURL: input.BaseURL,
		APIKey:  encrypted,
		KeyHint: hint,
		Active:  true,
	}
	if err := model.Create(r, &provider); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Provider saved.")

	return web.JSON(map[string]any{"ok": true, "id": provider.ID})
}

func UpdateProvider(r *web.Request) *web.Response {
	provider, failure := loadProvider(r)
	if failure != nil {
		return failure
	}

	input, err := r.JSON[providerInput]()
	if err != nil {
		return respond.JSONError("Invalid provider request.", http.StatusBadRequest)
	}

	input, message := validateProvider(input)
	if message != "" {
		return respond.JSONError(message, http.StatusUnprocessableEntity)
	}

	provider.Name = input.Name
	provider.Type = input.Type
	provider.BaseURL = input.BaseURL
	if input.APIKey != "" {
		encrypted, hint, err := encryptProviderKey(r, input.APIKey)
		if err != nil {
			return respond.JSONError("Could not store the API key.", http.StatusInternalServerError)
		}
		provider.APIKey = encrypted
		provider.KeyHint = hint
	}

	if err := model.Save(r, &provider); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Provider updated.")

	return web.JSON(map[string]any{"ok": true, "id": provider.ID})
}

func ToggleProvider(r *web.Request) *web.Response {
	provider, failure := loadProvider(r)
	if failure != nil {
		return failure
	}

	provider.Active = !provider.Active
	if err := model.Save(r, &provider); err != nil {
		return web.Fail(err)
	}

	if provider.Active {
		inertia.Flash(r, "toast", "Provider enabled.")
	} else {
		inertia.Flash(r, "toast", "Provider disabled.")
	}

	return web.JSON(map[string]any{"ok": true, "active": provider.Active})
}

func DestroyProvider(r *web.Request) *web.Response {
	provider, failure := loadProvider(r)
	if failure != nil {
		return failure
	}

	if err := model.Delete(r, &provider); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Provider deleted.")

	return web.JSON(map[string]any{"ok": true})
}

func TestProvider(r *web.Request) *web.Response {
	provider, failure := loadProvider(r)
	if failure != nil {
		return failure
	}

	key, err := providerKey(r, provider)
	if err != nil {
		return respond.JSONError("The stored API key could not be read.", http.StatusUnprocessableEntity)
	}

	ids, err := aiservice.FetchModels(r, provider.Type, provider.BaseURL, key)
	if err != nil {
		return respond.JSONError(err.Error(), http.StatusBadGateway)
	}

	message := "Connection successful."
	if len(ids) == 1 {
		message = "Connection successful. 1 model available."
	} else if len(ids) > 1 {
		message = fmt.Sprintf("Connection successful. %d models available.", len(ids))
	}
	return web.JSON(map[string]any{
		"ok":      true,
		"message": message,
		"count":   len(ids),
	})
}

func RefreshProvider(r *web.Request) *web.Response {
	provider, failure := loadProvider(r)
	if failure != nil {
		return failure
	}

	key, err := providerKey(r, provider)
	if err != nil {
		return respond.JSONError("The stored API key could not be read.", http.StatusUnprocessableEntity)
	}

	ids, err := aiservice.FetchModels(r, provider.Type, provider.BaseURL, key)
	if err != nil {
		return respond.JSONError(err.Error(), http.StatusBadGateway)
	}
	if len(ids) == 0 {
		return respond.JSONError("The provider returned no models.", http.StatusBadGateway)
	}

	existing, err := model.Query[models.AIModel]().WhereEq("provider_id", provider.ID).Get(r)
	if err != nil {
		return web.Fail(err)
	}

	fetched := make(map[string]bool, len(ids))
	for _, id := range ids {
		fetched[id] = true
	}

	threads, err := model.Query[models.AIThread]().Get(r)
	if err != nil {
		return web.Fail(err)
	}
	referenced := make(map[int64]bool)
	for _, thread := range threads {
		if thread.ModelID > 0 {
			referenced[thread.ModelID] = true
		}
	}

	added, removed := 0, 0
	err = db.Transaction(r, func(ctx context.Context) error {
		for _, id := range ids {
			found := false
			for _, aiModel := range existing {
				if aiModel.ModelID == id {
					found = true
					break
				}
			}
			if found {
				continue
			}
			created := models.AIModel{ProviderID: provider.ID, ModelID: id}
			if err := model.Create(ctx, &created); err != nil {
				return err
			}
			added++
		}

		for i := range existing {
			aiModel := existing[i]
			if aiModel.Manual || fetched[aiModel.ModelID] {
				continue
			}
			if referenced[aiModel.ID] {
				if aiModel.Enabled || aiModel.IsDefault {
					aiModel.Enabled = false
					aiModel.IsDefault = false
					if err := model.Save(ctx, &aiModel); err != nil {
						return err
					}
				}
				continue
			}
			if err := model.Delete(ctx, &aiModel); err != nil {
				return err
			}
			removed++
		}

		return nil
	})
	if err != nil {
		return web.Fail(err)
	}

	message := "Models refreshed."
	if added > 0 || removed > 0 {
		message = fmt.Sprintf("Models refreshed: %d added, %d removed.", added, removed)
	}
	inertia.Flash(r, "toast", message)

	return web.JSON(map[string]any{
		"ok":      true,
		"added":   added,
		"removed": removed,
		"count":   len(ids),
	})
}

func StoreModel(r *web.Request) *web.Response {
	input, err := r.JSON[modelInput]()
	if err != nil {
		return respond.JSONError("Invalid model request.", http.StatusBadRequest)
	}

	input.ModelID = strings.TrimSpace(input.ModelID)
	input.DisplayName = strings.TrimSpace(input.DisplayName)
	if input.ProviderID <= 0 {
		return respond.JSONError("Choose a provider.", http.StatusUnprocessableEntity)
	}
	if input.ModelID == "" {
		return respond.JSONError("Model ID is required.", http.StatusUnprocessableEntity)
	}
	if utf8.RuneCountInString(input.ModelID) > 200 || utf8.RuneCountInString(input.DisplayName) > 200 {
		return respond.JSONError("Model details are too long.", http.StatusUnprocessableEntity)
	}

	if _, err := model.Find[models.AIProvider](r, input.ProviderID); err != nil {
		if db.IsNotFound(err) {
			return respond.JSONError("Provider not found.", http.StatusNotFound)
		}
		return web.Fail(err)
	}

	_, err = model.Query[models.AIModel]().
		WhereEq("provider_id", input.ProviderID).
		WhereEq("model_id", input.ModelID).
		First(r)
	if err == nil {
		return respond.JSONError("That model already exists for this provider.", http.StatusConflict)
	}
	if !db.IsNotFound(err) {
		return web.Fail(err)
	}

	aiModel := models.AIModel{
		ProviderID:  input.ProviderID,
		ModelID:     input.ModelID,
		DisplayName: input.DisplayName,
		Manual:      true,
	}
	if err := model.Create(r, &aiModel); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Model added.")

	return web.JSON(map[string]any{"ok": true, "id": aiModel.ID})
}

func UpdateModelDisplayName(r *web.Request) *web.Response {
	aiModel, failure := loadModel(r)
	if failure != nil {
		return failure
	}

	input, err := r.JSON[displayNameInput]()
	if err != nil {
		return respond.JSONError("Invalid model request.", http.StatusBadRequest)
	}
	input.DisplayName = strings.TrimSpace(input.DisplayName)
	if utf8.RuneCountInString(input.DisplayName) > 200 {
		return respond.JSONError("Display name is too long.", http.StatusUnprocessableEntity)
	}

	aiModel.DisplayName = input.DisplayName
	if err := model.Save(r, &aiModel); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Display name updated.")

	return web.JSON(map[string]any{"ok": true})
}

func UpdateModelThinking(r *web.Request) *web.Response {
	aiModel, failure := loadModel(r)
	if failure != nil {
		return failure
	}

	input, err := r.JSON[thinkingInput]()
	if err != nil {
		return respond.JSONError("Invalid model request.", http.StatusBadRequest)
	}
	value := strings.ToLower(strings.TrimSpace(input.Thinking))
	if value != aiservice.ThinkingDefault && aiservice.NormalizeThinking(value) != value {
		return respond.JSONError("Choose a valid thinking mode.", http.StatusUnprocessableEntity)
	}

	aiModel.Thinking = value
	if err := model.Save(r, &aiModel); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Thinking setting updated.")

	return web.JSON(map[string]any{"ok": true, "thinking": value})
}

func ToggleModel(r *web.Request) *web.Response {
	aiModel, failure := loadModel(r)
	if failure != nil {
		return failure
	}

	aiModel.Enabled = !aiModel.Enabled
	if !aiModel.Enabled {
		aiModel.IsDefault = false
	}
	if err := model.Save(r, &aiModel); err != nil {
		return web.Fail(err)
	}

	if aiModel.Enabled {
		inertia.Flash(r, "toast", "Model enabled.")
	} else {
		inertia.Flash(r, "toast", "Model disabled.")
	}

	return web.JSON(map[string]any{"ok": true, "enabled": aiModel.Enabled})
}

func SetDefaultModel(r *web.Request) *web.Response {
	aiModel, failure := loadModel(r)
	if failure != nil {
		return failure
	}

	provider, err := model.Find[models.AIProvider](r, aiModel.ProviderID)
	if err != nil {
		if db.IsNotFound(err) {
			return respond.JSONError("Model not found.", http.StatusNotFound)
		}
		return web.Fail(err)
	}
	if !provider.Active {
		return respond.JSONError("Enable the provider before making its model the default.", http.StatusUnprocessableEntity)
	}

	err = db.Transaction(r, func(ctx context.Context) error {
		if _, err := model.Query[models.AIModel]().
			WhereEq("is_default", true).
			Update(ctx, db.Values{"is_default": false}); err != nil {
			return err
		}
		aiModel.Enabled = true
		aiModel.IsDefault = true
		return model.Save(ctx, &aiModel)
	})
	if err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Default model updated.")

	return web.JSON(map[string]any{"ok": true})
}

func DestroyModel(r *web.Request) *web.Response {
	aiModel, failure := loadModel(r)
	if failure != nil {
		return failure
	}

	if err := model.Delete(r, &aiModel); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Model deleted.")

	return web.JSON(map[string]any{"ok": true})
}

func validateProvider(input providerInput) (providerInput, string) {
	input.Name = strings.TrimSpace(input.Name)
	input.Type = strings.TrimSpace(input.Type)
	input.APIKey = strings.TrimSpace(input.APIKey)

	if input.Name == "" {
		return input, "Provider name is required."
	}
	if utf8.RuneCountInString(input.Name) > 80 {
		return input, "Provider name is too long."
	}
	if input.Type != models.AIProviderOpenAI && input.Type != models.AIProviderAnthropic {
		return input, "Choose a valid provider type."
	}
	baseURL, err := aiservice.NormalizeBaseURL(input.BaseURL)
	if err != nil {
		return input, err.Error()
	}
	if len(baseURL) > 500 {
		return input, "Base URL is too long."
	}
	input.BaseURL = baseURL
	if len(input.APIKey) > 1000 {
		return input, "API key is too long."
	}

	return input, ""
}

func encryptProviderKey(ctx context.Context, key string) (string, string, error) {
	if key == "" {
		return "", "", nil
	}
	encrypted, err := aiservice.EncryptKey(ctx, key)
	if err != nil {
		return "", "", err
	}
	return encrypted, aiservice.KeyHint(key), nil
}

func providerKey(ctx context.Context, provider models.AIProvider) (string, error) {
	if provider.APIKey == "" {
		return "", nil
	}
	return aiservice.DecryptKey(ctx, provider.APIKey)
}

func loadProvider(r *web.Request) (models.AIProvider, *web.Response) {
	id, err := r.PathInt("id")
	if err != nil {
		return models.AIProvider{}, respond.JSONError("Provider not found.", http.StatusNotFound)
	}
	provider, err := model.Find[models.AIProvider](r, id)
	if err != nil {
		if db.IsNotFound(err) {
			return models.AIProvider{}, respond.JSONError("Provider not found.", http.StatusNotFound)
		}
		return models.AIProvider{}, web.Fail(err)
	}
	return provider, nil
}

func loadModel(r *web.Request) (models.AIModel, *web.Response) {
	id, err := r.PathInt("id")
	if err != nil {
		return models.AIModel{}, respond.JSONError("Model not found.", http.StatusNotFound)
	}
	aiModel, err := model.Find[models.AIModel](r, id)
	if err != nil {
		if db.IsNotFound(err) {
			return models.AIModel{}, respond.JSONError("Model not found.", http.StatusNotFound)
		}
		return models.AIModel{}, web.Fail(err)
	}
	return aiModel, nil
}
