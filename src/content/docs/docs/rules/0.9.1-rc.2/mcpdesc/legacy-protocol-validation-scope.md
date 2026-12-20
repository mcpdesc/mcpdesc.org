---
title: "Limited validation for early MCP protocol versions"
description: "MCP 2024-11-05 and 2025-03-26 receive structural and selected checks, not a claim of complete MCP semantic conformance. The warning describes a validation limitation rather than an"
slug: docs/rules/0.9.1-rc.2/mcpdesc/legacy-protocol-validation-scope
sidebar:
  label: "mcpdesc.legacy-protocol.validation-scope"
---

MCP 2024-11-05 and 2025-03-26 receive structural and selected checks, not a claim of complete MCP semantic conformance. The warning describes a validation limitation rather than an invalid document. Adding a later protocol version does not make checks for the earlier versions complete.


## Requirement

A document applying to MCP 2024-11-05 or 2025-03-26 is reported as receiving structural and selected checks only, not complete MCP semantic conformance.

## Details

**Rule ID:** `mcpdesc.legacy-protocol.validation-scope`<br>
**Owner:** mcpdesc<br>
**Surface:** Document · **Path:** `protocolVersions`<br>
**Kind:** mcpdesc-semantic<br>
**Requirement level:** must<br>
**Status:** internal · **Enforcement:** internal

## Protocol version applicability

| `2024-11-05` | `2025-03-26` | `2025-06-18` | `2025-11-25` | `2026-07-28` |
| --- | --- | --- | --- | --- |
| applies | applies | not-applicable | not-applicable | not-applicable |
## History

### 0.9.1-rc.2

> **Updated** · [Maintenance — Initialize the 0.9.1 draft](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rule-changes/maintenance-draft-initialization.yaml) · 2026-12-06
>
> **Link to the permanent record of proposal 0024.**
>
> **Type of changes** · Reference

---

**Catalog record changes** · `specification`

### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/legacy-protocol-validation-scope/)

[Full changelog](/docs/rules/0.9.1-rc.2/changelog/#mcpdesclegacy-protocolvalidation-scope)


## Required by

- **MCP Description 0.9.0, Sections 12.5 and 16.2; Proposal 0024, Section 4.1**
  - 16. Conformance: [req-legacy-validation-scope](https://mcpdesc.org/docs/specification/0.9.1-rc.2/conformance#req-legacy-validation-scope)
  - [../../proposals/0024-validation-rule-identity-and-provenance.md](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/proposals/0024-validation-rule-identity-and-provenance.md)
  - 12. Elicitation Declarations: [req-elicitation-legacy-incomplete](https://mcpdesc.org/docs/specification/0.9.1-rc.2/elicitation#req-elicitation-legacy-incomplete)




## Examples

### Accepted with a warning

Source: [expected-warning/legacy-result-meta.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-warning/legacy-result-meta.json) · Selected: `/protocolVersions`

```json
[
  "2024-11-05",
  "2025-03-26"
]
```

## Rule Source Code

[document.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rules/document.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
