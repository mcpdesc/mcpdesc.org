---
title: Examples
description: "Example MCP Description documents for specification v0.9.1-rc.1."
slug: docs/specification/0.9.1-rc.1/examples
sidebar:
  order: 91
---

These examples come from [the canonical specification repository](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.1/spec/draft/examples) at [`v0.9.1-rc.1`](https://github.com/mcpdesc/mcpdesc-specification/tree/v0.9.1-rc.1).

## Minimal example

```yaml
mcpdesc: 0.9.1
info:
  name: chess-rating-server
  title: Chess Rating MCP Server
  version: 1.0.0
protocolVersions:
  - "2026-07-28"
transports:
  - type: stdio
    command: chess-rating
    args:
      - serve
tools:
  - name: get_player_rating
    description: Get the current FIDE standard rating for a chess player
    inputSchema:
      type: object
      properties:
        player_id:
          description: FIDE player identifier
          type: string
      required:
        - player_id
    outputSchema:
      type: integer
      description: Current FIDE standard rating
    examples:
      fide-rating:
        input:
          player_id: planchaman
        result:
          resultType: complete
          content:
            - type: text
              text: The player's FIDE rating is 1701
          structuredContent: 1701
```

## Complete example set

- [`client-requirements.yaml`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.1/spec/draft/examples/client-requirements.yaml)
- [`elicitation-MRTR.yaml`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.1/spec/draft/examples/elicitation-MRTR.yaml)
- [`full-featured.yaml`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.1/spec/draft/examples/full-featured.yaml)
- [`http-server.yaml`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.1/spec/draft/examples/http-server.yaml)
- [`minimal.yaml`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.1/spec/draft/examples/minimal.yaml)
- [`multi-transport.yaml`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.1/spec/draft/examples/multi-transport.yaml)
- [`multi-version-MRTR.yaml`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.1/spec/draft/examples/multi-version-MRTR.yaml)
- [`multi-version-tasks.yaml`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.1/spec/draft/examples/multi-version-tasks.yaml)
- [`output-schema.yaml`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.1/spec/draft/examples/output-schema.yaml)
- [`primitive-list-presence.yaml`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.1/spec/draft/examples/primitive-list-presence.yaml)
- [`reusable-components.yaml`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.1/spec/draft/examples/reusable-components.yaml)
- [`stdio-server.yaml`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.1/spec/draft/examples/stdio-server.yaml)
