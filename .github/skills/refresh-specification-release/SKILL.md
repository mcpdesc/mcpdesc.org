---
name: refresh-specification-release
description: 'Use when explicitly asked to refresh or integrate a new MCP Description specification version into the site, including versioned documentation, validation rules, and bundles.'
argument-hint: '<specification version> [release tag]'
---

# Refresh a specification release

Use this workflow only when a maintainer requests a site refresh for a
specification version. A request to publish a copied schema is not a request
for a refresh; use `.github/skills/publish-mcpdesc-schema/SKILL.md` for that.
Ordinary site maintenance does not import a specification or rebuild release
bundles unless explicitly requested.

Follow `docs/specification-mirror-strategy.md` for the complete release-specific
procedure and checks. Release refreshes have four phases: verify/import, promote
channels, export catalogs, and clean stale drafts.

## 1. Verify and import

1. Resolve the immutable upstream tag and source path from maintainer input or
   `specification-status.json` in the canonical `mcpdesc/mcpdesc-specification`
   checkout. Never infer the tag from `main`.
2. Fetch tags and check out the tagged commit in `ref/mcpdesc-specification/`.
   Confirm `git describe --tags --exact-match HEAD` matches the requested tag.
3. Confirm the JSON Schema exists at
   `public/schema/mcp-description/<version>.json`. Schema hosting may be separate,
   but a stable or candidate refresh must not publish or overwrite it accidentally.
4. Import the specification:

   ```bash
   node scripts/import-spec.mjs <version> --path <spec-path> --tag <release-tag>
   ```

   For a stable release use `spec/<version>`; for a candidate use `spec/draft`.
5. Import and validate rules:

   ```bash
   node scripts/import-rules.mjs <version> --path <spec-path> --tag <release-tag>
   ```

   The importer validates rules, fixtures, citations, and requirement anchors,
   and generates versioned rule pages, histories, and migration pages.
6. Author or verify the new frozen version landing page. Keep the
   `:::note[Mirrored specification]` provenance block and immutable source links.

## 2. Promote channels

Update the single `VERSIONS` registry in `scripts/build-spec-bundle.mjs`:

- Stable release: move the old stable entry to `channel: 'previous'` and add one
  entry with `channel: 'stable'`, status `stable`, the exact tag, path, date,
  and section count. There must be exactly one stable entry and no candidate
  entry unless an active candidate is explicitly being retained.
- New candidate: add or replace the sole `candidate` entry. It is not stable.
- Candidate replacement: remove or redirect the previous candidate mirror. Do
  not leave two active candidates in navigation or the registry.
- Build aliases and discovery from the registry. `latest` means stable, `next`
  means candidate, and `draft.json` only exists while there is an active candidate.

Update the public-facing version references that represent the current channel:

- `src/content/docs/docs/index.mdx`
- `src/content/docs/docs/terminology.mdx`
- the specification version index
- `AGENTS.md`
- `public/_redirects`
- `public/_headers` for mutable alias cache policy and explicit immutable rules
  for the new spec bundle and validation catalog
- `CHANGELOG.md` with a release entry or `Unreleased` entry describing the stable/candidate promotion
- any explicit current-stable or current-candidate prose

When a candidate is retired by a stable release or replaced by a newer snapshot,
remove its `src/content/docs/docs/specification/<candidate>/` and
`src/content/docs/docs/rules/<candidate>/` trees, plus
`public/specification/<candidate>/mcpdesc.md` from the generated bundle. Keep already-published schema,
rule catalog, and historical artifact URLs available. Add exact `301` redirects
for former spec, rules, and bundle paths to the corresponding immutable upstream
tag. Remove stale `draft.json` and candidate alias headers when no candidate exists.

## 3. Refresh machine-readable catalogs

Export the canonical rule catalog from the clean, checked-out immutable tag:

```bash
cd ref/mcpdesc-specification
npm run rules:export -- <version> /tmp/mcpdesc-<version>-catalog
cd ../..
mkdir -p public/validation/catalogs/<version>
cp /tmp/mcpdesc-<version>-catalog/validation/catalogs/<version>/manifest.json \
  public/validation/catalogs/<version>/manifest.json
cp /tmp/mcpdesc-<version>-catalog/validation/catalogs/<version>/rules.json \
  public/validation/catalogs/<version>/rules.json
```

Do not reconstruct or reformat these artifacts. Preserve upstream bytes and use
those exact exported files.

Update `public/validation/catalogs/index.json` last:

- add the `<version>` entry with stable or release-candidate status;
- set `currentStable` to the stable manifest, or `null` only when no stable release exists;
- set `currentDraft` to the active candidate manifest, or `null` when no candidate exists;
- remove retired candidate entries from discovery only after their immutable catalog
  and redirects remain available;
- keep historical stable and released-candidate catalog entries intact.

If catalog publication URLs are deployed publicly, use the upstream
`npm run rules:check-publication` workflow and verify immutable URLs before
updating the mutable discovery index. The local public artifacts and index must
not claim a catalog that is not available or verified.

## 4. Rebuild and verify

1. Run `node scripts/build-spec-bundle.mjs` and confirm the output reports exactly
   the intended stable and optional candidate channels.
2. Update `public/_redirects` for:
   - removed candidate spec/rules/bundle URLs;
   - stable/candidate mutable schema aliases;
   - preview or draft aliases no longer active.
3. Run focused tests when possible, especially rule-history and catalog tests,
   before widening validation.
4. Run `npm run check` and `npm run build`.
5. Confirm the stale candidate directories are absent from `src/`, `public/specification/`,
   and the built output; confirm `/specification/latest/mcpdesc.md` points to the stable
   release and no stale candidate is advertised in navigation or discovery.

Preserve immutable historical directories, schemas, catalog manifests, bundles,
rules, and changelogs. Never rewrite an old version or remove a published artifact
URL unless the maintainer explicitly requests that separate cleanup.

Do not create an upstream tag, publish packages, deploy immutable artifacts, or
update mutable public discovery without maintainer approval. Ordinary GitHub
workflow approval for the site build is separate from upstream release approval.