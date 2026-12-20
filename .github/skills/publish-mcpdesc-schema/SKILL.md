---
name: publish-mcpdesc-schema
description: 'Publish an MCP Description schema on mcpdesc.org, including a schema manually copied into public/schema by a maintainer. Take over source verification, Astro validation, deployment, and live publication checks before upstream tagging. Also handles companion schemas; does not import specification documentation or publish validation catalogs.'
argument-hint: '<snapshot version> [copied schema path] [approved upstream commit or tag]'
---

# Publish MCP Description schemas

Publish exact upstream schema bytes as static artifacts on mcpdesc.org. This is
the schema-hosting gate, not a specification release, documentation import, or
catalog publication.

## Maintainer handoff: a manually copied schema

The maintainer may copy the new schema into
`public/schema/mcp-description/<snapshot>.json` when ready, then ask this skill
to put it live. Treat that explicit publication request as approval of the
supplied schema snapshot, not as a request to wait for the upstream release.
Verify its exact upstream source commit and bytes before deployment. If the
source or approval is ambiguous, ask for the approved SHA rather than refusing
because a tag is absent or a preparation PR is draft or unmerged.

Preserve the copied file byte-for-byte. Take over the missing headers, changelog,
Astro checks and build, agreed Git deployment workflow, and canonical live URL
verification. A file in `public/schema` is served by the static Astro build;
no page, API route, docs selector change, or specification import is required.
Snapshot approval does not grant permission to push directly to `main`; confirm
the site's commit/push/deployment workflow separately.

The order is: approved preparation commit -> schema deployment on mcpdesc.org ->
live publication checks -> annotated upstream tag -> documentation and final
catalog publication. This skill owns only schema deployment and its checks.

## 1. Establish the approved source

- Read `docs/specification-mirror-strategy.md`, `scripts/publish-schema.mjs`,
  `public/_headers`, and the current `CHANGELOG.md`.
- Inspect the site's branch, remote, worktree, and relation to its remote branch.
  Preserve unrelated work. Confirm permission before committing, pushing, or
  deploying. Direct-to-main publication requires explicit approval for this run;
  do not assume approval from an earlier publication.
- The canonical upstream repository is `mcpdesc/mcpdesc-specification`, normally
  available in the gitignored `ref/mcpdesc-specification` checkout.
- Use `gh` to inspect the preparation/release PR, its exact head or merge commit and CI, tags,
  `specification-status.json`, `schemas/draft.json` when present, and the format
  and validation format changelogs. Distinguish prepared, tagged, and published.
- Pin a clean local upstream checkout to the exact approved commit or tag.
  Do not modify a dirty checkout. Do not publish from a moving branch URL.
  Record the full commit SHA in the site changelog for a pre-tag publication.
- For a prerelease, cross-check the requested snapshot against `snapshotTag`,
  `snapshotDate`, `schemaId`, and the root schema `$id`. The document `mcpdesc`
  value is the base format version, not the prerelease selector.
- Run the upstream preparation check from the upstream directory:
  `npm run release:check -- rc` or `npm run release:check -- draft`.
  For a stable release, use `npm run release:check -- stable <version>`.
  Read the upstream scripts if these interfaces have changed; stop on failures.

An approved preparation commit can be used before tagging: upstream release
checks require its schema URL to be live before the tag is created. Final docs
and catalogs still require the immutable release tag. Neither an existing tag
nor a merged or non-draft preparation PR is a schema-hosting prerequisite.
Pending review decisions must be resolved by the maintainer's explicit snapshot
approval; CI success alone is not approval. Do not create upstream tags, change
release metadata, or publish packages as part of this skill.

## 2. Stage only new schemas

Derive source paths from upstream metadata rather than assuming them:

- MCP Description prerelease: the `schema` path in `schemas/draft.json`.
- Stable MCP Description: `schemas/mcp-description/<version>.json`.
- Companion schemas: `<spec-path>/validation/rule.schema.json` and
  `result.schema.json` when present. Each has its own format version in `$id`;
  do not use the MCP Description version for these schemas.

For each companion schema, compare its bytes with the site's file at its
declared canonical identity. If already present and identical, retain it.
If the same version has different bytes, stop: immutable URLs cannot be
overwritten. A new upstream schema version is required.

From the site root, use the existing publisher:

```bash
node scripts/publish-schema.mjs <snapshot> <upstream-mcp-schema>
node scripts/publish-schema.mjs <rule-format> <upstream-rule-schema> --kind validation-rule
node scripts/publish-schema.mjs <result-format> <upstream-result-schema> --kind validation-result
```

Run only the commands for new files. The publisher validates dialect, identity,
and MCP Description conformance version, preserves exact source bytes, and
refuses to overwrite. If the maintainer already copied the destination file,
do not delete it or run the publisher against that existing destination. Apply
the same dialect, `$id`, and `properties.mcpdesc.const` checks and compare it
byte-for-byte with the approved source. Distinguish this supplied, unpublished
file from an already-published immutable artifact. Both must match the approved
source; never overwrite an already-published schema identity.

Add an explicit `public/_headers` entry for every new versioned schema:

```text
/schema/<kind>/<version>.json
  Content-Type: application/schema+json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=31536000, immutable, no-transform
```

`no-transform` prevents CDN compression from weakening the ETag required by
upstream publication gates. Keep historical header entries unchanged.

Do not advance stable/candidate discovery, the docs selector, `/docs/rules`,
schema aliases, or catalog indexes in a schema-only publication. Never move
`latest.json` to a prerelease. Do not import docs or generate spec bundles.
Update the site changelog with the new schema URLs, companion format versions,
source commit/tag, and the fact that docs/catalog discovery remain unchanged.

## 3. Validate and publish

- Compare all staged schemas byte-for-byte with the pinned upstream sources.
  Validate companion schemas with the upstream schema-only catalog checks.
  A pre-tag bundle can be exported from a clean approved upstream commit with
  `npm run rules:export -- <snapshot> <new-session-output-dir> --prepare`;
  this preview is not a catalog publication. Do not copy its manifest or rules
  into the site.
- Run `node --test scripts/publish-schema.test.mjs`, `npm run check`, and
  `npm run build` from the site root. Install dependencies only if missing.
- Review the complete scoped diff and confirm existing schemas, aliases,
  catalogs, and bundles are unchanged. Stage only the intended files.
- With this run's approval, commit and push using the agreed branch workflow.
  Include the repository's required co-author trailer. Do not force-push,
  amend, create a release tag, or bump the site version without approval.
- Wait for the deployment corresponding to the pushed commit; inspect GitHub
  checks/deployment status. A successful push or build is not live verification.

## 4. Verify the canonical URLs

Run from the pinned upstream checkout:

```bash
npm run release:check -- rc-publication
npm run rules:check-publication -- <snapshot> <prepared-bundle> --schema-only
```

Use `draft-publication` for a draft and `stable-publication <version>` for a
stable release. The `stable <version>` check validates local release metadata
only; it does not verify live schema hosting. Do not switch the website's stable
channel here.

Require direct HTTP 200, no redirects or HTML fallback, exact source bytes and
`$id`/dialect, JSON-compatible content type, open CORS, one-year immutable
caching, and a strong ETag. Test with `Accept-Encoding: gzip, br` as well to
confirm CDN transformations do not break the gate.

If deployment is delayed, report it as pending and retry only within a bounded
wait. If publication fails, surface the exact failed requirement; do not claim
success or weaken the verification. Clean up only named temporary outputs
created by this run.

Report the verified schema URLs, source SHA/tag, pushed commit, and publication
check results. Stop here: tagging and the subsequent docs/catalog import are
separate steps.

## Next prerequisite: the annotated upstream tag

After the live schema publication gates pass, an **annotated tag** named
`v<snapshot>` (for example, `v0.9.0-rc.3`) must be created and pushed in
`mcpdesc/mcpdesc-specification` at the approved release commit. Creating this
tag requires separate maintainer approval; this skill does not create it.

Do not proceed with the documentation mirror or final validation catalog export
until the annotated tag is available remotely. Verify that it resolves to the
approved commit and that its schema bytes match the published artifacts. If the
tagged commit differs from the preparation commit, repeat source comparison and
publication checks; never overwrite an already-published schema identity.
