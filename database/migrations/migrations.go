package migrations

import "go.laravel.com/db"

var All = []db.Migration{
	{Name: "0001_01_01_000000_create_users_table", Run: createUsersTable},
	{Name: "0001_01_01_000001_create_cache_table", Run: createCacheTable},
	{Name: "0001_01_01_000002_create_jobs_table", Run: createJobsTable},
	{Name: "0001_01_01_000003_add_role_to_users_table", Run: addRoleToUsersTable},
	{Name: "0001_01_01_000004_create_storage_tables", Run: createStorageTables},
	{Name: "0001_01_01_000005_create_deployment_services_table", Run: createDeploymentServicesTable},
	{Name: "0001_01_01_000006_uniquify_deployment_services", Run: uniquifyDeploymentServices},
	{Name: "0001_01_01_000007_create_ai_tables", Run: createAITables},
	{Name: "0001_01_01_000008_create_agent_tables", Run: createAgentTables},
	{Name: "0001_01_01_000009_add_thinking_to_ai_messages", Run: addThinkingToAIMessages},
	{Name: "0001_01_01_000010_add_thinking_to_ai_models", Run: addThinkingToAIModels},
	{Name: "0001_01_01_000011_add_status_to_ai_messages", Run: addStatusToAIMessages},
	{Name: "0001_01_01_000012_add_streaming_state_to_ai_messages", Run: addStreamingStateToAIMessages},
	{Name: "0001_01_01_000013_add_public_id_to_ai_threads", Run: addPublicIDToAIThreads},
	{Name: "0001_01_01_000014_add_attachments_to_ai_messages", Run: addAttachmentsToAIMessages},
	{Name: "0001_01_01_000015_create_sites_table", Run: createSitesTable},
}
