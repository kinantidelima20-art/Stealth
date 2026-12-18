package ai

import (
	"encoding/json"
	"html"
	"strconv"
	"strings"
)

type Attachment struct {
	Name    string `json:"name"`
	Content string `json:"content"`
}

type AttachmentRow struct {
	Name string `json:"name"`
	Size int    `json:"size"`
}

// BuildMessageRawContent appends attached file contents to the user message
// kept for model history while the visible message stays clean.
func BuildMessageRawContent(content string, attachments []Attachment) string {
	if len(attachments) == 0 {
		return content
	}
	var out strings.Builder
	if content != "" {
		out.WriteString(content)
	}
	for _, attachment := range attachments {
		if out.Len() > 0 {
			out.WriteString("\n\n")
		}
		out.WriteString(`<attached-file name="`)
		out.WriteString(html.EscapeString(attachment.Name))
		out.WriteString(`" size="`)
		out.WriteString(strconv.Itoa(len(attachment.Content)))
		out.WriteString("\">\n")
		out.WriteString(attachment.Content)
		out.WriteString("\n</attached-file>")
	}
	return out.String()
}

func EncodeAttachmentRows(attachments []Attachment) string {
	rows := make([]AttachmentRow, 0, len(attachments))
	for _, attachment := range attachments {
		rows = append(rows, AttachmentRow{Name: attachment.Name, Size: len(attachment.Content)})
	}
	raw, err := json.Marshal(rows)
	if err != nil {
		return "[]"
	}
	return string(raw)
}

func ParseAttachmentRows(raw string) []AttachmentRow {
	rows := []AttachmentRow{}
	if strings.TrimSpace(raw) == "" {
		return rows
	}
	if err := json.Unmarshal([]byte(raw), &rows); err != nil || rows == nil {
		return []AttachmentRow{}
	}
	return rows
}
