package ai

import (
	"regexp"
	"strings"
)

const (
	ArtifactHTML = "html"
	ArtifactDOCX = "docx"
)

// Artifact is a parsed fenced block that the customer UI shows in the side
// panel and can download.
type Artifact struct {
	Kind    string `json:"kind"`
	Title   string `json:"title"`
	Content string `json:"content"`
}

var titlePattern = regexp.MustCompile(`(?i)title\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s]+))`)

// SystemPrompt tells the model how to produce downloadable artifacts.
func SystemPrompt() string {
	return `You are a helpful AI assistant in Stealth. Answer clearly and concisely in Markdown, using the same language as the user.

For normal conversation and questions, reply with plain Markdown text only. Do not output HTML, CSS, JavaScript, or HTML/DOCX fenced blocks unless the user explicitly asks for them. Do not list or advertise HTML or document capabilities unless the user asks what you can do.

When the user attaches files, their contents are provided in the user message inside <attached-file> blocks. Use them as context for the answer.

Only when the user explicitly asks for a web page, landing page, dashboard mockup, or interactive HTML preview, return the complete page inside a fenced block like this:
` + "```html title=\"Page title\"" + `
<!doctype html>
...complete, self-contained HTML with inline CSS/JS...
` + "```" + `

Only when the user explicitly asks for a Word document, report, letter, proposal, or downloadable document, return the complete document inside a fenced block like this:
` + "```docx title=\"Document title\"" + `
# Heading
Plain paragraphs in Markdown
- Bullet points
` + "```" + `

Artifacts are displayed in a side panel and can be downloaded. When editing an existing artifact, output the complete updated artifact block again.`
}

// ParseArtifacts extracts html and docx fenced blocks from a model reply and
// returns the reply with those blocks removed for display.
func ParseArtifacts(content string) (string, []Artifact) {
	lines := strings.Split(content, "\n")
	display := make([]string, 0, len(lines))
	var artifacts []Artifact
	inBlock := false
	kind := ""
	title := ""
	blockLines := []string{}

	for _, line := range lines {
		trimmed := strings.TrimSpace(line)
		if !inBlock {
			if strings.HasPrefix(trimmed, "```") {
				language, rest := splitFence(trimmed)
				switch language {
				case "html", "htm":
					kind = ArtifactHTML
				case "docx", "doc", "word":
					kind = ArtifactDOCX
				default:
					kind = ""
				}
				if kind != "" {
					inBlock = true
					title = fenceTitle(rest)
					blockLines = blockLines[:0]
					continue
				}
			}
			display = append(display, line)
			continue
		}

		if trimmed == "```" || strings.HasPrefix(trimmed, "```") {
			body := strings.TrimSpace(strings.Join(blockLines, "\n"))
			if body != "" {
				if title == "" {
					if kind == ArtifactHTML {
						title = "HTML preview"
					} else {
						title = "Document"
					}
				}
				artifacts = append(artifacts, Artifact{Kind: kind, Title: title, Content: body})
			}
			inBlock = false
			kind = ""
			title = ""
			blockLines = blockLines[:0]
			continue
		}
		blockLines = append(blockLines, line)
	}

	if inBlock {
		body := strings.TrimSpace(strings.Join(blockLines, "\n"))
		if body != "" {
			if title == "" {
				if kind == ArtifactHTML {
					title = "HTML preview"
				} else {
					title = "Document"
				}
			}
			artifacts = append(artifacts, Artifact{Kind: kind, Title: title, Content: body})
		}
	}

	cleaned := strings.TrimSpace(strings.Join(display, "\n"))
	if len(artifacts) > 0 {
		cleaned = collapseBlankLines(cleaned)
	}
	if cleaned == "" && len(artifacts) > 0 {
		cleaned = "Created " + artifacts[0].Title + "."
	}

	return cleaned, artifacts
}

func splitFence(line string) (string, string) {
	rest := strings.TrimPrefix(line, "```")
	fields := strings.Fields(rest)
	if len(fields) == 0 {
		return "", ""
	}
	language := strings.ToLower(strings.TrimSpace(fields[0]))
	remainder := strings.TrimSpace(strings.TrimPrefix(rest, fields[0]))
	return language, remainder
}

func fenceTitle(rest string) string {
	matches := titlePattern.FindStringSubmatch(rest)
	if len(matches) == 0 {
		return ""
	}
	for _, value := range matches[1:] {
		if value != "" {
			return strings.TrimSpace(value)
		}
	}
	return ""
}

func collapseBlankLines(value string) string {
	lines := strings.Split(value, "\n")
	out := make([]string, 0, len(lines))
	blank := 0
	for _, line := range lines {
		if strings.TrimSpace(line) == "" {
			blank++
			if blank > 2 {
				continue
			}
		} else {
			blank = 0
		}
		out = append(out, strings.TrimRight(line, " \t"))
	}
	return strings.TrimSpace(strings.Join(out, "\n"))
}
