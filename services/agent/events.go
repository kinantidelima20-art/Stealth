package agent

import (
	"encoding/json"

	"app/models"
	"app/services/ai"
)

// ThreadPayload returns the canonical thread row JSON for stream events.
func ThreadPayload(thread models.AIThread) json.RawMessage {
	return marshal(ai.ThreadRowFrom(thread))
}

// ThreadPayloadFrom marshals an already-built thread row (used by handlers
// that reloaded the thread inside the request).
func ThreadPayloadFrom(thread ai.ThreadRow) json.RawMessage {
	return marshal(thread)
}

// MessagePayload returns the canonical message row JSON for stream events,
// with its saved artifacts attached.
func MessagePayload(message models.AIMessage, artifacts []ai.ArtifactRow) json.RawMessage {
	if artifacts == nil {
		artifacts = []ai.ArtifactRow{}
	}
	return marshal(ai.MessagePayload(message, artifacts))
}

// StartData, SnapshotData, DoneData, and ErrorData build the payload shapes
// of the stream event vocabulary. Every emitter (job, handlers, recovery
// tick) routes through these so a payload change happens in one place.
func StartData(thread json.RawMessage, message json.RawMessage, userMessage json.RawMessage) json.RawMessage {
	data := ordered{"thread": thread, "message": message}
	if userMessage != nil {
		data["user_message"] = userMessage
	}
	return marshal(data)
}

func SnapshotData(message json.RawMessage) json.RawMessage {
	return marshal(ordered{"message": message})
}

// ToolData is one tool-call event: the tool name and its status ("running",
// "done", or "error"). Arguments stay out of the stream because a write_file
// call carries the whole file.
func ToolData(name, status string) json.RawMessage {
	return marshal(ordered{
		"name":   marshal(name),
		"status": marshal(status),
	})
}

// SnapshotWithThread builds a snapshot payload that carries the thread row
// alongside the message, used when a DB-polling fallback announces itself.
func SnapshotWithThread(thread json.RawMessage, message json.RawMessage) json.RawMessage {
	return marshal(ordered{"thread": thread, "message": message})
}

func DoneData(thread json.RawMessage, message json.RawMessage, userMessage json.RawMessage) json.RawMessage {
	data := ordered{"thread": thread, "message": message}
	if userMessage != nil {
		data["user_message"] = userMessage
	}
	return marshal(data)
}

func ErrorData(message string, thread json.RawMessage, assistant json.RawMessage, userMessage json.RawMessage) json.RawMessage {
	data := ordered{"message": marshal(message), "thread": thread}
	if assistant != nil {
		data["assistant"] = assistant
	}
	if userMessage != nil {
		data["user_message"] = userMessage
	}
	return marshal(data)
}

func marshal(value any) json.RawMessage {
	raw, err := json.Marshal(value)
	if err != nil {
		return json.RawMessage(`{}`)
	}
	return raw
}

// ordered keeps payload keys in a stable, readable order when marshaled.
type ordered map[string]json.RawMessage
