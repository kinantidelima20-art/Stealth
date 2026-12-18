package respond

import "go.laravel.com/web"

func JSONError(message string, status int) *web.Response {
	return web.JSON(map[string]string{"error": message}).WithStatus(status)
}
