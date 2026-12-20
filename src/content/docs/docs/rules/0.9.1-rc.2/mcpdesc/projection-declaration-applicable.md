---
title: "Select an applicable declaration for projection"
description: "Individual projection selects a Tool or Prompt by name, a Resource by uri or a Resource Template by uriTemplate. If the list is omitted or no declaration matches in the selected vi"
slug: docs/rules/0.9.1-rc.2/mcpdesc/projection-declaration-applicable
sidebar:
  label: "mcpdesc.projection.declaration-applicable"
---

Individual projection selects a Tool or Prompt by name, a Resource by uri or a Resource Template by uriTemplate. If the list is omitted or no declaration matches in the selected view, selection fails.


## Requirement

Individual projection requires a matching declaration of the requested type in the Effective Protocol View.

## Details

**Rule ID:** `mcpdesc.projection.declaration-applicable`<br>
**Owner:** mcpdesc<br>
**Surface:** Native projection<br>
**Kind:** mcpdesc-semantic<br>
**Requirement level:** must<br>
**Status:** delegated · **Enforcement:** external

## Protocol version applicability

| `2024-11-05` | `2025-03-26` | `2025-06-18` | `2025-11-25` | `2026-07-28` |
| --- | --- | --- | --- | --- |
| applies | applies | applies | applies | applies |
## History

### 0.9.1-rc.2

> **Updated** · [0038 — Primitive List Presence](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0038-primitive-list-presence.md) · 2026-12-07
>
> **Clarify selection by name, URI or URI template when projecting one declaration.**
>
> **Type of changes** · Editorial · Reference · Evidence
>
> **Requirements** · [`req-native-projection-declaration-applicable`](/docs/specification/0.9.1-rc.2/versioning/#req-native-projection-declaration-applicable)

---

**Catalog record changes** · `description`, `summary`, `specification`, `fixtures`

Fixture citations · +4 / −0

### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/projection-declaration-applicable/)

[Full changelog](/docs/rules/0.9.1-rc.2/changelog/#mcpdescprojectiondeclaration-applicable)


## Required by

- **MCP Description 0.9.1, Section 4.14.2**
  - 4. Versioning: [req-native-projection-declaration-applicable](https://mcpdesc.org/docs/specification/0.9.1-rc.2/versioning#req-native-projection-declaration-applicable)



## Notes

Implemented by @mcpdesc/core; this repository checks the fixtures with scripts/test-projection-fixtures.mjs.


## Examples

### Projection fails

Source: [projection-fixtures/tools-selection-omitted.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/projection-fixtures/tools-selection-omitted.json) · Selected: `/expectedError`

```json
"projection-declaration-not-applicable"
```

### Projection fails

Source: [projection-fixtures/resources-selection-omitted.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/projection-fixtures/resources-selection-omitted.json) · Selected: `/expectedError`

```json
"projection-declaration-not-applicable"
```

### Projection fails

Source: [projection-fixtures/resource-templates-selection-omitted.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/projection-fixtures/resource-templates-selection-omitted.json) · Selected: `/expectedError`

```json
"projection-declaration-not-applicable"
```

### Projection fails

Source: [projection-fixtures/prompts-selection-omitted.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/projection-fixtures/prompts-selection-omitted.json) · Selected: `/expectedError`

```json
"projection-declaration-not-applicable"
```

### Projection fails

Source: [projection-fixtures/tool-not-applicable-2024-11-05.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/projection-fixtures/tool-not-applicable-2024-11-05.json) · Selected: `/expectedError`

```json
"projection-declaration-not-applicable"
```

### Projection fails

Source: [projection-fixtures/resource-template-not-applicable-2025-03-26.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/projection-fixtures/resource-template-not-applicable-2025-03-26.json) · Selected: `/expectedError`

```json
"projection-declaration-not-applicable"
```

## Rule Source Code

[projection.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rules/projection.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
