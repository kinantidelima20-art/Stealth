package feature_test

import (
	"context"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"go.laravel.com/httpclienttest"
	"go.laravel.com/model"
	"go.laravel.com/webtest"

	"app/database/factories"
	"app/jobs"
	"app/models"
	agentlog "app/services/agent"
	aiservice "app/services/ai"
	"app/tests"
)

func TestAgentStopsStreamingReplyAndSavesPartial(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)
	sender := acting.WithContext(func(ctx context.Context) context.Context { return ctx })

	chunkSent := make(chan struct{})
	release := make(chan struct{})
	provider := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/event-stream")
		flusher, _ := w.(http.Flusher)
		_, _ = io.WriteString(w, sseEvent(map[string]any{
			"choices": []map[string]any{{"delta": map[string]string{"content": "Partial "}}},
		}))
		flusher.Flush()
		close(chunkSent)
		select {
		case <-r.Context().Done():
		case <-release:
		}
	}))
	defer func() {
		close(release)
		provider.Close()
	}()

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, provider.URL, "", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)

	type outcome struct {
		res *webtest.Response
	}
	done := make(chan outcome, 1)
	go func() {
		res := sender.PostJSON("/agent/messages", map[string]any{
			"model_id": modelID,
			"content":  "Write a long answer",
		})
		done <- outcome{res: res}
	}()

	<-chunkSent
	var assistant models.AIMessage
	deadline := time.Now().Add(2 * time.Second)
	for {
		found, err := model.Query[models.AIMessage]().WhereEq("role", "assistant").First(acting.Context())
		if err == nil {
			assistant = found
			break
		}
		if time.Now().After(deadline) {
			t.Fatal("assistant row was not created")
		}
		time.Sleep(20 * time.Millisecond)
	}

	acting.PostJSON("/agent/threads/"+itoa64(assistant.ThreadID)+"/stop", map[string]any{}).AssertOK()

	var result outcome
	select {
	case result = <-done:
	case <-time.After(3 * time.Second):
		t.Fatal("stream did not stop")
	}
	result.res.AssertOK()
	if !strings.Contains(result.res.Body, "event: done") {
		t.Fatalf("expected done event after stop, got %s", result.res.Body)
	}

	stored, err := model.Find[models.AIMessage](acting.Context(), assistant.ID)
	if err != nil {
		t.Fatal(err)
	}
	if stored.Status != models.AIMessageStatusCancelled {
		t.Fatalf("status = %q, want cancelled: %+v", stored.Status, stored)
	}
	if stored.Content != "Partial " || stored.RawContent != "Partial " {
		t.Fatalf("partial content was not saved: %+v", stored)
	}
}

func TestAgentRecoversOrphanedStreams(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	thread := models.AIThread{UserID: user.ID, Title: "Orphan"}
	if err := model.Create(acting.Context(), &thread); err != nil {
		t.Fatal(err)
	}
	secondThread := models.AIThread{UserID: user.ID, Title: "Orphan cancelled"}
	if err := model.Create(acting.Context(), &secondThread); err != nil {
		t.Fatal(err)
	}
	expired := time.Now().UTC().Add(-time.Minute)
	errored := models.AIMessage{
		ThreadID:       thread.ID,
		Role:           "assistant",
		Content:        "Partial",
		RawContent:     "Partial",
		Status:         models.AIMessageStatusStreaming,
		RunID:          "run-expired",
		LeaseExpiresAt: &expired,
	}
	if err := model.Create(acting.Context(), &errored); err != nil {
		t.Fatal(err)
	}
	cancelled := models.AIMessage{
		ThreadID:        secondThread.ID,
		Role:            "assistant",
		Status:          models.AIMessageStatusStreaming,
		RunID:           "run-cancel",
		CancelRequested: true,
		LeaseExpiresAt:  &expired,
	}
	if err := model.Create(acting.Context(), &cancelled); err != nil {
		t.Fatal(err)
	}

	if err := jobs.RecoverOrphanedStreams(acting.Context()); err != nil {
		t.Fatal(err)
	}

	reloaded, err := model.Find[models.AIMessage](acting.Context(), errored.ID)
	if err != nil {
		t.Fatal(err)
	}
	if reloaded.Status != models.AIMessageStatusError || reloaded.ErrorMessage != "The response was interrupted." {
		t.Fatalf("unexpected recovered error message: %+v", reloaded)
	}
	reloadedCancel, err := model.Find[models.AIMessage](acting.Context(), cancelled.ID)
	if err != nil {
		t.Fatal(err)
	}
	if reloadedCancel.Status != models.AIMessageStatusCancelled || reloadedCancel.CancelRequested {
		t.Fatalf("unexpected recovered cancelled message: %+v", reloadedCancel)
	}
	events, err := agentlog.Events(acting.Context(), errored.ID, 0)
	if err != nil {
		t.Fatal(err)
	}
	if len(events) == 0 || events[len(events)-1].Name != "error" {
		t.Fatalf("expected terminal error event, got %+v", events)
	}
}

func TestAgentRetriesProviderAndSendsMaxTokens(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.retry.test/v1", "sk-secret", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)

	body := sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": "Recovered"}}},
	}) + "data: [DONE]\n\n"
	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.retry.test/v1/chat/completions", httpclienttest.NewSequence(
			httpclienttest.Status(http.StatusServiceUnavailable),
			httpclienttest.Status(http.StatusTooManyRequests),
			httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"),
		))

	res := acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "Hello",
	})
	res.AssertOK()
	if !strings.Contains(res.Body, "event: done") || !strings.Contains(res.Body, "Recovered") {
		t.Fatalf("expected recovered reply, got %s", res.Body)
	}
	sent := fake.Sent()
	if len(sent) != 3 {
		t.Fatalf("expected 3 attempts, got %d", len(sent))
	}
	for _, req := range sent {
		data, err := req.JSON[map[string]any]()
		if err != nil {
			t.Fatal(err)
		}
		if data["max_tokens"] != float64(4096) {
			t.Fatalf("max_tokens = %v, want 4096", data["max_tokens"])
		}
	}
}

func TestAgentFallsBackToAnotherModelWhenProviderFails(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	primaryProvider := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.primary.test/v1", "sk-primary", true)
	fallbackProvider := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.fallback.test/v1", "sk-fallback", true)
	primaryModel := createAIModel(t, acting, primaryProvider, "primary-model", "Primary", true, false)
	fallbackModel := createAIModel(t, acting, fallbackProvider, "fallback-model", "Fallback", true, true)

	body := sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": "Fallback reply"}}},
	}) + "data: [DONE]\n\n"
	fake := httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.primary.test/v1/chat/completions", httpclienttest.NewSequence(
			httpclienttest.Status(http.StatusServiceUnavailable),
			httpclienttest.Status(http.StatusServiceUnavailable),
			httpclienttest.Status(http.StatusServiceUnavailable),
		)).
		Respond("api.fallback.test/v1/chat/completions", httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"))

	res := acting.PostJSON("/agent/messages", map[string]any{
		"model_id": primaryModel,
		"content":  "Hello",
	})
	res.AssertOK()
	if !strings.Contains(res.Body, "event: done") || !strings.Contains(res.Body, "Fallback reply") {
		t.Fatalf("expected fallback reply, got %s", res.Body)
	}
	primaryRequests := 0
	for _, req := range fake.Sent() {
		if strings.Contains(req.URL, "api.primary.test") {
			primaryRequests++
		}
	}
	if primaryRequests != 3 {
		t.Fatalf("primary attempts = %d, want 3", primaryRequests)
	}
	threads, err := model.Query[models.AIThread]().WhereEq("user_id", user.ID).Get(acting.Context())
	if err != nil {
		t.Fatal(err)
	}
	if len(threads) != 1 || threads[0].ModelID != fallbackModel {
		t.Fatalf("thread model = %+v, want fallback %d", threads, fallbackModel)
	}
}

func TestAgentEnforcesUserRateLimit(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.limit.test/v1", "sk-secret", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)
	body := sseEvent(map[string]any{
		"choices": []map[string]any{{"delta": map[string]string{"content": "OK"}}},
	}) + "data: [DONE]\n\n"
	httpclienttest.New(acting).
		PreventStrayRequests().
		Respond("api.limit.test/v1/chat/completions", httpclienttest.Text(body).WithHeader("Content-Type", "text/event-stream"))

	for i := 0; i < 10; i++ {
		acting.PostJSON("/agent/messages", map[string]any{
			"model_id": modelID,
			"content":  "Hello",
		}).AssertOK()
	}
	acting.PostJSON("/agent/messages", map[string]any{
		"model_id": modelID,
		"content":  "One too many",
	}).AssertStatus(http.StatusTooManyRequests)
	acting.AssertDatabaseCount("ai_threads", 10)
}

func TestAgentEnforcesDailyTokenBudget(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	providerID := createAIProvider(t, acting, models.AIProviderOpenAI, "https://api.limit.test/v1", "sk-secret", true)
	modelID := createAIModel(t, acting, providerID, "gpt-4.1", "GPT 4.1", true, true)
	thread := models.AIThread{UserID: user.ID, Title: "Budget", ModelID: modelID}
	if err := model.Create(acting.Context(), &thread); err != nil {
		t.Fatal(err)
	}
	if err := model.Create(acting.Context(), &models.AIMessage{
		ThreadID:    thread.ID,
		Role:        "user",
		Content:     "Earlier usage",
		RawContent:  "Earlier usage",
		TotalTokens: 100000,
	}); err != nil {
		t.Fatal(err)
	}
	acting.PostJSON("/agent/messages", map[string]any{
		"thread_id": thread.ID,
		"model_id":  modelID,
		"content":   "Blocked",
	}).AssertStatus(http.StatusTooManyRequests)
	acting.AssertDatabaseCount("ai_messages", 1)
}

func TestAgentHistoryStripsArtifactsAndTrims(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	thread := models.AIThread{UserID: user.ID, Title: "History"}
	if err := model.Create(acting.Context(), &thread); err != nil {
		t.Fatal(err)
	}
	for i := 0; i < 25; i++ {
		if err := model.Create(acting.Context(), &models.AIMessage{
			ThreadID:   thread.ID,
			Role:       "user",
			Content:    "Question",
			RawContent: "Question",
		}); err != nil {
			t.Fatal(err)
		}
		if err := model.Create(acting.Context(), &models.AIMessage{
			ThreadID:   thread.ID,
			Role:       "assistant",
			Content:    "Here is the page:",
			RawContent: "Here is the page:\n```html title=\"Demo\"\n<h1>Hi</h1>\n```",
		}); err != nil {
			t.Fatal(err)
		}
	}

	history, err := aiservice.LoadThreadHistory(acting.Context(), thread.ID, 0)
	if err != nil {
		t.Fatal(err)
	}
	if len(history) > aiservice.MaxHistoryMessages+1 {
		t.Fatalf("history length = %d, want <= %d", len(history), aiservice.MaxHistoryMessages+1)
	}
	if len(history) == 0 || !strings.HasPrefix(history[0].Content, "Summary of earlier conversation:") {
		t.Fatalf("expected a compacted summary prefix, got %+v", history[:min(2, len(history))])
	}
	for _, message := range history {
		if strings.Contains(message.Content, "```html") || strings.Contains(message.Content, "<h1>Hi</h1>") {
			t.Fatalf("artifact block leaked into history: %q", message.Content)
		}
	}
}

func TestAgentPaginatesThreadsAndMessages(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	acting := client.ActingAs(&user)

	for i := 0; i < 31; i++ {
		if err := model.Create(acting.Context(), &models.AIThread{UserID: user.ID, Title: "Chat"}); err != nil {
			t.Fatal(err)
		}
	}
	res := acting.Get("/agent").AssertOK().AssertInertia("customer/Agent")
	res.AssertProp("hasMoreThreads", true)
	acting.Get("/agent/threads?page=2").AssertOK().
		AssertSee(`"has_more":false`)

	thread := models.AIThread{UserID: user.ID, Title: "Messages"}
	if err := model.Create(acting.Context(), &thread); err != nil {
		t.Fatal(err)
	}
	var ids []int64
	for i := 0; i < 3; i++ {
		message := models.AIMessage{ThreadID: thread.ID, Role: "user", Content: "Hi", RawContent: "Hi"}
		if err := model.Create(acting.Context(), &message); err != nil {
			t.Fatal(err)
		}
		ids = append(ids, message.ID)
	}
	page := acting.Get("/agent/threads/" + itoa64(thread.ID) + "/messages?before=" + itoa64(ids[2]) + "&limit=1")
	page.AssertOK()
	var payload struct {
		Messages []struct {
			ID int64 `json:"id"`
		} `json:"messages"`
		HasMore bool `json:"has_more"`
	}
	if err := json.Unmarshal([]byte(page.Body), &payload); err != nil {
		t.Fatal(err)
	}
	if len(payload.Messages) != 1 || payload.Messages[0].ID != ids[1] || !payload.HasMore {
		t.Fatalf("unexpected message page: %+v", payload)
	}
}
