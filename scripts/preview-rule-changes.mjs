// Branch-only preview. Read a fixed Git tree, never the active specification worktree.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { isDeepStrictEqual as same } from 'node:util';
import { parse } from 'yaml';

const args = process.argv.slice(2).filter(arg => arg !== '--check');
const repo = args[0] ?? '../mcpdesc-specification';
const revision = args[1] ?? '19f4f798f5e7662cfff47b7312afcada4b5d27a8';
assert.match(revision, /^[a-f0-9]{40}$/);
const git = (...args) => execFileSync('git', ['-C',repo,...args], {encoding:'utf8'});
const read = file => git('show', revision + ':' + file);
const draft = 'spec/draft';
const dir = draft + '/validation/rule-changes/';
const manifest = parse(read(dir + 'manifest.yaml'));
const base = manifest.baseline.snapshot;
const version = JSON.parse(read('specification-status.json')).draft.version;
assert.equal(base, '0.9.0');
assert.equal(version, '0.9.1');
const catalog = folder => new Map(git('ls-tree','-r','--name-only',revision, folder + '/validation/rules')
  .trim().split('\n').flatMap(file => parse(read(file)).rules.map(rule => [rule.id,rule])));
const old = catalog('spec/' + base), current = catalog(draft);
const schema = v => JSON.parse(read('schemas/mcp-description/' + v + '.json'));
const before = schema(base), after = schema(version);
const origins = [...manifest.origins].reverse().map(o => {
  assert.match(o.file, /^[a-z0-9-]+\.yaml$/);
  const group = parse(read(dir + o.file));
  assert.equal(group[o.type], o.id);
  return {...o, events:group.events};
});
const events = origins.flatMap(origin => origin.events.map(e => ({...e, origin})));
const ids = [...new Set(events.map(e => e.rule))].sort();
const label = {introduced:'New', retired:'Retired', modified:'Updated'};
const escape = s => s.replace(/\s+/g,' ').replace(/[&<>|*_\[\]`\\]/g,c => '&#'+c.charCodeAt(0)+';');
const link = id => {
  assert.ok(ids.includes(id) && /^[a-z0-9.-]+$/.test(id));
  return '[`'+id+'`](#'+id.replaceAll('.','')+')';
};
const types = e => e.changes.map(t => t[0].toUpperCase()+t.slice(1)).join(' · ');
const proposalPR = { '0037': 125, '0038': 127 };
const source = o => o.type === 'proposal' ? o.id : 'Maintenance';
const originLink = (o, full=false) => {
  const title = source(o) + (full ? ' — ' + escape(o.title) : '');
  const pr = proposalPR[o.id];
  return '[' + title + '](' + (pr ? 'https://github.com/mcpdesc/mcpdesc-specification/pull/' + pr : '#origins') + ')';
};
const lines = [`---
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

**${ids.length} rules** · **${events.length} events** · ${origins.length} origins · Source revision \`${revision.slice(0,7)}\`

## Origins

| Introduced | Origin | Impact | Events |
|---|---|---|---:|`];
for (const o of origins) lines.push(`| ${o.introducedOn} | **${source(o)}** · ${escape(o.title)} | ${escape(o.summary)} | ${o.events.length} |`);
for (const [state,name] of Object.entries(label)) {
  const rows = events.filter(e => e.lifecycle === state).sort((a,b)=>a.rule.localeCompare(b.rule,'en'));
  lines.push('',`## ${name} (${new Set(rows.map(e=>e.rule)).size})`,'','| Rule | Change | Origin | Type of changes |','|---|---|---|---|');
  for(const e of rows) lines.push(`| ${link(e.rule)} | ${name} | ${originLink(e.origin)} | ${types(e)} |`);
}
lines.push('', '## Changelog details');
for (const id of ids) {
  const a=old.get(id), b=current.get(id);
  assert.ok(b,id);
  lines.push('', '### '+id, '', '*'+escape(b.title)+'*', '', '#### '+version+' draft');
  for(const e of events.filter(e=>e.rule===id)) {
    const o=e.origin;
    const card = [`**${label[e.lifecycle]}** · ${originLink(o,true)} · ${o.introducedOn}`,'','**'+escape(e.summary)+'**'];
    if(e.replacedBy) card.push('', 'Replaced by '+e.replacedBy.map(link).join(' and ')+'.');
    for(const parent of events.filter(x=>x.replacedBy?.includes(id))) card.push('', 'Previously covered by '+link(parent.rule)+'.');
    if(e.schema) {
      card.push('',`| Schema location | ${base} | ${version} draft |`,'|---|---|---|');
      for(const path of e.schema) {
        const get = obj => path.slice(2).split('/').reduce((x,k)=>x[k],obj);
        const key = ['minItems','minProperties'].find(k => get(before)[k]===1 && !(k in get(after)));
        assert.ok(key,path);
        card.push('| `'+path+'` | `'+key+': 1` | Removed |');
      }
    }
    if(e.diagnostic) card.push('', '**Diagnostic impact** — '+escape(e.diagnostic));
    if(e.compatibility) card.push('', '**Compatibility** — '+escape(e.compatibility));
    card.push('', '**Type of changes** · '+types(e));
    if(e.requirements) card.push('', '**Requirements** · '+e.requirements.map(x=>'`'+x+'`').join(' · '));
    lines.push('',...card.map(l=>l?'> '+l:'>'),'','---');
  }
  if(a) {
    const fields = Object.keys({...a,...b}).filter(k=>!same(a[k],b[k]));
    lines.push('', '**Catalog record changes** · '+fields.map(k=>'`'+k+'`').join(', '));
    if(fields.includes('fixtures')) {
      const count=(x,y)=>x.fixtures.filter(f=>!y.fixtures.some(g=>same(f,g))).length;
      lines.push('',`Fixture citations · +${count(b,a)} / −${count(a,b)}`);
    }
    const route = `docs/rules/${base}/${a.owner}/${id.slice(a.owner.length+1).replaceAll('.','-')}`;
    assert.ok(fs.existsSync('src/content/docs/'+route+'.md'),route);
    lines.push('', '#### '+base,'',`**New** · First stable catalog publication. [View rule in ${base}](/${route}/)`);
  }
  lines.push('', '[Back to summary](#origins)');
}
const output = lines.join('\n')+'\n';
const path = 'src/content/docs/docs/rule-changes-preview.md';
if(process.argv.includes('--check')) assert.equal(fs.readFileSync(path,'utf8'),output);
else fs.writeFileSync(path,output);
console.log(`${ids.length} rules, ${events.length} events`);
