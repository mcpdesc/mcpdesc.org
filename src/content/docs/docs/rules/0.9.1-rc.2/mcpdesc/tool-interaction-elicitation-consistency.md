---
title: "Keep elicitation steps consistent with declarations"
description: "A Tool with an empty elicitations array cannot contain an elicitation step in an interaction example. Otherwise, a step must agree with any named declaration and its requested form"
slug: docs/rules/0.9.1-rc.2/mcpdesc/tool-interaction-elicitation-consistency
sidebar:
  label: "mcpdesc.tool.interaction.elicitation-consistency"
---

A Tool with an empty elicitations array cannot contain an elicitation step in an interaction example. Otherwise, a step must agree with any named declaration and its requested form. Accepted form content must satisfy that schema, while declined or cancelled responses have different content rules. Check the assertion, reference, request, and response.


## Requirement

An elicitation step conflicts with an explicitly empty elicitations array. A named step must match an applicable declaration. Accepted form responses must validate against the requested schema.

## Details

**Rule ID:** `mcpdesc.tool.interaction.elicitation-consistency`<br>
**Owner:** mcpdesc<br>
**Surface:** Tool interaction example · **Path:** `steps`<br>
**Kind:** mcpdesc-semantic<br>
**Requirement level:** must<br>
**Status:** internal · **Enforcement:** internal

## Protocol version applicability

| `2024-11-05` | `2025-03-26` | `2025-06-18` | `2025-11-25` | `2026-07-28` |
| --- | --- | --- | --- | --- |
| applies | applies | applies | applies | applies |
## History

### 0.9.1-rc.2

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

### 0.9.0

**New** · First stable catalog publication. [View rule in 0.9.0](/docs/rules/0.9.0/mcpdesc/tool-interaction-elicitation-consistency/)

[Full changelog](/docs/rules/0.9.1-rc.2/changelog/#mcpdesctoolinteractionelicitation-consistency)


## Required by

- **MCP Description 0.9.1, Section 9.4**
  - 9. Tools: [req-interaction-elicitation-declaration](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-interaction-elicitation-declaration)
  - 9. Tools: [req-interaction-elicitation-response](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-interaction-elicitation-response)
  - 9. Tools: [req-interaction-empty-elicitation](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-interaction-empty-elicitation)
  - 9. Tools: [req-interaction-empty-elicitation-diagnostic](https://mcpdesc.org/docs/specification/0.9.1-rc.2/tools#req-interaction-empty-elicitation-diagnostic)

## Based on

- **Tier 1 — MCP schema.ts and normative specification text:** MCP 2025-06-18 to 2026-07-28 schema.ts, interface ElicitResult, content (present for accepted form responses)
  - [validation/mcp-schemas/2025-06-18/schema.ts#L1538-L1557](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/dae694f61a31f7a3ec2af3aff709e11f70f61e48/schema/2025-06-18/schema.ts#L1538-L1557)
  - [validation/mcp-schemas/2025-11-25/schema.ts#L2466-L2486](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/dae694f61a31f7a3ec2af3aff709e11f70f61e48/schema/2025-11-25/schema.ts#L2466-L2486)
  - [validation/mcp-schemas/2026-07-28/schema.ts#L3120-L3149](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/dae694f61a31f7a3ec2af3aff709e11f70f61e48/schema/2026-07-28/schema.ts#L3120-L3149)



## Examples

### Valid example

Source: [expected-valid/named-tool-interaction-examples.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/named-tool-interaction-examples.json) · Selected: `/tools/0/interactionExamples`

```json
{
  "approved-release": {
    "input": {
      "version": "2.0.0"
    },
    "steps": [
      {
        "type": "roots",
        "request": {},
        "response": {
          "roots": [
            {
              "uri": "file:///workspace/example",
              "name": "Example workspace"
            }
          ]
        }
      },
      {
        "type": "sampling",
        "request": {
          "messages": [
            {
              "role": "user",
              "content": {
                "type": "text",
                "text": "Summarize the release plan."
              }
            }
          ],
          "tools": [
            {
              "name": "diff_summary",
              "description": "Summarize pending release changes.",
              "inputSchema": {
                "type": "object",
                "properties": {
                  "branch": {
                    "type": "string"
                  }
                },
                "required": [
                  "branch"
                ]
              }
            }
          ],
          "toolChoice": {
            "mode": "auto"
          },
          "maxTokens": 180
        },
        "response": {
          "role": "assistant",
          "content": {
            "type": "text",
            "text": "Run smoke tests and confirm the changelog before publishing version 2.0.0."
          },
          "model": "claude-3-sonnet-20240229",
          "stopReason": "endTurn"
        }
      },
      {
        "type": "elicitation",
        "declaration": "confirm",
        "request": {
          "mode": "form",
          "message": "Approve this release?",
          "requestedSchema": {
            "type": "object",
            "properties": {
              "approved": {
                "type": "boolean"
              }
            },
            "required": [
              "approved"
            ]
          }
        },
        "response": {
          "action": "accept",
          "content": {
            "approved": true
          }
        }
      }
    ],
    "result": {
      "content": [
        {
          "type": "text",
          "text": "Release preparation completed."
        }
      ],
      "structuredContent": {
        "status": "prepared"
      }
    }
  }
}
```

### Valid example

Source: [expected-valid/interaction-example-elicitation-without-declaration.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-valid/interaction-example-elicitation-without-declaration.json) · Selected: `/tools/0/interactionExamples/unknown/steps/0`

```json
{
  "type": "elicitation",
  "request": {
    "mode": "form",
    "message": "Which option should we use?",
    "requestedSchema": {
      "type": "object",
      "properties": {
        "option": {
          "type": "string"
        }
      },
      "required": [
        "option"
      ]
    }
  },
  "response": {
    "action": "accept",
    "content": {
      "option": "A"
    }
  }
}
```

### Invalid example

Source: [expected-invalid/invalid-tool-interaction-example-semantics.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-invalid/invalid-tool-interaction-example-semantics.json) · Selected: `/tools/0/interactionExamples/broken/steps/0`

```json
{
  "type": "elicitation",
  "declaration": "missing",
  "request": {
    "mode": "url",
    "message": "Authorize publication.",
    "url": "https://mcp.example.com/release/connect"
  },
  "response": {
    "action": "accept",
    "content": {
      "approved": true
    }
  }
}
```

### Invalid example

Source: [expected-invalid/interaction-example-elicitations-empty-conflict.json](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/fixtures/expected-invalid/interaction-example-elicitations-empty-conflict.json) · Selected: `/tools/0/interactionExamples/asks_for_assignee/steps/0`

```json
{
  "type": "elicitation",
  "request": {
    "mode": "form",
    "message": "Who should own this issue?",
    "requestedSchema": {
      "type": "object",
      "properties": {
        "assignee": {
          "type": "string"
        }
      },
      "required": [
        "assignee"
      ]
    }
  },
  "response": {
    "action": "accept",
    "content": {
      "assignee": "sam"
    }
  }
}
```

## Rule Source Code

[interaction.yaml](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rules/interaction.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
