---
title: "Merge protocol views without guessing"
description: "A merge validates every input, preserves primitive-list presence, requires equivalent views for a shared protocol version and equal unscoped metadata, collapses equivalent declarat"
slug: docs/rules/0.9.1-rc.2/mcpdesc/view-merge
sidebar:
  label: "mcpdesc.view.merge"
---

A merge validates every input, preserves primitive-list presence, requires equivalent views for a shared protocol version and equal unscoped metadata, collapses equivalent declarations, keeps differing ones as disjoint variants, renames colliding components, preserves the difference between omitted and empty elicitation lists, and fails rather than guess when inputs conflict.


## Requirement

A merge result is valid, preserves every input protocol-version view, and fails on any conflict it cannot represent faithfully, including elicitation-list presence conflicts.

## Details

**Rule ID:** `mcpdesc.view.merge`<br>
**Owner:** mcpdesc<br>
**Surface:** Effective Protocol View<br>
**Kind:** mcpdesc-semantic<br>
**Requirement level:** must<br>
**Protocol versions:** independent of the MCP protocol version<br>
**Status:** delegated · **Enforcement:** external


## History

### 0.9.1-rc.2

Later changes may supersede earlier entries.

> **Updated** · [0039 — Elicitation List Presence](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0039-elicitation-list-presence.md) · 2026-12-19
>
> **Keep omitted, empty, and populated elicitation states distinct; conflict on incompatible same-version views and preserve disjoint variants.**
>
> **Compatibility** — Unlike the earlier 0.9.1 draft, merge rejects same-version views that differ only in omitted versus empty elicitations.
>
> **Type of changes** · Behavior · Editorial · Reference · Evidence
>
> **Requirements** · [`req-merge-elicitations`](/docs/specification/0.9.1-rc.2/versioning/#req-merge-elicitations)

---

> **Updated** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Treat omitted and empty declaration attributes as equivalent when merging.**
>
> **Compatibility** — This includes Info icons and stdio args. Carried MCP values keep their own field presence.
>
> **Type of changes** · Behavior · Evidence
>
> **Requirements** · [`req-merge-collections`](/docs/specification/0.9.1-rc.2/versioning/#req-merge-collections)

---

> **Updated** · [0038 — Primitive List Presence](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0038-primitive-list-presence.md) · 2026-12-07
>
> **Preserve root list presence for each protocol version.**
>
> **Diagnostic impact** — Report a conflict when omitted and present lists cannot both be preserved.
>
> **Type of changes** · Behavior · Editorial · Reference · Evidence
>
> **Requirements** · [`req-merge-primitive-presence`](/docs/specification/0.9.1-rc.2/versioning/#req-merge-primitive-presence)

---

**Catalog record changes** · `description`, `summary`, `specification`, `fixtures`

Fixture citations · +10 / −0

### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/view-merge/)

[Full changelog](/docs/rules/0.9.1-rc.2/changelog/#mcpdescviewmerge)


## Required by

- **MCP Description 0.9.1, Section 4.13, and the merge requirements of Sections 13, 14, and 17**
  - 4. Versioning: [req-merge-inputs](https://mcpdesc.org/docs/specification/0.9.1-rc.2/versioning#req-merge-inputs)
  - 4. Versioning: [req-merge-algorithm](https://mcpdesc.org/docs/specification/0.9.1-rc.2/versioning#req-merge-algorithm)
  - 4. Versioning: [req-merge-equivalence](https://mcpdesc.org/docs/specification/0.9.1-rc.2/versioning#req-merge-equivalence)
  - 4. Versioning: [req-merge-elicitations](https://mcpdesc.org/docs/specification/0.9.1-rc.2/versioning#req-merge-elicitations)
  - 4. Versioning: [req-merge-security](https://mcpdesc.org/docs/specification/0.9.1-rc.2/versioning#req-merge-security)
  - 4. Versioning: [req-merge-collections](https://mcpdesc.org/docs/specification/0.9.1-rc.2/versioning#req-merge-collections)
  - 4. Versioning: [req-merge-primitive-presence](https://mcpdesc.org/docs/specification/0.9.1-rc.2/versioning#req-merge-primitive-presence)
  - 13. Tags: [req-tags-merge](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tags#req-tags-merge)
  - 14. Specification Extensions: [req-extension-merge](https://mcpdesc.org/docs/specification/0.9.1-rc.2/specification-extensions#req-extension-merge)
  - 17. Reusable Components and Local References: [req-component-merge](https://mcpdesc.org/docs/specification/0.9.1-rc.2/components#req-component-merge)
  - 17. Reusable Components and Local References: [req-component-merge-extensions](https://mcpdesc.org/docs/specification/0.9.1-rc.2/components#req-component-merge-extensions)



## Notes

Checked by the cases in view-fixtures/; scripts/test-view-fixtures.mjs also checks the round-trip invariant of Section 4.13 for every merge result.


## Examples

### Merge succeeds

Source: [view-fixtures/merge-component-name-collision.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-component-name-collision.json) · Selected: `/expected`

```json
"expected/merge-component-name-collision.json"
```

### Merge succeeds

Source: [view-fixtures/merge-object-extensions-variants.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-object-extensions-variants.json) · Selected: `/expected`

```json
"expected/merge-object-extensions-variants.json"
```

### Merge succeeds

Source: [view-fixtures/merge-protocol-scoped-primitives.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-protocol-scoped-primitives.json) · Selected: `/expected`

```json
"expected/merge-protocol-scoped-primitives.json"
```

### Merge succeeds

Source: [view-fixtures/merge-security-forms.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-security-forms.json) · Selected: `/expected`

```json
"expected/merge-security-forms.json"
```

### Merge succeeds

Source: [view-fixtures/merge-tools-both-omitted.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-tools-both-omitted.json) · Selected: `/expected`

```json
"expected/tools-omitted.json"
```

### Merge succeeds

Source: [view-fixtures/merge-tools-both-empty.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-tools-both-empty.json) · Selected: `/expected`

```json
"expected/tools-empty.json"
```

### Merge succeeds

Source: [view-fixtures/merge-tools-empty-populated.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-tools-empty-populated.json) · Selected: `/expected`

```json
"expected/tools-scoped.json"
```

### Merge succeeds

Source: [view-fixtures/merge-elicitations-disjoint-variants.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-elicitations-disjoint-variants.json) · Selected: `/expected`

```json
"expected/elicitations-disjoint-variants-merged.json"
```

### Merge succeeds

Source: [view-fixtures/merge-empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-empty-primitive-attributes.json) · Selected: `/expected`

```json
"expected/empty-primitive-attributes-merged.json"
```

### Merge fails

Source: [view-fixtures/merge-component-extension-conflict.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-component-extension-conflict.json) · Selected: `/expectedFailure`

```json
"req-component-merge-extensions"
```

### Merge fails

Source: [view-fixtures/merge-invalid-input.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-invalid-input.json) · Selected: `/expectedFailure`

```json
"req-merge-inputs"
```

### Merge fails

Source: [view-fixtures/merge-object-extension-conflict.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-object-extension-conflict.json) · Selected: `/expectedFailure`

```json
"req-extension-merge"
```

### Merge fails

Source: [view-fixtures/merge-primitive-list-presence-conflict.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-primitive-list-presence-conflict.json) · Selected: `/expectedFailure`

```json
"req-merge-primitive-presence"
```

### Merge fails

Source: [view-fixtures/merge-same-protocol-version-conflict.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-same-protocol-version-conflict.json) · Selected: `/expectedFailure`

```json
"req-merge-equivalence"
```

### Merge fails

Source: [view-fixtures/merge-tag-catalog-conflict.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-tag-catalog-conflict.json) · Selected: `/expectedFailure`

```json
"req-tags-merge"
```

### Merge fails

Source: [view-fixtures/merge-tools-omitted-populated.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-tools-omitted-populated.json) · Selected: `/expectedFailure`

```json
"req-merge-primitive-presence"
```

### Merge fails

Source: [view-fixtures/merge-tools-same-version-empty-populated.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-tools-same-version-empty-populated.json) · Selected: `/expectedFailure`

```json
"req-merge-equivalence"
```

### Merge fails

Source: [view-fixtures/merge-tools-same-version-variants.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-tools-same-version-variants.json) · Selected: `/expectedFailure`

```json
"req-merge-equivalence"
```

### Merge fails

Source: [view-fixtures/merge-elicitations-same-version-conflict.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-elicitations-same-version-conflict.json) · Selected: `/expectedFailure`

```json
"req-merge-elicitations"
```

### Merge fails

Source: [view-fixtures/merge-unscoped-conflict.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/merge-unscoped-conflict.json) · Selected: `/expectedFailure`

```json
"req-merge-equivalence"
```

## Rule Source Code

[projection.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rules/projection.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
