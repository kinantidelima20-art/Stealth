package feature_test

import (
	"strconv"
	"testing"

	"app/database/factories"
	"app/tests"
)

func TestGuestIsRedirectedFromDeployments(t *testing.T) {
	client := tests.New(t)

	client.Get("/customer/deployments").AssertRedirect("/login")
}

func TestCustomerCanBuildAndDeployCanvas(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/customer/deployments").AssertOK().
		AssertInertia("customer/Deployments")

	postgres := client.ActingAs(&user).PostJSON("/customer/deployments/services", map[string]any{
		"kind": "postgres",
		"x":    80,
		"y":    90,
	}).AssertOK().JSON[struct {
		ID         int64  `json:"id"`
		Name       string `json:"name"`
		Status     string `json:"status"`
		Connection string `json:"connection"`
	}]()
	if postgres.Name != "postgres" || postgres.Status != "draft" || postgres.Connection == "" {
		t.Fatalf("unexpected service: %+v", postgres)
	}

	id := strconv.FormatInt(postgres.ID, 10)
	client.ActingAs(&user).PostJSON("/customer/deployments/services/"+id+"/move", map[string]any{
		"x": 240,
		"y": 130,
	}).AssertOK()

	client.ActingAs(&user).PostJSON("/customer/deployments/deploy", map[string]any{}).AssertOK()

	client.ActingAs(&user).Get("/customer/deployments").AssertOK().
		AssertProp("services.0.x", 240).
		AssertProp("services.0.y", 130).
		AssertProp("services.0.status", "deployed")

	client.ActingAs(&user).PostJSON("/customer/deployments/services/"+id+"/delete", map[string]any{}).AssertOK()
	client.ActingAs(&user).Get("/customer/deployments").AssertOK().
		AssertProp("services", []any{})
}

func TestRejectsUnsupportedDeploymentKind(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).PostJSON("/customer/deployments/services", map[string]any{
		"kind": "mysql",
	}).AssertStatus(422)
}
