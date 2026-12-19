package feature_test

import (
	"encoding/json"
	"strings"
	"testing"
	"time"

	"app/database/factories"
	"app/models"
	"app/services/agent"
	aiservice "app/services/ai"
	"app/tests"
)

func TestAgentPageRendersForCustomer(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/agent").AssertOK().
		AssertInertia("customer/Agent")
}

func TestGuestIsRedirectedFromAgentPageToLogin(t *testing.T) {
	client := tests.New(t)

	client.Get("/agent").AssertRedirect("/login")
}

func TestAdminIsRedirectedFromAgentPageToAdminPage(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))

	client.ActingAs(&admin).Get("/agent").AssertRedirect("/admin")
}

func TestIsStaleHonorsLease(t *testing.T) {
	now := time.Date(2026, 12, 18, 12, 0, 0, 0, time.UTC)
	expires := now.Add(-time.Second)
	message := models.AIMessage{LeaseExpiresAt: &expires}

	if agent.IsStale(message, now) == false {
		t.Fatal("an expired lease must be stale")
	}

	expires = now.Add(time.Minute)
	message.LeaseExpiresAt = &expires
	if agent.IsStale(message, now) {
		t.Fatal("a live lease must not be stale")
	}
}

func TestIsStaleFallsBackToUpdatedAt(t *testing.T) {
	now := time.Date(2026, 12, 18, 12, 0, 0, 0, time.UTC)
	message := models.AIMessage{UpdatedAt: now.Add(-agent.StaleAfter - time.Second)}

	if !agent.IsStale(message, now) {
		t.Fatal("a leaseless message untouched past StaleAfter must be stale")
	}

	message.UpdatedAt = now.Add(-agent.StaleAfter + time.Second)
	if agent.IsStale(message, now) {
		t.Fatal("a leaseless message within StaleAfter must not be stale")
	}
}

func TestStreamLogAppendsAndReadsEvents(t *testing.T) {
	client := tests.New(t)
	ctx := client.Context()

	if err := agent.Append(ctx, 7, "token", map[string]string{"text": "hi"}); err != nil {
		t.Fatal(err)
	}
	events, err := agent.Events(ctx, 7, 0)
	if err != nil {
		t.Fatal(err)
	}
	if len(events) != 1 {
		t.Fatalf("want 1 event, got %d", len(events))
	}
	if events[0].Name != "token" {
		t.Fatalf("want name token, got %q", events[0].Name)
	}
	var data map[string]string
	if err := json.Unmarshal(events[0].Data, &data); err != nil {
		t.Fatal(err)
	}
	if data["text"] != "hi" {
		t.Fatalf("want payload text=hi, got %v", data)
	}

	more, err := agent.Events(ctx, 7, 1)
	if err != nil {
		t.Fatal(err)
	}
	if len(more) != 0 {
		t.Fatalf("want no events after index 1, got %d", len(more))
	}
}

// TestEventPayloadShapesIsTheSSEContract is the golden test for the stream
// event vocabulary: change a payload shape and this test names the field.
func TestEventPayloadShapesIsTheSSEContract(t *testing.T) {
	thread := models.AIThread{ID: 3, PublicID: "pub-3", Title: "Chat", ModelID: 9}
	message := models.AIMessage{ID: 5, Role: "assistant", Content: "hi", Status: models.AIMessageStatusDone}
	user := models.AIMessage{ID: 4, Role: "user", Content: "hello"}
	userRow := aiservice.MessagePayload(user, nil)
	userData, err := json.Marshal(userRow)
	if err != nil {
		t.Fatal(err)
	}

	threadJSON := string(agent.ThreadPayload(thread))
	if !strings.Contains(threadJSON, `"public_id":"pub-3"`) {
		t.Fatalf("thread payload lost public_id: %s", threadJSON)
	}

	messageJSON := string(agent.MessagePayload(message, nil))
	for _, key := range []string{`"id":5`, `"role":"assistant"`, `"content":"hi"`, `"artifacts":[]`, `"attachments":[]`} {
		if !strings.Contains(messageJSON, key) {
			t.Fatalf("message payload lost %s: %s", key, messageJSON)
		}
	}

	startJSON := string(agent.StartData([]byte(threadJSON), []byte(messageJSON), userData))
	for _, key := range []string{`"thread":`, `"message":`, `"user_message":`} {
		if !strings.Contains(startJSON, key) {
			t.Fatalf("start payload lost %s: %s", key, startJSON)
		}
	}

	snapshotJSON := string(agent.SnapshotData([]byte(messageJSON)))
	if !strings.Contains(snapshotJSON, `"message":`) || strings.Contains(snapshotJSON, `"thread":`) {
		t.Fatalf("snapshot payload shape changed: %s", snapshotJSON)
	}

	doneJSON := string(agent.DoneData([]byte(threadJSON), []byte(messageJSON), userData))
	for _, key := range []string{`"thread":`, `"message":`, `"user_message":`} {
		if !strings.Contains(doneJSON, key) {
			t.Fatalf("done payload lost %s: %s", key, doneJSON)
		}
	}

	errorJSON := string(agent.ErrorData("boom", []byte(threadJSON), []byte(messageJSON), nil))
	for _, key := range []string{`"message":"boom"`, `"thread":`, `"assistant":`} {
		if !strings.Contains(errorJSON, key) {
			t.Fatalf("error payload lost %s: %s", key, errorJSON)
		}
	}
	if strings.Contains(errorJSON, "user_message") {
		t.Fatalf("error payload must omit an absent user message: %s", errorJSON)
	}
}

func TestTerminalEventNamesMatchStatus(t *testing.T) {
	message := models.AIMessage{Status: models.AIMessageStatusCancelled}
	event := agent.TerminalEvent(models.AIThread{}, message, func(models.AIMessage) []byte {
		return []byte(`{}`)
	})
	if event.Name != "done" {
		t.Fatalf("a cancelled reply must end in done, got %q", event.Name)
	}

	message.Status = models.AIMessageStatusError
	event = agent.TerminalEvent(models.AIThread{}, message, func(models.AIMessage) []byte {
		return []byte(`{}`)
	})
	if event.Name != "error" {
		t.Fatalf("an errored reply must end in error, got %q", event.Name)
	}
}
