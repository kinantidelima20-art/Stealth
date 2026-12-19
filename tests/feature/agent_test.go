package feature_test

import (
	"encoding/json"
	"testing"
	"time"

	"app/database/factories"
	"app/models"
	"app/services/agent"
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
