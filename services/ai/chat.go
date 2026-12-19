package ai

import (
	"context"
	"encoding/json"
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
	var aiModel models.AIModel
	var err error
	if modelID > 0 {
		aiModel, err = model.Find[models.AIModel](ctx, modelID)
		if err != nil {
			if db.IsNotFound(err) {
				return ChatTarget{}, ErrModelUnavailable
			}
			return ChatTarget{}, err
		}
		if !aiModel.Enabled {
			return ChatTarget{}, ErrModelUnavailable
		}
	} else {
		aiModel, err = model.Query[models.AIModel]().
			WhereEq("enabled", true).
			WhereEq("is_default", true).
			First(ctx)
		if err != nil {
			if !db.IsNotFound(err) {
				return ChatTarget{}, err
			}
			aiModel, err = model.Query[models.AIModel]().WhereEq("enabled", true).OrderBy("id").First(ctx)
			if err != nil {
				if db.IsNotFound(err) {
					return ChatTarget{}, ErrModelUnavailable
				}
				return ChatTarget{}, err
			}
		}
	}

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

type openAIChunk struct {
	Choices []struct {
		Delta struct {
			Content          string `json:"content"`
			ReasoningContent string `json:"reasoning_content"`
			Reasoning        string `json:"reasoning"`
		} `json:"delta"`
	} `json:"choices"`
	Usage *struct {
		PromptTokens     int `json:"prompt_tokens"`
		CompletionTokens int `json:"completion_tokens"`
	} `json:"usage"`
}

func streamOpenAI(
	ctx context.Context,
	target ChatTarget,
	messages []ChatMessage,
	options StreamOptions,
	emit func(string) error,
	emitThinking func(string) error,
	usage Usage,
) (Usage, error) {
	payloadMessages := make([]ChatMessage, 0, len(messages)+1)
	payloadMessages = append(payloadMessages, ChatMessage{Role: "system", Content: SystemPrompt()})
	payloadMessages = append(payloadMessages, messages...)
	payload := map[string]any{
		"model":      target.Model.ModelID,
		"messages":   payloadMessages,
		"stream":     true,
		"max_tokens": options.MaxOutputTokens,
	}
	applyOpenAIThinking(payload, target.Model.ModelID, target.Thinking)

	client := httpclient.Timeout(options.Timeout).
		AcceptJSON().
		JSON(payload).
		Retry(3, 500*time.Millisecond, time.Second).
		RetryWhen(retryableProviderError)
	if target.APIKey != "" {
		client = client.Token(target.APIKey)
	}
	res, err := client.Stream(ctx, http.MethodPost, chatEndpoint(target.Provider.Type, target.Provider.BaseURL))
	if err != nil {
		return usage, providerError(err)
	}
	defer res.Body.Close()

	for event, err := range httpclient.Events(res.Body) {
		if err != nil {
			return usage, errors.New("The model response was interrupted.")
		}
		if event.Data == "[DONE]" {
			break
		}
		var chunk openAIChunk
		if err := decodeEvent(event.Data, &chunk); err != nil {
			continue
		}
		if chunk.Usage != nil && chunk.Usage.PromptTokens > 0 {
			usage.PromptTokens = chunk.Usage.PromptTokens
			usage.CompletionTokens = chunk.Usage.CompletionTokens
		}
		for _, choice := range chunk.Choices {
			reasoning := choice.Delta.ReasoningContent
			if reasoning == "" {
				reasoning = choice.Delta.Reasoning
			}
			if err := emitThinking(reasoning); err != nil {
				return usage, err
			}
			if err := emit(choice.Delta.Content); err != nil {
				return usage, err
			}
		}
	}

	return usage, nil
}

type anthropicEvent struct {
	Type    string `json:"type"`
	Message struct {
		Usage struct {
			InputTokens  int `json:"input_tokens"`
			OutputTokens int `json:"output_tokens"`
		} `json:"usage"`
	} `json:"message"`
	Delta struct {
		Type     string `json:"type"`
		Text     string `json:"text"`
		Thinking string `json:"thinking"`
	} `json:"delta"`
	Usage struct {
		OutputTokens int `json:"output_tokens"`
	} `json:"usage"`
}

func streamAnthropic(
	ctx context.Context,
	target ChatTarget,
	messages []ChatMessage,
	options StreamOptions,
	emit func(string) error,
	emitThinking func(string) error,
	usage Usage,
) (Usage, error) {
	payload := map[string]any{
		"model":      target.Model.ModelID,
		"max_tokens": options.MaxOutputTokens,
		"system":     SystemPrompt(),
		"messages":   anthropicMessages(messages),
		"stream":     true,
	}
	applyAnthropicThinking(payload, target.Thinking)

	client := httpclient.Timeout(options.Timeout).
		AcceptJSON().
		Header("anthropic-version", "2023-06-01").
		JSON(payload).
		Retry(3, 500*time.Millisecond, time.Second).
		RetryWhen(retryableProviderError)
	if target.APIKey != "" {
		client = client.Header("x-api-key", target.APIKey)
	}
	res, err := client.Stream(ctx, http.MethodPost, chatEndpoint(target.Provider.Type, target.Provider.BaseURL))
	if err != nil {
		return usage, providerError(err)
	}
	defer res.Body.Close()

	for event, err := range httpclient.Events(res.Body) {
		if err != nil {
			return usage, errors.New("The model response was interrupted.")
		}
		var data anthropicEvent
		if err := decodeEvent(event.Data, &data); err != nil {
			continue
		}
		switch data.Type {
		case "message_start":
			if data.Message.Usage.InputTokens > 0 {
				usage.PromptTokens = data.Message.Usage.InputTokens
			}
		case "content_block_delta":
			if data.Delta.Type == "thinking_delta" || data.Delta.Thinking != "" {
				if err := emitThinking(data.Delta.Thinking); err != nil {
					return usage, err
				}
			} else if data.Delta.Type == "text_delta" || data.Delta.Text != "" {
				if err := emit(data.Delta.Text); err != nil {
					return usage, err
				}
			}
		case "message_delta":
			if data.Usage.OutputTokens > 0 {
				usage.CompletionTokens = data.Usage.OutputTokens
			}
		case "error":
			return usage, errors.New("The model provider returned an error.")
		}
	}

	return usage, nil
}

func applyOpenAIThinking(payload map[string]any, modelID, thinking string) {
	if thinking == ThinkingDefault {
		return
	}
	lower := strings.ToLower(modelID)
	toggle := strings.Contains(lower, "deepseek") || strings.Contains(lower, "glm")
	switch thinking {
	case ThinkingOff:
		if toggle {
			payload["thinking"] = map[string]string{"type": "disabled"}
		} else {
			payload["reasoning_effort"] = "none"
		}
	case ThinkingLow, ThinkingHigh, ThinkingMax:
		if toggle {
			payload["thinking"] = map[string]string{"type": "enabled"}
		}
		payload["reasoning_effort"] = thinking
	}
}

func applyAnthropicThinking(payload map[string]any, thinking string) {
	budget := 0
	switch thinking {
	case ThinkingLow:
		budget = 1024
	case ThinkingHigh:
		budget = 2048
	case ThinkingMax:
		budget = 4096
	}
	if budget == 0 {
		return
	}
	payload["thinking"] = map[string]any{
		"type":          "enabled",
		"budget_tokens": budget,
	}
	payload["max_tokens"] = budget + 2048
}

func anthropicMessages(messages []ChatMessage) []ChatMessage {
	out := make([]ChatMessage, 0, len(messages))
	for _, message := range messages {
		if message.Content == "" {
			continue
		}
		if len(out) > 0 && out[len(out)-1].Role == message.Role {
			out[len(out)-1].Content += "\n\n" + message.Content
			continue
		}
		out = append(out, message)
	}
	return out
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

func chatEndpoint(providerType, baseURL string) string {
	if providerType == models.AIProviderAnthropic {
		if strings.HasSuffix(baseURL, "/v1") {
			return baseURL + "/messages"
		}
		return baseURL + "/v1/messages"
	}
	return baseURL + "/chat/completions"
}

func decodeEvent(data string, target any) error {
	return json.Unmarshal([]byte(data), target)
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
