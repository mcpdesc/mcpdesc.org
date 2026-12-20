---
title: "Check inline completion examples"
description: "Resource Template and Prompt completionExamples maps may be empty. Each value must be an inline Completion Example Object. Component references are not allowed. Names match ^[A-Za-"
slug: docs/rules/0.9.1-rc.2/mcpdesc/completion-example-members
sidebar:
  label: "mcpdesc.completion-example.members"
---

Resource Template and Prompt completionExamples maps may be empty. Each value must be an inline Completion Example Object. Component references are not allowed. Names match ^[A-Za-z0-9._-]+$. Each example object has its required members and only its defined properties.


## Requirement

Completion examples have valid names, required members and closed argument and context objects.

## Details

**Rule ID:** `mcpdesc.completion-example.members`<br>
**Owner:** mcpdesc<br>
**Surface:** Resource Template and Prompt completion examples<br>
**Kind:** structural<br>
**Requirement level:** must<br>
**Protocol versions:** independent of the MCP protocol version<br>
**Document schema locations:** `#/$defs/completionExamples`, `#/$defs/completionExample`, `#/$defs/completionArgument`, `#/$defs/completionContext`<br>
**Status:** internal · **Enforcement:** internal


## History

### 0.9.1-rc.2

> **New** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Validate completion examples separately and accept empty maps on Resource Templates and Prompts.**
>
> Previously covered by [`mcpdesc.example.members`](/docs/rules/0.9.1-rc.2/changelog/#mcpdescexamplemembers).
>
> | Schema location | 0.9.0 | 0.9.1-rc.2 |
> |---|---|---|
> | `#/$defs/completionExamples` | `minProperties: 1` | Removed |
>
> **Compatibility** — Entries remain inline only.
>
> **Type of changes** · Split · Relaxation

---

[Full changelog](/docs/rules/0.9.1-rc.2/changelog/#mcpdesccompletion-examplemembers)


## Required by

- **MCP Description 0.9.1, Sections 3.3, 10.4.6 and 11.4**
  - 3. Document Structure: [req-primitive-attributes-empty-equivalent](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-primitive-attributes-empty-equivalent)
  - 10. Resources and Resource Templates: [req-template-completion-examples-map](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-template-completion-examples-map)
  - 10. Resources and Resource Templates: [req-template-completion-example-closed](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-template-completion-example-closed)
  - 10. Resources and Resource Templates: [req-template-completion-context-shape](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-template-completion-context-shape)
  - 11. Prompts: [req-prompt-completion-examples-map](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-completion-examples-map)
  - 11. Prompts: [req-prompt-completion-example-closed](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-completion-example-closed)
  - 11. Prompts: [req-prompt-completion-context-shape](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-completion-context-shape)




## Examples

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/resourceTemplates/0/completionExamples`

```json
{}
```

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/prompts/0/completionExamples`

```json
{}
```

### Invalid example

Source: [expected-invalid/malformed-completion-examples.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-invalid/malformed-completion-examples.json) · Selected: `/resourceTemplates/0/completionExamples/bad`

```json
{
  "argument": {
    "name": "issue"
  },
  "context": {},
  "result": {
    "completion": {
      "values": [
        12
      ]
    }
  },
  "$componentRef": "#/components/completionExamples/bad"
}
```

## Rule Source Code

[example.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rules/example.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
