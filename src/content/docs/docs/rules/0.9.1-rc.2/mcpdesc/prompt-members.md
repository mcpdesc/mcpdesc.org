---
title: "Declare Prompts and arguments with their fields"
description: "A Prompt has a name, and each argument has a name. Both accept only the properties of their Section 11 tables, each with its defined type. The tags array may be empty. Tag names mu"
slug: docs/rules/0.9.1-rc.2/mcpdesc/prompt-members
sidebar:
  label: "mcpdesc.prompt.members"
---

A Prompt has a name, and each argument has a name. Both accept only the properties of their Section 11 tables, each with its defined type. The tags array may be empty. Tag names must be unique strings. Omitted and empty arguments arrays both declare no arguments.


## Requirement

Prompt and Prompt Argument Objects have their required fields, defined property types, and no unknown properties.

## Details

**Rule ID:** `mcpdesc.prompt.members`<br>
**Owner:** mcpdesc<br>
**Surface:** Prompt, PromptArgument<br>
**Kind:** structural<br>
**Requirement level:** must<br>
**Protocol versions:** independent of the MCP protocol version<br>
**Document schema locations:** `#/$defs/prompt`, `#/$defs/promptArgument`<br>
**Status:** internal · **Enforcement:** internal


## History

### 0.9.1-rc.2

> **Updated** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Allow empty Prompt tags, arguments, and elicitations. Check that elicitations remains an array.**
>
> | Schema location | 0.9.0 | 0.9.1-rc.2 |
> |---|---|---|
> | `#/$defs/prompt/properties/tags` | `minItems: 1` | Removed |
> | `#/$defs/prompt/properties/arguments` | `minItems: 1` | Removed |
> | `#/$defs/prompt/properties/elicitations` | `minItems: 1` | Removed |
>
> **Compatibility** — Under 0039, an empty elicitations array asserts that no applicable path uses MCP elicitation. Omission makes no assertion.
>
> **Type of changes** · Relaxation · Editorial · Reference · Evidence

---

**Catalog record changes** · `description`, `specification`, `fixtures`

Fixture citations · +4 / −1

### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/prompt-members/)

[Full changelog](/docs/rules/0.9.1-rc.2/changelog/#mcpdescpromptmembers)


## Required by

- **MCP Description 0.9.1, Sections 3.3, 11.1, 11.2 and 13**
  - 3. Document Structure: [req-primitive-attributes-empty-equivalent](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-primitive-attributes-empty-equivalent)
  - 11. Prompts: [req-prompt-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-fields)
  - 11. Prompts: [req-prompt-argument-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/prompts#req-prompt-argument-fields)
  - 13. Tags: [req-entity-tags-shape](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tags#req-entity-tags-shape)
  - 13. Tags: [req-entity-tags-unique](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tags#req-entity-tags-unique)




## Examples

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/prompts/0/tags`

```json
[]
```

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/prompts/0/arguments`

```json
[]
```

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/prompts/0/elicitations`

```json
[]
```

### Invalid example

Source: [expected-invalid/prompt-elicitations-not-array.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-invalid/prompt-elicitations-not-array.json) · Selected: `/prompts/0/elicitations`

```json
false
```

## Rule Source Code

[prompt.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rules/prompt.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
