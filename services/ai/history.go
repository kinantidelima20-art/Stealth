package ai

import (
	"context"
	"strings"
	"unicode/utf8"

	"go.laravel.com/model"

	"app/models"
)

const (
	MaxHistoryMessages = 40
	MaxHistoryTokens   = 12000
	maxSummaryRunes    = 1200
)

// LoadThreadHistory builds the replayed model context, stripping artifact
// blocks and trimming old turns behind a short summary.
func LoadThreadHistory(ctx context.Context, threadID, beforeMessageID int64) ([]ChatMessage, error) {
	query := model.Query[models.AIMessage]().
		WhereEq("thread_id", threadID).
		WhereIn("role", []string{"user", "assistant"}).
		OrderBy("id")
	if beforeMessageID > 0 {
		query = query.Where("id", "<", beforeMessageID)
	}
	saved, err := query.Get(ctx)
	if err != nil {
		return nil, err
	}
	history := make([]ChatMessage, 0, len(saved))
	for _, message := range saved {
		content := message.RawContent
		if content == "" {
			content = message.Content
		}
		if message.Role == "assistant" {
			content, _ = ParseArtifacts(content)
		}
		if strings.TrimSpace(content) == "" {
			continue
		}
		history = append(history, ChatMessage{Role: message.Role, Content: content})
	}
	return TrimHistory(history), nil
}

// TrimHistory caps history by message count and estimated token count. Turns
// that no longer fit are replaced by one compact summary message.
func TrimHistory(history []ChatMessage) []ChatMessage {
	if len(history) == 0 {
		return history
	}
	dropped := make([]ChatMessage, 0)
	for len(history) > MaxHistoryMessages {
		dropped = append(dropped, history[0])
		history = history[1:]
	}
	for len(history) > 1 && historyTokens(history) > MaxHistoryTokens {
		dropped = append(dropped, history[0])
		history = history[1:]
	}
	if len(dropped) == 0 {
		return history
	}

	summary := ChatMessage{Role: "user", Content: summarizeMessages(dropped)}
	trimmed := make([]ChatMessage, 0, len(history)+1)
	trimmed = append(trimmed, summary)
	trimmed = append(trimmed, history...)
	for len(trimmed) > 2 && historyTokens(trimmed) > MaxHistoryTokens {
		trimmed = append(trimmed[:1], trimmed[2:]...)
	}
	if historyTokens(trimmed) > MaxHistoryTokens {
		trimmed[0].Content = clipRunes(trimmed[0].Content, maxSummaryRunes/2)
	}
	return trimmed
}

func summarizeMessages(messages []ChatMessage) string {
	var out strings.Builder
	out.WriteString("Summary of earlier conversation:")
	for _, message := range messages {
		role := "Assistant"
		if message.Role == "user" {
			role = "User"
		}
		snippet := strings.Join(strings.Fields(message.Content), " ")
		if snippet == "" {
			continue
		}
		snippet = clipRunes(snippet, 160)
		out.WriteString("\n" + role + ": " + snippet)
	}
	return clipRunes(out.String(), maxSummaryRunes)
}

func clipRunes(value string, max int) string {
	if utf8.RuneCountInString(value) <= max {
		return value
	}
	runes := []rune(value)
	return strings.TrimSpace(string(runes[:max])) + "…"
}

func historyTokens(messages []ChatMessage) int {
	total := 0
	for _, message := range messages {
		total += EstimateTokens(message.Content) + 4
	}
	return total
}
