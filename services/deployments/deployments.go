package deployments

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"net/http"
	"strings"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/models"
)

const (
	MaxServices   = 12
	MinCoordinate = 0
	MaxCoordinate = 2000
)

type Problem struct {
	Message string
	Status  int
}

func (p *Problem) Error() string { return p.Message }

type Limits struct {
	MaxServices   int   `json:"maxServices"`
	MinCoordinate int64 `json:"minCoordinate"`
	MaxCoordinate int64 `json:"maxCoordinate"`
}

type Module struct{}

func New() *Module {
	return &Module{}
}

func (m *Module) Limits() Limits {
	return Limits{
		MaxServices:   MaxServices,
		MinCoordinate: MinCoordinate,
		MaxCoordinate: MaxCoordinate,
	}
}

func (m *Module) Kinds() []string {
	return []string{
		models.DeploymentKindPostgres,
		models.DeploymentKindRedis,
		models.DeploymentKindApp,
	}
}

func (m *Module) Services(ctx context.Context, userID int64) ([]models.DeploymentService, error) {
	services, err := model.Query[models.DeploymentService]().
		WhereEq("user_id", userID).
		OrderBy("id").
		Get(ctx)
	if services == nil {
		services = []models.DeploymentService{}
	}

	return services, err
}

func (m *Module) Create(ctx context.Context, userID int64, kind string, x, y int64) (models.DeploymentService, error) {
	if !validKind(kind) {
		return models.DeploymentService{}, problem("Unsupported service type.", http.StatusUnprocessableEntity)
	}

	count, err := model.Query[models.DeploymentService]().WhereEq("user_id", userID).Count(ctx)
	if err != nil {
		return models.DeploymentService{}, err
	}
	if count >= MaxServices {
		return models.DeploymentService{}, problem(fmt.Sprintf("Service limit reached (%d per user).", MaxServices), http.StatusUnprocessableEntity)
	}

	name, err := nextName(ctx, userID, kind)
	if err != nil {
		return models.DeploymentService{}, err
	}

	service := models.DeploymentService{
		UserID:     userID,
		Name:       name,
		Kind:       kind,
		X:          ClampCoordinate(x),
		Y:          ClampCoordinate(y),
		Status:     models.DeploymentStatusDraft,
		Connection: connectionFor(userID, kind, name),
	}
	if err := model.Create(ctx, &service); err != nil {
		return models.DeploymentService{}, err
	}

	return service, nil
}

func (m *Module) Move(ctx context.Context, userID, id, x, y int64) error {
	service, err := ownedService(ctx, userID, id)
	if err != nil {
		return err
	}

	service.X = ClampCoordinate(x)
	service.Y = ClampCoordinate(y)

	return model.Save(ctx, &service)
}

func (m *Module) Delete(ctx context.Context, userID, id int64) error {
	service, err := ownedService(ctx, userID, id)
	if err != nil {
		return err
	}

	return model.Delete(ctx, &service)
}

func (m *Module) Deploy(ctx context.Context, userID int64) ([]models.DeploymentService, error) {
	services, err := m.Services(ctx, userID)
	if err != nil {
		return nil, err
	}

	for i := range services {
		if services[i].Status == models.DeploymentStatusDeployed {
			continue
		}
		services[i].Status = models.DeploymentStatusDeployed
		if err := model.Save(ctx, &services[i]); err != nil {
			return nil, err
		}
	}

	return services, nil
}

func ClampCoordinate(value int64) int64 {
	if value < MinCoordinate {
		return MinCoordinate
	}
	if value > MaxCoordinate {
		return MaxCoordinate
	}

	return value
}

func ownedService(ctx context.Context, userID, id int64) (models.DeploymentService, error) {
	service, err := model.Query[models.DeploymentService]().
		WhereEq("id", id).
		WhereEq("user_id", userID).
		First(ctx)
	if db.IsNotFound(err) {
		return models.DeploymentService{}, problem("Service not found.", http.StatusNotFound)
	}
	if err != nil {
		return models.DeploymentService{}, err
	}

	return service, nil
}

func nextName(ctx context.Context, userID int64, kind string) (string, error) {
	for n := 1; ; n++ {
		name := kind
		if n > 1 {
			name = fmt.Sprintf("%s-%d", kind, n)
		}
		_, err := model.Query[models.DeploymentService]().
			WhereEq("user_id", userID).
			WhereEq("name", name).
			First(ctx)
		if db.IsNotFound(err) {
			return name, nil
		}
		if err != nil {
			return "", err
		}
	}
}

func validKind(kind string) bool {
	switch kind {
	case models.DeploymentKindPostgres, models.DeploymentKindRedis, models.DeploymentKindApp:
		return true
	}

	return false
}

func connectionFor(userID int64, kind, name string) string {
	slug := fmt.Sprintf("u%d-%s", userID, name)
	token := randomToken()

	switch kind {
	case models.DeploymentKindPostgres:
		return fmt.Sprintf("postgresql://stealth:%s@postgres.nazxf.my.id:5432/%s", token, strings.ReplaceAll(slug, "-", "_"))
	case models.DeploymentKindRedis:
		return fmt.Sprintf("redis://default:%s@redis.nazxf.my.id:6379", token)
	default:
		return fmt.Sprintf("https://%s.nazxf.my.id", slug)
	}
}

func randomToken() string {
	buf := make([]byte, 12)
	if _, err := rand.Read(buf); err != nil {
		return "changeme"
	}

	return hex.EncodeToString(buf)
}

func problem(message string, status int) *Problem {
	return &Problem{Message: message, Status: status}
}
