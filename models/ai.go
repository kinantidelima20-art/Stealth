package models

import "time"

const (
	AIProviderOpenAI    = "openai"
	AIProviderAnthropic = "anthropic"
)

// AIProvider is an upstream model provider configured by an admin. APIKey holds
// the encrypted secret; only KeyHint is safe to show in the UI.
type AIProvider struct {
	ID        int64     `json:"id"`
	Name      string    `json:"name"`
	Type      string    `json:"type"`
	BaseURL   string    `json:"base_url"`
	APIKey    string    `json:"-"`
	KeyHint   string    `json:"key_hint"`
	Active    bool      `json:"active"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

func (AIProvider) TableName() string { return "ai_providers" }

// AIModel is a model offered by a provider. Fetched models start disabled so an
// admin explicitly enables the ones customers may use.
type AIModel struct {
	ID          int64     `json:"id"`
	ProviderID  int64     `json:"provider_id"`
	ModelID     string    `json:"model_id"`
	DisplayName string    `json:"display_name"`
	Enabled     bool      `json:"enabled"`
	IsDefault   bool      `json:"is_default"`
	Manual      bool      `json:"manual"`
	Thinking    string    `json:"thinking"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

func (AIModel) TableName() string { return "ai_models" }
