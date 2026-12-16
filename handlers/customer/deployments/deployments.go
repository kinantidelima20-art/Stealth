package deployments

import (
	"errors"
	"net/http"
	"strconv"

	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/models"
	deploymentmodule "app/services/deployments"
)

var canvas = deploymentmodule.New()

type serviceRequest struct {
	Kind string `json:"kind"`
	X    int64  `json:"x"`
	Y    int64  `json:"y"`
}

type positionRequest struct {
	X int64 `json:"x"`
	Y int64 `json:"y"`
}

func Index(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	services, err := canvas.Services(r, user.ID)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("customer/Deployments", inertia.Props{
		"services": services,
		"limits":   canvas.Limits(),
		"kinds":    canvas.Kinds(),
	})
}

func Store(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	input, err := r.JSON[serviceRequest]()
	if err != nil {
		return jsonError("Invalid service request.", http.StatusBadRequest)
	}

	service, err := canvas.Create(r, user.ID, input.Kind, input.X, input.Y)
	if err != nil {
		return errorResponse(err)
	}

	return web.JSON(service)
}

func Move(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	id, invalid := serviceID(r)
	if invalid != nil {
		return invalid
	}

	input, err := r.JSON[positionRequest]()
	if err != nil {
		return jsonError("Invalid position request.", http.StatusBadRequest)
	}

	if err := canvas.Move(r, user.ID, id, input.X, input.Y); err != nil {
		return errorResponse(err)
	}

	return web.JSON(map[string]any{"ok": true})
}

func Destroy(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	id, invalid := serviceID(r)
	if invalid != nil {
		return invalid
	}

	if err := canvas.Delete(r, user.ID, id); err != nil {
		return errorResponse(err)
	}

	return web.JSON(map[string]any{"ok": true})
}

func Deploy(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	services, err := canvas.Deploy(r, user.ID)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{"ok": true, "services": services})
}

func serviceID(r *web.Request) (int64, *web.Response) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		return 0, jsonError("Service not found.", http.StatusNotFound)
	}

	return id, nil
}

func errorResponse(err error) *web.Response {
	var problem *deploymentmodule.Problem
	if errors.As(err, &problem) {
		return jsonError(problem.Message, problem.Status)
	}

	return web.Fail(err)
}

func jsonError(message string, status int) *web.Response {
	return web.JSON(map[string]string{"error": message}).WithStatus(status)
}
