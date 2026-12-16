package deployments

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

type serviceRequest struct {
	Kind string `json:"kind"`
	X    int64  `json:"x"`
	Y    int64  `json:"y"`
}

type positionRequest struct {
	X int64 `json:"x"`
	Y int64 `json:"y"`
}

func customer(r *web.Request) (*models.User, *web.Response) {
	user := models.CurrentUser(r)
	if user == nil {
		return nil, web.Redirect("/login")
	}
	if user.IsAdmin() {
		return nil, web.Redirect(user.HomePath())
	}

	return user, nil
}

func Index(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	services, err := userServices(r, user.ID)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("customer/Deployments", inertia.Props{
		"services": services,
	})
}

func Store(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	input, err := r.JSON[serviceRequest]()
	if err != nil {
		return jsonError("Invalid service request.", http.StatusBadRequest)
	}
	if !validKind(input.Kind) {
		return jsonError("Unsupported service type.", http.StatusUnprocessableEntity)
	}

	count, err := model.Query[models.DeploymentService]().WhereEq("user_id", user.ID).Count(r)
	if err != nil {
		return web.Fail(err)
	}
	if count >= models.DeploymentMaxServices {
		return jsonError(fmt.Sprintf("Service limit reached (%d per user).", models.DeploymentMaxServices), http.StatusUnprocessableEntity)
	}

	name, err := nextName(r, user.ID, input.Kind)
	if err != nil {
		return web.Fail(err)
	}

	service := models.DeploymentService{
		UserID:     user.ID,
		Name:       name,
		Kind:       input.Kind,
		X:          clampPosition(input.X),
		Y:          clampPosition(input.Y),
		Status:     models.DeploymentStatusDraft,
		Connection: connectionFor(user.ID, input.Kind, name),
	}
	if err := model.Create(r, &service); err != nil {
		return web.Fail(err)
	}

	return web.JSON(service)
}

func Move(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	service, found := ownedService(r, user.ID)
	if found != nil {
		return found
	}

	input, err := r.JSON[positionRequest]()
	if err != nil {
		return jsonError("Invalid position request.", http.StatusBadRequest)
	}

	service.X = clampPosition(input.X)
	service.Y = clampPosition(input.Y)
	if err := model.Save(r, &service); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{"ok": true})
}

func Destroy(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	service, found := ownedService(r, user.ID)
	if found != nil {
		return found
	}

	if err := model.Delete(r, &service); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{"ok": true})
}

func Deploy(r *web.Request) *web.Response {
	user, redirect := customer(r)
	if redirect != nil {
		return redirect
	}

	services, err := userServices(r, user.ID)
	if err != nil {
		return web.Fail(err)
	}

	for i := range services {
		if services[i].Status == models.DeploymentStatusDeployed {
			continue
		}
		services[i].Status = models.DeploymentStatusDeployed
		if err := model.Save(r, &services[i]); err != nil {
			return web.Fail(err)
		}
	}

	return web.JSON(map[string]any{"ok": true, "services": services})
}

func userServices(ctx context.Context, userID int64) ([]models.DeploymentService, error) {
	services, err := model.Query[models.DeploymentService]().
		WhereEq("user_id", userID).
		OrderBy("id").
		Get(ctx)
	if services == nil {
		services = []models.DeploymentService{}
	}

	return services, err
}

func ownedService(r *web.Request, userID int64) (models.DeploymentService, *web.Response) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		return models.DeploymentService{}, web.Abort(http.StatusNotFound)
	}

	service, err := model.Query[models.DeploymentService]().
		WhereEq("id", id).
		WhereEq("user_id", userID).
		First(r)
	if db.IsNotFound(err) {
		return models.DeploymentService{}, jsonError("Service not found.", http.StatusNotFound)
	}
	if err != nil {
		return models.DeploymentService{}, web.Fail(err)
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

func clampPosition(value int64) int64 {
	if value < 0 {
		return 0
	}
	if value > 2000 {
		return 2000
	}

	return value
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

func jsonError(message string, status int) *web.Response {
	return web.JSON(map[string]string{"error": message}).WithStatus(status)
}
