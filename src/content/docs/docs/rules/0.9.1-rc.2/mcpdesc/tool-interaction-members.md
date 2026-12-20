---
title: "Shape Tool interaction examples and steps"
description: "The interactionExamples map may be empty. Each scenario requires input, at least one ordered step, and a result. Each step is an elicitation, sampling, or roots step with its reque"
slug: docs/rules/0.9.1-rc.2/mcpdesc/tool-interaction-members
sidebar:
  label: "mcpdesc.tool.interaction.members"
---

The interactionExamples map may be empty. Each scenario requires input, at least one ordered step, and a result. Each step is an elicitation, sampling, or roots step with its request and response, and accepts only its defined properties.


## Requirement

Interaction examples and steps have their required members, a known step type, and no unknown properties.

## Details

**Rule ID:** `mcpdesc.tool.interaction.members`<br>
**Owner:** mcpdesc<br>
**Surface:** Tool interaction example<br>
**Kind:** structural<br>
**Requirement level:** must<br>
**Protocol versions:** independent of the MCP protocol version<br>
**Document schema locations:** `#/$defs/toolInteractionExamples`, `#/$defs/toolInteractionExample`, `#/$defs/toolInteractionStep`, `#/$defs/toolInteractionElicitationStep`, `#/$defs/toolInteractionSamplingStep`, `#/$defs/toolInteractionRootsStep`<br>
**Status:** internal · **Enforcement:** internal


## History

### 0.9.1-rc.2

> **Updated** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Allow an empty Tool interactionExamples map.**
>
> | Schema location | 0.9.0 | 0.9.1-rc.2 |
> |---|---|---|
> | `#/$defs/toolInteractionExamples` | `minProperties: 1` | Removed |
>
> **Compatibility** — A declared scenario still requires at least one step.
>
> **Type of changes** · Relaxation · Editorial · Reference · Evidence

---

**Catalog record changes** · `description`, `specification`, `fixtures`

Fixture citations · +1 / −0

### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/tool-interaction-members/)

[Full changelog](/docs/rules/0.9.1-rc.2/changelog/#mcpdesctoolinteractionmembers)


## Required by

- **MCP Description 0.9.1, Sections 3.3 and 9.4**
  - 3. Document Structure: [req-primitive-attributes-empty-equivalent](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-primitive-attributes-empty-equivalent)
  - 9. Tools: [req-interaction-example-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-interaction-example-fields)
  - 9. Tools: [req-interaction-step-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-interaction-step-fields)
  - 9. Tools: [req-interaction-examples-map](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-interaction-examples-map)
  - 9. Tools: [req-interaction-step-closed](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-interaction-step-closed)




## Examples

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/tools/0/interactionExamples`

```json
{}
```

### Invalid example

Source: [expected-invalid/discriminated-union-members.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-invalid/discriminated-union-members.json) · Selected: `/tools/0/interactionExamples/invalid/steps/1`

```json
{
  "type": "roots",
  "request": {},
  "respose": {
    "roots": []
  }
}
```

### Invalid example

Source: [expected-invalid/malformed-tool-interaction-examples.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-invalid/malformed-tool-interaction-examples.json) · Selected: `/tools/0/interactionExamples/broken/description`

```json
"not allowed"
```

## Rule Source Code

[interaction.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rules/interaction.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
