package ai

import (
	"context"
	"encoding/json"
	"strconv"
	"strings"
	"sync/atomic"

	openai "github.com/openai/openai-go/v4"
	openaiopt "github.com/openai/openai-go/v4/option"
)

func streamOpenAIToolCalls(
	ctx context.Context,
	target ChatTarget,
	messages []ChatMessage,
	tools []ToolSpec,
	options StreamOptions,
	emit func(string) error,
	emitThinking func(string) error,
	usage Usage,
) ([]ToolCall, Usage, error) {
	params := openai.ChatCompletionNewParams{
		Model:     target.Model.ModelID,
		Messages:  openAIMessages(messages, options),
		MaxTokens: openai.Int(int64(options.MaxOutputTokens)),
	}
	if len(tools) > 0 {
		params.Tools = openAITools(tools)
		params.ToolChoice = openai.ChatCompletionToolChoiceOptionUnionParam{
			OfAuto: openai.String("auto"),
		}
	}

	client := openAIClient(target.Provider.BaseURL, target.APIKey, options.Timeout)
	stream := client.Chat.Completions.NewStreaming(ctx, params, openAIThinkingOptions(target.Model.ModelID, target.Thinking)...)
	defer stream.Close()

	var calls []openAIToolCall
	for stream.Next() {
		chunk := stream.Current()
		if chunk.JSON.Usage.Valid() && chunk.Usage.PromptTokens > 0 {
			usage.PromptTokens = int(chunk.Usage.PromptTokens)
			usage.CompletionTokens = int(chunk.Usage.CompletionTokens)
		}
		for _, choice := range chunk.Choices {
			if err := emitThinking(reasoningDelta(choice.Delta)); err != nil {
				return nil, usage, err
			}
			if err := emit(choice.Delta.Content); err != nil {
				return nil, usage, err
			}
			calls = appendOpenAIToolDeltas(calls, choice.Delta.ToolCalls)
		}
	}
	if err := stream.Err(); err != nil {
		return nil, usage, streamFailure(err)
	}

	return finishOpenAIToolCalls(calls), usage, nil
}

// openAIToolCall accumulates one streamed tool call; providers send the id and
// name once and the JSON arguments in fragments.
type openAIToolCall struct {
	id        string
	name      string
	arguments strings.Builder
}

func appendOpenAIToolDeltas(calls []openAIToolCall, deltas []openai.ChatCompletionChunkChoiceDeltaToolCall) []openAIToolCall {
	for _, delta := range deltas {
		index := int(delta.Index)
		for len(calls) <= index {
			calls = append(calls, openAIToolCall{})
		}
		call := &calls[index]
		if delta.ID != "" {
			call.id = delta.ID
		}
		if delta.Function.Name != "" {
			call.name = delta.Function.Name
		}
		call.arguments.WriteString(delta.Function.Arguments)
	}

	return calls
}

var syntheticToolCallID atomic.Uint64

func finishOpenAIToolCalls(calls []openAIToolCall) []ToolCall {
	out := make([]ToolCall, 0, len(calls))
	for i, call := range calls {
		if call.name == "" {
			continue
		}
		id := call.id
		if id == "" {
			id = "call_" + call.name + "_" + strconv.Itoa(i) + "_" +
				strconv.FormatUint(syntheticToolCallID.Add(1), 10)
		}
		out = append(out, ToolCall{ID: id, Name: call.name, Arguments: call.arguments.String()})
	}

	return out
}

func openAITools(tools []ToolSpec) []openai.ChatCompletionToolUnionParam {
	out := make([]openai.ChatCompletionToolUnionParam, 0, len(tools))
	for _, tool := range tools {
		out = append(out, openai.ChatCompletionFunctionTool(openai.FunctionDefinitionParam{
			Name:        tool.Name,
			Description: openai.String(tool.Description),
			Parameters:  openai.FunctionParameters(tool.Schema),
		}))
	}

	return out
}

func openAIMessages(messages []ChatMessage, options StreamOptions) []openai.ChatCompletionMessageParamUnion {
	out := make([]openai.ChatCompletionMessageParamUnion, 0, len(messages)+1)
	out = append(out, openai.SystemMessage(systemPrompt(options)))
	for _, message := range messages {
		switch message.Role {
		case "assistant":
			out = append(out, openAIAssistantMessage(message))
		case "tool":
			out = append(out, openai.ToolMessage(message.Content, message.ToolCallID))
		default:
			out = append(out, openai.UserMessage(message.Content))
		}
	}

	return out
}

func openAIAssistantMessage(message ChatMessage) openai.ChatCompletionMessageParamUnion {
	if len(message.ToolCalls) == 0 {
		return openai.AssistantMessage(message.Content)
	}
	calls := make([]openai.ChatCompletionMessageToolCallUnionParam, 0, len(message.ToolCalls))
	for _, call := range message.ToolCalls {
		calls = append(calls, openai.ChatCompletionMessageToolCallUnionParam{
			OfFunction: &openai.ChatCompletionMessageFunctionToolCallParam{
				ID: call.ID,
				Function: openai.ChatCompletionMessageFunctionToolCallFunctionParam{
					Name:      call.Name,
					Arguments: call.Arguments,
				},
			},
		})
	}
	assistant := openai.ChatCompletionAssistantMessageParam{ToolCalls: calls}
	if message.Content != "" {
		assistant.Content.OfString = openai.String(message.Content)
	}

	return openai.ChatCompletionMessageParamUnion{OfAssistant: &assistant}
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
