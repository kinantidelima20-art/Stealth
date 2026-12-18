package feature_test

import (
	"strconv"
	"testing"

	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestGuestIsRedirectedFromDeployments(t *testing.T) {
	client := tests.New(t)

	client.Get("/deployments").AssertRedirect("/login")
}

func TestCustomerCanSaveAndRearrangeCanvas(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/deployments").AssertOK().
		AssertInertia("customer/Deployments")

	postgres := client.ActingAs(&user).PostJSON("/deployments/services", map[string]any{
		"kind": "postgres",
		"x":    80,
		"y":    90,
	}).AssertOK().JSON[struct {
		ID   int64  `json:"id"`
		Name string `json:"name"`
	}]()
	if postgres.Name != "postgres" {
		t.Fatalf("unexpected service: %+v", postgres)
	}

	id := strconv.FormatInt(postgres.ID, 10)
	client.ActingAs(&user).PostJSON("/deployments/services/"+id+"/move", map[string]any{
		"x": 240,
		"y": 130,
	}).AssertOK()

	client.ActingAs(&user).Get("/deployments").AssertOK().
		AssertProp("services.0.x", 240).
		AssertProp("services.0.y", 130)

	client.ActingAs(&user).PostJSON("/deployments/services/"+id+"/delete", map[string]any{}).AssertOK()
	client.ActingAs(&user).Get("/deployments").AssertOK().
		AssertProp("services", []any{})
}

func TestRejectsUnsupportedDeploymentKind(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).PostJSON("/deployments/services", map[string]any{
		"kind": "mysql",
	}).AssertStatus(422)
}

func TestDeploymentsPageExposesCanvasPolicy(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/deployments").AssertOK().
		AssertProp("limits.maxServices", 12).
		AssertProp("limits.minCoordinate", 0).
		AssertProp("limits.maxCoordinate", 2000).
		AssertProp("kinds", []any{"postgres", "redis", "app"})
}

func TestDeploymentPositionsAreClamped(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	created := client.ActingAs(&user).PostJSON("/deployments/services", map[string]any{
		"kind": "postgres",
		"x":    -50,
		"y":    5000,
	}).AssertOK().JSON[struct {
		ID int64 `json:"id"`
		X  int64 `json:"x"`
		Y  int64 `json:"y"`
	}]()
	if created.X != 0 || created.Y != 2000 {
		t.Fatalf("expected clamped create position, got x=%d y=%d", created.X, created.Y)
	}

	id := strconv.FormatInt(created.ID, 10)
	client.ActingAs(&user).PostJSON("/deployments/services/"+id+"/move", map[string]any{
		"x": 5000,
		"y": -10,
	}).AssertOK()

	client.ActingAs(&user).Get("/deployments").AssertOK().
		AssertProp("services.0.x", 2000).
		AssertProp("services.0.y", 0)
}

func TestDeploymentServiceNamingAndLimit(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	first := client.ActingAs(&user).PostJSON("/deployments/services", map[string]any{
		"kind": "postgres",
	}).AssertOK().JSON[struct {
		Name string `json:"name"`
	}]()
	second := client.ActingAs(&user).PostJSON("/deployments/services", map[string]any{
		"kind": "postgres",
	}).AssertOK().JSON[struct {
		Name string `json:"name"`
	}]()
	if first.Name != "postgres" || second.Name != "postgres-2" {
		t.Fatalf("expected sequence postgres, postgres-2; got %q, %q", first.Name, second.Name)
	}

	for i := 2; i < 12; i++ {
		client.ActingAs(&user).PostJSON("/deployments/services", map[string]any{
			"kind": "redis",
		}).AssertOK()
	}

	client.ActingAs(&user).PostJSON("/deployments/services", map[string]any{
		"kind": "app",
	}).AssertStatus(422)
}

func TestDeploymentServiceNamesAreUniquePerUser(t *testing.T) {
	client := tests.New(t)
	owner := client.Create(factories.User)
	other := client.Create(factories.User)

	client.ActingAs(&owner).PostJSON("/deployments/services", map[string]any{
		"kind": "postgres",
	}).AssertOK()

	duplicate := models.DeploymentService{
		UserID: owner.ID,
		Name:   "postgres",
		Kind:   models.DeploymentKindPostgres,
	}
	if err := model.Create(client.Context(), &duplicate); err == nil {
		t.Fatal("expected the unique user_id/name index to reject a duplicate service")
	}

	client.ActingAs(&other).PostJSON("/deployments/services", map[string]any{
		"kind": "postgres",
	}).AssertOK()
}

func TestDeploymentOwnershipIsolation(t *testing.T) {
	client := tests.New(t)
	owner := client.Create(factories.User)
	other := client.Create(factories.User)

	created := client.ActingAs(&owner).PostJSON("/deployments/services", map[string]any{
		"kind": "app",
	}).AssertOK().JSON[struct {
		ID int64 `json:"id"`
	}]()
	id := strconv.FormatInt(created.ID, 10)

	client.ActingAs(&other).PostJSON("/deployments/services/"+id+"/move", map[string]any{
		"x": 100,
		"y": 100,
	}).AssertStatus(404)
	client.ActingAs(&other).PostJSON("/deployments/services/"+id+"/delete", map[string]any{}).AssertStatus(404)
	client.ActingAs(&other).Get("/deployments").AssertOK().
		AssertProp("services", []any{})

	client.ActingAs(&owner).Get("/deployments").AssertOK().
		AssertProp("services.0.id", created.ID)
}
