package feature_test

import (
	"encoding/json"
	"fmt"
	"strings"
	"testing"

	"go.laravel.com/httpclienttest"
	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
	"app/objstore"
	"app/services"
	"app/services/agent"
	"app/services/sites"
	"app/tests"
)

// openAIToolCallChunk builds one streamed OpenAI chunk carrying a tool call.
func openAIToolCallChunk(id, name, arguments string) string {
	return sseEvent(map[string]any{
		"choices": []map[string]any{{
			"delta": map[string]any{
				"tool_calls": []map[string]any{{
					"index":    0,
					"id":       id,
					"type":     "function",
					"function": map[string]any{"name": name, "arguments": arguments},
				}},
			},
		}},
	})
}

// TestAgentBuildsAndPublishesASite drives the full tool loop: the model writes
// files, publishes, then answers with the URL.
func TestAgentBuildsAndPublishesASite(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	services.From(client.Context()).Storage = memory
	services.From(client.Context()).StorageWebHost = "nazxf.my.id"

	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.site.test/v1", "sk-secret", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)

	writeArgs, _ := json.Marshal(map[string]string{
		"slug":    "my-shop",
		"path":    "index.html",
		"content": "<!doctype html><h1>Shop</h1>",
	})
	publishArgs, _ := json.Marshal(map[string]string{"slug": "my-shop"})

	// One answer per tool round: write_file, publish_site, then the final text.
	writeTurn := openAIToolCallChunk("call_1", "write_file", string(writeArgs)) + "data: [DONE]\n\n"
	publishTurn := openAIToolCallChunk("call_2", "publish_site", string(publishArgs)) + "data: [DONE]\n\n"
	finalTurn := sseEvent(map[string]any{
		"choices": []map[string]any{{
			"delta": map[string]string{"content": "Your site is live at https://my-shop.nazxf.my.id/"},
		}},
	}) + "data: [DONE]\n\n"

	httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.site.test/v1/chat/completions", httpclienttest.NewSequence(
			httpclienttest.Text(writeTurn).WithHeader("Content-Type", "text/event-stream"),
			httpclienttest.Text(publishTurn).WithHeader("Content-Type", "text/event-stream"),
			httpclienttest.Text(finalTurn).WithHeader("Content-Type", "text/event-stream"),
		).WhenEmpty(httpclienttest.Text(finalTurn).WithHeader("Content-Type", "text/event-stream")))

	res := acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "Build me a shop website",
	})
	res.AssertOK()
	if !strings.Contains(res.Body, "event: tool") {
		t.Fatalf("expected tool events in the stream, got %s", res.Body)
	}
	if !strings.Contains(res.Body, "my-shop.nazxf.my.id") {
		t.Fatalf("expected the published URL in the reply, got %s", res.Body)
	}
	if strings.Contains(res.Body, "<!doctype html>") {
		t.Fatal("file content must not be echoed into the stream")
	}

	if !memory.BucketExists("my-shop") {
		t.Fatal("expected the site bucket to exist")
	}
	if !memory.HasObject("my-shop", "index.html") {
		t.Fatal("expected index.html to be written")
	}
	if !memory.Public("my-shop") {
		t.Fatal("expected the site bucket to be public after publish")
	}

	site, err := model.Query[models.Site]().WhereEq("slug", "my-shop").First(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if site.UserID != user.ID {
		t.Fatalf("site owner = %d, want %d", site.UserID, user.ID)
	}

	messages, err := model.Query[models.AIMessage]().
		WhereEq("role", "assistant").
		WhereEq("status", models.AIMessageStatusDone).
		Get(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if len(messages) != 1 || !strings.Contains(messages[0].Content, "my-shop.nazxf.my.id") {
		t.Fatalf("unexpected assistant reply: %+v", messages)
	}
}

// TestAgentKeepsPlainRepliesWhenProviderRejectsTools makes sure a provider
// without function-calling still answers instead of failing the reply.
func TestAgentKeepsPlainRepliesWhenProviderRejectsTools(t *testing.T) {
	client := tests.New(t)
	services.From(client.Context()).Storage = objstore.NewMemory()

	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.notools.test/v1", "sk-secret", true)
	modelID := createAIModel(t, acting, providerID, "plain-model", "Plain", true, true)

	body := sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": "Plain answer"}}},
	}) + "data: [DONE]\n\n"
	httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.notools.test/v1/chat/completions", httpclienttest.NewSequence(
			httpclienttest.JSON(map[string]any{"error": "tools unsupported"}).WithStatus(400),
			httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"),
		).WhenEmpty(httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream")))

	res := acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "Hello",
	})
	res.AssertOK()
	if !strings.Contains(res.Body, "Plain answer") || !strings.Contains(res.Body, "event: done") {
		t.Fatalf("expected a plain answer after the provider rejected tools, got %s", res.Body)
	}
}

// TestSiteModuleRejectsUnsafePathsAndForeignSites keeps the tool surface safe:
// no path escapes, no foreign bucket, no reserved slug, no server-side file.
func TestSiteModuleRejectsUnsafePathsAndForeignSites(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	module := sites.New(memory, "nazxf.my.id")

	owner := client.Create(factories.User)
	other := client.Create(factories.User)

	site, err := module.Ensure(client.Context(), owner.ID, "owner-site")
	if err != nil {
		t.Fatal(err)
	}
	if _, err := module.Owned(client.Context(), other.ID, site.Slug); err == nil {
		t.Fatal("another user must not reach a foreign site")
	}
	if _, err := module.Ensure(client.Context(), other.ID, site.Slug); err == nil {
		t.Fatal("another user must not take over an existing slug")
	}
	if _, problem := sites.CleanKey("../secret.html"); problem == "" {
		t.Fatal("traversal must be rejected")
	}
	if _, problem := sites.CleanKey("shell.php"); problem == "" {
		t.Fatal("server-side files must be rejected")
	}
	if problem := sites.ValidateSlug("admin"); problem == "" {
		t.Fatal("reserved slug must be rejected")
	}
	if problem := sites.ValidateSlug("u1-photos"); problem == "" {
		t.Fatal("slug shadowing a user bucket must be rejected")
	}
	if problem := sites.ValidateSlug("my-shop"); problem != "" {
		t.Fatalf("valid slug rejected: %s", problem)
	}
	if err := module.Write(client.Context(), site, "index.html", "<h1>hi</h1>"); err != nil {
		t.Fatal(err)
	}
	if _, err := module.Publish(client.Context(), site); err != nil {
		t.Fatal(err)
	}
	if !memory.Public("owner-site") {
		t.Fatal("expected the bucket to be public after publish")
	}
}

// TestPublishRequiresIndexHTML keeps an empty site from being published.
func TestPublishRequiresIndexHTML(t *testing.T) {
	client := tests.New(t)
	module := sites.New(objstore.NewMemory(), "nazxf.my.id")
	user := client.Create(factories.User)

	site, err := module.Ensure(client.Context(), user.ID, "empty-site")
	if err != nil {
		t.Fatal(err)
	}
	if _, err := module.Publish(client.Context(), site); err == nil {
		t.Fatal("publishing without index.html must fail")
	}
}

// TestAgentAnthropicToolLoopWritesAndPublishes covers the Anthropic adapter:
// tool_use blocks arrive as content_block_start plus input_json_delta, and the
// tool_result goes back in a user turn.
func TestAgentAnthropicToolLoopWritesAndPublishes(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	services.From(client.Context()).Storage = memory
	services.From(client.Context()).StorageWebHost = "nazxf.my.id"

	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderAnthropic, "https://api.claude.test", "sk-ant", true)
	modelID := createAIModel(t, acting, providerID, "claude-sonnet-4-5", "Claude", true, true)

	writeTurn := anthropicEvent("message_start", map[string]any{
		"type":    "message_start",
		"message": map[string]any{"usage": map[string]int{"input_tokens": 20}},
	}) + anthropicEvent("content_block_start", map[string]any{
		"type":  "content_block_start",
		"index": 0,
		"content_block": map[string]any{
			"type": "tool_use",
			"id":   "toolu_1",
			"name": "write_file",
		},
	}) + anthropicEvent("content_block_delta", map[string]any{
		"type":  "content_block_delta",
		"index": 0,
		"delta": map[string]string{
			"type":         "input_json_delta",
			"partial_json": `{"slug":"claude-site","path":"index.html","content":"<h1>Hi</h1>"}`,
		},
	}) + anthropicEvent("content_block_stop", map[string]any{"type": "content_block_stop", "index": 0})

	finalTurn := anthropicEvent("message_start", map[string]any{
		"type":    "message_start",
		"message": map[string]any{"usage": map[string]int{"input_tokens": 40}},
	}) + anthropicEvent("content_block_delta", map[string]any{
		"type":  "content_block_delta",
		"index": 0,
		"delta": map[string]string{"type": "text_delta", "text": "Published at https://claude-site.nazxf.my.id/"},
	}) + anthropicEvent("message_delta", map[string]any{
		"type":  "message_delta",
		"usage": map[string]int{"output_tokens": 12},
	})

	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.claude.test/v1/messages", httpclienttest.NewSequence(
			httpclienttest.Text(writeTurn).WithHeader("Content-Type", "text/event-stream"),
			httpclienttest.Text(finalTurn).WithHeader("Content-Type", "text/event-stream"),
		).WhenEmpty(httpclienttest.Text(finalTurn).WithHeader("Content-Type", "text/event-stream")))

	res := acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "Build a page",
	})
	res.AssertOK()
	if !strings.Contains(res.Body, "event: tool") || !strings.Contains(res.Body, "claude-site.nazxf.my.id") {
		t.Fatalf("expected the tool loop to finish with the URL, got %s", res.Body)
	}
	if !memory.HasObject("claude-site", "index.html") {
		t.Fatal("expected index.html to be written through the Anthropic tool call")
	}

	// The second request must carry the tool_use and its tool_result.
	fake.AssertSent(func(req *httpclienttest.Request) bool {
		data, err := req.JSON[map[string]any]()
		if err != nil {
			return false
		}
		messages, _ := data["messages"].([]any)
		for _, raw := range messages {
			message, _ := raw.(map[string]any)
			if message["role"] != "user" {
				continue
			}
			blocks, _ := message["content"].([]any)
			for _, rawBlock := range blocks {
				block, _ := rawBlock.(map[string]any)
				if block["type"] == "tool_result" && block["tool_use_id"] == "toolu_1" {
					return true
				}
			}
		}
		return false
	})
}

// TestToolPayloadShapeIsTheSSEContract pins the tool event fields.
func TestToolPayloadShapeIsTheSSEContract(t *testing.T) {
	data := string(agent.ToolData("write_file", "done"))
	for _, key := range []string{`"name":"write_file"`, `"status":"done"`} {
		if !strings.Contains(data, key) {
			t.Fatalf("tool payload lost %s: %s", key, data)
		}
	}
	if strings.Contains(data, `"arguments"`) {
		t.Fatalf("tool payload must not carry file contents: %s", data)
	}
}

// TestSiteListsAndCountsNestedFiles makes sure files inside folders are
// visible to list_files and count toward the file cap.
func TestSiteListsAndCountsNestedFiles(t *testing.T) {
	client := tests.New(t)
	module := sites.New(objstore.NewMemory(), "nazxf.my.id")
	user := client.Create(factories.User)

	site, err := module.Ensure(client.Context(), user.ID, "nested-site")
	if err != nil {
		t.Fatal(err)
	}
	if err := module.Write(client.Context(), site, "css/style.css", "body{}"); err != nil {
		t.Fatal(err)
	}
	keys, err := module.List(client.Context(), site)
	if err != nil {
		t.Fatal(err)
	}
	if len(keys) != 1 || keys[0] != "css/style.css" {
		t.Fatalf("expected nested file in list, got %v", keys)
	}

	for i := 0; i < models.SiteMaxFiles-1; i++ {
		key := fmt.Sprintf("assets/file-%d.txt", i)
		if err := module.Write(client.Context(), site, key, "x"); err != nil {
			t.Fatalf("writing %s: %v", key, err)
		}
	}
	if err := module.Write(client.Context(), site, "assets/overflow.txt", "x"); err == nil {
		t.Fatal("writing past the file cap must fail")
	}
	if err := module.Write(client.Context(), site, "assets/file-0.txt", "y"); err != nil {
		t.Fatalf("replacing an existing file at the cap must work: %v", err)
	}
}

// TestSiteUserQuotaAndDelete covers the per-user site cap, shared byte quota,
// and deleting a site to free its slug and bucket.
func TestSiteUserQuotaAndDelete(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	module := sites.New(memory, "nazxf.my.id")
	user := client.Create(factories.User)
	other := client.Create(factories.User)

	first, err := module.Ensure(client.Context(), user.ID, "first-site")
	if err != nil {
		t.Fatal(err)
	}
	if err := memory.SeedObject(first.Slug, "big.txt", models.SiteUserMaxBytes); err != nil {
		t.Fatal(err)
	}
	second, err := module.Ensure(client.Context(), user.ID, "second-site")
	if err != nil {
		t.Fatal(err)
	}
	if err := module.Write(client.Context(), second, "index.html", "<h1>hi</h1>"); err == nil {
		t.Fatal("writing past the user's total site quota must fail")
	}

	if err := module.Delete(client.Context(), first); err != nil {
		t.Fatal(err)
	}
	if memory.BucketExists(first.Slug) {
		t.Fatal("delete must remove the bucket")
	}
	if _, err := module.Ensure(client.Context(), other.ID, first.Slug); err != nil {
		t.Fatalf("deleted slug must be reusable: %v", err)
	}
}

// TestAgentFinalReplySucceedsWhenItUsesRemainingBudget makes sure a complete
// answer is not turned into an error just because it spent the last tokens.
func TestAgentFinalReplySucceedsWhenItUsesRemainingBudget(t *testing.T) {
	client := tests.New(t)
	services.From(client.Context()).Storage = objstore.NewMemory()
	services.From(client.Context()).AIDailyTokenBudget = 5

	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.budget.test/v1", "sk-secret", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)

	finalTurn := sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": "Done answer"}}},
	}) + "data: [DONE]\n\n"
	httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.budget.test/v1/chat/completions", httpclienttest.NewSequence(
			httpclienttest.Text(finalTurn).WithHeader("Content-Type", "text/event-stream"),
		).WhenEmpty(httpclienttest.Text(finalTurn).WithHeader("Content-Type", "text/event-stream")))

	res := acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "Say done",
	})
	res.AssertOK()
	if !strings.Contains(res.Body, "Done answer") || !strings.Contains(res.Body, "event: done") {
		t.Fatalf("expected a completed reply, got %s", res.Body)
	}
	message, err := model.Query[models.AIMessage]().
		WhereEq("role", "assistant").
		WhereEq("status", models.AIMessageStatusDone).
		First(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if message.TotalTokens == 0 {
		t.Fatal("expected token usage to be recorded")
	}
}
