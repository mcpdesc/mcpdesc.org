import fs from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { renderHistory, importHistory } from './rule-history.mjs';

test('legacy catalog has no history', () => {
  assert.equal(importHistory({ root: '.', spec: 'missing-legacy-spec' }), undefined);
});

test('one rule with two origins keeps both changes and links to the tagged version', () => {
  const rule = { id: 'mcpdesc.view.merge', owner: 'mcpdesc', title: 'Merge' };
  const origins = ['0037', '0038'].map((id) => ({
    id,
    type: 'proposal',
    title: 'Proposal ' + id,
    summary: 'Example',
    introducedOn: '2026-12-07',
    url: 'https://example.org/' + id,
    events: [{ rule: rule.id, lifecycle: 'modified', changes: ['behavior'], summary: 'Change ' + id }],
  }));
  const current = new Map([[rule.id, rule]]);
  const { markdown, histories } = renderHistory({
    origins,
    base: '0.9.0',
    version: '0.9.1-rc.2',
    old: current,
    current,
    ruleUrl: () => '/rule',
    manifestUrl: 'https://example.org/manifest.yaml',
  });
  assert.match(markdown, /Updated \(1\)/);
  assert.match(markdown, /1 rules.*2 events/);
  assert.match(markdown, /later entries may supersede earlier ones/);
  assert.match(histories.get(rule.id), /Later changes may supersede earlier entries/);
  assert.match(histories.get(rule.id), /Change 0037.*Change 0038/s);
  assert.ok(histories.get(rule.id).includes('/docs/rules/0.9.1-rc.2/changelog/#mcpdescviewmerge'));
});

test('a schema without a contribution directory is a broken import', (t) => {
  const root = fs.mkdtempSync(join(tmpdir(), 'rule-history-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(join(root, 'spec/validation'), { recursive: true });
  fs.writeFileSync(join(root, 'spec/validation/rule-changes.schema.json'), '{}');
  assert.throws(() => importHistory({ root, spec: 'spec' }), /Missing rule-changes/);
});
