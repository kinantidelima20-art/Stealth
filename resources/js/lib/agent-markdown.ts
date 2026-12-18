import hljs from 'highlight.js/lib/common';
import { marked } from 'marked';

function escapeHTML(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function safeMarkdownURL(raw: string, image = false): string {
  const value = raw.trim();
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  if (!image && /^mailto:/i.test(value)) return value;
  if (
    !image &&
    (value.startsWith('/') ||
      value.startsWith('#') ||
      value.startsWith('./') ||
      value.startsWith('../'))
  ) {
    return value;
  }
  return '';
}

marked.use({
  gfm: true,
  breaks: true,
  renderer: {
    html({ text }) {
      return escapeHTML(text);
    },
    code({ text, lang }) {
      const language = (lang ?? '').trim().split(/\s+/)[0]?.toLowerCase() ?? '';
      const known = language !== '' && hljs.getLanguage(language);
      const highlighted = known
        ? hljs.highlight(text, { language, ignoreIllegals: true }).value
        : escapeHTML(text);
      const label = escapeHTML(language || 'code');
      const className = known
        ? `hljs language-${escapeHTML(language)}`
        : 'hljs';
      return (
        `<div class="md-code"><div class="md-code-head"><span>${label}</span>` +
        `<button type="button" class="md-copy-btn" aria-label="Copy code">Copy</button></div>` +
        `<pre><code class="${className}">${highlighted}</code></pre></div>`
      );
    },
    link({ href, title, tokens, text }) {
      const safe = safeMarkdownURL(href);
      const label = this.parser.parseInline(tokens);
      if (!safe) return label;
      const titleAttr = title ? ` title="${escapeHTML(title)}"` : '';
      return `<a href="${escapeHTML(safe)}"${titleAttr} target="_blank" rel="noopener noreferrer nofollow">${label}</a>`;
    },
    image({ href, title, text }) {
      const safe = safeMarkdownURL(href, true);
      if (!safe) return escapeHTML(text);
      const titleAttr = title ? ` title="${escapeHTML(title)}"` : '';
      return `<img src="${escapeHTML(safe)}" alt="${escapeHTML(text)}"${titleAttr} loading="lazy" referrerpolicy="no-referrer">`;
    },
  },
});

export function renderMarkdown(content: string): string {
  return marked.parse(content, { async: false }) as string;
}
