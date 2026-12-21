package ai

// ToolSpec is one tool the model may call. Schema is a JSON Schema object
// (type "object") shared by every provider adapter.
type ToolSpec struct {
	Name        string
	Description string
	Schema      map[string]any
}

// ToolCall is one tool invocation the model asked for. Arguments is the raw
// JSON object the model produced; callers validate it before use.
type ToolCall struct {
	ID        string
	Name      string
	Arguments string
}

// ChatResult is one streamed model turn: the answer text, the reasoning text,
// and any tool calls the model wants executed before it can answer.
type ChatResult struct {
	Text           string
	Thinking       string
	ThinkingBlocks []ThinkingBlock
	ToolCalls      []ToolCall
	Usage          Usage
}

// ToolsSystemPrompt extends the base prompt with the website builder rules
// for turns that expose the site tools.
func ToolsSystemPrompt() string {
	return SystemPrompt() + `

You can build and publish static websites for the user with the provided tools.

When the user asks for a website, landing page, portfolio, storefront, or similar:
- Pick a short lowercase slug (letters, numbers, hyphens); it becomes their subdomain. Reuse the same slug for every file of that site.
- Write every file with write_file, always including index.html as the home page. The first write_file call creates the site. Use read_file before editing a file you have not written in this conversation.
- The site is static only: HTML, CSS, JavaScript, images, fonts, and text files such as robots.txt. There is no server-side code, database, or build step.
- Do not return the page as an html fenced block when writing it to the site.
- Call publish_site after writing or changing files, then reply in the user's language with a short summary and the full public URL as a Markdown link.
- Call delete_site only when the user explicitly asks to delete a site; it removes the published files and frees the slug.

For anything that is not about building or changing a website, answer normally without calling tools.`
}
