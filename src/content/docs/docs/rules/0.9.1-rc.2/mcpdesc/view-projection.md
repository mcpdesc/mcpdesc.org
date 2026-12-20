---
title: "Project a document to one MCP protocol version"
description: "A single-version projection validates the source, keeps the declarations whose effective scope includes the protocol version, removes their scopes, and keeps everything else unchan"
slug: docs/rules/0.9.1-rc.2/mcpdesc/view-projection
sidebar:
  label: "mcpdesc.view.projection"
---

A single-version projection validates the source, keeps the declarations whose effective scope includes the protocol version, removes their scopes, and keeps everything else unchanged: security forms, examples, client requirements, tags, extensions, elicitation presence, and the components still referenced. An empty elicitation assertion is preserved; filtering all entries from a populated list omits the list.


## Requirement

An Effective Protocol View is a valid document for one protocol version that keeps the applicable declarations and preserves their content, security semantics, elicitation presence, and referenced components.

## Details

**Rule ID:** `mcpdesc.view.projection`<br>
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
> **Preserve explicit empty elicitation assertions and omit populated lists when protocol filtering removes every declaration.**
>
> **Compatibility** — The earlier 0.9.1 draft allowed omission or an empty array after filtering out the last entry. Implementations must now omit the field in this case.
>
> **Type of changes** · Behavior · Editorial · Reference · Evidence
>
> **Requirements** · [`req-view-projection-elicitations`](/docs/specification/0.9.1-rc.2/versioning/#req-view-projection-elicitations)

---

> **Updated** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Preserve already empty attributes and allow omission or emptiness after filtering the last entry.**
>
> **Compatibility** — Serialization fidelity is assessed separately by comparing input and output.
>
> **Type of changes** · Behavior · Reference · Evidence
>
> **Requirements** · [`req-view-projection`](/docs/specification/0.9.1-rc.2/versioning/#req-view-projection) · [`req-primitive-attributes-empty-equivalent`](/docs/specification/0.9.1-rc.2/document-structure/#req-primitive-attributes-empty-equivalent)

---

> **Updated** · [0038 — Primitive List Presence](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0038-primitive-list-presence.md) · 2026-12-07
>
> **Keep a present root list empty when filtering removes its last declaration.**
>
> **Type of changes** · Behavior · Evidence
>
> **Requirements** · [`req-view-projection`](/docs/specification/0.9.1-rc.2/versioning/#req-view-projection)

---

**Catalog record changes** · `description`, `summary`, `specification`, `fixtures`

Fixture citations · +3 / −0

### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/view-projection/)

[Full changelog](/docs/rules/0.9.1-rc.2/changelog/#mcpdescviewprojection)


## Required by

- **MCP Description 0.9.1, Section 4.12, and the view requirements of Sections 3 to 17**
  - 4. Versioning: [req-view-projection](https://mcpdesc.org/docs/specification/0.9.1-rc.2/versioning#req-view-projection)
  - 4. Versioning: [req-view-projection-elicitations](https://mcpdesc.org/docs/specification/0.9.1-rc.2/versioning#req-view-projection-elicitations)
  - 4. Versioning: [req-view-projection-transports](https://mcpdesc.org/docs/specification/0.9.1-rc.2/versioning#req-view-projection-transports)
  - 3. Document Structure: [req-primitive-attributes-empty-equivalent](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-primitive-attributes-empty-equivalent)
  - 3. Document Structure: [req-security-empties-preserved](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-security-empties-preserved)
  - 7. Security: [req-security-empty-distinction](https://mcpdesc.org/docs/specification/0.9.1-rc.2/security#req-security-empty-distinction)
  - 7. Security: [req-security-projection](https://mcpdesc.org/docs/specification/0.9.1-rc.2/security#req-security-projection)
  - 9. Tools: [req-tool-example-views-preserved](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-tool-example-views-preserved)
  - 9. Tools: [req-interaction-views-preserved](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-interaction-views-preserved)
  - 8. Capabilities: [req-client-requirements-views](https://mcpdesc.org/docs/specification/0.9.1-rc.2/capabilities#req-client-requirements-views)
  - 10. Resources and Resource Templates: [req-resource-example-views](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-resource-example-views)
  - 10. Resources and Resource Templates: [req-template-completion-views](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-template-completion-views)
  - 11. Prompts: [req-prompt-example-views](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-example-views)
  - 11. Prompts: [req-prompt-completion-views](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-completion-views)
  - 13. Tags: [req-tags-views](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tags#req-tags-views)
  - 14. Specification Extensions: [req-extension-views](https://mcpdesc.org/docs/specification/0.9.1-rc.2/specification-extensions#req-extension-views)
  - 17. Reusable Components and Local References: [req-component-pruning](https://mcpdesc.org/docs/specification/0.9.1-rc.2/components#req-component-pruning)



## Notes

Checked by the cases in view-fixtures/, which scripts/test-view-fixtures.mjs recomputes with the reference operations of scripts/mcpdesc-views.mjs. Implementations such as @mcpdesc/core must pass them.


## Examples

### View succeeds

Source: [view-fixtures/view-client-requirements-2026-07-28.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-client-requirements-2026-07-28.json) · Selected: `/expected`

```json
"expected/view-client-requirements-2026-07-28.json"
```

### View succeeds

Source: [view-fixtures/view-completion-examples-2026-07-28.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-completion-examples-2026-07-28.json) · Selected: `/expected`

```json
"expected/view-completion-examples-2026-07-28.json"
```

### View succeeds

Source: [view-fixtures/view-component-pruning-2026-07-28.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-component-pruning-2026-07-28.json) · Selected: `/expected`

```json
"expected/view-component-pruning-2026-07-28.json"
```

### View succeeds

Source: [view-fixtures/view-prompt-examples-2026-07-28.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-prompt-examples-2026-07-28.json) · Selected: `/expected`

```json
"expected/view-prompt-examples-2026-07-28.json"
```

### View succeeds

Source: [view-fixtures/view-protocol-scoped-primitives-2025-11-25.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-protocol-scoped-primitives-2025-11-25.json) · Selected: `/expected`

```json
"expected/view-protocol-scoped-primitives-2025-11-25.json"
```

### View succeeds

Source: [view-fixtures/view-protocol-scoped-primitives-2026-07-28.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-protocol-scoped-primitives-2026-07-28.json) · Selected: `/expected`

```json
"expected/view-protocol-scoped-primitives-2026-07-28.json"
```

### View succeeds

Source: [view-fixtures/view-primitive-lists-filtered-empty.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-primitive-lists-filtered-empty.json) · Selected: `/expected`

```json
"expected/primitive-lists-empty-2026.json"
```

### View succeeds

Source: [view-fixtures/view-resource-examples-2026-07-28.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-resource-examples-2026-07-28.json) · Selected: `/expected`

```json
"expected/view-resource-examples-2026-07-28.json"
```

### View succeeds

Source: [view-fixtures/view-security-forms-2025-11-25.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-security-forms-2025-11-25.json) · Selected: `/expected`

```json
"expected/view-security-forms-2025-11-25.json"
```

### View succeeds

Source: [view-fixtures/view-security-forms-2026-07-28.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-security-forms-2026-07-28.json) · Selected: `/expected`

```json
"expected/view-security-forms-2026-07-28.json"
```

### View succeeds

Source: [view-fixtures/view-specification-extensions-2025-11-25.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-specification-extensions-2025-11-25.json) · Selected: `/expected`

```json
"expected/view-specification-extensions-2025-11-25.json"
```

### View succeeds

Source: [view-fixtures/view-tool-interaction-examples-2025-11-25.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-tool-interaction-examples-2025-11-25.json) · Selected: `/expected`

```json
"expected/view-tool-interaction-examples-2025-11-25.json"
```

### View succeeds

Source: [view-fixtures/view-empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-empty-primitive-attributes.json) · Selected: `/expected`

```json
"expected/empty-primitive-attributes-view.json"
```

### View succeeds

Source: [view-fixtures/view-elicitations-filtered-empty.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-elicitations-filtered-empty.json) · Selected: `/expected`

```json
"expected/elicitations-filtered-empty-view.json"
```

### View fails

Source: [view-fixtures/view-protocol-version-not-declared.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-protocol-version-not-declared.json) · Selected: `/expectedFailure`

```json
"req-view-projection"
```

### View fails

Source: [view-fixtures/view-source-invalid.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/view-fixtures/view-source-invalid.json) · Selected: `/expectedFailure`

```json
"req-view-projection"
```

## Rule Source Code

[projection.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rules/projection.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
