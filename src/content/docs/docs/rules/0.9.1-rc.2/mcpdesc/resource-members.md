---
title: "Declare Resources and templates with their fields"
description: "A Resource has a uri and a name; a Resource Template has a uriTemplate and a name. Both accept only the properties of their Section 10 tables, each with its defined type. The tags "
slug: docs/rules/0.9.1-rc.2/mcpdesc/resource-members
sidebar:
  label: "mcpdesc.resource.members"
---

A Resource has a uri and a name; a Resource Template has a uriTemplate and a name. Both accept only the properties of their Section 10 tables, each with its defined type. The tags array may be empty. Tag names must be unique strings.


## Requirement

Resource and Resource Template Objects have their required fields, defined property types, and no unknown properties.

## Details

**Rule ID:** `mcpdesc.resource.members`<br>
**Owner:** mcpdesc<br>
**Surface:** Resource, ResourceTemplate<br>
**Kind:** structural<br>
**Requirement level:** must<br>
**Protocol versions:** independent of the MCP protocol version<br>
**Document schema locations:** `#/$defs/resource`, `#/$defs/resourceTemplate`<br>
**Status:** internal · **Enforcement:** internal


## History

### 0.9.1-rc.2

> **Updated** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Allow empty Resource and Resource Template tags and elicitations.**
>
> | Schema location | 0.9.0 | 0.9.1-rc.2 |
> |---|---|---|
> | `#/$defs/resource/properties/tags` | `minItems: 1` | Removed |
> | `#/$defs/resourceTemplate/properties/tags` | `minItems: 1` | Removed |
> | `#/$defs/resource/properties/elicitations` | `minItems: 1` | Removed |
> | `#/$defs/resourceTemplate/properties/elicitations` | `minItems: 1` | Removed |
>
> **Compatibility** — Under 0039, an empty elicitations array asserts that no applicable path uses MCP elicitation. Omission makes no assertion.
>
> **Type of changes** · Relaxation · Editorial · Reference · Evidence

---

**Catalog record changes** · `description`, `specification`, `fixtures`

Fixture citations · +2 / −0

### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/resource-members/)

[Full changelog](/docs/rules/0.9.1-rc.2/changelog/#mcpdescresourcemembers)


## Required by

- **MCP Description 0.9.1, Sections 3.3, 10.1.1, 10.2.1 and 13**
  - 3. Document Structure: [req-primitive-attributes-empty-equivalent](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-primitive-attributes-empty-equivalent)
  - 10. Resources and Resource Templates: [req-resource-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-resource-fields)
  - 10. Resources and Resource Templates: [req-resource-template-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/resources#req-resource-template-fields)
  - 13. Tags: [req-entity-tags-shape](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tags#req-entity-tags-shape)
  - 13. Tags: [req-entity-tags-unique](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tags#req-entity-tags-unique)




## Examples

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/resources/0/tags`

```json
[]
```

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: `/resourceTemplates/0/tags`

```json
[]
```

### Invalid example

Source: [expected-invalid/malformed-info-transport-tag-resource.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-invalid/malformed-info-transport-tag-resource.json) · Selected: `/resources/0`

```json
{
  "name": "readme",
  "mimeType": "text/markdown"
}
```

## Rule Source Code

[resource.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rules/resource.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
