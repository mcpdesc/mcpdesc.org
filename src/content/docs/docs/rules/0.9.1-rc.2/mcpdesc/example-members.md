---
title: "Shape named example maps and example objects"
description: "Retired after 0.9.1 RC1. The combined structural check is now split between mcpdesc.primitive-example.members for examples and mcpdesc.completion-example.members for completionExam"
slug: docs/rules/0.9.1-rc.2/mcpdesc/example-members
sidebar:
  label: "mcpdesc.example.members"
---

Retired after 0.9.1 RC1. The combined structural check is now split between mcpdesc.primitive-example.members for examples and mcpdesc.completion-example.members for completionExamples. Earlier catalogs retain their original diagnostic attribution.

:::caution[Retired rule]
This record is retired in this catalog and is excluded from active checks.
:::
## Requirement

Example maps and Tool, Resource, Resource Template, Prompt, and completion example objects have valid names, required members, and no unknown properties.

## Details

**Rule ID:** `mcpdesc.example.members`<br>
**Owner:** mcpdesc<br>
**Surface:** Tool, Resource, Resource Template, Prompt, and completion examples<br>
**Kind:** structural<br>
**Requirement level:** Not specified in the rule record<br>
**Status:** retired · **Enforcement:** internal


## History

### 0.9.1-rc.2

> **Retired** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Separate primitive example checks from completion example checks.**
>
> Replaced by [`mcpdesc.primitive-example.members`](/docs/rules/0.9.1-rc.2/changelog/#mcpdescprimitive-examplemembers) and [`mcpdesc.completion-example.members`](/docs/rules/0.9.1-rc.2/changelog/#mcpdesccompletion-examplemembers).
>
> **Diagnostic impact** — Both successors retain schema-validation. Update filters that match the old ID.
>
> **Type of changes** · Split · Editorial

---

**Catalog record changes** · `description`, `documentSchema`, `requirement`, `applicability`, `status`

### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/example-members/)

[Full changelog](/docs/rules/0.9.1-rc.2/changelog/#mcpdescexamplemembers)


## Required by

- **MCP Description 0.9.0, Sections 9.3, 10.4, and 11.3**
  - 9. Tools: [req-tool-example-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-tool-example-fields)
  - 10. Resources and Resource Templates: [req-resource-example-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-resource-example-fields)
  - 10. Resources and Resource Templates: [req-resource-template-example-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-resource-template-example-fields)
  - 11. Prompts: [req-prompt-example-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-example-fields)
  - 9. Tools: [req-tool-examples-map](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-tool-examples-map)
  - 9. Tools: [req-tool-example-closed](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-tool-example-closed)
  - 10. Resources and Resource Templates: [req-resource-examples-map](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-resource-examples-map)
  - 10. Resources and Resource Templates: [req-resource-example-closed](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-resource-example-closed)
  - 10. Resources and Resource Templates: [req-template-completion-examples-map](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-template-completion-examples-map)
  - 10. Resources and Resource Templates: [req-template-completion-example-closed](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-template-completion-example-closed)
  - 10. Resources and Resource Templates: [req-template-completion-context-shape](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-template-completion-context-shape)
  - 11. Prompts: [req-prompt-examples-map](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-examples-map)
  - 11. Prompts: [req-prompt-example-closed](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-example-closed)
  - 11. Prompts: [req-prompt-example-arguments-shape](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-example-arguments-shape)
  - 11. Prompts: [req-prompt-completion-examples-map](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-completion-examples-map)
  - 11. Prompts: [req-prompt-completion-example-closed](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-completion-example-closed)
  - 11. Prompts: [req-prompt-completion-context-shape](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-completion-context-shape)




## Examples

### Invalid example

Source: [expected-invalid/component-extension-boundaries.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-invalid/component-extension-boundaries.json) · Selected: `/components/toolExamples/x-map-extension`

```json
true
```

## Rule Source Code

[example.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rules/example.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
