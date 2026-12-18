import assert from 'node:assert/strict';
import test from 'node:test';

import { renderMarkdown } from '../../resources/js/lib/agent-markdown.ts';

test('escapes raw html and blocks unsafe links and images', () => {
  const html = renderMarkdown(
    '<script>alert(1)</script>\n\n[x](javascript:alert(1)) [ok](https://example.com)\n\n![img](javascript:alert(1))',
  );
  assert.ok(!html.includes('<script>'));
  assert.ok(!html.includes('javascript:'));
  assert.ok(html.includes('&lt;script&gt;'));
  assert.ok(html.includes('href="https://example.com"'));
  assert.ok(html.includes('rel="noopener noreferrer nofollow"'));
});

test('renders gfm tables and highlighted code blocks with copy buttons', () => {
  const html = renderMarkdown(
    '| Name | Value |\n| --- | --- |\n| A | 1 |\n\n```js\nconst answer = 42;\n```',
  );
  assert.ok(html.includes('<table>'));
  assert.ok(html.includes('<td>A</td>'));
  assert.ok(html.includes('md-copy-btn'));
  assert.ok(html.includes('class="hljs language-js"'));
  assert.ok(html.includes('hljs-'));
});
