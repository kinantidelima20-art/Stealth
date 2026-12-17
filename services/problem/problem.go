// Package problem defines the domain error type that carries an HTTP status
// and optional validation field back to handlers.
package problem

type Problem struct {
	Field   string
	Message string
	Status  int
}

func (p *Problem) Error() string { return p.Message }

func New(message string, status int) *Problem {
	return &Problem{Message: message, Status: status}
}
