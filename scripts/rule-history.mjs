import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join, posix } from 'node:path';
import { isDeepStrictEqual as same } from 'node:util';
import Ajv from 'ajv/dist/2020.js';
import { parse } from 'yaml';

export function importHistory({ root, spec, version, rules, sourceUrl, ruleUrl }) {
  const dir = spec + '/validation/rule-changes';
  const read = (path) => fs.readFileSync(join(root, path), 'utf8');
  if (!fs.existsSync(join(root, dir))) {
    assert.ok(!fs.existsSync(join(root, dir + '.schema.json')), 'Missing rule-changes directory');
    return;
  }
  const ajv = new Ajv({ strict: false });
  ajv.addFormat(
    'date',
    (value) =>
      /^\d{4}-\d\d-\d\d$/.test(value) &&
      Number.isFinite(Date.parse(value)) &&
      new Date(value).toISOString().startsWith(value),
  );
  ajv.addSchema(JSON.parse(read(dir + '.schema.json')), 'changes');
  function load(file, fragment = '') {
    const value = parse(read(dir + '/' + file));
    const validate = ajv.getSchema('changes' + fragment);
    assert.ok(validate(value), file + ' ' + ajv.errorsText(validate.errors));
    return value;
  }
  const manifest = load('manifest.yaml', '#/$defs/manifest');
  const base = manifest.baseline.snapshot;
  assert.match(base, /^\d+\.\d+\.\d+$/);
  const oldDir = 'spec/' + base + '/validation/rules';
  const old = new Map(
    fs
      .readdirSync(join(root, oldDir))
      .filter((f) => f.endsWith('.yaml'))
      .flatMap((file) => parse(read(oldDir + '/' + file)).rules.map((rule) => [rule.id, rule])),
  );
  const current = new Map(rules.map((r) => [r.id, r]));
  const pending = new Set(fs.readdirSync(join(root, dir)).filter((f) => f !== 'manifest.yaml'));
  let last = '';
  const requirements = new Map();
  for (const file of fs.readdirSync(join(root, spec, 'sections')).filter((f) => /^\d\d-.+\.md$/.test(f))) {
    const slug = file.slice(3, -3);
    for (const [, anchor] of read(spec + '/sections/' + file).matchAll(/id="(req-[a-z0-9-]+)"/g))
      requirements.set(anchor, '/docs/specification/' + version + '/' + slug + '/#' + anchor);
  }
  const origins = manifest.origins
    .map((o) => {
      const proposal = o.type === 'proposal';
      assert.equal(o.file, (proposal ? '' : 'maintenance-') + o.id + '.yaml');
      assert.ok(pending.delete(o.file) && last <= o.introducedOn, 'Invalid origin ' + o.file);
      last = o.introducedOn;
      const group = load(o.file);
      assert.equal(group[o.type], o.id);
      const path = posix.join(dir, o.source ?? o.file);
      if (proposal) {
        assert.equal(posix.dirname(path), spec + '/proposal-snapshots');
        assert.ok(posix.basename(path).startsWith(o.id + '-') && path.endsWith('.md'));
        read(path);
      }
      const seen = new Set();
      for (const e of group.events) {
        assert.ok(current.has(e.rule) && !seen.has(e.rule), 'Unexpected event ' + e.rule);
        seen.add(e.rule);
      }
      return { ...o, events: group.events, url: sourceUrl(path) };
    })
    .reverse();
  assert.equal(pending.size, 0, 'Unlisted contributions: ' + [...pending]);
  const schema = (v) => JSON.parse(read('schemas/mcp-description/' + v + '.json'));
  return renderHistory({
    requirements,
    origins,
    base,
    version,
    old,
    current,
    before: schema(base),
    after: schema(version.split(/[-+]/)[0]),
    ruleUrl,
    manifestUrl: sourceUrl(dir + '/manifest.yaml'),
  });
}

export function renderHistory({
  requirements,
  origins,
  base,
  version,
  old,
  current,
  before,
  after,
  ruleUrl,
  manifestUrl,
  previewHeader,
}) {
  const events = origins.flatMap((origin) => origin.events.map((e) => ({ ...e, origin })));
  const ids = [...new Set(events.map((e) => e.rule))].sort();
  const label = { introduced: 'New', retired: 'Retired', modified: 'Updated' };
  const escape = (s) =>
    s.replace(/\s+/g, ' ').replace(/[&<>|*_\[\]`\\]/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const link = (id) => {
    assert.ok(current.has(id) && /^[a-z0-9.-]+$/.test(id));
    if (!ids.includes(id)) return '[`' + id + '`](' + ruleUrl(current.get(id)) + '/)';
    return '[`' + id + '`](#' + id.replaceAll('.', '') + ')';
  };
  const types = (e) => e.changes.map((t) => t[0].toUpperCase() + t.slice(1)).join(' · ');

  const source = (o) => (o.type === 'proposal' ? o.id : 'Maintenance');
  const originLink = (o, full = false) => {
    const title = source(o) + (full ? ' — ' + escape(o.title) : '');

    return '[' + title + '](' + (o.url ?? '#origins') + ')';
  };
  const lines = [
    previewHeader ??
      `---
title: Validation rule changelog
description: Rule changes from ${base} to ${version}.
slug: docs/rules/${version}/changelog
sidebar:
  label: Changelog
---

**${ids.length} rules** · **${events.length} events** · [Source manifest](${manifestUrl})

Compared with [${base}](/docs/rules/${base}/). Origin entries describe changes when introduced;
later entries may supersede earlier ones. Consult the current rule for its present behavior.`,
    '',
    `## Origins

| Introduced | Origin | Impact | Events |
|---|---|---|---:|`,
  ];
  for (const o of origins)
    lines.push(
      `| ${o.introducedOn} | **${source(o)}** · ${escape(o.title)} | ${escape(o.summary)} | ${o.events.length} |`,
    );
  for (const [state, name] of Object.entries(label)) {
    const rows = events
      .filter((e) => e.lifecycle === state)
      .sort((a, b) => a.rule.localeCompare(b.rule, 'en'));
    lines.push(
      '',
      `## ${name} (${new Set(rows.map((e) => e.rule)).size})`,
      '',
      '| Rule | Change | Origin | Type of changes |',
      '|---|---|---|---|',
    );
    for (const e of rows) lines.push(`| ${link(e.rule)} | ${name} | ${originLink(e.origin)} | ${types(e)} |`);
  }
  lines.push('', '## Changelog details');
  const histories = new Map();
  for (const id of ids) {
    const a = old.get(id),
      b = current.get(id);
    assert.ok(b, id);
    lines.push(
      '',
      '### ' + id,
      '',
      '*' + escape(b.title) + '*',
      '',
      '#### ' + version + (previewHeader ? ' draft' : ''),
    );
    if (ruleUrl) lines.push('', '[View rule](' + ruleUrl(b) + '/)');
    const start = lines.length;
    for (const e of events.filter((e) => e.rule === id)) {
      const o = e.origin;
      const card = [
        `**${label[e.lifecycle]}** · ${originLink(o, true)} · ${o.introducedOn}`,
        '',
        '**' + escape(e.summary) + '**',
      ];
      if (e.replacedBy) card.push('', 'Replaced by ' + e.replacedBy.map(link).join(' and ') + '.');
      for (const parent of events.filter((x) => x.replacedBy?.includes(id)))
        card.push('', 'Previously covered by ' + link(parent.rule) + '.');
      if (e.schema) {
        card.push(
          '',
          `| Schema location | ${base} | ${version}${previewHeader ? ' draft' : ''} |`,
          '|---|---|---|',
        );
        for (const path of e.schema) {
          assert.match(path, /^#\/[^`|\n]+$/);
          const get = (obj) =>
            decodeURIComponent(path.slice(2))
              .split('/')
              .reduce((x, k) => x?.[k.replaceAll('~1', '/').replaceAll('~0', '~')], obj) ?? {};
          const key = ['minItems', 'minProperties'].find((k) => get(before)[k] === 1 && !(k in get(after)));
          if (!key) {
            const describe = (obj) => (Object.keys(obj).length ? 'Defined' : 'Absent');
            card.push(
              '| `' + escape(path) + '` | ' + describe(get(before)) + ' | ' + describe(get(after)) + ' |',
            );
            continue;
          }
          card.push('| `' + path + '` | `' + key + ': 1` | Removed |');
        }
      }
      if (e.diagnostic) card.push('', '**Diagnostic impact** — ' + escape(e.diagnostic));
      if (e.compatibility) card.push('', '**Compatibility** — ' + escape(e.compatibility));
      card.push('', '**Type of changes** · ' + types(e));
      if (e.requirements)
        card.push(
          '',
          '**Requirements** · ' +
            e.requirements
              .map((x) => {
                assert.match(x, /^req-[a-z0-9-]+$/);
                return requirements?.has(x) ? '[`' + x + '`](' + requirements.get(x) + ')' : '`' + x + '`';
              })
              .join(' · '),
        );
      lines.push('', ...card.map((l) => (l ? '> ' + l : '>')), '', '---');
    }
    if (a) {
      const fields = Object.keys({ ...a, ...b }).filter((k) => !same(a[k], b[k]));
      if (fields.length)
        lines.push('', '**Catalog record changes** · ' + fields.map((k) => '`' + k + '`').join(', '));
      if (fields.includes('fixtures') && a.fixtures && b.fixtures) {
        const count = (x, y) => x.fixtures.filter((f) => !y.fixtures.some((g) => same(f, g))).length;
        lines.push('', `Fixture citations · +${count(b, a)} / −${count(a, b)}`);
      }
      const route = `docs/rules/${base}/${a.owner}/${id.slice(a.owner.length + 1).replaceAll('.', '-')}`;

      lines.push(
        '',
        '#### ' + base,
        '',
        `${base === '0.9.0' ? '**New** · First stable catalog publication. ' : ''}[View rule in ${base}](/${route}/)`,
      );
    }
    const url = '/docs/rules/' + version + '/changelog/';
    histories.set(
      id,
      [
        '## History',
        '',
        '### ' + version,
        ...(events.filter((e) => e.rule === id).length > 1
          ? ['', 'Later changes may supersede earlier entries.']
          : []),
        ...lines
          .slice(start)
          .map((line) => line.replaceAll('](#', '](' + url + '#').replace(/^#### /, '### ')),
        '',
        '[Full changelog](' + url + '#' + id.replaceAll('.', '') + ')',
        '',
      ].join('\n'),
    );
    lines.push('', '[Back to summary](#origins)');
  }
  return { markdown: lines.join('\n') + '\n', histories };
}
