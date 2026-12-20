package ai

import (
	"context"
	"encoding/json"
	"strings"

	openai "github.com/openai/openai-go/v4"
	openaiopt "github.com/openai/openai-go/v4/option"
)

func streamOpenAI(
	ctx context.Context,
	target ChatTarget,
	messages []ChatMessage,
	options StreamOptions,
	emit func(string) error,
	emitThinking func(string) error,
	usage Usage,
) (Usage, error) {
	client := openAIClient(target.Provider.BaseURL, target.APIKey, options.Timeout)
	stream := client.Chat.Completions.NewStreaming(ctx, openai.ChatCompletionNewParams{
		Model:     target.Model.ModelID,
		Messages:  openAIMessages(messages),
		MaxTokens: openai.Int(int64(options.MaxOutputTokens)),
	}, openAIThinkingOptions(target.Model.ModelID, target.Thinking)...)
	defer stream.Close()

	for stream.Next() {
		chunk := stream.Current()
		if chunk.JSON.Usage.Valid() && chunk.Usage.PromptTokens > 0 {
			usage.PromptTokens = int(chunk.Usage.PromptTokens)
			usage.CompletionTokens = int(chunk.Usage.CompletionTokens)
		}
		for _, choice := range chunk.Choices {
			if err := emitThinking(reasoningDelta(choice.Delta)); err != nil {
				return usage, err
			}
			if err := emit(choice.Delta.Content); err != nil {
				return usage, err
			}
		}
	}
	if err := stream.Err(); err != nil {
		return usage, streamFailure(err)
	}

	return usage, nil
}

func openAIMessages(messages []ChatMessage) []openai.ChatCompletionMessageParamUnion {
	out := make([]openai.ChatCompletionMessageParamUnion, 0, len(messages)+1)
	out = append(out, openai.SystemMessage(SystemPrompt()))
	for _, message := range messages {
		if message.Role == "assistant" {
			out = append(out, openai.AssistantMessage(message.Content))
			continue
		}
		out = append(out, openai.UserMessage(message.Content))
	}

	return out
}

// reasoningDelta reads the reasoning text that OpenAI-compatible providers send
// outside the typed schema, under either of the two field names in use.
func reasoningDelta(delta openai.ChatCompletionChunkChoiceDelta) string {
	for _, name := range []string{"reasoning_content", "reasoning"} {
		raw := delta.JSON.ExtraFields[name].Raw()
		if raw == "" {
			continue
		}
		var text string
		if json.Unmarshal([]byte(raw), &text) == nil && text != "" {
			return text
		}
	}

	return ""
}

// openAIThinkingOptions translates a thinking mode into request options.
// DeepSeek and GLM take a thinking toggle; other models take reasoning_effort,
// where "max" has no equivalent and maps to the highest supported effort.
func openAIThinkingOptions(modelID, thinking string) []openaiopt.RequestOption {
	if thinking == ThinkingDefault {
		return nil
	}
	toggle := isToggleModel(modelID)
	var options []openaiopt.RequestOption
	switch thinking {
	case ThinkingOff:
		if toggle {
			return []openaiopt.RequestOption{openaiopt.WithJSONSet("thinking", map[string]string{"type": "disabled"})}
		}
		return []openaiopt.RequestOption{openaiopt.WithJSONSet("reasoning_effort", "none")}
	case ThinkingLow, ThinkingHigh, ThinkingMax:
		if toggle {
			options = append(options, openaiopt.WithJSONSet("thinking", map[string]string{"type": "enabled"}))
		}
		options = append(options, openaiopt.WithJSONSet("reasoning_effort", openAIEffort(thinking)))
	}

	return options
}

func isToggleModel(modelID string) bool {
	lower := strings.ToLower(modelID)
	return strings.Contains(lower, "deepseek") || strings.Contains(lower, "glm")
}

func openAIEffort(thinking string) string {
	if thinking == ThinkingMax {
		return "high"
	}

	return thinking
}
