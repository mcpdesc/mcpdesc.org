---
title: "Use MCP Icon objects for icons"
description: "Icons are optional presentation metadata. Info, primitive declarations and carried Resource Links may use empty icon arrays where supported. Each Icon requires a src URI. Optional "
slug: docs/rules/0.9.1-rc.2/mcp/icon-members
sidebar:
  label: "mcp.icon.members"
---

Icons are optional presentation metadata. Info, primitive declarations and carried Resource Links may use empty icon arrays where supported. Each Icon requires a src URI. Optional MCP fields are mimeType, sizes and theme. A supplied theme must be light or dark. Section 14.2 governs where specification extensions are allowed.


## Requirement

Icon arrays may be empty. Each entry must satisfy the Icon object constraints, including the required src URI.

## Details

**Rule ID:** `mcp.icon.members`<br>
**Owner:** mcp<br>
**Surface:** Icon<br>
**Kind:** structural<br>
**Requirement level:** must<br>
**Protocol versions:** independent of the MCP protocol version<br>
**Document schema locations:** `#/$defs/icons`, `#/$defs/icon`<br>
**Status:** internal · **Enforcement:** internal


## History

### 0.9.1-rc.2

> **Updated** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Allow empty icon arrays on Info, primitives and supported Resource Links.**
>
> | Schema location | 0.9.0 | 0.9.1-rc.2 |
> |---|---|---|
> | `#/$defs/icons` | `minItems: 1` | Removed |
>
> **Compatibility** — Preserve the presence of icons inside a carried Resource Link.
>
> **Type of changes** · Relaxation · Editorial · Reference · Evidence

---

**Catalog record changes** · `description`, `summary`, `specification`, `fixtures`

Fixture citations · +7 / −1

### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcp/icon-members/)

[Full changelog](/docs/rules/0.9.1-rc.2/changelog/#mcpiconmembers)


## Required by

- **MCP Description 0.9.1, Sections 3.3, 14.2, 15 and Appendix A**
  - 3. Document Structure: [req-primitive-attributes-empty-equivalent](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-primitive-attributes-empty-equivalent)
  - 3. Document Structure: [req-info-icons-stdio-args-empty-equivalent](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-info-icons-stdio-args-empty-equivalent)
  - Appendix A: Icon Object: [req-icon-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/appendices#req-icon-fields)
  - 15. Serialization: [req-serialization-value-formats](https://mcpdesc.org/docs/specification/0.9.1-rc.2/serialization#req-serialization-value-formats)

## Based on

- **Tier 1 — MCP schema.ts and normative specification text:** MCP 2025-11-25 and 2026-07-28 schema.ts, interface Icon
  - [validation/mcp-schemas/2025-11-25/schema.ts#L464-L501](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/dae694f61a31f7a3ec2af3aff709e11f70f61e48/schema/2025-11-25/schema.ts#L464-L501)
  - [validation/mcp-schemas/2026-07-28/schema.ts#L890-L927](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/dae694f61a31f7a3ec2af3aff709e11f70f61e48/schema/2026-07-28/schema.ts#L890-L927)



## Examples

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/info/icons`

```json
[]
```

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/tools/0/icons`

```json
[]
```

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/resources/0/icons`

```json
[]
```

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/resourceTemplates/0/icons`

```json
[]
```

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/prompts/0/icons`

```json
[]
```

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/tools/1/examples/resource-link/result/content/0/icons`

```json
[]
```

### Invalid example

Source: [expected-invalid/empty-ordinary-nested-collections.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-invalid/empty-ordinary-nested-collections.json) · Selected: `/info/icons/0`

```json
{}
```

## Rule Source Code

[annotations.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rules/annotations.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
