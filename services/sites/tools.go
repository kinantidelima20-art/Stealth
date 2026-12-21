package sites

import (
	"context"
	"encoding/json"
	"fmt"
	"strings"

	"app/models"
	aiservice "app/services/ai"
)

// SiteTools is the agent's website tool set for one user. Every call is
// validated here; the model only chooses arguments.
type SiteTools struct {
	module *Module
	userID int64
}

func NewSiteTools(module *Module, userID int64) *SiteTools {
	return &SiteTools{module: module, userID: userID}
}

// Specs describes the site tools to the model.
func (t *SiteTools) Specs() []aiservice.ToolSpec {
	slug := map[string]any{"type": "string", "description": "Site name: lowercase letters, numbers, hyphens. It becomes the subdomain."}
	file := map[string]any{"type": "string", "description": "File path inside the site, such as index.html or css/style.css."}

	return []aiservice.ToolSpec{
		{
			Name:        "list_files",
			Description: "List the files already written to the site.",
			Schema:      objectSchema(map[string]any{"slug": slug}, "slug"),
		},
		{
			Name:        "read_file",
			Description: "Read one file of the site before editing it.",
			Schema:      objectSchema(map[string]any{"slug": slug, "path": file}, "slug", "path"),
		},
		{
			Name:        "write_file",
			Description: "Create or replace one file with the complete content. The first call creates the site.",
			Schema: objectSchema(map[string]any{
				"slug":    slug,
				"path":    file,
				"content": map[string]any{"type": "string", "description": "Complete file content."},
			}, "slug", "path", "content"),
		},
		{
			Name:        "publish_site",
			Description: "Publish the site so its public URL serves it. Call after writing or changing files.",
			Schema:      objectSchema(map[string]any{"slug": slug}, "slug"),
		},
		{
			Name:        "delete_site",
			Description: "Delete a site and its published files. Only call when the user explicitly asks to delete a site.",
			Schema:      objectSchema(map[string]any{"slug": slug}, "slug"),
		},
	}
}

// Execute runs one tool call and returns the text the model sees as the result.
func (t *SiteTools) Execute(ctx context.Context, call aiservice.ToolCall) (string, bool) {
	var args struct {
		Slug    string `json:"slug"`
		Path    string `json:"path"`
		Content string `json:"content"`
	}
	if err := json.Unmarshal([]byte(call.Arguments), &args); err != nil {
		return "Invalid tool arguments: expected a JSON object.", true
	}

	switch call.Name {
	case "write_file":
		if _, problem := CleanKey(args.Path); problem != "" {
			return problem, true
		}
		if len(args.Content) > models.SiteMaxFileBytes {
			return fmt.Sprintf("A file must be %d KB or smaller.", models.SiteMaxFileBytes>>10), true
		}
		site, err := t.module.Ensure(ctx, t.userID, args.Slug)
		if err != nil {
			return err.Error(), true
		}
		if err := t.module.Write(ctx, site, args.Path, args.Content); err != nil {
			return err.Error(), true
		}
		return fmt.Sprintf("Saved %s (%d bytes).", args.Path, len(args.Content)), false
	case "publish_site":
		site, err := t.module.Ensure(ctx, t.userID, args.Slug)
		if err != nil {
			return err.Error(), true
		}
		url, err := t.module.Publish(ctx, site)
		if err != nil {
			return err.Error(), true
		}
		return "Published at " + url, false
	case "delete_site":
		site, err := t.module.Owned(ctx, t.userID, args.Slug)
		if err != nil {
			return "No site with that slug in this account.", true
		}
		if err := t.module.Delete(ctx, site); err != nil {
			return "Could not delete the site.", true
		}
		return "Deleted the site.", false
	case "list_files", "read_file":
		site, err := t.module.Owned(ctx, t.userID, args.Slug)
		if err != nil {
			return "No site with that slug in this account. Call write_file first.", true
		}
		if call.Name == "read_file" {
			content, err := t.module.Read(ctx, site, args.Path)
			if err != nil {
				return err.Error(), true
			}
			return content, false
		}
		keys, err := t.module.List(ctx, site)
		if err != nil {
			return "Could not list the files.", true
		}
		if len(keys) == 0 {
			return "The site has no files yet.", false
		}
		return strings.Join(keys, "\n"), false
	default:
		return "Unknown tool: " + call.Name, true
	}
}

func objectSchema(properties map[string]any, required ...string) map[string]any {
	return map[string]any{
		"type":       "object",
		"properties": properties,
		"required":   required,
	}
}
