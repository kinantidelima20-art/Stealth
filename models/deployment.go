package models

import "time"

const (
	DeploymentKindPostgres = "postgres"
	DeploymentKindRedis    = "redis"
	DeploymentKindApp      = "app"

	DeploymentStatusDraft    = "draft"
	DeploymentStatusDeployed = "deployed"

	DeploymentMaxServices = 12
)

type DeploymentService struct {
	ID         int64     `json:"id"`
	UserID     int64     `json:"user_id"`
	Name       string    `json:"name"`
	Kind       string    `json:"kind"`
	X          int64     `json:"x" db:",default"`
	Y          int64     `json:"y" db:",default"`
	Status     string    `json:"status" db:",default"`
	Connection string    `json:"connection"`
	CreatedAt  time.Time `json:"created_at"`
	UpdatedAt  time.Time `json:"updated_at"`
}
