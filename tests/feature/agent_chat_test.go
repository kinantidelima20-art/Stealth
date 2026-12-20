package feature_test

import (
	"archive/zip"
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"go.laravel.com/httpclienttest"
	"go.laravel.com/laraveltest"
	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
	aiservice "app/services/ai"
	"app/tests"
)

func TestAgentPageListsOnlyEnabledModelsFromActiveProviders(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	activeProvider := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.openai.test/v1", "sk-secret", true)
	inactiveProvider := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.other.test/v1", "sk-other", false)

	disabled := createAIModel(t, acting, activeProvider, "disabled-model", "Disabled", false, false)
	defaultModel := createAIModel(t, acting, activeProvider, "gpt-4.1", "GPT 4.1", true, true)
	createAIModel(t, acting, activeProvider, "gpt-4.1-mini", "GPT 4.1 Mini", true, false)
	createAIModel(t, acting, inactiveProvider, "hidden-model", "Hidden", true, false)
	_ = disabled

	res := acting.Get("/agent").AssertOK().
		AssertInertia("customer/Agent").
		AssertProp("defaultModelId", defaultModel).
		AssertProp("models.0.model_id", "gpt-4.1").
		AssertProp("models.0.is_default", true).
		AssertProp("models.1.model_id", "gpt-4.1-mini")
	res.AssertDontSee("sk-secret")
	res.AssertDontSee("hidden-model")
	res.AssertDontSee("disabled-model")
}

func TestAgentUsesRandomPublicThreadIDsInURLs(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	first := models.AIThread{UserID: user.ID, Title: "First"}
	if err := model.Create(acting.Context(), &first); err != nil {
		t.Fatal(err)
	}
	second := models.AIThread{UserID: user.ID, Title: "Second"}
	if err := model.Create(acting.Context(), &second); err != nil {
		t.Fatal(err)
	}
	if first.PublicID == "" || second.PublicID == "" || first.PublicID == second.PublicID {
		t.Fatalf("expected distinct public IDs, got %q and %q", first.PublicID, second.PublicID)
	}

	acting.Get("/agent/chat/"+first.PublicID).AssertOK().
		AssertInertia("customer/Agent").
		AssertProp("activeThread.public_id", first.PublicID).
		AssertProp("threads.0.public_id", second.PublicID)
	acting.Get("/agent?thread="+first.PublicID).AssertOK().
		AssertInertia("customer/Agent").
		AssertProp("activeThread.public_id", first.PublicID)
	acting.Get("/agent/chat/does-not-exist").AssertStatus(http.StatusNotFound)
}

func TestAgentStreamsReplyPersistsThreadAndArtifact(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.openai.test/v1", "sk-secret", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)

	reply := "Here is your page:\n```html title=\"Landing Page\"\n<!doctype html><h1>Hello</h1>\n```\n"
	body := sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"reasoning_content": "Plan the page. "}}},
	}) + sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"reasoning": "Write the markup."}}},
	}) + sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": "Here is your "}}},
	}) + sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": strings.TrimPrefix(reply, "Here is your ")}}},
	}) + sseEvent(map[string]any{
		"choices": []any{},
		"usage":   map[string]int{"prompt_tokens": 42, "completion_tokens": 17},
	}) + "data: [DONE]\n\n"

	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.openai.test/v1/chat/completions", httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"))

	res := acting.PostJSON("/agent/messages", map[string]any{
		"thread_id": 0,
		"model_id":  modelID,
		"content":   "Build a landing page",
	})
	res.AssertOK()
	if !strings.Contains(res.Body, "event: token") || !strings.Contains(res.Body, "event: done") {
		t.Fatalf("expected token and done events in stream, got %s", res.Body)
	}
	if !strings.Contains(res.Body, "event: thinking") {
		t.Fatalf("expected thinking events in stream, got %s", res.Body)
	}
	if !strings.Contains(res.Body, `"user_message"`) {
		t.Fatalf("expected done event to include the saved user message, got %s", res.Body)
	}
	if strings.Contains(res.Body, "sk-secret") {
		t.Fatalf("stream leaked provider key")
	}

	fake.AssertSent(func(req *httpclienttest.Request) bool {
		return req.Header.Get("Authorization") == "Bearer sk-secret"
	})

	threads, err := model.Query[models.AIThread]().WhereEq("user_id", user.ID).Get(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if len(threads) != 1 || threads[0].Title != "Build a landing page" || threads[0].ModelID != modelID {
		t.Fatalf("unexpected threads: %+v", threads)
	}

	messages, err := model.Query[models.AIMessage]().WhereEq("thread_id", threads[0].ID).OrderBy("id").Get(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if len(messages) != 2 {
		t.Fatalf("expected 2 messages, got %d", len(messages))
	}
	if messages[0].Role != "user" || messages[0].Content != "Build a landing page" {
		t.Fatalf("unexpected user message: %+v", messages[0])
	}
	assistant := messages[1]
	if assistant.Role != "assistant" || assistant.Content != "Here is your page:" {
		t.Fatalf("unexpected assistant message: %+v", assistant)
	}
	if assistant.Thinking != "Plan the page. Write the markup." {
		t.Fatalf("unexpected assistant thinking: %+v", assistant)
	}
	if assistant.PromptTokens != 42 || assistant.CompletionTokens != 17 || assistant.TotalTokens != 59 {
		t.Fatalf("unexpected usage: %+v", assistant)
	}
	if !strings.Contains(assistant.RawContent, "```html") {
		t.Fatalf("raw content should keep the artifact block: %q", assistant.RawContent)
	}

	artifacts, err := model.Query[models.AIArtifact]().WhereEq("thread_id", threads[0].ID).Get(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if len(artifacts) != 1 || artifacts[0].Kind != "html" || artifacts[0].Title != "Landing Page" {
		t.Fatalf("unexpected artifacts: %+v", artifacts)
	}

	page := acting.Get("/agent?thread="+itoa64(threads[0].ID)).AssertOK().
		AssertInertia("customer/Agent").
		AssertProp("messages.1.content", "Here is your page:").
		AssertProp("messages.1.thinking", "Plan the page. Write the markup.").
		AssertProp("messages.1.artifacts.0.title", "Landing Page")
	page.AssertDontSee("sk-secret")
}

func TestAgentStreamsAnthropicReplyWithHeaders(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderAnthropic, "https://api.anthropic.test", "sk-ant-secret", true)
	modelID := createAIModel(t, acting, providerID, "claude-sonnet-4-5", "Claude Sonnet", true, true)

	body := anthropicEvent("message_start", map[string]any{
		"type":    "message_start",
		"message": map[string]any{"usage": map[string]int{"input_tokens": 30}},
	}) + anthropicEvent("content_block_delta", map[string]any{
		"type":  "content_block_delta",
		"delta": map[string]string{"type": "thinking_delta", "thinking": "Think first."},
	}) + anthropicEvent("content_block_delta", map[string]any{
		"type":  "content_block_delta",
		"delta": map[string]string{"type": "text_delta", "text": "Hello from Claude"},
	}) + anthropicEvent("message_delta", map[string]any{
		"type":  "message_delta",
		"usage": map[string]int{"output_tokens": 9},
	})

	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.anthropic.test/v1/messages", httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"))

	res := acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "Say hello",
	})
	res.AssertOK()

	fake.AssertSent(func(req *httpclienttest.Request) bool {
		return req.Header.Get("x-api-key") == "sk-ant-secret" &&
			req.Header.Get("anthropic-version") == "2023-06-01"
	})

	messages, err := model.Query[models.AIMessage]().WhereEq("role", "assistant").Get(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if len(messages) != 1 || messages[0].Content != "Hello from Claude" {
		t.Fatalf("unexpected assistant messages: %+v", messages)
	}
	if messages[0].Thinking != "Think first." {
		t.Fatalf("unexpected assistant thinking: %+v", messages[0])
	}
	if messages[0].PromptTokens != 30 || messages[0].CompletionTokens != 9 || messages[0].TotalTokens != 39 {
		t.Fatalf("unexpected usage: %+v", messages[0])
	}
}

func TestAgentAppliesModelThinkingAndUserOverride(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.tokenrouter.test/v1", "sk-secret", true)
	modelID := createAIModel(t, acting, providerID, "deepseek/deepseek-v4.1-flash", "DeepSeek", true, true)
	aiModel, err := model.Find[models.AIModel](acting.Context(), modelID)
	if err != nil {
		t.Fatal(err)
	}
	aiModel.Thinking = aiservice.ThinkingHigh
	if err := model.Save(acting.Context(), &aiModel); err != nil {
		t.Fatal(err)
	}
	gptID := createAIModel(t, acting, providerID, "gpt-5.5", "GPT 5.5", true, false)
	gptModel, err := model.Find[models.AIModel](acting.Context(), gptID)
	if err != nil {
		t.Fatal(err)
	}
	gptModel.Thinking = aiservice.ThinkingLow
	if err := model.Save(acting.Context(), &gptModel); err != nil {
		t.Fatal(err)
	}

	body := sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": "OK"}}},
	}) + "data: [DONE]\n\n"
	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.tokenrouter.test/v1/chat/completions", httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"))

	acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "Turn thinking off",
		"thinking": "off",
	}).AssertOK()
	acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "Use model default",
		"thinking": "default",
	}).AssertOK()
	acting.PostJSON("/agent/messages", map[string]any{
		"model_id": gptID,
		"content":  "Use low effort",
		"thinking": "default",
	}).AssertOK()

	sent := fake.Sent()
	if len(sent) != 3 {
		t.Fatalf("expected 3 provider requests, got %d", len(sent))
	}
	first, err := sent[0].JSON[map[string]any]()
	if err != nil {
		t.Fatal(err)
	}
	if thinking, _ := first["thinking"].(map[string]any); thinking["type"] != "disabled" {
		t.Fatalf("expected thinking disabled, got %v", first["thinking"])
	}
	if _, ok := first["reasoning_effort"]; ok {
		t.Fatalf("disabled thinking should not send reasoning_effort: %v", first)
	}

	second, err := sent[1].JSON[map[string]any]()
	if err != nil {
		t.Fatal(err)
	}
	if thinking, _ := second["thinking"].(map[string]any); thinking["type"] != "enabled" {
		t.Fatalf("expected model default thinking enabled, got %v", second["thinking"])
	}
	if second["reasoning_effort"] != "high" {
		t.Fatalf("expected high effort from model default, got %v", second["reasoning_effort"])
	}

	third, err := sent[2].JSON[map[string]any]()
	if err != nil {
		t.Fatal(err)
	}
	if third["reasoning_effort"] != "low" {
		t.Fatalf("expected low effort for GPT model, got %v", third["reasoning_effort"])
	}
	if _, ok := third["thinking"]; ok {
		t.Fatalf("GPT models should not receive the DeepSeek thinking toggle: %v", third)
	}
}

func TestAgentClampsMaxThinkingToHighestEffort(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "http://llm.internal.test/v1", "sk-local", true)
	modelID := createAIModel(t, acting, providerID, "qwen3:32b", "Qwen 3", true, true)

	body := sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": "OK"}}},
	}) + "data: [DONE]\n\n"
	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("llm.internal.test/v1/chat/completions", httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"))

	acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "Think hard",
		"thinking": "max",
	}).AssertOK()

	fake.AssertSent(func(req *httpclienttest.Request) bool {
		data, err := req.JSON[map[string]any]()
		if err != nil {
			return false
		}
		if data["reasoning_effort"] != "high" {
			return false
		}
		_, toggle := data["thinking"]

		return !toggle && req.Header.Get("Authorization") == "Bearer sk-local"
	})
}

func TestAgentEnablesAnthropicThinkingFromModelDefault(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderAnthropic, "https://api.anthropic.test", "sk-ant-secret", true)
	modelID := createAIModel(t, acting, providerID, "claude-sonnet-4-5", "Claude Sonnet", true, true)
	aiModel, err := model.Find[models.AIModel](acting.Context(), modelID)
	if err != nil {
		t.Fatal(err)
	}
	aiModel.Thinking = aiservice.ThinkingHigh
	if err := model.Save(acting.Context(), &aiModel); err != nil {
		t.Fatal(err)
	}

	body := anthropicEvent("content_block_delta", map[string]any{
		"type":  "content_block_delta",
		"delta": map[string]string{"type": "thinking_delta", "thinking": "Reasoning."},
	}) + anthropicEvent("content_block_delta", map[string]any{
		"type":  "content_block_delta",
		"delta": map[string]string{"type": "text_delta", "text": "Answer."},
	})
	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.anthropic.test/v1/messages", httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"))

	acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "Think about it",
		"thinking": "default",
	}).AssertOK()

	fake.AssertSent(func(req *httpclienttest.Request) bool {
		data, err := req.JSON[map[string]any]()
		if err != nil {
			return false
		}
		thinking, _ := data["thinking"].(map[string]any)
		return thinking["type"] == "enabled" && thinking["budget_tokens"] == float64(2048) && data["max_tokens"] == float64(4096)
	})
}

func TestAgentProviderFailureSendsErrorEventAndKeepsUserMessage(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.openai.test/v1", "sk-bad", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)

	httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.openai.test/v1/chat/completions", httpclienttest.Status(http.StatusUnauthorized))

	res := acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "Hello",
	})
	res.AssertOK()
	if !strings.Contains(res.Body, "event: error") || !strings.Contains(res.Body, "rejected the API key") {
		t.Fatalf("expected provider error event, got %s", res.Body)
	}
	if !strings.Contains(res.Body, `"thread"`) || !strings.Contains(res.Body, `"user_message"`) {
		t.Fatalf("expected error event to include the saved thread and user message, got %s", res.Body)
	}

	acting.AssertDatabaseCount("ai_threads", 1)
	acting.AssertDatabaseCount("ai_messages", 1)
	acting.AssertDatabaseCount("ai_artifacts", 0)
}

func TestAgentSendsAttachmentsAsContextAndReturnsMetadata(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.openai.test/v1", "sk-secret", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)

	body := sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": "Summary"}}},
	}) + "data: [DONE]\n\n"
	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.openai.test/v1/chat/completions", httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"))

	res := acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "Summarize the notes",
		"attachments": []map[string]any{
			{"name": "notes.txt", "content": "Project launch is Friday."},
		},
	})
	res.AssertOK()
	if !strings.Contains(res.Body, "event: done") {
		t.Fatalf("expected done event, got %s", res.Body)
	}

	fake.AssertSent(func(req *httpclienttest.Request) bool {
		data, err := req.JSON[map[string]any]()
		if err != nil {
			return false
		}
		messages, _ := data["messages"].([]any)
		if len(messages) != 2 {
			return false
		}
		userMessage, _ := messages[1].(map[string]any)
		content, _ := userMessage["content"].(string)
		return strings.Contains(content, "Summarize the notes") &&
			strings.Contains(content, `<attached-file name="notes.txt" size="25">`) &&
			strings.Contains(content, "Project launch is Friday.")
	})

	threads, err := model.Query[models.AIThread]().WhereEq("user_id", user.ID).Get(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if len(threads) != 1 {
		t.Fatalf("expected one thread, got %d", len(threads))
	}
	userMessage, err := model.Query[models.AIMessage]().WhereEq("thread_id", threads[0].ID).WhereEq("role", "user").First(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if userMessage.Content != "Summarize the notes" {
		t.Fatalf("visible user content = %q", userMessage.Content)
	}
	if !strings.Contains(userMessage.RawContent, `name="notes.txt"`) || !strings.Contains(userMessage.RawContent, "Project launch is Friday.") {
		t.Fatalf("raw content missing attachment: %q", userMessage.RawContent)
	}
	rows := aiservice.ParseAttachmentRows(userMessage.Attachments)
	if len(rows) != 1 || rows[0].Name != "notes.txt" || rows[0].Size != 25 {
		t.Fatalf("unexpected attachment metadata: %+v", rows)
	}

	acting.Get("/agent?thread="+itoa64(threads[0].ID)).AssertOK().
		AssertInertia("customer/Agent").
		AssertProp("messages.0.attachments.0.name", "notes.txt").
		AssertProp("messages.0.attachments.0.size", 25)
}

func TestAgentAllowsAttachmentOnlyMessage(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.openai.test/v1", "sk-secret", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)

	body := sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": "Received"}}},
	}) + "data: [DONE]\n\n"
	httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.openai.test/v1/chat/completions", httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"))

	acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "",
		"attachments": []map[string]any{
			{"name": "brief.md", "content": "# Brief"},
		},
	}).AssertOK()

	thread, err := model.Query[models.AIThread]().WhereEq("user_id", user.ID).First(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if thread.Title != "brief.md" {
		t.Fatalf("thread title = %q, want brief.md", thread.Title)
	}
}

func TestAgentRejectsOversizedOrTooManyAttachments(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	tooMany := make([]map[string]any, 11)
	for i := range tooMany {
		tooMany[i] = map[string]any{"name": fmt.Sprintf("file-%d.txt", i), "content": "x"}
	}
	acting.PostJSON("/agent/messages", map[string]any{
		"content":     "Check these",
		"attachments": tooMany,
	}).AssertStatus(http.StatusUnprocessableEntity)

	acting.PostJSON("/agent/messages", map[string]any{
		"content": "Too large",
		"attachments": []map[string]any{
			{"name": "big.txt", "content": strings.Repeat("x", 1<<20+1)},
		},
	}).AssertStatus(http.StatusUnprocessableEntity)

	acting.AssertDatabaseCount("ai_threads", 0)
	acting.AssertDatabaseCount("ai_messages", 0)
}

func TestAgentRejectsInvalidMessagesAndUnavailableModels(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.openai.test/v1", "sk-secret", true)
	disabledID := createAIModel(t, acting, providerID, "disabled", "Disabled", false, false)

	acting.PostJSON("/agent/messages", map[string]any{"model_id": disabledID, "content": "Hi"}).
		AssertStatus(http.StatusUnprocessableEntity)
	acting.PostJSON("/agent/messages", map[string]any{"model_id": disabledID, "content": "   "}).
		AssertStatus(http.StatusUnprocessableEntity)
	acting.PostJSON("/agent/messages", map[string]any{"model_id": 0, "content": "Hi"}).
		AssertStatus(http.StatusUnprocessableEntity)

	acting.AssertDatabaseCount("ai_threads", 0)
	acting.AssertDatabaseCount("ai_messages", 0)
}

func TestAgentSkipsDefaultModelWhoseProviderIsInactive(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	inactiveProvider := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.stale.test/v1", "sk-stale", false)
	activeProvider := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.openai.test/v1", "sk-secret", true)
	createAIModel(t, acting, inactiveProvider, "gpt-stale", "Stale default", true, true)
	createAIModel(t, acting, activeProvider, "gpt-4.1", "Available", true, false)

	body := sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": "OK"}}},
	}) + "data: [DONE]\n\n"
	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.openai.test/v1/chat/completions", httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"))

	acting.PostJSON("/agent/messages", map[string]any{
		"model_id": 0,
		"content":  "Hello",
	}).AssertOK()

	fake.AssertSent(func(req *httpclienttest.Request) bool {
		data, err := req.JSON[map[string]any]()
		return err == nil && data["model"] == "gpt-4.1"
	})
}

func TestAgentRegenerateReplacesLastAssistantReply(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.openai.test/v1", "sk-secret", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)

	thread := models.AIThread{UserID: user.ID, Title: "Regenerate me", ModelID: modelID}
	if err := model.Create(acting.Context(), &thread); err != nil {
		t.Fatal(err)
	}
	userMessage := models.AIMessage{ThreadID: thread.ID, Role: "user", Content: "Original question", RawContent: "Original question"}
	if err := model.Create(acting.Context(), &userMessage); err != nil {
		t.Fatal(err)
	}
	oldAssistant := models.AIMessage{ThreadID: thread.ID, Role: "assistant", Content: "Old reply", RawContent: "Old reply", ModelName: "gpt-4.1"}
	if err := model.Create(acting.Context(), &oldAssistant); err != nil {
		t.Fatal(err)
	}
	oldArtifact := models.AIArtifact{ThreadID: thread.ID, MessageID: oldAssistant.ID, Kind: "html", Title: "Old", Content: "<h1>Old</h1>"}
	if err := model.Create(acting.Context(), &oldArtifact); err != nil {
		t.Fatal(err)
	}

	body := sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": "New reply"}}},
	}) + "data: [DONE]\n\n"
	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.openai.test/v1/chat/completions", httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"))

	res := acting.PostJSON("/agent/threads/"+itoa64(thread.ID)+"/regenerate", map[string]any{"model_id": 0})
	res.AssertOK()
	if !strings.Contains(res.Body, "event: token") || !strings.Contains(res.Body, "event: done") {
		t.Fatalf("expected a regenerated stream, got %s", res.Body)
	}

	fake.AssertSent(func(req *httpclienttest.Request) bool {
		data, err := req.JSON[map[string]any]()
		if err != nil {
			return false
		}
		messages, _ := data["messages"].([]any)
		if len(messages) != 2 {
			return false
		}
		for _, message := range messages {
			row, _ := message.(map[string]any)
			if row["content"] == "Old reply" {
				return false
			}
		}
		return true
	})

	messages, err := model.Query[models.AIMessage]().WhereEq("thread_id", thread.ID).OrderBy("id").Get(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if len(messages) != 2 || messages[0].ID != userMessage.ID || messages[1].Role != "assistant" || messages[1].Content != "New reply" {
		t.Fatalf("unexpected messages after regenerate: %+v", messages)
	}
	acting.AssertDatabaseMissing("ai_artifacts", map[string]any{"id": oldArtifact.ID})
	acting.AssertDatabaseMissing("ai_messages", map[string]any{"id": oldAssistant.ID})
}

func TestAgentRegenerateFallsBackToDefaultWhenThreadModelIsUnavailable(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.openai.test/v1", "sk-secret", true)
	disabledID := createAIModel(t, acting, providerID, "gpt-4.1-disabled", "Disabled", false, false)
	fallbackID := createAIModel(t, acting, providerID, "gpt-4.1", "Fallback", true, true)

	thread := models.AIThread{UserID: user.ID, Title: "Fallback", ModelID: disabledID}
	if err := model.Create(acting.Context(), &thread); err != nil {
		t.Fatal(err)
	}
	userMessage := models.AIMessage{ThreadID: thread.ID, Role: "user", Content: "Original question", RawContent: "Original question"}
	if err := model.Create(acting.Context(), &userMessage); err != nil {
		t.Fatal(err)
	}
	oldAssistant := models.AIMessage{ThreadID: thread.ID, Role: "assistant", Content: "Old reply", RawContent: "Old reply"}
	if err := model.Create(acting.Context(), &oldAssistant); err != nil {
		t.Fatal(err)
	}

	body := sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": "Fallback reply"}}},
	}) + "data: [DONE]\n\n"
	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.openai.test/v1/chat/completions", httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"))

	res := acting.PostJSON("/agent/threads/"+itoa64(thread.ID)+"/regenerate", map[string]any{"model_id": disabledID})
	res.AssertOK()
	if !strings.Contains(res.Body, "event: done") {
		t.Fatalf("expected a regenerated stream, got %s", res.Body)
	}
	fake.AssertSent(func(req *httpclienttest.Request) bool {
		data, err := req.JSON[map[string]any]()
		return err == nil && data["model"] == "gpt-4.1"
	})

	stored, err := model.Find[models.AIThread](acting.Context(), thread.ID)
	if err != nil {
		t.Fatal(err)
	}
	if stored.ModelID != fallbackID {
		t.Fatalf("thread model = %d, want fallback %d", stored.ModelID, fallbackID)
	}
	messages, err := model.Query[models.AIMessage]().WhereEq("thread_id", thread.ID).OrderBy("id").Get(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if len(messages) != 2 || messages[1].Content != "Fallback reply" {
		t.Fatalf("unexpected messages after fallback regenerate: %+v", messages)
	}
}

func TestAgentEditMessageTruncatesLaterMessagesAndRegenerates(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.openai.test/v1", "sk-secret", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)

	thread := models.AIThread{UserID: user.ID, Title: "Edit me", ModelID: modelID}
	if err := model.Create(acting.Context(), &thread); err != nil {
		t.Fatal(err)
	}
	firstUser := models.AIMessage{ThreadID: thread.ID, Role: "user", Content: "First question", RawContent: "First question"}
	if err := model.Create(acting.Context(), &firstUser); err != nil {
		t.Fatal(err)
	}
	firstAssistant := models.AIMessage{ThreadID: thread.ID, Role: "assistant", Content: "First answer", RawContent: "First answer"}
	if err := model.Create(acting.Context(), &firstAssistant); err != nil {
		t.Fatal(err)
	}
	secondUser := models.AIMessage{ThreadID: thread.ID, Role: "user", Content: "Second question", RawContent: "Second question"}
	if err := model.Create(acting.Context(), &secondUser); err != nil {
		t.Fatal(err)
	}
	secondAssistant := models.AIMessage{ThreadID: thread.ID, Role: "assistant", Content: "Second answer", RawContent: "Second answer"}
	if err := model.Create(acting.Context(), &secondAssistant); err != nil {
		t.Fatal(err)
	}
	lateArtifact := models.AIArtifact{ThreadID: thread.ID, MessageID: secondAssistant.ID, Kind: "docx", Title: "Late", Content: "# Late"}
	if err := model.Create(acting.Context(), &lateArtifact); err != nil {
		t.Fatal(err)
	}

	body := sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": "Edited answer"}}},
	}) + "data: [DONE]\n\n"
	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.openai.test/v1/chat/completions", httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"))

	res := acting.PostJSON("/agent/messages/"+itoa64(firstAssistant.ID)+"/edit", map[string]any{
		"content":  "Edited question",
		"model_id": modelID,
	})
	res.AssertStatus(http.StatusUnprocessableEntity)

	res = acting.PostJSON("/agent/messages/"+itoa64(firstUser.ID)+"/edit", map[string]any{
		"content":  "Edited question",
		"model_id": modelID,
	})
	res.AssertOK()
	if !strings.Contains(res.Body, "event: done") {
		t.Fatalf("expected a done event, got %s", res.Body)
	}
	fake.AssertSent(func(req *httpclienttest.Request) bool {
		return req.Header.Get("Authorization") == "Bearer sk-secret"
	})

	messages, err := model.Query[models.AIMessage]().WhereEq("thread_id", thread.ID).OrderBy("id").Get(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if len(messages) != 2 {
		t.Fatalf("expected edited user message and one reply, got %+v", messages)
	}
	if messages[0].ID != firstUser.ID || messages[0].Content != "Edited question" || messages[0].RawContent != "Edited question" {
		t.Fatalf("unexpected edited user message: %+v", messages[0])
	}
	if messages[1].Role != "assistant" || messages[1].Content != "Edited answer" {
		t.Fatalf("unexpected regenerated assistant message: %+v", messages[1])
	}
	acting.AssertDatabaseMissing("ai_messages", map[string]any{"id": firstAssistant.ID})
	acting.AssertDatabaseMissing("ai_messages", map[string]any{"id": secondUser.ID})
	acting.AssertDatabaseMissing("ai_messages", map[string]any{"id": secondAssistant.ID})
	acting.AssertDatabaseMissing("ai_artifacts", map[string]any{"id": lateArtifact.ID})
}

func TestAgentIsolatesThreadsAndArtifactsByUser(t *testing.T) {
	client := tests.New(t)
	owner := client.Create(factories.User)
	intruder := client.Create(factories.User)

	ownerClient := client.ActingAs(&owner)
	providerID := createAIProvider(t, ownerClient, models.AIProviderOpenAI, "https://api.openai.test/v1", "sk-secret", true)
	modelID := createAIModel(t, ownerClient, providerID, "gpt-4.1", "GPT 4.1", true, true)

	thread := models.AIThread{UserID: owner.ID, Title: "Private chat", ModelID: modelID}
	if err := model.Create(client.Context(), &thread); err != nil {
		t.Fatal(err)
	}
	message := models.AIMessage{ThreadID: thread.ID, Role: "assistant", Content: "Secret", RawContent: "Secret"}
	if err := model.Create(client.Context(), &message); err != nil {
		t.Fatal(err)
	}
	artifact := models.AIArtifact{ThreadID: thread.ID, MessageID: message.ID, Kind: "html", Title: "Secret", Content: "<h1>Secret</h1>"}
	if err := model.Create(client.Context(), &artifact); err != nil {
		t.Fatal(err)
	}

	acting := client.ActingAs(&intruder)
	acting.Get("/agent?thread=" + itoa64(thread.ID)).AssertStatus(http.StatusNotFound)
	acting.PostJSON("/agent/threads/"+itoa64(thread.ID)+"/delete", map[string]any{}).AssertStatus(http.StatusNotFound)
	acting.Get("/agent/artifacts/" + itoa64(artifact.ID) + "/download").AssertStatus(http.StatusNotFound)
	acting.PostJSON("/agent/threads/"+itoa64(thread.ID)+"/regenerate", map[string]any{"model_id": 0}).AssertStatus(http.StatusNotFound)
	acting.PostJSON("/agent/messages/"+itoa64(message.ID)+"/edit", map[string]any{"content": "Hijack"}).AssertStatus(http.StatusNotFound)

	otherProviderID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.openai.test/v1", "sk-other", true)
	otherModelID := createAIModel(t, acting, otherProviderID, "gpt-4.1", "GPT 4.1", true, true)
	acting.PostJSON("/agent/messages", map[string]any{
		"thread_id": thread.ID,
		"model_id":  otherModelID,
		"content":   "Hijack",
	}).AssertStatus(http.StatusNotFound)

	ownerClient.AssertDatabaseCount("ai_messages", 1)
}

func TestAgentContinuesGeneratingAfterClientDisconnects(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	chunkSent := make(chan struct{})
	release := make(chan struct{})
	provider := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/event-stream")
		flusher, _ := w.(http.Flusher)
		_, _ = io.WriteString(w, sseEvent(map[string]any{
			"choices": []map[string]any{{"delta": map[string]string{"content": "Hello "}}},
		}))
		flusher.Flush()
		close(chunkSent)
		<-release
		_, _ = io.WriteString(w, sseEvent(map[string]any{
			"choices": []map[string]any{{"delta": map[string]string{"content": "world"}}},
		})+"data: [DONE]\n\n")
		flusher.Flush()
	}))
	defer provider.Close()

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, provider.URL, "", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)

	cancelReady := make(chan context.CancelFunc, 1)
	disconnectClient := acting.WithContext(func(ctx context.Context) context.Context {
		requestCtx, cancel := context.WithCancel(ctx)
		select {
		case cancelReady <- cancel:
		default:
		}
		return requestCtx
	})

	finished := make(chan struct{})
	go func() {
		defer close(finished)
		disconnectClient.PostJSON("/agent/messages", map[string]any{
			"model_id": modelID,
			"content":  "Say hello",
		})
	}()

	cancel := <-cancelReady
	<-chunkSent
	deadline := time.Now().Add(2 * time.Second)
	for {
		assistant, err := model.Query[models.AIMessage]().WhereEq("role", "assistant").First(acting.Context())
		if err == nil && assistant.Content == "Hello " {
			break
		}
		if time.Now().After(deadline) {
			t.Fatal("partial reply was not persisted before disconnect")
		}
		time.Sleep(20 * time.Millisecond)
	}
	cancel()
	close(release)
	<-finished

	assistant, err := model.Query[models.AIMessage]().WhereEq("role", "assistant").First(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if assistant.Content != "Hello world" || assistant.Status != "done" {
		t.Fatalf("expected generation to finish after disconnect, got %+v", assistant)
	}
}

func TestAgentResumeStreamsInFlightReply(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)
	writer := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.openai.test/v1", "sk-secret", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)
	thread := models.AIThread{UserID: user.ID, Title: "Resume me", ModelID: modelID}
	if err := model.Create(acting.Context(), &thread); err != nil {
		t.Fatal(err)
	}
	if err := model.Create(acting.Context(), &models.AIMessage{ThreadID: thread.ID, Role: "user", Content: "Question", RawContent: "Question"}); err != nil {
		t.Fatal(err)
	}
	assistant := models.AIMessage{
		ThreadID:   thread.ID,
		Role:       "assistant",
		Content:    "Partial",
		RawContent: "Partial",
		Thinking:   "Plan",
		Status:     "streaming",
		ModelName:  "gpt-4.1",
	}
	if err := model.Create(acting.Context(), &assistant); err != nil {
		t.Fatal(err)
	}

	finished := make(chan struct{})
	go func() {
		defer close(finished)
		time.Sleep(150 * time.Millisecond)
		ctx := writer.Context()
		current, err := model.Find[models.AIMessage](ctx, assistant.ID)
		if err != nil {
			t.Errorf("reload assistant: %v", err)
			return
		}
		current.Content = "Partial answer"
		current.RawContent = "Partial answer"
		current.Thinking = "Plan more"
		current.Status = "done"
		current.ErrorMessage = ""
		if err := model.Save(ctx, &current); err != nil {
			t.Errorf("save assistant: %v", err)
		}
	}()

	res := acting.Get("/agent/threads/" + itoa64(thread.ID) + "/stream")
	<-finished
	res.AssertOK()
	if !strings.Contains(res.Body, "event: snapshot") || !strings.Contains(res.Body, "event: done") {
		t.Fatalf("expected snapshot and done events, got %s", res.Body)
	}
	if !strings.Contains(res.Body, `"text":" answer"`) {
		t.Fatalf("expected the resumed token delta, got %s", res.Body)
	}
	if !strings.Contains(res.Body, `"content":"Partial answer"`) {
		t.Fatalf("expected the final message in the done event, got %s", res.Body)
	}
}

func TestAgentResumeReturnsNoContentWithoutActiveReply(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	thread := models.AIThread{UserID: user.ID, Title: "Nothing active"}
	if err := model.Create(acting.Context(), &thread); err != nil {
		t.Fatal(err)
	}

	acting.Get("/agent/threads/" + itoa64(thread.ID) + "/stream").AssertStatus(http.StatusNoContent)
}

func TestAgentRejectsNewMessageWhileReplyIsStreaming(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.openai.test/v1", "sk-secret", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)
	thread := models.AIThread{UserID: user.ID, Title: "Busy", ModelID: modelID}
	if err := model.Create(acting.Context(), &thread); err != nil {
		t.Fatal(err)
	}
	if err := model.Create(acting.Context(), &models.AIMessage{ThreadID: thread.ID, Role: "user", Content: "First", RawContent: "First"}); err != nil {
		t.Fatal(err)
	}
	if err := model.Create(acting.Context(), &models.AIMessage{ThreadID: thread.ID, Role: "assistant", Status: "streaming", ModelName: "gpt-4.1"}); err != nil {
		t.Fatal(err)
	}

	httpclienttest.New(acting).PreventStrayRequests()
	acting.PostJSON("/agent/messages", map[string]any{
		"thread_id": thread.ID,
		"model_id":  modelID,
		"content":   "Second",
	}).AssertStatus(http.StatusConflict)
	acting.AssertDatabaseCount("ai_messages", 2)
}

func TestAgentKeepsPartialReplyWhenProviderStreamFails(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderAnthropic, "https://api.anthropic.test", "sk-ant-secret", true)
	modelID := createAIModel(t, acting, providerID, "claude-sonnet-4-5", "Claude Sonnet", true, true)
	body := anthropicEvent("content_block_delta", map[string]any{
		"type":  "content_block_delta",
		"delta": map[string]string{"type": "text_delta", "text": "Partial"},
	}) + anthropicEvent("error", map[string]any{"type": "error"})
	httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.anthropic.test/v1/messages", httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"))

	res := acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "Hello",
	})
	res.AssertOK()
	if !strings.Contains(res.Body, "event: error") || !strings.Contains(res.Body, `"content":"Partial"`) {
		t.Fatalf("expected a partial assistant in the error event, got %s", res.Body)
	}

	messages, err := model.Query[models.AIMessage]().WhereEq("role", "assistant").Get(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if len(messages) != 1 || messages[0].Content != "Partial" || messages[0].Status != "error" || messages[0].ErrorMessage == "" {
		t.Fatalf("expected a saved partial error message, got %+v", messages)
	}
}

func TestAgentDownloadsHTMLAndDOCXArtifacts(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	thread := models.AIThread{UserID: user.ID, Title: "Docs"}
	if err := model.Create(acting.Context(), &thread); err != nil {
		t.Fatal(err)
	}
	message := models.AIMessage{ThreadID: thread.ID, Role: "assistant", Content: "Done"}
	if err := model.Create(acting.Context(), &message); err != nil {
		t.Fatal(err)
	}
	htmlArtifact := models.AIArtifact{
		ThreadID:  thread.ID,
		MessageID: message.ID,
		Kind:      "html",
		Title:     "Sales Page!",
		Content:   "<!doctype html><h1>Sales</h1>",
	}
	docxArtifact := models.AIArtifact{
		ThreadID:  thread.ID,
		MessageID: message.ID,
		Kind:      "docx",
		Title:     "Quarterly Report",
		Content:   "# Summary\n\nRevenue grew.\n\n- Point one\n",
	}
	if err := model.Create(acting.Context(), &htmlArtifact); err != nil {
		t.Fatal(err)
	}
	if err := model.Create(acting.Context(), &docxArtifact); err != nil {
		t.Fatal(err)
	}

	htmlRes := acting.Get("/agent/artifacts/" + itoa64(htmlArtifact.ID) + "/download").AssertOK()
	if !strings.Contains(htmlRes.Body, "<h1>Sales</h1>") {
		t.Fatalf("unexpected html body: %s", htmlRes.Body)
	}
	if got := htmlRes.Header.Get("Content-Disposition"); got != `attachment; filename="sales-page.html"` {
		t.Fatalf("Content-Disposition = %q", got)
	}

	docxRes := acting.Get("/agent/artifacts/" + itoa64(docxArtifact.ID) + "/download").AssertOK()
	if got := docxRes.Header.Get("Content-Type"); got != "application/vnd.openxmlformats-officedocument.wordprocessingml.document" {
		t.Fatalf("Content-Type = %q", got)
	}
	if got := docxRes.Header.Get("Content-Disposition"); got != `attachment; filename="quarterly-report.docx"` {
		t.Fatalf("Content-Disposition = %q", got)
	}

	reader, err := zip.NewReader(bytes.NewReader([]byte(docxRes.Body)), int64(len(docxRes.Body)))
	if err != nil {
		t.Fatalf("docx is not a valid zip: %v", err)
	}
	var documentXML string
	for _, file := range reader.File {
		if file.Name == "word/document.xml" {
			rc, err := file.Open()
			if err != nil {
				t.Fatal(err)
			}
			raw, _ := io.ReadAll(rc)
			rc.Close()
			documentXML = string(raw)
		}
	}
	if !strings.Contains(documentXML, "Summary") || !strings.Contains(documentXML, "Revenue grew.") || !strings.Contains(documentXML, "• Point one") {
		t.Fatalf("unexpected document body: %s", documentXML)
	}

	acting.PostJSON("/agent/threads/"+itoa64(thread.ID)+"/delete", map[string]any{}).AssertOK()
	acting.AssertDatabaseMissing("ai_threads", map[string]any{"id": thread.ID})
	acting.AssertDatabaseCount("ai_messages", 0)
	acting.AssertDatabaseCount("ai_artifacts", 0)
}

func TestParseArtifactsAndBuildDOCX(t *testing.T) {
	display, artifacts := aiservice.ParseArtifacts("Intro\n```html title=\"Demo\"\n<h1>Hi</h1>\n```\nOutro\n```docx\n# Title\nBody\n```")
	if display != "Intro\nOutro" {
		t.Fatalf("display = %q", display)
	}
	if len(artifacts) != 2 || artifacts[0].Kind != "html" || artifacts[0].Title != "Demo" || artifacts[1].Kind != "docx" || artifacts[1].Title != "Document" {
		t.Fatalf("unexpected artifacts: %+v", artifacts)
	}

	raw, err := aiservice.BuildDOCX("# Title\n\nHello & <world>\n\n- item\n")
	if err != nil {
		t.Fatal(err)
	}
	reader, err := zip.NewReader(bytes.NewReader(raw), int64(len(raw)))
	if err != nil {
		t.Fatal(err)
	}
	if len(reader.File) < 5 {
		t.Fatalf("expected a complete docx package, got %d files", len(reader.File))
	}
	var found bool
	for _, file := range reader.File {
		if file.Name == "word/document.xml" {
			found = true
			rc, err := file.Open()
			if err != nil {
				t.Fatal(err)
			}
			content, _ := io.ReadAll(rc)
			rc.Close()
			xml := string(content)
			if !strings.Contains(xml, "Heading1") || !strings.Contains(xml, "Hello &amp; &lt;world&gt;") {
				t.Fatalf("unexpected xml: %s", xml)
			}
		}
	}
	if !found {
		t.Fatal("word/document.xml missing from docx")
	}
}

func createAIProvider(t *testing.T, client *laraveltest.Client, providerType, baseURL, apiKey string, active bool) int64 {
	t.Helper()
	encrypted, err := aiservice.EncryptKey(client.Context(), apiKey)
	if err != nil {
		t.Fatal(err)
	}
	provider := models.AIProvider{
		Name:    "Test " + providerType,
		Type:    providerType,
		BaseURL: baseURL,
		APIKey:  encrypted,
		KeyHint: aiservice.KeyHint(apiKey),
		Active:  active,
	}
	if err := model.Create(client.Context(), &provider); err != nil {
		t.Fatal(err)
	}
	return provider.ID
}

func createAIModel(t *testing.T, client *laraveltest.Client, providerID int64, modelID, name string, enabled, isDefault bool) int64 {
	t.Helper()
	aiModel := models.AIModel{
		ProviderID:  providerID,
		ModelID:     modelID,
		DisplayName: name,
		Enabled:     enabled,
		IsDefault:   isDefault,
	}
	if err := model.Create(client.Context(), &aiModel); err != nil {
		t.Fatal(err)
	}
	return aiModel.ID
}

func sseEvent(payload any) string {
	raw, err := json.Marshal(payload)
	if err != nil {
		panic(err)
	}
	return "data: " + string(raw) + "\n\n"
}

func anthropicEvent(name string, payload any) string {
	raw, err := json.Marshal(payload)
	if err != nil {
		panic(err)
	}
	return "event: " + name + "\ndata: " + string(raw) + "\n\n"
}
