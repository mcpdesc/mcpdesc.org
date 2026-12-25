---
title: "Declare Tools with their defined fields"
description: "A Tool has a non-empty name and an inputSchema, and accepts only the properties of the Section 9.1 table, each with its defined type. The execution object accepts only taskSupport."
slug: docs/rules/0.9.1/mcpdesc/tool-members
sidebar:
  label: "mcpdesc.tool.members"
---

A Tool has a non-empty name and an inputSchema, and accepts only the properties of the Section 9.1 table, each with its defined type. The execution object accepts only taskSupport. The tags array may be empty. Tag names must be unique strings.


## Requirement

A Tool Object has its required fields, defined property types, and no unknown properties; so does its Execution Object.

## Details

**Rule ID:** `mcpdesc.tool.members`<br>
**Owner:** mcpdesc<br>
**Surface:** Tool, Execution<br>
**Kind:** structural<br>
**Requirement level:** must<br>
**Protocol versions:** independent of the MCP protocol version<br>
**Document schema locations:** `#/$defs/tool`, `#/$defs/execution`<br>
**Status:** internal · **Enforcement:** internal


## History

### 0.9.1

> **Updated** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1/spec/0.9.1/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Allow empty Tool tags and elicitations.**
>
> | Schema location | 0.9.0 | 0.9.1 |
> |---|---|---|
> | `#/$defs/tool/properties/tags` | `minItems: 1` | Removed |
> | `#/$defs/tool/properties/elicitations` | `minItems: 1` | Removed |
>
> **Compatibility** — Under 0039, an empty elicitations array asserts that no applicable path uses MCP elicitation. Omission makes no assertion.
>
> **Type of changes** · Relaxation · Editorial · Reference · Evidence

---

**Catalog record changes** · `description`, `specification`, `fixtures`

Fixture citations · +1 / −1

### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/tool-members/)

[Full changelog](/docs/rules/0.9.1/changelog/#mcpdesctoolmembers)


## Required by

- **MCP Description 0.9.1, Sections 3.3, 9.1, 9.7, 12 and 13**
  - 3. Document Structure: [req-primitive-attributes-empty-equivalent](https://mcpdesc.org/docs/specification/0.9.1/document-structure#req-primitive-attributes-empty-equivalent)
  - 9. Tools: [req-tool-fields](https://mcpdesc.org/docs/specification/0.9.1/tools#req-tool-fields)
  - 9. Tools: [req-tool-input-schema-required](https://mcpdesc.org/docs/specification/0.9.1/tools#req-tool-input-schema-required)
  - 9. Tools: [req-execution-fields](https://mcpdesc.org/docs/specification/0.9.1/tools#req-execution-fields)
  - 12. Elicitation Declarations: [req-elicitations-entries](https://mcpdesc.org/docs/specification/0.9.1/elicitation#req-elicitations-entries)
  - 13. Tags: [req-entity-tags-shape](https://mcpdesc.org/docs/specification/0.9.1/tags#req-entity-tags-shape)
  - 13. Tags: [req-entity-tags-unique](https://mcpdesc.org/docs/specification/0.9.1/tags#req-entity-tags-unique)




## Examples

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1/spec/0.9.1/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/tools/0/tags`

```json
[]
```

### Invalid example

Source: [expected-invalid/missing-tool-input-schema.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1/spec/0.9.1/fixtures/expected-invalid/missing-tool-input-schema.json) · Selected: `/tools/0`

```json
{
  "name": "missing_schema"
}
```

## Rule Source Code

[tool.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1/spec/0.9.1/validation/rules/tool.yaml) at immutable tag [`v0.9.1`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1/spec/0.9.1).
