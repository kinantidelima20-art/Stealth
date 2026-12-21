package agent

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

var memoryStreamLog = struct {
	sync.RWMutex
	events map[int64][]Event
}{events: map[int64][]Event{}}

// Append records one reply-generation event for a streaming assistant
// message. Production uses a Redis list shared by the web and worker
// containers; tests and sync queues keep the log in process memory.
func Append(ctx context.Context, messageID int64, name string, data any) error {
	raw, err := json.Marshal(data)
	if err != nil {
		return err
	}
	if streamMemoryOnly(ctx) {
		memoryStreamLog.Lock()
		memoryStreamLog.events[messageID] = append(memoryStreamLog.events[messageID], Event{Name: name, Data: raw})
		memoryStreamLog.Unlock()
		return nil
	}

	stored, err := json.Marshal(Event{Name: name, Data: raw})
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

// Events returns the events recorded at or after index from.
func Events(ctx context.Context, messageID int64, from int) ([]Event, error) {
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
		out := append([]Event(nil), events[from:]...)
		memoryStreamLog.RUnlock()
		return out, nil
	}

	raw, err := redis.From(ctx).LRange(ctx, streamLogKey(messageID), int64(from), -1).Result()
	if err != nil {
		return nil, err
	}
	out := make([]Event, 0, len(raw))
	for _, item := range raw {
		var event Event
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
