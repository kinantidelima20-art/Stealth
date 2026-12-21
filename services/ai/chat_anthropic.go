package ai

import (
	"context"
	"encoding/json"

	anthropic "github.com/anthropics/anthropic-sdk-go/v2"
)

func streamAnthropicToolCalls(
	ctx context.Context,
	target ChatTarget,
	messages []ChatMessage,
	tools []ToolSpec,
	options StreamOptions,
	emit func(string) error,
	emitThinking func(string) error,
	usage Usage,
) ([]ToolCall, []ThinkingBlock, Usage, error) {
	client := anthropicClient(target.Provider.BaseURL, target.APIKey, options.Timeout)
	maxTokens := int64(options.MaxOutputTokens)
	params := anthropic.MessageNewParams{
		Model:     anthropic.Model(target.Model.ModelID),
		MaxTokens: maxTokens,
		System:    []anthropic.TextBlockParam{{Text: systemPrompt(options)}},
		Messages:  anthropicMessages(messages),
	}
	if len(tools) > 0 {
		params.Tools = anthropicTools(tools)
	}
	if b := anthropicThinkingBudget(target.Thinking); b > 0 {
		budget := int64(b)
		if maxTokens <= budget {
			budget = maxTokens - 1024
		}
		if budget >= 1024 {
			params.Thinking = anthropic.ThinkingConfigParamOfEnabled(budget)
		}
	}

	stream := client.Messages.NewStreaming(ctx, params)
	defer stream.Close()

	// Tool input arrives as JSON fragments per content-block index; the name
	// and id arrive once in content_block_start.
	type pendingTool struct {
		id        string
		name      string
		arguments string
	}
	pending := map[int64]*pendingTool{}
	var order []int64
	thinkingByIndex := map[int64]*ThinkingBlock{}
	var thinkingOrder []int64

	for stream.Next() {
		event := stream.Current()
		switch event.Type {
		case "message_start":
			if event.Message.Usage.InputTokens > 0 {
				usage.PromptTokens = int(event.Message.Usage.InputTokens)
			}
		case "content_block_start":
			index := event.Index
			switch event.ContentBlock.Type {
			case "tool_use":
				pending[index] = &pendingTool{id: event.ContentBlock.ID, name: event.ContentBlock.Name}
				order = append(order, index)
			case "thinking", "redacted_thinking":
				block := &ThinkingBlock{
					Type:      event.ContentBlock.Type,
					Thinking:  event.ContentBlock.Thinking,
					Signature: event.ContentBlock.Signature,
					Data:      event.ContentBlock.Data,
				}
				thinkingByIndex[index] = block
				thinkingOrder = append(thinkingOrder, index)
			}
		case "content_block_delta":
			if event.Delta.Type == "input_json_delta" || event.Delta.PartialJSON != "" {
				if call, ok := pending[event.Index]; ok {
					call.arguments += event.Delta.PartialJSON
				}
			} else if event.Delta.Type == "signature_delta" || event.Delta.Signature != "" {
				if block, ok := thinkingByIndex[event.Index]; ok {
					block.Signature += event.Delta.Signature
				}
			} else if event.Delta.Type == "thinking_delta" || event.Delta.Thinking != "" {
				if block, ok := thinkingByIndex[event.Index]; ok {
					block.Thinking += event.Delta.Thinking
				}
				if err := emitThinking(event.Delta.Thinking); err != nil {
					return nil, nil, usage, err
				}
			} else if event.Delta.Type == "text_delta" || event.Delta.Text != "" {
				if err := emit(event.Delta.Text); err != nil {
					return nil, nil, usage, err
				}
			}
		case "message_delta":
			if event.Usage.OutputTokens > 0 {
				usage.CompletionTokens = int(event.Usage.OutputTokens)
			}
		}
	}
	if err := stream.Err(); err != nil {
		return nil, nil, usage, streamFailure(err)
	}

	calls := make([]ToolCall, 0, len(order))
	for _, index := range order {
		call := pending[index]
		if call.name == "" {
			continue
		}
		calls = append(calls, ToolCall{ID: call.id, Name: call.name, Arguments: call.arguments})
	}
	blocks := make([]ThinkingBlock, 0, len(thinkingOrder))
	for _, index := range thinkingOrder {
		block := thinkingByIndex[index]
		if block.Type == "thinking" && block.Signature == "" {
			continue
		}
		blocks = append(blocks, *block)
	}

	return calls, blocks, usage, nil
}

func anthropicTools(tools []ToolSpec) []anthropic.ToolUnionParam {
	out := make([]anthropic.ToolUnionParam, 0, len(tools))
	for _, tool := range tools {
		out = append(out, anthropic.ToolUnionParamOfTool(anthropic.ToolInputSchemaParam{
			Properties: tool.Schema["properties"],
			Required:   schemaRequired(tool.Schema),
		}, tool.Name))
		last := &out[len(out)-1]
		last.OfTool.Description = anthropic.String(tool.Description)
	}

	return out
}

func schemaRequired(schema map[string]any) []string {
	raw, ok := schema["required"].([]string)
	if ok {
		return raw
	}

	return nil
}

func anthropicThinkingBudget(thinking string) int {
	switch thinking {
	case ThinkingLow:
		return 1024
	case ThinkingHigh:
		return 2048
	case ThinkingMax:
		return 4096
	}

	return 0
}

// anthropicMessages converts the tool-aware history. Tool results must be
// answered inside a single user turn, so consecutive tool messages merge into
// one user message carrying one tool_result block each.
func anthropicMessages(messages []ChatMessage) []anthropic.MessageParam {
	out := make([]anthropic.MessageParam, 0, len(messages))
	for _, message := range messages {
		switch message.Role {
		case "assistant":
			blocks := make([]anthropic.ContentBlockParamUnion, 0, len(message.ToolCalls)+len(message.ThinkingBlocks)+1)
			for _, block := range message.ThinkingBlocks {
				if block.Type == "redacted_thinking" {
					blocks = append(blocks, anthropic.NewRedactedThinkingBlock(block.Data))
				} else if block.Signature != "" {
					blocks = append(blocks, anthropic.NewThinkingBlock(block.Signature, block.Thinking))
				}
			}
			if message.Content != "" {
				blocks = append(blocks, anthropic.NewTextBlock(message.Content))
			}
			for _, call := range message.ToolCalls {
				blocks = append(blocks, anthropic.NewToolUseBlock(call.ID, rawJSONOrEmpty(call.Arguments), call.Name))
			}
			if len(blocks) > 0 {
				out = append(out, anthropic.NewAssistantMessage(blocks...))
			}
		case "tool":
			block := anthropic.NewToolResultBlock(message.ToolCallID, message.Content, message.ToolError)
			if n := len(out); n > 0 && out[n-1].OfUser != nil {
				out[n-1].OfUser.Content = append(out[n-1].OfUser.Content, block)
				continue
			}
			out = append(out, anthropic.NewUserMessage(block))
		default:
			if message.Content == "" {
				continue
			}
			if n := len(out); n > 0 && out[n-1].OfUser != nil {
				out[n-1].OfUser.Content = append(out[n-1].OfUser.Content, anthropic.NewTextBlock(message.Content))
				continue
			}
			out = append(out, anthropic.NewUserMessage(anthropic.NewTextBlock(message.Content)))
		}
	}

	return out
}

// rawJSONOrEmpty decodes a tool call's arguments so the model sees the same
// input object it produced; malformed JSON becomes an empty object.
func rawJSONOrEmpty(raw string) map[string]any {
	var input map[string]any
	if err := json.Unmarshal([]byte(raw), &input); err != nil || input == nil {
		return map[string]any{}
	}

	return input
}
