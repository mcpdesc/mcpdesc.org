// Branch-only preview. Read a fixed Git tree, never the active specification worktree.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { renderHistory } from './rule-history.mjs';
import { parse } from 'yaml';

const args = process.argv.slice(2).filter((arg) => arg !== '--check');
const repo = args[0] ?? '../mcpdesc-specification';
const revision = args[1] ?? '19f4f798f5e7662cfff47b7312afcada4b5d27a8';
assert.match(revision, /^[a-f0-9]{40}$/);
const git = (...args) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8' });
const read = (file) => git('show', revision + ':' + file);
const draft = 'spec/draft';
const dir = draft + '/validation/rule-changes/';
const manifest = parse(read(dir + 'manifest.yaml'));
const base = manifest.baseline.snapshot;
const version = JSON.parse(read('specification-status.json')).draft.version;
assert.equal(base, '0.9.0');
assert.equal(version, '0.9.1');
const catalog = (folder) =>
  new Map(
    git('ls-tree', '-r', '--name-only', revision, folder + '/validation/rules')
      .trim()
      .split('\n')
      .flatMap((file) => parse(read(file)).rules.map((rule) => [rule.id, rule])),
  );
const old = catalog('spec/' + base),
  current = catalog(draft);
const schema = (v) => JSON.parse(read('schemas/mcp-description/' + v + '.json'));
const before = schema(base),
  after = schema(version);
const origins = [...manifest.origins].reverse().map((o) => {
  assert.match(o.file, /^[a-z0-9-]+\.yaml$/);
  const group = parse(read(dir + o.file));
  assert.equal(group[o.type], o.id);
  return { ...o, events: group.events };
});
const events = origins.flatMap((origin) => origin.events.map((e) => ({ ...e, origin })));
for (const o of origins) {
  const pr = { '0037': 125, '0038': 127 }[o.id];
  if (pr) o.url = 'https://github.com/mcpdesc/mcpdesc-specification/pull/' + pr;
}
const previewHeader = `---
title: Validation rule changelog
description: Preview of validation rule changes from ${base} to the ${version} working draft.
sidebar:
  label: Changelog preview
pagefind: false
head:
  - tag: meta
    attrs:
      name: robots
      content: noindex
---

:::note[Working draft · ${version}]
Compared with [${base}](/docs/rules/${base}/). This preview includes changes after RC1.
The [candidate catalog](/docs/rules/0.9.1-rc.1/) still describes RC1. Elicitation changes are outside this review.
:::

**${new Set(events.map((e) => e.rule)).size} rules** · **${events.length} events** · ${origins.length} origins · Source revision \`${revision.slice(0, 7)}\``;
const { markdown: output } = renderHistory({
  origins,
  base,
  version,
  old,
  current,
  before,
  after,
  previewHeader,
});
const path = 'src/content/docs/docs/rule-changes-preview.md';
if (process.argv.includes('--check')) assert.equal(fs.readFileSync(path, 'utf8'), output);
else fs.writeFileSync(path, output);
console.log(`${current.size} catalog rules, ${events.length} events`);
