package ai

import (
	"context"

	anthropic "github.com/anthropics/anthropic-sdk-go/v2"
)

func streamAnthropic(
	ctx context.Context,
	target ChatTarget,
	messages []ChatMessage,
	options StreamOptions,
	emit func(string) error,
	emitThinking func(string) error,
	usage Usage,
) (Usage, error) {
	client := anthropicClient(target.Provider.BaseURL, target.APIKey, options.Timeout)
	params := anthropic.MessageNewParams{
		Model:     anthropic.Model(target.Model.ModelID),
		MaxTokens: int64(options.MaxOutputTokens),
		System:    []anthropic.TextBlockParam{{Text: SystemPrompt()}},
		Messages:  anthropicMessages(messages),
	}
	if budget := anthropicThinkingBudget(target.Thinking); budget > 0 {
		params.Thinking = anthropic.ThinkingConfigParamOfEnabled(int64(budget))
		params.MaxTokens = int64(budget + 2048)
	}

	stream := client.Messages.NewStreaming(ctx, params)
	defer stream.Close()

	for stream.Next() {
		event := stream.Current()
		switch event.Type {
		case "message_start":
			if event.Message.Usage.InputTokens > 0 {
				usage.PromptTokens = int(event.Message.Usage.InputTokens)
			}
		case "content_block_delta":
			if event.Delta.Type == "thinking_delta" || event.Delta.Thinking != "" {
				if err := emitThinking(event.Delta.Thinking); err != nil {
					return usage, err
				}
			} else if event.Delta.Type == "text_delta" || event.Delta.Text != "" {
				if err := emit(event.Delta.Text); err != nil {
					return usage, err
				}
			}
		case "message_delta":
			if event.Usage.OutputTokens > 0 {
				usage.CompletionTokens = int(event.Usage.OutputTokens)
			}
		}
	}
	if err := stream.Err(); err != nil {
		return usage, streamFailure(err)
	}

	return usage, nil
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

func anthropicMessages(messages []ChatMessage) []anthropic.MessageParam {
	type turn struct {
		role    string
		content string
	}
	turns := make([]turn, 0, len(messages))
	for _, message := range messages {
		if message.Content == "" {
			continue
		}
		if len(turns) > 0 && turns[len(turns)-1].role == message.Role {
			turns[len(turns)-1].content += "\n\n" + message.Content
			continue
		}
		turns = append(turns, turn{role: message.Role, content: message.Content})
	}

	out := make([]anthropic.MessageParam, 0, len(turns))
	for _, item := range turns {
		block := anthropic.NewTextBlock(item.content)
		if item.role == "assistant" {
			out = append(out, anthropic.NewAssistantMessage(block))
			continue
		}
		out = append(out, anthropic.NewUserMessage(block))
	}

	return out
}
