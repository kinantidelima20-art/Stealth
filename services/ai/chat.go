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

// ThinkingBlock is a provider reasoning block that must be echoed back to the
// provider unmodified, such as Anthropic's signed thinking blocks.
type ThinkingBlock struct {
	Type      string `json:"type"`
	Thinking  string `json:"thinking,omitempty"`
	Signature string `json:"signature,omitempty"`
	Data      string `json:"data,omitempty"`
}

// ChatMessage is one turn of model context. ToolCalls is set on an assistant
// turn that asked for tools; ToolCallID and ToolError are set on the tool turn
// that answers one call.
type ChatMessage struct {
	Role           string          `json:"role"`
	Content        string          `json:"content"`
	ToolCalls      []ToolCall      `json:"tool_calls,omitempty"`
	ThinkingBlocks []ThinkingBlock `json:"thinking_blocks,omitempty"`
	ToolCallID     string          `json:"tool_call_id,omitempty"`
	ToolError      bool            `json:"tool_error,omitempty"`
}

// AssistantTurn is the history message for a model turn that called tools.
func AssistantTurn(result ChatResult) ChatMessage {
	return ChatMessage{
		Role:           "assistant",
		Content:        result.Text,
		ToolCalls:      result.ToolCalls,
		ThinkingBlocks: result.ThinkingBlocks,
	}
}

// ToolResult is the history message carrying one tool's output.
func ToolResult(call ToolCall, output string, isError bool) ChatMessage {
	return ChatMessage{Role: "tool", Content: output, ToolCallID: call.ID, ToolError: isError}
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
	// SystemPrompt overrides the default SystemPrompt() when non-empty, so
	// tool-enabled turns can add the tool instructions.
	SystemPrompt string
}

func systemPrompt(options StreamOptions) string {
	if options.SystemPrompt != "" {
		return options.SystemPrompt
	}

	return SystemPrompt()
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
	result, err := StreamChatWithTools(ctx, target, messages, nil, options, onDelta, onThinking)
	if err != nil {
		return "", "", Usage{}, err
	}

	return result.Text, result.Thinking, result.Usage, nil
}

// StreamChatWithTools runs one model turn with tools available. It calls
// onDelta/onThinking for each streamed chunk and reports any tool calls the
// model requested in the returned ChatResult.
func StreamChatWithTools(
	ctx context.Context,
	target ChatTarget,
	messages []ChatMessage,
	tools []ToolSpec,
	options StreamOptions,
	onDelta func(string) error,
	onThinking func(string) error,
) (ChatResult, error) {
	result := ChatResult{Usage: Usage{PromptTokens: estimatePromptTokens(messages, options.SystemPrompt)}}
	var content strings.Builder
	var thinking strings.Builder
	var toolCalls []ToolCall
	var thinkingBlocks []ThinkingBlock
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
		toolCalls, thinkingBlocks, result.Usage, err = streamAnthropicToolCalls(ctx, target, messages, tools, options, emit, emitThinking, result.Usage)
	} else {
		toolCalls, result.Usage, err = streamOpenAIToolCalls(ctx, target, messages, tools, options, emit, emitThinking, result.Usage)
	}
	result.Text = content.String()
	result.Thinking = thinking.String()
	result.ThinkingBlocks = thinkingBlocks
	result.ToolCalls = toolCalls
	result.Usage.CompletionTokens = nonZero(result.Usage.CompletionTokens, estimateTokens(result.Text+result.Thinking+toolCallText(toolCalls)))
	result.Usage.TotalTokens = result.Usage.PromptTokens + result.Usage.CompletionTokens
	if err != nil {
		return result, err
	}
	if result.Text == "" && len(toolCalls) == 0 {
		return result, errors.New("The model returned an empty response.")
	}

	return result, nil
}

func toolCallText(calls []ToolCall) string {
	if len(calls) == 0 {
		return ""
	}
	var b strings.Builder
	for _, call := range calls {
		b.WriteString(call.Name)
		b.WriteString(call.Arguments)
	}
	return b.String()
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

// ProviderError is a non-transient provider failure carrying the HTTP status
// so callers can tell a rejected request shape from a rejected key.
type ProviderError struct {
	Status  int
	Message string
}

func (e *ProviderError) Error() string { return e.Message }

// IsBadRequest reports whether the provider rejected the request shape, such
// as an unsupported tools parameter, rather than failing transiently.
func IsBadRequest(err error) bool {
	var providerErr *ProviderError
	if errors.As(err, &providerErr) {
		return providerErr.Status == http.StatusBadRequest || providerErr.Status == http.StatusUnprocessableEntity
	}

	return false
}

func providerError(err error) error {
	var statusErr *httpclient.StatusError
	if errors.As(err, &statusErr) {
		status := statusErr.Response.Status
		var message string
		switch status {
		case http.StatusUnauthorized, http.StatusForbidden:
			message = "The model provider rejected the API key."
		case http.StatusNotFound:
			message = "The selected model was not found at the provider."
		case http.StatusTooManyRequests:
			message = "The model provider is rate limiting requests. Try again shortly."
		default:
			message = fmt.Sprintf("The model provider returned HTTP %d.", status)
		}
		return &ProviderError{Status: status, Message: message}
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

func estimatePromptTokens(messages []ChatMessage, prompt string) int {
	if prompt == "" {
		prompt = SystemPrompt()
	}
	total := estimateTokens(prompt)
	for _, message := range messages {
		total += estimateTokens(message.Content) + 4
		for _, call := range message.ToolCalls {
			total += estimateTokens(call.Name+call.Arguments) + 4
		}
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
