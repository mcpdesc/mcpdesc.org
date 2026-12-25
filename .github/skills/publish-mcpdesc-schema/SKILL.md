---
name: publish-mcpdesc-schema
description: 'Use when publishing an MCP Description schema, especially one already copied into public/schema by a maintainer. Does not refresh specification documentation or bundles.'
argument-hint: '<schema version>'
---

# Publish an MCP Description schema

A schema version alone does not imply a specification release or a change to
the website's stable or candidate channels. For an explicitly requested site
refresh from a specification release, use
`.github/skills/refresh-specification-release/SKILL.md` instead.

## Publish a locally copied schema

Use this workflow when a maintainer says they copied a schema into
`public/schema/mcp-description/<version>.json` and asks to publish it. The
maintainer's handoff approves those bytes; preserve the file byte-for-byte. Do
not require an upstream checkout, source comparison, PR or tag investigation,
release checks, a catalog, or a specification bundle. Do not run the schema
publisher against the existing file or replace an already-published immutable
schema. If an existing published identity conflicts, stop and ask the maintainer.

Astro copies `public/` into the static build. The canonical URL is
`https://mcpdesc.org/schema/mcp-description/<version>.json`; no page, API route,
or redirect is needed for that path. Add the matching entry to `public/_headers`
if missing:

```text
/schema/mcp-description/<version>.json
  Content-Type: application/schema+json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=31536000, immutable, no-transform
```

Keep historical headers unchanged. Do not change schema aliases, specification
or catalog discovery, documentation, or bundles unless explicitly requested.
Run the site build and relevant checks when preparing deployment; follow the
repository's normal Git and deployment approval requirements. Once deployed,
check that the canonical URL serves the supplied file with the intended headers.
Report whether it is actually live or still awaiting deployment.

For a schema not already supplied locally, obtain an appropriate source and use
`scripts/publish-schema.mjs` as documented in
`docs/specification-mirror-strategy.md`. Companion schemas have independently
versioned identities; publish them only when requested.
