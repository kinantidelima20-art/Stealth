// Package agent owns the reply generation lifecycle: the stream event
// vocabulary, the terminal-state transitions for a streaming assistant
// message, and the staleness rule shared by the HTTP handlers, the queue
// job, and the orphan-recovery tick.
package agent

import (
	"time"

	"app/models"
)

const (
	// LeaseDuration is the worker's liveness contract: the job renews it
	// while it streams, so an expired lease means the worker is gone.
	LeaseDuration = 30 * time.Second
	// StaleAfter is the safety net for messages that never got a lease
	// (crash between create and first renewal).
	StaleAfter = 5 * time.Minute
	// PickupLease covers the gap between creating the assistant message
	// and the job's first lease renewal.
	PickupLease = 5 * time.Minute

	// InterruptedText is the user-facing message for a reply whose worker
	// disappeared mid-stream.
	InterruptedText = "The response was interrupted."
)

// Event is one reply-generation event: the SSE name plus its pre-encoded
// JSON payload. Handlers write Name and Data to the wire verbatim; the
// stream log stores the same bytes.
type Event struct {
	Name string
	Data []byte
}

// IsStale reports whether a streaming message's worker is gone: the lease
// expired, or the message never had a lease and has sat untouched longer
// than StaleAfter.
func IsStale(message models.AIMessage, now time.Time) bool {
	if message.LeaseExpiresAt != nil {
		return !message.LeaseExpiresAt.After(now)
	}
	return now.Sub(message.UpdatedAt) > StaleAfter
}
