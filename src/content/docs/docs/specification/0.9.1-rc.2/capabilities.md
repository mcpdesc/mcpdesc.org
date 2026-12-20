---
title: "8. Capabilities"
description: "MCP Description specification v0.9.1-rc.2 — 8. Capabilities."
slug: docs/specification/0.9.1-rc.2/capabilities
sidebar:
  order: 8
---

The optional `capabilities` array declares protocol-scoped, durable server capabilities. <a id="req-capabilities-non-empty"></a> <span class="mcpdesc-rule-links" data-anchor="req-capabilities-non-empty" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcpdesc/document-schema#required-by" title="This requirement is part of rule: mcpdesc.document.schema"><code>&lt;req-capabilities-non-empty&gt;</code></a></small></span>   When present, it MUST contain at least one Capabilities Object.

### 8.1 Overview

Capabilities represent externally relevant server behavior beyond primitive inventories. They describe semantics, not the RPC or notification mechanism used to expose them.

Completion examples on Prompt and Resource Template declarations are descriptive metadata about observed `completion/complete` behavior. They do not themselves assert that the server advertises the `completions` capability in every deployment or Effective Protocol View.

### 8.2 Properties

| Property | Type | Description |
|----------|------|-------------|
| `protocolVersions` | array\<string\> | MCP protocol versions to which this object applies; inherits root coverage when omitted |
| `tools` | object | Tool-related capabilities |
| `tools.listChanged` | boolean | Whether the server sends `notifications/tools/list_changed` |
| `resources` | object | Resource-related capabilities |
| `resources.subscribe` | boolean | Whether the server supports resource subscriptions |
| `resources.listChanged` | boolean | Whether the server sends `notifications/resources/list_changed` |
| `prompts` | object | Prompt-related capabilities |
| `prompts.listChanged` | boolean | Whether the server sends `notifications/prompts/list_changed` |
| `completions` | object | Present if the server supports argument autocompletion (available since MCP 2025-03-26) |
| `logging` | object | Present if the server supports sending log messages to the client |
| `tasks` | object | Present if the server supports core task-augmented requests (MCP 2025-11-25 only) |
| `extensions` | non-empty map\<string, object\> | Formal MCP extension capabilities (available since MCP 2026-07-28). For earlier protocol versions, see Section 8.4 |
| `experimental` | object | Experimental, non-standard capabilities |

### 8.3 Tasks Capability

The `tasks` object, when present, indicates the server supports long-running task management:

| Property | Type | Description |
|----------|------|-------------|
| `tasks.list` | object | Server supports listing active tasks |
| `tasks.cancel` | object | Server supports cancelling tasks |
| `tasks.requests.tools.call` | object | Tool calls can be task-augmented |

### 8.4 Extensibility

Formal `extensions` capability negotiation begins with MCP 2026-07-28. <a id="req-capabilities-extensions-pre-standard"></a> <span class="mcpdesc-rule-links" data-anchor="req-capabilities-extensions-pre-standard" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcp/capabilities-extensions-protocol-version#required-by" title="This requirement is part of rule: mcp.capabilities.extensions.protocol-version"><code>&lt;req-capabilities-extensions-pre-standard&gt;</code></a></small></span>   When a server Capabilities Object containing `extensions` applies to an earlier protocol version, the map MUST satisfy the same structural requirements and MUST be accepted and preserved. It MUST NOT imply that the earlier MCP core protocol version defines the field or that the server supports MCP 2026-07-28. Validators SHOULD warn for each applicable earlier protocol version that its core schema does not define the field and that the description preserves a deployed pre-standard extension negotiation convention. Implementations MAY escalate this warning under an explicit local policy.

<a id="req-extensions-identifier-form"></a> <span class="mcpdesc-rule-links" data-anchor="req-extensions-identifier-form" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcp/server-capabilities-members#required-by" title="This requirement is part of rule: mcp.server-capabilities.members"><code>&lt;req-extensions-identifier-form&gt;</code></a></small></span>   `extensions` keys MUST use the MCP mandatory-prefix metadata form `prefix/name`. A prefix whose second label is `modelcontextprotocol` or `mcp` is reserved for MCP use. Unknown syntactically valid extension identifiers are accepted and MUST be preserved. <a id="req-extensions-reserved-identifiers"></a> <span class="mcpdesc-rule-links" data-anchor="req-extensions-reserved-identifiers" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcpdesc/extensions-catalog-maturity#required-by" title="This requirement is part of rule: mcpdesc.extensions.catalog-maturity"><code>&lt;req-extensions-reserved-identifiers&gt;</code></a></small></span>   A validator SHOULD warn about an unrecognized identifier under a reserved prefix. It MUST NOT treat absence from its local catalog alone as proof of namespace misuse. Using an identifier known to be unauthorized is a semantic error.

Protocol-version, identifier-authority, and identifier-maturity diagnostics are independent. <a id="req-extensions-not-reinterpreted"></a>Tooling MUST NOT move, copy, or reinterpret a pre-standard server extension map as `experimental`, `_meta`, an MCP Description `x-*` property, or a declaration for another protocol version.

For this purpose, an official MCP extension is recognized when the validator's extension catalog identifies it from an authoritative MCP extension source. <a id="req-extensions-official-no-warning"></a> <span class="mcpdesc-rule-links" data-anchor="req-extensions-official-no-warning" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcpdesc/extensions-catalog-maturity#required-by" title="This requirement is part of rule: mcpdesc.extensions.catalog-maturity"><code>&lt;req-extensions-official-no-warning&gt;</code></a></small></span>   A validator SHOULD NOT emit an unknown-reserved-identifier warning for a cataloged official extension. <a id="req-extensions-catalog-maturity"></a> <span class="mcpdesc-rule-links" data-anchor="req-extensions-catalog-maturity" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcpdesc/extensions-catalog-maturity#required-by" title="This requirement is part of rule: mcpdesc.extensions.catalog-maturity"><code>&lt;req-extensions-catalog-maturity&gt;</code></a></small></span>   It SHOULD identify a cataloged experimental extension as experimental rather than unknown and SHOULD warn that its maturity must be reviewed. Recognition establishes identifier authority and maturity only; it does not establish that an extension value satisfies extension-specific settings or semantics.

An extension catalog is validator metadata rather than part of the MCP Description document or its core conformance result. <a id="req-extensions-catalog-disclosure"></a>A validator that uses one MUST disclose its authoritative source, effective date, and identifier maturity assignments. A frozen validator snapshot MUST pin that metadata. Catalog updates MAY change authority or maturity diagnostics without changing whether an otherwise conforming document satisfies this specification.

A validator MAY apply deeper extension-specific validation only through an explicitly selected profile or other configured trusted mechanism. <a id="req-extensions-profiles"></a>Such validation SHOULD identify an immutable or otherwise pinned extension specification version and MUST distinguish profile diagnostics from core MCP Description conformance. Failure to retrieve mutable extension material MUST NOT invalidate an otherwise conforming document.

<a id="req-capabilities-tasks-distinct"></a> <span class="mcpdesc-rule-links" data-anchor="req-capabilities-tasks-distinct" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcp/capabilities-tasks-protocol-version#required-by" title="This requirement is part of rule: mcp.capabilities.tasks.protocol-version"><code>&lt;req-capabilities-tasks-distinct&gt;</code></a></small></span>   Core `tasks` in MCP 2025-11-25 and a Tasks extension in MCP 2026-07-28 are distinct declarations and MUST NOT be automatically reinterpreted as one another. <a id="req-capabilities-logging-deprecated"></a> <span class="mcpdesc-rule-links" data-anchor="req-capabilities-logging-deprecated" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcp/capabilities-logging-deprecated#required-by" title="This requirement is part of rule: mcp.capabilities.logging.deprecated"><code>&lt;req-capabilities-logging-deprecated&gt;</code></a></small></span>   `logging` remains representable for protocol versions that define it; validators SHOULD warn when it applies to MCP 2026-07-28, where it is deprecated.

<a id="req-capabilities-closed"></a> <span class="mcpdesc-rule-links" data-anchor="req-capabilities-closed" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcp/server-capabilities-members#required-by" title="This requirement is part of rule: mcp.server-capabilities.members"><code>&lt;req-capabilities-closed&gt;</code></a></small></span>   The Capabilities Object and the MCP Description-defined `tools`, `resources`, and `prompts` capability declaration objects MAY carry `x-*` specification extensions. Other unknown properties on those objects are invalid. MCP-native capability payloads retain their own forward-compatibility rules. The `capabilities.extensions` map is a formal MCP protocol-extension namespace, not an MCP Description specification-extension location. Tooling MUST NOT reinterpret or move values between these mechanisms.

### 8.5 Primitive Client Capability Requirements

Tool, Resource, Resource Template, and Prompt Objects MAY contain a `clientRequirements` Client Capability Requirements Object. It describes an unconditional static precondition on the minimum MCP client capabilities required to use that primitive through `tools/call`, `resources/read`, or `prompts/get`. A Resource Template requirement applies to reading a concrete URI produced from the template. Requirements do not apply to listing or discovery, and this specification neither requires nor prohibits runtime filtering based on them.

The object uses the `ClientCapabilities` structure of every MCP protocol version in the containing primitive's effective protocol scope. <a id="req-client-requirements-shape"></a> <span class="mcpdesc-rule-links" data-anchor="req-client-requirements-shape" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcp/client-capabilities-members#required-by" title="This requirement is part of rule: mcp.client-capabilities.members"><code>&lt;req-client-requirements-shape&gt;</code></a></small></span>   It MUST be non-empty, MUST NOT contain `protocolVersions`, and inherits no value from the root, a Transport Object, server `capabilities`, an Elicitation Declaration, or another primitive. <a id="req-client-requirements-protocol-version-valid"></a> <span class="mcpdesc-rule-links" data-anchor="req-client-requirements-protocol-version-valid" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcp/client-capabilities-protocol-shape#required-by" title="This requirement is part of rule: mcp.client-capabilities.protocol-shape"><code>&lt;req-client-requirements-protocol-version-valid&gt;</code></a></small></span>   Every declared capability and nested capability member MUST be valid for every effective protocol version. The pre-standard server-advertisement preservation rule in Section 8.4 does not relax this requirement. When requirements differ materially between protocol versions, the primitive MUST be split into pairwise-disjoint protocol-scoped variants.

All requirements are conjunctive. Satisfying them does not guarantee success or authorization. <a id="req-client-requirements-unconditional"></a>Authors MUST NOT declare a capability that is optional, opportunistic, input-dependent, or used only on some runtime paths as an unconditional requirement.

The recognized core structure is protocol-version-specific:

| Protocol version | Core client capability shape |
|----------|------------------------------|
| MCP 2024-11-05 and MCP 2025-03-26 | `roots.listChanged`, `sampling`, and `experimental` |
| MCP 2025-06-18 | The earlier shape plus `elicitation` |
| MCP 2025-11-25 | `roots.listChanged`; `sampling.context` and `sampling.tools`; `elicitation.form` and `elicitation.url`; core `tasks.list`, `tasks.cancel`, `tasks.requests.sampling.createMessage`, and `tasks.requests.elicitation.create`; and `experimental` |
| MCP 2026-07-28 | `elicitation.form` and `elicitation.url`; formal `extensions`; `experimental`; deprecated empty `roots`; and deprecated `sampling.context` and `sampling.tools` |

<a id="req-client-requirements-values"></a> <span class="mcpdesc-rule-links" data-anchor="req-client-requirements-values" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcp/client-capabilities-protocol-shape#required-by" title="This requirement is part of rule: mcp.client-capabilities.protocol-shape"><code>&lt;req-client-requirements-values&gt;</code></a></small></span>   Capability marker and settings values MUST be objects. MCP 2026-07-28 `roots` MUST be empty. <a id="req-client-requirements-deprecated"></a> <span class="mcpdesc-rule-links" data-anchor="req-client-requirements-deprecated" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcp/client-capabilities-deprecated#required-by" title="This requirement is part of rule: mcp.client-capabilities.deprecated"><code>&lt;req-client-requirements-deprecated&gt;</code></a></small></span>   Validators SHOULD warn when a requirement uses a capability or nested member deprecated in its applicable protocol version. MCP 2024-11-05 and MCP 2025-03-26 retain the legacy incomplete-validation treatment in [Section 16](/docs/specification/0.9.1-rc.2/conformance#req-legacy-validation-scope): validators apply structural and selected sound checks and MUST NOT report complete MCP semantic conformance.

<a id="req-client-requirements-closed"></a> <span class="mcpdesc-rule-links" data-anchor="req-client-requirements-closed" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcp/client-capabilities-members#required-by" title="This requirement is part of rule: mcp.client-capabilities.members"><code>&lt;req-client-requirements-closed&gt;</code></a></small></span>   The object contains only the client capabilities that the applicable MCP protocol versions define. MCP's `ClientCapabilities` type declares no index signature in any supported protocol version, so other top-level members MUST NOT appear. Custom requirements belong in `experimental` and, for MCP 2026-07-28, in `extensions`. Entries of `experimental` are accepted and MUST be preserved. Validators MUST NOT invent matching semantics for them.

The Client Capability Requirements Object is an MCP Description-defined semantic object and MAY carry `x-*` specification extensions. Those properties are MCP Description metadata, not client capabilities.

<a id="req-client-requirements-extensions"></a> <span class="mcpdesc-rule-links" data-anchor="req-client-requirements-extensions" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcp/client-capabilities-protocol-shape#required-by" title="This requirement is part of rule: mcp.client-capabilities.protocol-shape"><code>&lt;req-client-requirements-extensions&gt;</code></a></small></span>   For MCP 2026-07-28, `extensions` MUST be a non-empty map whose keys satisfy the same mandatory-prefix identifier grammar and reserved-prefix rules as `capabilities.extensions`, and whose values are objects. Unknown syntactically valid identifiers MUST be preserved. Validators SHOULD warn about an unrecognized identifier under an MCP-reserved prefix. <a id="req-client-requirements-extension-compatibility"></a>A generic compatibility checker MAY treat an empty extension requirement value as satisfied by presence of that identifier in the client's extension map. It MUST NOT claim a non-empty extension requirement is satisfied without understanding the extension-specific settings semantics.

<a id="req-client-requirements-compatibility"></a>A compatibility tool comparing `clientRequirements` with a client capability profile for one protocol version SHOULD report `satisfied` when every requirement is known to be satisfied, `unsatisfied` when any requirement is known not to be satisfied, and `indeterminate` when none is known to fail but at least one cannot be evaluated. An omitted property means that the description makes no primitive-level hard-requirement claim; it does not prove that no runtime path can optionally use a capability.

Server `capabilities`, primitive `clientRequirements`, Elicitation Declarations, Tool `interactionExamples`, and `security` are independent. <a id="req-capability-independence"></a>Tooling MUST NOT infer or copy one from another. In particular, a conditional elicitation or an illustrative interaction scenario does not imply an unconditional client-capability requirement, and capability compatibility is not an authorization decision.

<a id="req-client-requirements-views"></a> <span class="mcpdesc-rule-links" data-anchor="req-client-requirements-views" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcpdesc/view-projection#required-by" title="This requirement is part of rule: mcpdesc.view.projection"><code>&lt;req-client-requirements-views&gt;</code></a></small></span>   A single-version projection MUST preserve `clientRequirements` on every retained primitive and MUST NOT synthesize requirements. Merge tooling MAY collapse otherwise equivalent declarations with equivalent requirements. It MUST NOT select or union materially different requirements over overlapping protocol scope; it MUST preserve distinct non-overlapping variants where representable or report a conflict.

### 8.6 Scope Uniqueness

<a id="req-capability-scopes-disjoint"></a> <span class="mcpdesc-rule-links" data-anchor="req-capability-scopes-disjoint" data-layout="inline"><small><a href="/docs/rules/0.9.1-rc.2/mcpdesc/protocol-scope-consistency#required-by" title="This requirement is part of rule: mcpdesc.protocol-scope.consistency"><code>&lt;req-capability-scopes-disjoint&gt;</code></a></small></span>   Effective Capabilities Object scopes MUST be pairwise disjoint. At most one Capabilities Object can therefore apply to a protocol version.

### 8.7 Example

```json
{
  "capabilities": [
    {
      "protocolVersions": ["2025-11-25"],
      "tools": { "listChanged": true },
      "resources": { "subscribe": true, "listChanged": true },
      "prompts": { "listChanged": false },
      "completions": {},
      "logging": {},
      "tasks": { "requests": { "tools": { "call": {} } } }
    },
    {
      "protocolVersions": ["2026-07-28"],
      "tools": { "listChanged": true },
      "extensions": { "io.example/tasks": {} }
    }
  ]
}
```
