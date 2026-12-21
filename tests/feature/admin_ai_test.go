package feature_test

import (
	"encoding/json"
	"net/http"
	"testing"

	"go.laravel.com/crypt"
	"go.laravel.com/httpclienttest"
	"go.laravel.com/laraveltest"
	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestGuestAndCustomerCannotAccessAdminAI(t *testing.T) {
	client := tests.New(t)
	client.Get("/admin/ai").AssertRedirect("/login")

	user := client.Create(factories.User)
	client.ActingAs(&user).Get("/admin/ai").AssertRedirect("/dashboard")
}

func TestAdminCanViewAdminAI(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))

	client.ActingAs(&admin).Get("/admin/ai").AssertOK().
		AssertInertia("admin/AI").
		AssertProp("providers", []any{}).
		AssertProp("models", []any{})
}

func TestProviderIsEncryptedAndKeyIsMasked(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	acting := client.ActingAs(&admin)

	id := createTestProvider(t, acting, map[string]any{
		"name":     "OpenAI",
		"type":     "openai",
		"base_url": "https://api.openai.com/v1/",
		"api_key":  "sk-secret-1234",
	})

	provider, err := model.Query[models.AIProvider]().Find(acting.Context(), id)
	if err != nil {
		t.Fatal(err)
	}
	if provider.APIKey == "sk-secret-1234" || provider.APIKey == "" {
		t.Fatalf("expected the API key to be encrypted at rest, got %q", provider.APIKey)
	}
	plain, err := crypt.DecryptString(acting.Context(), provider.APIKey)
	if err != nil {
		t.Fatal(err)
	}
	if plain != "sk-secret-1234" {
		t.Fatalf("decrypted key = %q, want sk-secret-1234", plain)
	}
	if provider.KeyHint != "••••1234" {
		t.Fatalf("key hint = %q, want ••••1234", provider.KeyHint)
	}
	if provider.BaseURL != "https://api.openai.com/v1" {
		t.Fatalf("base URL = %q, want trailing slash removed", provider.BaseURL)
	}

	acting.Get("/admin/ai").AssertOK().
		AssertInertia("admin/AI").
		AssertProp("providers.0.name", "OpenAI").
		AssertProp("providers.0.key_hint", "••••1234").
		AssertDontSee("sk-secret-1234")
}

func TestProviderRejectsUnsafeBaseURL(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	acting := client.ActingAs(&admin)

	for _, baseURL := range []string{
		"ftp://example.com",
		"file:///etc/passwd",
		"https://user:pass@example.com/v1",
		"https://example.com/v1?token=secret",
		"not a url",
	} {
		res := acting.PostJSON("/admin/ai/providers", map[string]any{
			"name":     "Bad",
			"type":     "openai",
			"base_url": baseURL,
			"api_key":  "sk-secret",
		})
		res.AssertStatus(http.StatusUnprocessableEntity)
		res.AssertDontSee("sk-secret")
	}

	acting.PostJSON("/admin/ai/providers", map[string]any{
		"name":     "",
		"type":     "openai",
		"base_url": "https://example.com/v1",
		"api_key":  "sk-secret",
	}).AssertStatus(http.StatusUnprocessableEntity)

	acting.PostJSON("/admin/ai/providers", map[string]any{
		"name":     "Bad type",
		"type":     "other",
		"base_url": "https://example.com/v1",
		"api_key":  "sk-secret",
	}).AssertStatus(http.StatusUnprocessableEntity)

	acting.AssertDatabaseCount("ai_providers", 0)
}

func TestProviderUpdateKeepsKeyWhenBlankAndReplacesWhenGiven(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	acting := client.ActingAs(&admin)

	id := createTestProvider(t, acting, map[string]any{
		"name":     "OpenAI",
		"type":     "openai",
		"base_url": "https://api.openai.com/v1",
		"api_key":  "sk-old-1234",
	})

	original, err := model.Query[models.AIProvider]().Find(acting.Context(), id)
	if err != nil {
		t.Fatal(err)
	}

	acting.PostJSON("/admin/ai/providers/"+itoa64(id), map[string]any{
		"name":     "OpenAI Main",
		"type":     "openai",
		"base_url": "https://api.openai.com/v1/",
		"api_key":  "",
	}).AssertOK()

	updated, err := model.Query[models.AIProvider]().Find(acting.Context(), id)
	if err != nil {
		t.Fatal(err)
	}
	if updated.Name != "OpenAI Main" {
		t.Fatalf("name = %q, want OpenAI Main", updated.Name)
	}
	if updated.APIKey != original.APIKey || updated.KeyHint != "••••1234" {
		t.Fatal("expected blank key on update to keep the existing encrypted key")
	}

	acting.PostJSON("/admin/ai/providers/"+itoa64(id), map[string]any{
		"name":     "OpenAI Main",
		"type":     "openai",
		"base_url": "https://api.openai.com/v1",
		"api_key":  "sk-new-5678",
	}).AssertOK()

	updated, err = model.Query[models.AIProvider]().Find(acting.Context(), id)
	if err != nil {
		t.Fatal(err)
	}
	plain, err := crypt.DecryptString(acting.Context(), updated.APIKey)
	if err != nil {
		t.Fatal(err)
	}
	if plain != "sk-new-5678" || updated.KeyHint != "••••5678" {
		t.Fatalf("replaced key = %q hint = %q, want sk-new-5678 and ••••5678", plain, updated.KeyHint)
	}
}

func TestProviderToggleAndDeleteRemovesModels(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	acting := client.ActingAs(&admin)

	id := createTestProvider(t, acting, map[string]any{
		"name":     "DeepSeek",
		"type":     "openai",
		"base_url": "https://api.deepseek.com/v1",
		"api_key":  "sk-deepseek-1234",
	})

	acting.PostJSON("/admin/ai/models", map[string]any{
		"provider_id": id,
		"model_id":    "deepseek-chat",
	}).AssertOK()

	acting.PostJSON("/admin/ai/providers/"+itoa64(id)+"/toggle-active", map[string]any{}).
		AssertOK().
		AssertJSONPath("active", false)

	acting.Get("/admin/ai").AssertOK().
		AssertProp("providers.0.active", false)

	acting.PostJSON("/admin/ai/providers/"+itoa64(id)+"/delete", map[string]any{}).AssertOK()
	acting.AssertDatabaseCount("ai_providers", 0)
	acting.AssertDatabaseCount("ai_models", 0)
}

func TestTestConnectionFetchesModelsWithoutSavingThem(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	acting := client.ActingAs(&admin)

	id := createTestProvider(t, acting, map[string]any{
		"name":     "OpenAI",
		"type":     "openai",
		"base_url": "https://api.example.test/v1",
		"api_key":  "sk-test-secret",
	})

	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.example.test/v1/models", httpclienttest.JSON(map[string]any{
			"data": []any{
				map[string]any{"id": "model-b"},
				map[string]any{"id": "model-a"},
			},
		}))

	res := acting.PostJSON("/admin/ai/providers/"+itoa64(id)+"/test", map[string]any{})
	res.AssertOK().AssertJSONPath("count", 2)
	res.AssertSee("2 models available")
	res.AssertDontSee("sk-test-secret")

	fake.AssertSent(func(req *httpclienttest.Request) bool {
		return req.Method == http.MethodGet &&
			req.URL == "https://api.example.test/v1/models" &&
			req.Header.Get("Authorization") == "Bearer sk-test-secret"
	})
	acting.AssertDatabaseCount("ai_models", 0)
}

func TestProviderFetchFailureIsReturnedWithoutLeakingKey(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	acting := client.ActingAs(&admin)

	id := createTestProvider(t, acting, map[string]any{
		"name":     "OpenAI",
		"type":     "openai",
		"base_url": "https://api.example.test/v1",
		"api_key":  "sk-test-secret",
	})

	httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.example.test/v1/models", httpclienttest.Status(http.StatusUnauthorized))

	res := acting.PostJSON("/admin/ai/providers/"+itoa64(id)+"/refresh", map[string]any{})
	res.AssertStatus(http.StatusBadGateway)
	res.AssertDontSee("sk-test-secret")
	acting.AssertDatabaseCount("ai_models", 0)
}

func TestProviderRequestsIgnoreSDKEnvironmentCredentials(t *testing.T) {
	t.Setenv("OPENAI_API_KEY", "env-openai-key")
	t.Setenv("OPENAI_ADMIN_KEY", "env-admin-key")
	t.Setenv("OPENAI_ORG_ID", "env-org")
	t.Setenv("OPENAI_PROJECT_ID", "env-project")
	t.Setenv("OPENAI_BASE_URL", "https://env.example.test/v1")
	t.Setenv("OPENAI_CUSTOM_HEADERS", "X-Env-Header: leaked")
	t.Setenv("ANTHROPIC_API_KEY", "env-anthropic-key")
	t.Setenv("ANTHROPIC_AUTH_TOKEN", "env-auth-token")
	t.Setenv("ANTHROPIC_BASE_URL", "https://env.example.test")
	t.Setenv("ANTHROPIC_CUSTOM_HEADERS", "X-Env-Header: leaked")

	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	acting := client.ActingAs(&admin)

	openAIID := createTestProvider(t, acting, map[string]any{
		"name":     "OpenAI",
		"type":     "openai",
		"base_url": "https://api.openai.test/v1",
		"api_key":  "sk-own-key",
	})
	anthropicID := createTestProvider(t, acting, map[string]any{
		"name":     "Anthropic",
		"type":     "anthropic",
		"base_url": "https://api.anthropic.test",
		"api_key":  "sk-ant-own-key",
	})

	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.openai.test/v1/models", httpclienttest.JSON(map[string]any{"data": []any{map[string]any{"id": "gpt-4.1"}}})).
		Respond("api.anthropic.test/v1/models", httpclienttest.JSON(map[string]any{"data": []any{map[string]any{"id": "claude-sonnet-4-5"}}}))

	acting.PostJSON("/admin/ai/providers/"+itoa64(openAIID)+"/refresh", map[string]any{}).AssertOK()
	acting.PostJSON("/admin/ai/providers/"+itoa64(anthropicID)+"/refresh", map[string]any{}).AssertOK()

	sent := fake.Sent()
	if len(sent) != 2 {
		t.Fatalf("expected 2 provider requests, got %d", len(sent))
	}
	openAIReq, anthropicReq := sent[0], sent[1]
	if openAIReq.URL != "https://api.openai.test/v1/models" || anthropicReq.URL != "https://api.anthropic.test/v1/models" {
		t.Fatalf("provider base URL came from the environment: %s, %s", openAIReq.URL, anthropicReq.URL)
	}
	if openAIReq.Header.Get("Authorization") != "Bearer sk-own-key" {
		t.Fatalf("openai auth header = %q", openAIReq.Header.Get("Authorization"))
	}
	if anthropicReq.Header.Get("x-api-key") != "sk-ant-own-key" {
		t.Fatalf("anthropic key header = %q", anthropicReq.Header.Get("x-api-key"))
	}
	for _, req := range sent {
		if req.Header.Get("OpenAI-Organization") != "" || req.Header.Get("OpenAI-Project") != "" || req.Header.Get("X-Env-Header") != "" {
			t.Fatalf("environment header leaked into provider request: %v", req.Header)
		}
		if req.Header.Get("Authorization") == "Bearer env-openai-key" || req.Header.Get("x-api-key") == "env-anthropic-key" {
			t.Fatalf("environment key leaked into provider request")
		}
	}
}

func TestRefreshSyncsFetchedModelsAndPreservesStateAndManualModels(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	acting := client.ActingAs(&admin)

	id := createTestProvider(t, acting, map[string]any{
		"name":     "OpenAI",
		"type":     "openai",
		"base_url": "https://api.example.test/v1",
		"api_key":  "sk-test-secret",
	})

	ids := []string{"model-b", "model-a"}
	httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.example.test/v1/models", httpclienttest.AnswerFunc(func(req *httpclienttest.Request) httpclienttest.Answer {
			data := make([]any, 0, len(ids))
			for _, id := range ids {
				data = append(data, map[string]any{"id": id})
			}
			return httpclienttest.JSON(map[string]any{"data": data})
		}))

	acting.PostJSON("/admin/ai/providers/"+itoa64(id)+"/refresh", map[string]any{}).
		AssertOK().
		AssertJSON(map[string]any{"ok": true, "added": 2, "removed": 0, "count": 2})

	models, err := model.Query[models.AIModel]().OrderBy("model_id").Get(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if len(models) != 2 || models[0].ModelID != "model-a" || models[0].Enabled || models[0].IsDefault {
		t.Fatalf("fetched models should start disabled: %+v", models)
	}

	acting.PostJSON("/admin/ai/models/"+itoa64(models[0].ID)+"/toggle-enabled", map[string]any{}).AssertOK()
	acting.PostJSON("/admin/ai/models/"+itoa64(models[0].ID)+"/default", map[string]any{}).AssertOK()
	acting.PostJSON("/admin/ai/models", map[string]any{
		"provider_id": id,
		"model_id":    "manual-model",
	}).AssertOK()

	ids = []string{"model-a", "model-c"}
	acting.PostJSON("/admin/ai/providers/"+itoa64(id)+"/refresh", map[string]any{}).
		AssertOK().
		AssertJSON(map[string]any{"ok": true, "added": 1, "removed": 1, "count": 2})

	acting.Get("/admin/ai").AssertOK().
		AssertInertia("admin/AI").
		AssertProp("models.0.model_id", "manual-model").
		AssertProp("models.0.enabled", false).
		AssertProp("models.1.model_id", "model-a").
		AssertProp("models.1.enabled", true).
		AssertProp("models.1.is_default", true).
		AssertProp("models.2.model_id", "model-c").
		AssertProp("models.2.enabled", false)

	acting.AssertDatabaseMissing("ai_models", map[string]any{"model_id": "model-b"})
}

func TestRefreshPreservesAndDisablesReferencedRemovedModel(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	acting := client.ActingAs(&admin)

	id := createTestProvider(t, acting, map[string]any{
		"name":     "OpenAI",
		"type":     "openai",
		"base_url": "https://api.example.test/v1",
		"api_key":  "sk-test-secret",
	})

	ids := []string{"model-old", "model-new"}
	httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.example.test/v1/models", httpclienttest.AnswerFunc(func(req *httpclienttest.Request) httpclienttest.Answer {
			data := make([]any, 0, len(ids))
			for _, id := range ids {
				data = append(data, map[string]any{"id": id})
			}
			return httpclienttest.JSON(map[string]any{"data": data})
		}))

	acting.PostJSON("/admin/ai/providers/"+itoa64(id)+"/refresh", map[string]any{}).AssertOK()
	aiModels, err := model.Query[models.AIModel]().OrderBy("model_id").Get(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if len(aiModels) != 2 || aiModels[0].ModelID != "model-new" {
		t.Fatalf("unexpected models after first refresh: %+v", aiModels)
	}
	oldModel := aiModels[1]
	if oldModel.ModelID != "model-old" {
		t.Fatalf("unexpected models after first refresh: %+v", aiModels)
	}

	acting.PostJSON("/admin/ai/models/"+itoa64(oldModel.ID)+"/toggle-enabled", map[string]any{}).AssertOK()
	acting.PostJSON("/admin/ai/models/"+itoa64(oldModel.ID)+"/default", map[string]any{}).AssertOK()

	thread := models.AIThread{UserID: admin.ID, Title: "Uses old model", ModelID: oldModel.ID}
	if err := model.Create(acting.Context(), &thread); err != nil {
		t.Fatal(err)
	}

	ids = []string{"model-new"}
	acting.PostJSON("/admin/ai/providers/"+itoa64(id)+"/refresh", map[string]any{}).
		AssertOK().
		AssertJSON(map[string]any{"ok": true, "added": 0, "removed": 0, "count": 1})

	stored, err := model.Find[models.AIModel](acting.Context(), oldModel.ID)
	if err != nil {
		t.Fatal(err)
	}
	if stored.Enabled || stored.IsDefault {
		t.Fatalf("referenced removed model should be preserved disabled and non-default: %+v", stored)
	}
	acting.AssertDatabaseCount("ai_models", 2)
}

func TestAdminCanConfigureModelThinking(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	acting := client.ActingAs(&admin)

	id := createTestProvider(t, acting, map[string]any{
		"name":     "DeepSeek",
		"type":     "openai",
		"base_url": "https://api.deepseek.com/v1",
		"api_key":  "sk-deepseek-1234",
	})
	acting.PostJSON("/admin/ai/models", map[string]any{
		"provider_id": id,
		"model_id":    "deepseek-v4.1-flash",
	}).AssertOK()

	aiModels, err := model.Query[models.AIModel]().First(acting.Context())
	if err != nil {
		t.Fatal(err)
	}

	acting.PostJSON("/admin/ai/models/"+itoa64(aiModels.ID)+"/thinking", map[string]any{"thinking": "high"}).
		AssertOK().
		AssertJSON(map[string]any{"ok": true, "thinking": "high"})
	acting.Get("/admin/ai").AssertOK().
		AssertInertia("admin/AI").
		AssertProp("models.0.thinking", "high")

	acting.PostJSON("/admin/ai/models/"+itoa64(aiModels.ID)+"/thinking", map[string]any{"thinking": "off"}).AssertOK()
	updated, err := model.Find[models.AIModel](acting.Context(), aiModels.ID)
	if err != nil {
		t.Fatal(err)
	}
	if updated.Thinking != "off" {
		t.Fatalf("thinking = %q, want off", updated.Thinking)
	}

	acting.PostJSON("/admin/ai/models/"+itoa64(aiModels.ID)+"/thinking", map[string]any{"thinking": "turbo"}).
		AssertStatus(http.StatusUnprocessableEntity)
	acting.Get("/admin/ai").AssertOK().
		AssertInertia("admin/AI").
		AssertProp("models.0.thinking", "off")
}

func TestAnthropicModelFetchUsesV1EndpointAndHeaders(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	acting := client.ActingAs(&admin)

	id := createTestProvider(t, acting, map[string]any{
		"name":     "Anthropic",
		"type":     "anthropic",
		"base_url": "https://api.anthropic.test",
		"api_key":  "sk-ant-secret",
	})

	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.anthropic.test/v1/models", httpclienttest.JSON(map[string]any{
			"data": []any{
				map[string]any{"id": "claude-sonnet-4-5"},
			},
		}))

	acting.PostJSON("/admin/ai/providers/"+itoa64(id)+"/refresh", map[string]any{}).
		AssertOK().
		AssertJSON(map[string]any{"ok": true, "added": 1, "removed": 0, "count": 1})

	fake.AssertSent(func(req *httpclienttest.Request) bool {
		return req.URL == "https://api.anthropic.test/v1/models" &&
			req.Header.Get("x-api-key") == "sk-ant-secret" &&
			req.Header.Get("anthropic-version") == "2023-06-01"
	})
}

func TestDefaultModelRequiresAnActiveProvider(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	acting := client.ActingAs(&admin)

	providerID := createTestProvider(t, acting, map[string]any{
		"name":     "OpenAI",
		"type":     "openai",
		"base_url": "https://api.example.test/v1",
		"api_key":  "sk-test-secret",
	})
	acting.PostJSON("/admin/ai/models", map[string]any{
		"provider_id": providerID,
		"model_id":    "gpt-4.1",
	}).AssertOK()

	aiModels, err := model.Query[models.AIModel]().First(acting.Context())
	if err != nil {
		t.Fatal(err)
	}

	acting.PostJSON("/admin/ai/providers/"+itoa64(providerID)+"/toggle-active", map[string]any{}).AssertOK()

	acting.PostJSON("/admin/ai/models/"+itoa64(aiModels.ID)+"/default", map[string]any{}).
		AssertStatus(http.StatusUnprocessableEntity)

	stored, err := model.Find[models.AIModel](acting.Context(), aiModels.ID)
	if err != nil {
		t.Fatal(err)
	}
	if stored.IsDefault || stored.Enabled {
		t.Fatalf("model from an inactive provider must not become the default: %+v", stored)
	}
}

func TestManualModelLifecycle(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))
	acting := client.ActingAs(&admin)

	providerID := createTestProvider(t, acting, map[string]any{
		"name":     "Custom",
		"type":     "openai",
		"base_url": "http://localhost:11434/v1",
		"api_key":  "",
	})

	acting.PostJSON("/admin/ai/models", map[string]any{
		"provider_id":  providerID,
		"model_id":     "llama3",
		"display_name": "Llama 3",
	}).AssertOK()

	acting.PostJSON("/admin/ai/models", map[string]any{
		"provider_id": providerID,
		"model_id":    "llama3",
	}).AssertStatus(http.StatusConflict)

	first, err := model.Query[models.AIModel]().WhereEq("model_id", "llama3").First(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if !first.Manual || first.Enabled || first.DisplayName != "Llama 3" {
		t.Fatalf("unexpected manual model: %+v", first)
	}

	acting.PostJSON("/admin/ai/models/"+itoa64(first.ID)+"/display-name", map[string]any{
		"display_name": "Local Llama",
	}).AssertOK()

	acting.PostJSON("/admin/ai/models", map[string]any{
		"provider_id": providerID,
		"model_id":    "qwen3",
	}).AssertOK()
	second, err := model.Query[models.AIModel]().WhereEq("model_id", "qwen3").First(acting.Context())
	if err != nil {
		t.Fatal(err)
	}

	acting.PostJSON("/admin/ai/models/"+itoa64(first.ID)+"/toggle-enabled", map[string]any{}).AssertOK()
	acting.PostJSON("/admin/ai/models/"+itoa64(first.ID)+"/default", map[string]any{}).AssertOK()
	acting.PostJSON("/admin/ai/models/"+itoa64(second.ID)+"/default", map[string]any{}).AssertOK()

	acting.Get("/admin/ai").AssertOK().
		AssertProp("models.0.display_name", "Local Llama").
		AssertProp("models.0.is_default", false).
		AssertProp("models.0.enabled", true).
		AssertProp("models.1.is_default", true).
		AssertProp("models.1.enabled", true)

	acting.PostJSON("/admin/ai/models/"+itoa64(second.ID)+"/toggle-enabled", map[string]any{}).AssertOK()
	acting.Get("/admin/ai").AssertOK().
		AssertProp("models.1.enabled", false).
		AssertProp("models.1.is_default", false)

	acting.PostJSON("/admin/ai/models/"+itoa64(first.ID)+"/delete", map[string]any{}).AssertOK()
	acting.AssertDatabaseMissing("ai_models", map[string]any{"id": first.ID})
}

func createTestProvider(t *testing.T, client *laraveltest.Client, input map[string]any) int64 {
	t.Helper()
	res := client.PostJSON("/admin/ai/providers", input)
	res.AssertOK()
	var body struct {
		ID int64 `json:"id"`
	}
	if err := json.Unmarshal([]byte(res.Body), &body); err != nil {
		t.Fatalf("decode provider response: %v (%s)", err, res.Body)
	}
	if body.ID == 0 {
		t.Fatalf("provider response has no id: %s", res.Body)
	}
	return body.ID
}

func itoa64(value int64) string {
	raw, _ := json.Marshal(value)
	return string(raw)
}
