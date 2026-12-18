// Run after astro build. No specification checkout required.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parse } from 'node-html-parser';

const page = path => parse(fs.readFileSync('dist' + path + 'index.html', 'utf8'));
const path = '/docs/rule-changes-preview/';
const preview = page(path);
const content = preview.querySelector('.sl-markdown-content');
const headings = content.querySelectorAll('h3');
const ids = new Set(headings.map(h => h.id));
assert.equal(ids.size, 20);
assert.equal(content.querySelectorAll('blockquote').length, 24);
assert.equal(content.querySelectorAll('blockquote table').length, 9);
for (const a of content.querySelectorAll('a')) {
  const href = a.getAttribute('href');
  if (href.startsWith('#')) assert.ok(preview.querySelector(href), href);
  if (href.startsWith('/')) assert.ok(fs.existsSync('dist' + href + 'index.html'), href);
}
const rc = '/docs/rules/0.9.1-rc.1/';
assert.ok(page(rc).querySelector(`a[href="${path}"]`));
assert.ok(!page('/docs/rules/0.9.0/').querySelector('.history-link'));
let linked = 0;
for (const owner of ['mcpdesc','mcp','json-schema']) {
  for (const slug of fs.readdirSync('dist' + rc + owner)) {
    if (slug.endsWith('.md')) continue;
    const link = page(rc + owner + '/' + slug + '/').querySelector('.history-link');
    if (!link) continue;
    const href = link.getAttribute('href');
    assert.ok(href.startsWith(path + '#') && ids.has(href.split('#')[1]), href);
    linked++;
  }
}
assert.equal(linked,18);
console.log('Verified 20 rule sections, 24 cards, 9 schema tables and 18 candidate history links.');
