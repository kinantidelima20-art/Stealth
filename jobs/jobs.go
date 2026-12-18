package jobs

// All lists every queued job type so queue workers can decode stored jobs.
var All = []any{
	GenerateReply{},
}
