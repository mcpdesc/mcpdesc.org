---
title: "Check primitive examples and their maps"
description: "Tool, Resource, Resource Template and Prompt examples maps may be empty. Each entry is an inline example or a reference to a reusable example of the matching type. Names match ^[A-"
slug: docs/rules/0.9.1-rc.2/mcpdesc/primitive-example-members
sidebar:
  label: "mcpdesc.primitive-example.members"
---

Tool, Resource, Resource Template and Prompt examples maps may be empty. Each entry is an inline example or a reference to a reusable example of the matching type. Names match ^[A-Za-z0-9._-]+$. Each example object has its required members and only its defined properties.


## Requirement

Primitive examples have valid names and conform to the entry shape for their primitive type.

## Details

**Rule ID:** `mcpdesc.primitive-example.members`<br>
**Owner:** mcpdesc<br>
**Surface:** Tool, Resource, Resource Template and Prompt examples<br>
**Kind:** structural<br>
**Requirement level:** must<br>
**Protocol versions:** independent of the MCP protocol version<br>
**Document schema locations:** `#/$defs/toolExamples`, `#/$defs/toolExample`, `#/$defs/resourceExamples`, `#/$defs/resourceExample`, `#/$defs/resourceTemplateExamples`, `#/$defs/resourceTemplateExample`, `#/$defs/promptExamples`, `#/$defs/promptExample`<br>
**Status:** internal · **Enforcement:** internal


## History

### 0.9.1-rc.2

> **New** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Validate local examples separately and accept empty maps on all four primitive types.**
>
> Previously covered by [`mcpdesc.example.members`](/docs/rules/0.9.1-rc.2/changelog/#mcpdescexamplemembers).
>
> | Schema location | 0.9.0 | 0.9.1-rc.2 |
> |---|---|---|
> | `#/$defs/toolExamples` | `minProperties: 1` | Removed |
> | `#/$defs/resourceExamples` | `minProperties: 1` | Removed |
> | `#/$defs/resourceTemplateExamples` | `minProperties: 1` | Removed |
> | `#/$defs/promptExamples` | `minProperties: 1` | Removed |
>
> **Compatibility** — Reusable component namespaces still require entries.
>
> **Type of changes** · Split · Relaxation

---

[Full changelog](/docs/rules/0.9.1-rc.2/changelog/#mcpdescprimitive-examplemembers)


## Required by

- **MCP Description 0.9.1, Sections 3.3, 9.3, 10.4 and 11.3**
  - 3. Document Structure: [req-primitive-attributes-empty-equivalent](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-primitive-attributes-empty-equivalent)
  - 9. Tools: [req-tool-example-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-tool-example-fields)
  - 10. Resources and Resource Templates: [req-resource-example-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-resource-example-fields)
  - 10. Resources and Resource Templates: [req-resource-template-example-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-resource-template-example-fields)
  - 11. Prompts: [req-prompt-example-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-example-fields)
  - 9. Tools: [req-tool-examples-map](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-tool-examples-map)
  - 9. Tools: [req-tool-example-closed](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-tool-example-closed)
  - 10. Resources and Resource Templates: [req-resource-examples-map](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-resource-examples-map)
  - 10. Resources and Resource Templates: [req-resource-example-closed](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-resource-example-closed)
  - 11. Prompts: [req-prompt-examples-map](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-examples-map)
  - 11. Prompts: [req-prompt-example-closed](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-example-closed)
  - 11. Prompts: [req-prompt-example-arguments-shape](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-example-arguments-shape)




## Examples

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/tools/0/examples`

```json
{}
```

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/resources/0/examples`

```json
{}
```

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/resourceTemplates/0/examples`

```json
{}
```

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/prompts/0/examples`

```json
{}
```

### Invalid example

Source: [expected-invalid/component-extension-boundaries.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-invalid/component-extension-boundaries.json) · Selected: `/components/toolExamples/x-map-extension`

```json
true
```

## Rule Source Code

[example.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rules/example.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
