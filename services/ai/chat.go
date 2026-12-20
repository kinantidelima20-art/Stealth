package ai

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"strings"
	"time"
	"unicode/utf8"

	"go.laravel.com/db"
	"go.laravel.com/httpclient"
	"go.laravel.com/model"

	"app/models"
)

var ErrModelUnavailable = errors.New("model unavailable")

const (
	ThinkingDefault = "default"
	ThinkingOff     = "off"
	ThinkingLow     = "low"
	ThinkingHigh    = "high"
	ThinkingMax     = "max"
)

// NormalizeThinking maps a model or user setting to one of the supported
// thinking modes. Unknown values fall back to the model default.
func NormalizeThinking(value string) string {
	switch strings.ToLower(strings.TrimSpace(value)) {
	case ThinkingOff, ThinkingLow, ThinkingHigh, ThinkingMax:
		return strings.ToLower(strings.TrimSpace(value))
	default:
		return ThinkingDefault
	}
}

// EffectiveThinking resolves a user's request over the model's configured
// default. "default" means follow the model setting.
func EffectiveThinking(modelValue, requested string) string {
	requested = NormalizeThinking(requested)
	if requested != ThinkingDefault {
		return requested
	}
	return NormalizeThinking(modelValue)
}

type ChatMessage struct {
	Role    string `json:"role"`
	Content string `json:"content"`
}

type ChatTarget struct {
	Model    models.AIModel
	Provider models.AIProvider
	APIKey   string
	Thinking string
}

type Usage struct {
	PromptTokens     int
	CompletionTokens int
	TotalTokens      int
}

// LoadChatTarget resolves a model and its active provider. A zero model ID
// selects the default enabled model, falling back to the first enabled one.
func LoadChatTarget(ctx context.Context, modelID int64) (ChatTarget, error) {
	if modelID > 0 {
		aiModel, err := model.Find[models.AIModel](ctx, modelID)
		if err != nil {
			if db.IsNotFound(err) {
				return ChatTarget{}, ErrModelUnavailable
			}
			return ChatTarget{}, err
		}
		if !aiModel.Enabled {
			return ChatTarget{}, ErrModelUnavailable
		}
		return loadChatTarget(ctx, aiModel)
	}

	candidates, err := model.Query[models.AIModel]().
		WhereEq("enabled", true).
		OrderByDesc("is_default").
		OrderBy("id").
		Get(ctx)
	if err != nil {
		return ChatTarget{}, err
	}
	for _, candidate := range candidates {
		target, err := loadChatTarget(ctx, candidate)
		if errors.Is(err, ErrModelUnavailable) {
			continue
		}
		if err != nil {
			return ChatTarget{}, err
		}
		return target, nil
	}
	return ChatTarget{}, ErrModelUnavailable
}

func loadChatTarget(ctx context.Context, aiModel models.AIModel) (ChatTarget, error) {
	provider, err := model.Find[models.AIProvider](ctx, aiModel.ProviderID)
	if err != nil {
		if db.IsNotFound(err) {
			return ChatTarget{}, ErrModelUnavailable
		}
		return ChatTarget{}, err
	}
	if !provider.Active {
		return ChatTarget{}, ErrModelUnavailable
	}

	apiKey := ""
	if provider.APIKey != "" {
		apiKey, err = DecryptKey(ctx, provider.APIKey)
		if err != nil {
			return ChatTarget{}, err
		}
	}

	return ChatTarget{
		Model:    aiModel,
		Provider: provider,
		APIKey:   apiKey,
		Thinking: NormalizeThinking(aiModel.Thinking),
	}, nil
}

type StreamOptions struct {
	MaxOutputTokens int
	Timeout         time.Duration
}

// LoadFallbackTarget picks the default enabled model, or the next enabled
// model, that differs from the one that failed.
func LoadFallbackTarget(ctx context.Context, excludeModelID int64, thinking string) (ChatTarget, error) {
	candidates, err := model.Query[models.AIModel]().
		WhereEq("enabled", true).
		WhereNe("id", excludeModelID).
		OrderByDesc("is_default").
		OrderBy("id").
		Get(ctx)
	if err != nil {
		return ChatTarget{}, err
	}
	for _, candidate := range candidates {
		target, err := LoadChatTarget(ctx, candidate.ID)
		if err != nil {
			continue
		}
		target.Thinking = EffectiveThinking(target.Model.Thinking, thinking)
		return target, nil
	}
	return ChatTarget{}, ErrModelUnavailable
}

// StreamChat sends the conversation to the provider and calls onDelta for each
// answer chunk and onThinking for each reasoning chunk. Usage is read from the
// stream when present and estimated otherwise so every assistant message
// records token counts. Transient 429, 5xx and connection failures are retried
// with backoff before any response body reaches the caller.
func StreamChat(
	ctx context.Context,
	target ChatTarget,
	messages []ChatMessage,
	options StreamOptions,
	onDelta func(string) error,
	onThinking func(string) error,
) (string, string, Usage, error) {
	usage := Usage{PromptTokens: estimatePromptTokens(messages)}
	var content strings.Builder
	var thinking strings.Builder
	emit := func(delta string) error {
		if delta == "" {
			return nil
		}
		content.WriteString(delta)
		if onDelta != nil {
			return onDelta(delta)
		}
		return nil
	}
	emitThinking := func(delta string) error {
		if delta == "" {
			return nil
		}
		thinking.WriteString(delta)
		if onThinking != nil {
			return onThinking(delta)
		}
		return nil
	}

	if options.MaxOutputTokens <= 0 {
		options.MaxOutputTokens = 4096
	}
	if options.Timeout <= 0 {
		options.Timeout = 5 * time.Minute
	}

	var err error
	if target.Provider.Type == models.AIProviderAnthropic {
		usage, err = streamAnthropic(ctx, target, messages, options, emit, emitThinking, usage)
	} else {
		usage, err = streamOpenAI(ctx, target, messages, options, emit, emitThinking, usage)
	}
	if err != nil {
		return "", "", Usage{}, err
	}

	text := content.String()
	if text == "" {
		return "", "", Usage{}, errors.New("The model returned an empty response.")
	}
	reasoning := thinking.String()
	usage.CompletionTokens = nonZero(usage.CompletionTokens, estimateTokens(text+reasoning))
	usage.TotalTokens = usage.PromptTokens + usage.CompletionTokens

	return text, reasoning, usage, nil
}

func retryableProviderError(err error, attempt int) bool {
	var statusErr *httpclient.StatusError
	if errors.As(err, &statusErr) {
		code := statusErr.Response.Status
		return code == http.StatusTooManyRequests || code >= 500
	}
	var connectionErr *httpclient.ConnectionError
	return errors.As(err, &connectionErr)
}

func providerError(err error) error {
	var statusErr *httpclient.StatusError
	if errors.As(err, &statusErr) {
		switch statusErr.Response.Status {
		case http.StatusUnauthorized, http.StatusForbidden:
			return errors.New("The model provider rejected the API key.")
		case http.StatusNotFound:
			return errors.New("The selected model was not found at the provider.")
		case http.StatusTooManyRequests:
			return errors.New("The model provider is rate limiting requests. Try again shortly.")
		}
		return fmt.Errorf("The model provider returned HTTP %d.", statusErr.Response.Status)
	}
	return errors.New("Could not reach the model provider.")
}

// streamFailure maps a failed SDK stream to a user-facing message. Both SDKs
// report an error event sent inside a 200 stream with this prefix, and their
// other errors are transport failures after the headers arrived.
func streamFailure(err error) error {
	var statusErr *httpclient.StatusError
	if errors.As(err, &statusErr) {
		return providerError(err)
	}
	if strings.Contains(err.Error(), "received error while streaming") {
		return errors.New("The model provider returned an error.")
	}
	return errors.New("The model response was interrupted.")
}

func estimatePromptTokens(messages []ChatMessage) int {
	total := estimateTokens(SystemPrompt())
	for _, message := range messages {
		total += estimateTokens(message.Content) + 4
	}
	return total
}

// EstimateTokens approximates model tokens from rune count for budgets and
// provider responses that omit usage.
func EstimateTokens(text string) int { return estimateTokens(text) }

func estimateTokens(text string) int {
	runes := utf8.RuneCountInString(text)
	if runes == 0 {
		return 0
	}
	tokens := runes / 4
	if tokens < 1 {
		return 1
	}
	return tokens
}

func nonZero(value, fallback int) int {
	if value > 0 {
		return value
	}
	return fallback
}
