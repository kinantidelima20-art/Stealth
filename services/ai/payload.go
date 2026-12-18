package ai

import (
	"time"

	"app/models"
)

type ThreadRow struct {
	ID        int64     `json:"id"`
	PublicID  string    `json:"public_id"`
	Title     string    `json:"title"`
	ModelID   int64     `json:"model_id"`
	UpdatedAt time.Time `json:"updated_at"`
}

type ArtifactRow struct {
	ID        int64     `json:"id"`
	MessageID int64     `json:"message_id"`
	Kind      string    `json:"kind"`
	Title     string    `json:"title"`
	Content   string    `json:"content"`
	CreatedAt time.Time `json:"created_at"`
}

type MessageRow struct {
	ID           int64           `json:"id"`
	Role         string          `json:"role"`
	Content      string          `json:"content"`
	Thinking     string          `json:"thinking"`
	Status       string          `json:"status"`
	ErrorMessage string          `json:"error_message"`
	ModelName    string          `json:"model_name"`
	CreatedAt    time.Time       `json:"created_at"`
	Artifacts    []ArtifactRow   `json:"artifacts"`
	Attachments  []AttachmentRow `json:"attachments"`
}

func ThreadRowFrom(thread models.AIThread) ThreadRow {
	return ThreadRow{ID: thread.ID, PublicID: thread.PublicID, Title: thread.Title, ModelID: thread.ModelID, UpdatedAt: thread.UpdatedAt}
}

func MessagePayload(message models.AIMessage, artifacts []ArtifactRow) MessageRow {
	if artifacts == nil {
		artifacts = []ArtifactRow{}
	}
	return MessageRow{
		ID:           message.ID,
		Role:         message.Role,
		Content:      message.Content,
		Thinking:     message.Thinking,
		Status:       message.Status,
		ErrorMessage: message.ErrorMessage,
		ModelName:    message.ModelName,
		CreatedAt:    message.CreatedAt,
		Artifacts:    artifacts,
		Attachments:  ParseAttachmentRows(message.Attachments),
	}
}
