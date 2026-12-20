---
title: "Match the MCP Description document schema"
description: "The document root has the required mcpdesc, info, and protocolVersions members and only the members of Section 3.2. Collections follow their field-specific empty and non-empty requ"
slug: docs/rules/0.9.1-rc.2/mcpdesc/document-schema
sidebar:
  label: "mcpdesc.document.schema"
---

The document root has the required mcpdesc, info, and protocolVersions members and only the members of Section 3.2. Collections follow their field-specific empty and non-empty requirements. Failures inside a root member belong to the rule that owns that member's schema location; this rule reports root-level failures.


## Requirement

A document validates against the JSON Schema for its declared mcpdesc version. This rule owns the document root and generic JSON values; every other schema location belongs to a more specific rule.

## Details

**Rule ID:** `mcpdesc.document.schema`<br>
**Owner:** mcpdesc<br>
**Surface:** Document<br>
**Kind:** structural<br>
**Requirement level:** Not specified in the rule record<br>
**Protocol versions:** independent of the MCP protocol version<br>
**Document schema locations:** `#`, `#/$defs/jsonValue`, `#/$defs/specificationExtensionValue`<br>
**Status:** internal · **Enforcement:** internal


## History

### 0.9.1-rc.2

Later changes may supersede earlier entries.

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

### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/document-schema/)

[Full changelog](/docs/rules/0.9.1-rc.2/changelog/#mcpdescdocumentschema)


## Required by

- **MCP Description 0.9.1 Draft 2, Sections 3.2 and 3.3**
  - 16. Conformance: [req-document-schema](https://mcpdesc.org/docs/specification/0.9.1-rc.2/conformance#req-document-schema)
  - 3. Document Structure: [req-root-fields](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-root-fields)
  - 3. Document Structure: [req-closed-objects](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-closed-objects)
  - 9. Tools: [req-tool-input-schema-required](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-tool-input-schema-required)
  - 3. Document Structure: [req-ordinary-collections-non-empty](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-ordinary-collections-non-empty)
  - 3. Document Structure: [req-ordinary-collections-omitted](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-ordinary-collections-omitted)
  - 3. Document Structure: [req-primitive-attributes-empty-equivalent](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-primitive-attributes-empty-equivalent)
  - 3. Document Structure: [req-info-icons-stdio-args-empty-equivalent](https://mcpdesc.org/docs/specification/0.9.1-rc.2/document-structure#req-info-icons-stdio-args-empty-equivalent)
  - 4. Versioning: [req-mcpdesc-required](https://mcpdesc.org/docs/specification/0.9.1-rc.2/versioning#req-mcpdesc-required)
  - 4. Versioning: [req-mcpdesc-version](https://mcpdesc.org/docs/specification/0.9.1-rc.2/versioning#req-mcpdesc-version)
  - 4. Versioning: [req-version-check](https://mcpdesc.org/docs/specification/0.9.1-rc.2/versioning#req-version-check)
  - 5. Info Object: [req-info-required](https://mcpdesc.org/docs/specification/0.9.1-rc.2/info-object#req-info-required)
  - 6. Transports: [req-transports-non-empty](https://mcpdesc.org/docs/specification/0.9.1-rc.2/transports#req-transports-non-empty)
  - 8. Capabilities: [req-capabilities-non-empty](https://mcpdesc.org/docs/specification/0.9.1-rc.2/capabilities#req-capabilities-non-empty)
  - 13. Tags: [req-tags-non-empty](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tags#req-tags-non-empty)
  - 13. Tags: [req-tags-omitted](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tags#req-tags-omitted)
  - 16. Conformance: [req-conforming-document](https://mcpdesc.org/docs/specification/0.9.1-rc.2/conformance#req-conforming-document)
  - 14. Specification Extensions: [req-extension-names](https://mcpdesc.org/docs/specification/0.9.1-rc.2/specification-extensions#req-extension-names)
  - 14. Specification Extensions: [req-extension-unknown-accepted](https://mcpdesc.org/docs/specification/0.9.1-rc.2/specification-extensions#req-extension-unknown-accepted)
  - 15. Serialization: [req-serialization-empty-collections](https://mcpdesc.org/docs/specification/0.9.1-rc.2/serialization#req-serialization-empty-collections)



## Notes

The optional root $schema does not select the schema used for validation: optional-schema-omitted.json omits it and validates against the schema for its mcpdesc version.


## Examples

### Valid example

Source: [expected-valid/optional-schema-omitted.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/optional-schema-omitted.json) · Selected: whole document

<details>
<summary>Show whole fixture</summary>

```json
{
  "mcpdesc": "0.9.1",
  "info": {
    "name": "schema-omitted",
    "version": "1.0.0"
  },
  "protocolVersions": [
    "2026-07-28"
  ]
}
```

</details>

### Valid example

Source: [expected-valid/empty-primitive-attributes.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/empty-primitive-attributes.json) · Selected: whole document

<details>
<summary>Show whole fixture</summary>

```json
{
  "$schema": "https://mcpdesc.org/schema/mcp-description/0.9.1-rc.2.json",
  "mcpdesc": "0.9.1",
  "info": {
    "name": "empty-primitive-attributes",
    "version": "1.0.0",
    "icons": []
  },
  "protocolVersions": [
    "2026-07-28"
  ],
  "transports": [
    {
      "type": "stdio",
      "command": "empty-collections",
      "args": []
    }
  ],
  "tags": [
    {
      "name": "empty-case"
    }
  ],
  "tools": [
    {
      "name": "empty-tool",
      "inputSchema": {
        "type": "object"
      },
      "icons": [],
      "tags": [],
      "elicitations": [],
      "examples": {},
      "interactionExamples": {}
    },
    {
      "name": "empty-native-collections",
      "inputSchema": {
        "type": "object"
      },
      "examples": {
        "resource-link": {
          "input": {},
          "result": {
            "resultType": "complete",
            "content": [
              {
                "type": "resource_link",
                "uri": "https://example.com/resource",
                "name": "resource",
                "icons": []
              }
            ]
          }
        }
      },
      "interactionExamples": {
        "sampling": {
          "input": {},
          "steps": [
            {
              "type": "sampling",
              "request": {
                "messages": [
                  {
                    "role": "user",
                    "content": {
                      "type": "text",
                      "text": "Summarize."
                    }
                  }
                ],
                "maxTokens": 10,
                "modelPreferences": {
                  "hints": []
                },
                "tools": []
              },
              "response": {
                "role": "assistant",
                "model": "example",
                "content": {
                  "type": "text",
                  "text": "Done."
                }
              }
            }
          ],
          "result": {
            "resultType": "complete",
            "content": [
              {
                "type": "text",
                "text": "Done."
              }
            ]
          }
        }
      }
    }
  ],
  "resources": [
    {
      "uri": "example://resource",
      "name": "empty-resource",
      "icons": [],
      "tags": [],
      "elicitations": [],
      "examples": {}
    }
  ],
  "resourceTemplates": [
    {
      "uriTemplate": "example://resource/{id}",
      "name": "empty-resource-template",
      "icons": [],
      "tags": [],
      "elicitations": [],
      "examples": {},
      "completionExamples": {}
    }
  ],
  "prompts": [
    {
      "name": "empty-prompt",
      "arguments": [],
      "icons": [],
      "tags": [],
      "elicitations": [],
      "examples": {},
      "completionExamples": {}
    }
  ]
}
```

</details>

### Invalid example

Source: [expected-invalid/empty-ordinary-root-collections.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-invalid/empty-ordinary-root-collections.json) · Selected: `/capabilities`

```json
[]
```

### Invalid example

Source: [expected-invalid/empty-tag-catalog-reference.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-invalid/empty-tag-catalog-reference.json) · Selected: `/tags`

```json
[]
```

## Rule Source Code

[document.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rules/document.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
