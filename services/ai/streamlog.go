package ai

import (
	"context"
	"encoding/json"
	"strconv"
	"sync"
	"time"

	"go.laravel.com/config"
	"go.laravel.com/redis"
)

const streamLogTTL = 30 * time.Minute

type StreamEvent struct {
	Name string `json:"name"`
	Data string `json:"data"`
}

var memoryStreamLog = struct {
	sync.RWMutex
	events map[int64][]StreamEvent
}{events: map[int64][]StreamEvent{}}

// AppendStreamEvent records one SSE event for a streaming assistant message.
// Production uses a Redis list shared by the web and worker containers; tests
// and sync queues keep the log in process memory.
func AppendStreamEvent(ctx context.Context, messageID int64, name string, data any) error {
	raw, err := json.Marshal(data)
	if err != nil {
		return err
	}
	event := StreamEvent{Name: name, Data: string(raw)}
	if streamMemoryOnly(ctx) {
		memoryStreamLog.Lock()
		memoryStreamLog.events[messageID] = append(memoryStreamLog.events[messageID], event)
		memoryStreamLog.Unlock()
		return nil
	}

	stored, err := json.Marshal(event)
	if err != nil {
		return err
	}
	key := streamLogKey(messageID)
	client := redis.From(ctx)
	if err := client.RPush(ctx, key, string(stored)).Err(); err != nil {
		return err
	}
	_ = client.Expire(ctx, key, streamLogTTL).Err()
	return nil
}

// StreamEvents returns events recorded at or after index from.
func StreamEvents(ctx context.Context, messageID int64, from int) ([]StreamEvent, error) {
	if streamMemoryOnly(ctx) {
		memoryStreamLog.RLock()
		events := memoryStreamLog.events[messageID]
		if from < 0 {
			from = 0
		}
		if from >= len(events) {
			memoryStreamLog.RUnlock()
			return nil, nil
		}
		out := append([]StreamEvent(nil), events[from:]...)
		memoryStreamLog.RUnlock()
		return out, nil
	}

	raw, err := redis.From(ctx).LRange(ctx, streamLogKey(messageID), int64(from), -1).Result()
	if err != nil {
		return nil, err
	}
	out := make([]StreamEvent, 0, len(raw))
	for _, item := range raw {
		var event StreamEvent
		if err := json.Unmarshal([]byte(item), &event); err != nil {
			continue
		}
		out = append(out, event)
	}
	return out, nil
}

func streamMemoryOnly(ctx context.Context) bool {
	return config.From(ctx).Queue.Default == "sync"
}

func streamLogKey(messageID int64) string {
	return "agent:stream:" + strconv.FormatInt(messageID, 10)
}
