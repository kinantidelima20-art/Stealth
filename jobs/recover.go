package jobs

import (
	"context"

	"app/models"
	agentlog "app/services/agent"
)

// RecoverOrphanedStreams finalizes streaming replies whose worker lease expired
// or was never recorded, releasing the thread for new messages after a crash.
func RecoverOrphanedStreams(ctx context.Context) error {
	return agentlog.Recover(ctx, models.AIMessageStatusStreaming)
}
