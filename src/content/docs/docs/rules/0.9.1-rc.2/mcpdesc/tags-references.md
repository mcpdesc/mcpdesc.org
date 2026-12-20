---
title: "Reference unique declared tags"
description: "When the document declares a tag catalog, primitive tag references must name entries in it. Root tag names and repeated primitive references are checked for duplicates. Fix the nam"
slug: docs/rules/0.9.1-rc.2/mcpdesc/tags-references
sidebar:
  label: "mcpdesc.tags.references"
---

When the document declares a tag catalog, primitive tag references must name entries in it. Root tag names and repeated primitive references are checked for duplicates. Fix the name or catalog entry instead of relying on an undeclared alias.


## Requirement

Root tag names are unique, and primitives reference only declared tags.

## Details

**Rule ID:** `mcpdesc.tags.references`<br>
**Owner:** mcpdesc<br>
**Surface:** Tag<br>
**Kind:** mcpdesc-semantic<br>
**Requirement level:** must<br>
**Protocol versions:** independent of the MCP protocol version<br>
**Status:** internal · **Enforcement:** internal


## History

### 0.9.1-rc.2

> **Updated** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Update the specification version cited for tag references.**
>
> **Type of changes** · Reference

---

**Catalog record changes** · `specification`

### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/tags-references/)

[Full changelog](/docs/rules/0.9.1-rc.2/changelog/#mcpdesctagsreferences)


## Required by

- **MCP Description 0.9.1 Draft 1, Sections 13.2 and 13.3**
  - 13. Tags: [req-tags-unique](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tags#req-tags-unique)
  - 13. Tags: [req-tags-references](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tags#req-tags-references)
  - 9. Tools: [req-tool-tags-references](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-tool-tags-references)
  - 10. Resources and Resource Templates: [req-resource-tags-references](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-resource-tags-references)
  - 10. Resources and Resource Templates: [req-resource-template-tags-references](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-resource-template-tags-references)
  - 11. Prompts: [req-prompt-tags-references](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-tags-references)




## Examples

### Invalid example

Source: [expected-invalid/duplicate-root-tag.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-invalid/duplicate-root-tag.json) · Selected: `/tags/1`

```json
{
  "name": "reporting"
}
```

### Invalid example

Source: [expected-invalid/duplicate-tag-reference.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-invalid/duplicate-tag-reference.json) · Selected: `/tools/0/tags`

```json
[
  "unknown"
]
```

## Rule Source Code

[document.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rules/document.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
