---
title: Validation rule changelog
description: Rule changes from 0.9.0 to 0.9.1-rc.2.
slug: docs/rules/0.9.1-rc.2/changelog
sidebar:
  label: Changelog
---

**21 rules** · **27 events** · [Source manifest](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rule-changes/manifest.yaml)

Compared with [0.9.0](/docs/rules/0.9.0/). Origin entries describe changes when introduced;
later entries may supersede earlier ones. Consult the current rule for its present behavior.

## Origins

| Introduced | Origin | Impact | Events |
|---|---|---|---:|
| 2026-12-19 | **0039** · Elicitation List Presence | Distinguish omitted, empty, and populated elicitation declarations; validate Tool-example conflicts and preserve the state in views and merges. | 3 |
| 2026-12-07 | **0037** · Empty Primitive Collection Attributes | Allow empty optional collections and clarify which attributes compare equal to omission. | 14 |
| 2026-12-07 | **0038** · Primitive List Presence | Distinguish omitted root lists from empty lists during validation, projection and merge. | 6 |
| 2026-12-06 | **Maintenance** · Initialize the 0.9.1 draft | Update four rule references to point to permanent proposal records after starting the draft from 0.9.0. | 4 |

## New (2)

| Rule | Change | Origin | Type of changes |
|---|---|---|---|
| [`mcpdesc.completion-example.members`](#mcpdesccompletion-examplemembers) | New | [0037](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) | Split · Relaxation |
| [`mcpdesc.primitive-example.members`](#mcpdescprimitive-examplemembers) | New | [0037](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) | Split · Relaxation |

## Retired (1)

| Rule | Change | Origin | Type of changes |
|---|---|---|---|
| [`mcpdesc.example.members`](#mcpdescexamplemembers) | Retired | [0037](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) | Split · Editorial |

## Updated (18)

| Rule | Change | Origin | Type of changes |
|---|---|---|---|
| [`mcp.cacheable-result.ttl-ms`](#mcpcacheable-resultttl-ms) | Updated | [Maintenance](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rule-changes/maintenance-draft-initialization.yaml) | Reference |
| [`mcp.icon.members`](#mcpiconmembers) | Updated | [0037](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) | Relaxation · Editorial · Reference · Evidence |
| [`mcp.interaction-message.members`](#mcpinteraction-messagemembers) | Updated | [0037](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) | Relaxation · Editorial · Reference · Evidence |
| [`mcp.resource.size`](#mcpresourcesize) | Updated | [Maintenance](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rule-changes/maintenance-draft-initialization.yaml) | Reference |
| [`mcp.tool.schema.native-shape`](#mcptoolschemanative-shape) | Updated | [Maintenance](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rule-changes/maintenance-draft-initialization.yaml) | Reference |
| [`mcpdesc.document.schema`](#mcpdescdocumentschema) | Updated | [0037](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) | Editorial · Reference · Evidence |
| [`mcpdesc.document.schema`](#mcpdescdocumentschema) | Updated | [0038](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0038-primitive-list-presence.md) | Relaxation |
| [`mcpdesc.legacy-protocol.validation-scope`](#mcpdesclegacy-protocolvalidation-scope) | Updated | [Maintenance](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rule-changes/maintenance-draft-initialization.yaml) | Reference |
| [`mcpdesc.projection.declaration-applicable`](#mcpdescprojectiondeclaration-applicable) | Updated | [0038](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0038-primitive-list-presence.md) | Editorial · Reference · Evidence |
| [`mcpdesc.projection.native-schema`](#mcpdescprojectionnative-schema) | Updated | [0037](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) | Evidence |
| [`mcpdesc.projection.native-schema`](#mcpdescprojectionnative-schema) | Updated | [0038](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0038-primitive-list-presence.md) | Editorial · Reference · Evidence |
| [`mcpdesc.projection.source-valid`](#mcpdescprojectionsource-valid) | Updated | [0038](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0038-primitive-list-presence.md) | Reference · Evidence |
| [`mcpdesc.prompt.members`](#mcpdescpromptmembers) | Updated | [0037](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) | Relaxation · Editorial · Reference · Evidence |
| [`mcpdesc.resource.members`](#mcpdescresourcemembers) | Updated | [0037](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) | Relaxation · Editorial · Reference · Evidence |
| [`mcpdesc.tags.references`](#mcpdesctagsreferences) | Updated | [0037](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) | Reference |
| [`mcpdesc.tool.interaction.elicitation-consistency`](#mcpdesctoolinteractionelicitation-consistency) | Updated | [0039](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0039-elicitation-list-presence.md) | Restriction · Behavior · Diagnostic · Editorial · Reference · Evidence |
| [`mcpdesc.tool.interaction.members`](#mcpdesctoolinteractionmembers) | Updated | [0037](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) | Relaxation · Editorial · Reference · Evidence |
| [`mcpdesc.tool.members`](#mcpdesctoolmembers) | Updated | [0037](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) | Relaxation · Editorial · Reference · Evidence |
| [`mcpdesc.view.merge`](#mcpdescviewmerge) | Updated | [0039](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0039-elicitation-list-presence.md) | Behavior · Editorial · Reference · Evidence |
| [`mcpdesc.view.merge`](#mcpdescviewmerge) | Updated | [0037](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) | Behavior · Evidence |
| [`mcpdesc.view.merge`](#mcpdescviewmerge) | Updated | [0038](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0038-primitive-list-presence.md) | Behavior · Editorial · Reference · Evidence |
| [`mcpdesc.view.projection`](#mcpdescviewprojection) | Updated | [0039](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0039-elicitation-list-presence.md) | Behavior · Editorial · Reference · Evidence |
| [`mcpdesc.view.projection`](#mcpdescviewprojection) | Updated | [0037](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) | Behavior · Reference · Evidence |
| [`mcpdesc.view.projection`](#mcpdescviewprojection) | Updated | [0038](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0038-primitive-list-presence.md) | Behavior · Evidence |

## Changelog details

### mcp.cacheable-result.ttl-ms

*Express cache lifetimes as non-negative integers*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcp/cacheable-result-ttl-ms/)

> **Updated** · [Maintenance — Initialize the 0.9.1 draft](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rule-changes/maintenance-draft-initialization.yaml) · 2026-12-06
>
> **Link to the permanent record of proposal 0029.**
>
> **Type of changes** · Reference

---

**Catalog record changes** · `specification`

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcp/cacheable-result-ttl-ms/)

[Back to summary](#origins)

### mcp.icon.members

*Use MCP Icon objects for icons*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcp/icon-members/)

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

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcp/icon-members/)

[Back to summary](#origins)

### mcp.interaction-message.members

*Use MCP shapes in interaction requests and responses*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcp/interaction-message-members/)

> **Updated** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Allow empty sampling tools and model preference hints where supported.**
>
> | Schema location | 0.9.0 | 0.9.1-rc.2 |
> |---|---|---|
> | `#/$defs/samplingCreateMessageRequest/properties/tools` | `minItems: 1` | Removed |
> | `#/$defs/samplingModelPreferences/properties/hints` | `minItems: 1` | Removed |
>
> **Compatibility** — An explicit tools array still triggers protocol and capability checks.
>
> **Type of changes** · Relaxation · Editorial · Reference · Evidence

---

**Catalog record changes** · `description`, `specification`, `fixtures`

Fixture citations · +2 / −0

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcp/interaction-message-members/)

[Back to summary](#origins)

### mcp.resource.size

*Express resource sizes as integers*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcp/resource-size/)

> **Updated** · [Maintenance — Initialize the 0.9.1 draft](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rule-changes/maintenance-draft-initialization.yaml) · 2026-12-06
>
> **Link to the permanent record of proposal 0029.**
>
> **Type of changes** · Reference

---

**Catalog record changes** · `specification`

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcp/resource-size/)

[Back to summary](#origins)

### mcp.tool.schema.native-shape

*Report Tool schemas that MCP Tool types reject*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcp/tool-schema-native-shape/)

> **Updated** · [Maintenance — Initialize the 0.9.1 draft](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rule-changes/maintenance-draft-initialization.yaml) · 2026-12-06
>
> **Link to the permanent record of proposal 0032.**
>
> **Type of changes** · Reference

---

**Catalog record changes** · `specification`

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcp/tool-schema-native-shape/)

[Back to summary](#origins)

### mcpdesc.completion-example.members

*Check inline completion examples*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/completion-example-members/)

> **New** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Validate completion examples separately and accept empty maps on Resource Templates and Prompts.**
>
> Previously covered by [`mcpdesc.example.members`](#mcpdescexamplemembers).
>
> | Schema location | 0.9.0 | 0.9.1-rc.2 |
> |---|---|---|
> | `#/$defs/completionExamples` | `minProperties: 1` | Removed |
>
> **Compatibility** — Entries remain inline only.
>
> **Type of changes** · Split · Relaxation

---

[Back to summary](#origins)

### mcpdesc.document.schema

*Match the MCP Description document schema*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/document-schema/)

> **Updated** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Clarify field-specific collection constraints and the boundary of root diagnostics.**
>
> **Type of changes** · Editorial · Reference · Evidence
>
> **Requirements** · [`req-primitive-attributes-empty-equivalent`](/docs/specification/0.9.1-rc.2/document-structure/#req-primitive-attributes-empty-equivalent) · [`req-info-icons-stdio-args-empty-equivalent`](/docs/specification/0.9.1-rc.2/document-structure/#req-info-icons-stdio-args-empty-equivalent)

---

> **Updated** · [0038 — Primitive List Presence](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0038-primitive-list-presence.md) · 2026-12-07
>
> **Allow empty root lists for Tools, Resources, Resource Templates and Prompts.**
>
> | Schema location | 0.9.0 | 0.9.1-rc.2 |
> |---|---|---|
> | `#/properties/tools` | `minItems: 1` | Removed |
> | `#/properties/resources` | `minItems: 1` | Removed |
> | `#/properties/resourceTemplates` | `minItems: 1` | Removed |
> | `#/properties/prompts` | `minItems: 1` | Removed |
>
> **Diagnostic impact** — Empty lists no longer trigger schema-validation.
>
> **Type of changes** · Relaxation
>
> **Requirements** · [`req-root-fields`](/docs/specification/0.9.1-rc.2/document-structure/#req-root-fields) · [`req-primitive-list-completeness`](/docs/specification/0.9.1-rc.2/document-structure/#req-primitive-list-completeness)

---

**Catalog record changes** · `description`, `specification`, `fixtures`

Fixture citations · +1 / −0

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/document-schema/)

[Back to summary](#origins)

### mcpdesc.example.members

*Shape named example maps and example objects*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/example-members/)

> **Retired** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Separate primitive example checks from completion example checks.**
>
> Replaced by [`mcpdesc.primitive-example.members`](#mcpdescprimitive-examplemembers) and [`mcpdesc.completion-example.members`](#mcpdesccompletion-examplemembers).
>
> **Diagnostic impact** — Both successors retain schema-validation. Update filters that match the old ID.
>
> **Type of changes** · Split · Editorial

---

**Catalog record changes** · `description`, `documentSchema`, `requirement`, `applicability`, `status`

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/example-members/)

[Back to summary](#origins)

### mcpdesc.legacy-protocol.validation-scope

*Limited validation for early MCP protocol versions*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/legacy-protocol-validation-scope/)

> **Updated** · [Maintenance — Initialize the 0.9.1 draft](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rule-changes/maintenance-draft-initialization.yaml) · 2026-12-06
>
> **Link to the permanent record of proposal 0024.**
>
> **Type of changes** · Reference

---

**Catalog record changes** · `specification`

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/legacy-protocol-validation-scope/)

[Back to summary](#origins)

### mcpdesc.primitive-example.members

*Check primitive examples and their maps*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/primitive-example-members/)

> **New** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Validate local examples separately and accept empty maps on all four primitive types.**
>
> Previously covered by [`mcpdesc.example.members`](#mcpdescexamplemembers).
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

[Back to summary](#origins)

### mcpdesc.projection.declaration-applicable

*Select an applicable declaration for projection*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/projection-declaration-applicable/)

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

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/projection-declaration-applicable/)

[Back to summary](#origins)

### mcpdesc.projection.native-schema

*Preserve MCP values when projecting declarations*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/projection-native-schema/)

> **Updated** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Cover empty Prompt arguments and primitive icons in native projection fixtures.**
>
> **Type of changes** · Evidence

---

> **Updated** · [0038 — Primitive List Presence](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0038-primitive-list-presence.md) · 2026-12-07
>
> **Clarify that omitted, empty and fully filtered lists project to an empty array.**
>
> **Compatibility** — Omission keeps the 0.9.0 result. Inspect the source to distinguish it from explicit emptiness.
>
> **Type of changes** · Editorial · Reference · Evidence
>
> **Requirements** · [`req-native-projection-list-empty`](/docs/specification/0.9.1-rc.2/versioning/#req-native-projection-list-empty)

---

**Catalog record changes** · `description`, `summary`, `specification`, `fixtures`

Fixture citations · +25 / −0

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/projection-native-schema/)

[Back to summary](#origins)

### mcpdesc.projection.source-valid

*Project a valid source and declared protocol version*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/projection-source-valid/)

> **Updated** · [0038 — Primitive List Presence](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0038-primitive-list-presence.md) · 2026-12-07
>
> **Cite the revised projection checks and add invalid-source and undeclared-version cases.**
>
> **Type of changes** · Reference · Evidence

---

**Catalog record changes** · `specification`, `fixtures`

Fixture citations · +2 / −0

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/projection-source-valid/)

[Back to summary](#origins)

### mcpdesc.prompt.members

*Declare Prompts and arguments with their fields*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/prompt-members/)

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

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/prompt-members/)

[Back to summary](#origins)

### mcpdesc.resource.members

*Declare Resources and templates with their fields*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/resource-members/)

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

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/resource-members/)

[Back to summary](#origins)

### mcpdesc.tags.references

*Reference unique declared tags*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/tags-references/)

> **Updated** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Update the specification version cited for tag references.**
>
> **Type of changes** · Reference

---

**Catalog record changes** · `specification`

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/tags-references/)

[Back to summary](#origins)

### mcpdesc.tool.interaction.elicitation-consistency

*Keep elicitation steps consistent with declarations*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/tool-interaction-elicitation-consistency/)

> **Updated** · [0039 — Elicitation List Presence](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0039-elicitation-list-presence.md) · 2026-12-19
>
> **Reject an elicitation interaction step when the Tool asserts that no elicitation occurs, including unnamed steps.**
>
> **Diagnostic impact** — Report interaction-example-elicitation-empty-conflict at the step. A named step also triggers unknown-elicitation-declaration at its declaration field.
>
> **Compatibility** — This restricts the earlier 0.9.1 draft. Version 0.9.0 rejected the empty array structurally. The current draft rejects the contradictory step instead.
>
> **Type of changes** · Restriction · Behavior · Diagnostic · Editorial · Reference · Evidence
>
> **Requirements** · [`req-interaction-empty-elicitation`](/docs/specification/0.9.1-rc.2/tools/#req-interaction-empty-elicitation) · [`req-interaction-empty-elicitation-diagnostic`](/docs/specification/0.9.1-rc.2/tools/#req-interaction-empty-elicitation-diagnostic)

---

**Catalog record changes** · `title`, `description`, `summary`, `specification`, `fixtures`

Fixture citations · +2 / −0

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/tool-interaction-elicitation-consistency/)

[Back to summary](#origins)

### mcpdesc.tool.interaction.members

*Shape Tool interaction examples and steps*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/tool-interaction-members/)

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

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/tool-interaction-members/)

[Back to summary](#origins)

### mcpdesc.tool.members

*Declare Tools with their defined fields*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/tool-members/)

> **Updated** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Allow empty Tool tags and elicitations.**
>
> | Schema location | 0.9.0 | 0.9.1-rc.2 |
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

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/tool-members/)

[Back to summary](#origins)

### mcpdesc.view.merge

*Merge protocol views without guessing*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/view-merge/)

> **Updated** · [0039 — Elicitation List Presence](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0039-elicitation-list-presence.md) · 2026-12-19
>
> **Keep omitted, empty, and populated elicitation states distinct; conflict on incompatible same-version views and preserve disjoint variants.**
>
> **Compatibility** — Unlike the earlier 0.9.1 draft, merge rejects same-version views that differ only in omitted versus empty elicitations.
>
> **Type of changes** · Behavior · Editorial · Reference · Evidence
>
> **Requirements** · [`req-merge-elicitations`](/docs/specification/0.9.1-rc.2/versioning/#req-merge-elicitations)

---

> **Updated** · [0037 — Empty Primitive Collection Attributes](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0037-empty-primitive-collection-attributes.md) · 2026-12-07
>
> **Treat omitted and empty declaration attributes as equivalent when merging.**
>
> **Compatibility** — This includes Info icons and stdio args. Carried MCP values keep their own field presence.
>
> **Type of changes** · Behavior · Evidence
>
> **Requirements** · [`req-merge-collections`](/docs/specification/0.9.1-rc.2/versioning/#req-merge-collections)

---

> **Updated** · [0038 — Primitive List Presence](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/proposal-snapshots/0038-primitive-list-presence.md) · 2026-12-07
>
> **Preserve root list presence for each protocol version.**
>
> **Diagnostic impact** — Report a conflict when omitted and present lists cannot both be preserved.
>
> **Type of changes** · Behavior · Editorial · Reference · Evidence
>
> **Requirements** · [`req-merge-primitive-presence`](/docs/specification/0.9.1-rc.2/versioning/#req-merge-primitive-presence)

---

**Catalog record changes** · `description`, `summary`, `specification`, `fixtures`

Fixture citations · +10 / −0

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/view-merge/)

[Back to summary](#origins)

### mcpdesc.view.projection

*Project a document to one MCP protocol version*

#### 0.9.1-rc.2

[View rule](/docs/rules/0.9.1-rc.2/mcpdesc/view-projection/)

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

#### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/view-projection/)

[Back to summary](#origins)
