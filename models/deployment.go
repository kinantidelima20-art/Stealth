package models

import "time"

const (
	DeploymentKindPostgres = "postgres"
	DeploymentKindRedis    = "redis"
	DeploymentKindApp      = "app"
)

type DeploymentService struct {
	ID        int64     `json:"id"`
	UserID    int64     `json:"user_id"`
	Name      string    `json:"name"`
	Kind      string    `json:"kind"`
	X         int64     `json:"x" db:",default"`
	Y         int64     `json:"y" db:",default"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}
