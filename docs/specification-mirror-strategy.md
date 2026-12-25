# Specification Docs — Mirror & Versioning Strategy

Status: **Accepted** — implementation in progress
Owner: maintainers · Last updated: 2026-11-08

This document defines how `mcpdesc.org` publishes the **MCP Description specification** under
`/docs/specification/**`, how it mirrors the canonical repository, how it is versioned, and how
we may add our own annotations without corrupting the normative text.

It is the source of truth for *how the spec section is built and kept in sync* — not the spec
itself. The specification's source of truth is `mcpdesc/mcpdesc-specification` (see Provenance).

---

## 1. Canonical source & provenance

- **Canonical repository:** the MCP Description specification lives in
  [`mcpdesc/mcpdesc-specification`](https://github.com/mcpdesc/mcpdesc-specification).
  The historical v0.7.0 release source remains archived in the `spec/` folder of
  [`cisco-open/mcptoolkit-contract`](https://github.com/cisco-open/mcptoolkit-contract).
- **Current channels:** stable `mcpdesc` **0.9.0** and active release candidate
  **0.9.1-rc.2** (snapshot tag `v0.9.1-rc.2`). The previous stable releases are **0.8.0**
  and **0.7.0**. Earlier drafts and release candidates remain in the canonical repository.
- **Documentation URLs:** the version selector uses the active candidate's stable `draft`
  URL (for example, `/docs/specification/draft/` and `/docs/rules/draft/`) while source
  content remains under its immutable release-candidate directory. Once a candidate is
  released, its published version number becomes the URL and selector value; `draft` is
  reserved for the next active candidate.
- **Tool selector:** the stable format selector is now `0.9.0`. Adoption by validators and
  projection tools is a separate downstream coordination step; exact prerelease selectors
  remain available for reproducible pinning.
- **What lives upstream (do not fork silently):**
  - `mcp-description.md` — assembled normative spec (~2,500 lines).
  - `sections/00…18` and appendices — the same normative text, split by section.
  - `guides/` — non-normative rationale, tutorials, comparisons.
  - `examples/` — example `mcpdesc` documents.
  - `extensions/` — vendor extension specs (e.g. `x-cisco-metadata`).
  - `schemas/mcp-description/<version>.json` — versioned JSON Schemas.
  - `CHANGELOG.md`, `GOVERNANCE.md`, `implementations.md`.

`spec.mcpdesc.org` is planned. Until it exists, this `/docs/specification/**` section is the
community-rendered home of the spec. Each version overview identifies and links to its
canonical upstream source.

---

## 2. Arbitrations (decisions)

Each item lists the options, the **recommended** choice, and the rationale. Items marked
🔲 need explicit sign-off before implementation.

### A. Page structure — 🔲

- **Options:** (1) one long page mirroring `mcp-description.md`; (2) **multi-page, one
  Starlight page per normative section**.
- **Recommended: (2) multi-page.** Better readability, deep-linking, per-section sidebar
  navigation, and localized "editor's notes". A 2,500-line single page is poor UX.
- **Cost:** more files to keep in sync. Mitigated by the sync procedure (§5) and the fact
  that section boundaries already exist upstream (`sections/00…18`).

### B. Versioning & URL scheme — 🔲

- **Recommended: "latest unversioned + archived snapshots".**
  - `/docs/specification/` — landing (status, version, source & schema links, section index).
  - `/docs/specification/<section-slug>` — the **latest** normative sections.
  - `/docs/specification/changelog` — full version history (from upstream `CHANGELOG.md`).
  - `/docs/specification/versions` — version index; links to archived snapshots.
  - On a version bump, freeze the current pages into
    `/docs/specification/v<old>/**` (read-only snapshot) before importing the new text.
- **Alternative:** fully versioned from day one (`/docs/specification/0.7.0/...`). Heavier,
  cleaner archival, worse "just read the latest spec" ergonomics. Chosen only if we expect
  frequent breaking versions.
- **Why:** matches how OpenAPI / JSON Schema present a stable "latest" while preserving
  history — good for the common "read the spec" path and for SEO stability.

### C. Terminology: the "contract" conflict — ✅ DECIDED: verbatim

- **Problem:** the upstream normative text uses **"contract"** for the format ("portable
  contract format", "server contract"). `docs/terminology-and-positioning.md` **bans**
  "contract" for the format (the OpenAPI *analogy* is fine).
- **Decision: mirror normative text verbatim** (keep "contract" where upstream uses it),
  with provenance on the version overview. House style applies only to *our* wrapper/index/commentary
  pages, never to the mirrored normative text. Rationale: silently rewording a normative
  spec risks changing meaning and creates a spec that disagrees with the canonical source.
  Revisit if/when the community controls the spec text at `spec.mcpdesc.org`.

### D. Copy vs. link for non-normative material — ✅ DECIDED: mirror examples and guides

- **Normative sections + changelog:** **mirror** (the core ask).
- **Examples:** include a curated **Examples** page (minimal + one full example) and
  link to the full set upstream.
- **Guides** (`comparison-with-openapi`, `design-principles`, `faq`, …): **mirror** under
  each version's `guides/` directory. Keep the migration guide at the version root for its
  established URL.
- **JSON Schema:** publish a versioned static copy at
  `/schema/mcp-description/<version>.json`, sourced from the corresponding upstream release
  or release-candidate artifact. These URLs are immutable and served with open CORS. The
  published file preserves the source schema's `$id`, which may differ from its retrieval URL.

### E. Annotation mechanism ("we may want to add details")

- Our additions use Starlight asides clearly marked as ours, e.g.
  `:::note[Editor's note]` … `:::`, never interleaved as if normative.
- Each version overview carries one visible **Mirrored specification** notice after its
  source and schema links. The notice identifies the immutable upstream tag and states that
  upstream wins if the mirror differs. Individual section, guide, and example pages do not
  repeat the notice.

### F. Normative keywords & formatting

- Preserve RFC 2119 keywords (MUST/SHOULD/MAY) exactly.
- Convert upstream relative links (`implementations.md`, `../schemas/...`) to absolute
  upstream GitHub URLs or on-site routes during import — never leave dead relative links.

---

## 3. Information architecture (fully versioned)

```
/docs/specification/
  index            Version index → lists all versions, marks latest
  changelog        Cross-version history (from upstream CHANGELOG.md)
  0.7.0/
    index              Version landing: status, source + schema links, section map
    introduction         (01)
    terminology          (02)
    document-structure   (03)
    versioning           (04)
    info-object          (05)
    transports           (06)
    security             (07)
    capabilities         (08)
    tools                (09)
    resources            (10)
    prompts              (11)
    tags                 (12)
    specification-extensions (13)
    serialization        (14)
    conformance          (15)
    guides/
      index              Companion guide overview
      getting-started
      relationship-to-mcp
      relationship-to-mcp-schemas
      comparison-with-openapi
      design-principles
      vendor-extensions-guide
      faq
    examples             Curated examples + link to upstream set
  0.8.0/**             Previous stable release
  0.9.0/**             Current stable release
  0.10.0-<candidate>/** Active prerelease snapshot when one exists
```

Sidebar: dedicated top-level **Guides** and **Specifications** groups. Guides surface the
selected version's companion material; Specifications contains its normative pages and excludes
those guides. A docs-only version selector appears beside the logo in the top-left header.
It lists the latest stable version first as `Version <version> (Latest)`, previous stable
releases newest-first as `Version <version>`, and the one active prerelease last as `Draft`.
With no candidate in the version registry, the Draft option is absent. Sections follow the order
MCP Description, Guides, Validation Rules, Specifications; unavailable sections are omitted.
MCP Description is shared across all versions; the 0.7.0 view shows MCP Description and
Specifications. The URL determines the selected version, defaulting
to stable on shared pages. Shared pages preserve an explicit selection via `?version=` and a
client-side sidebar update; static HTML defaults to stable. Switching preserves an equivalent
page when available, otherwise opens the selected specification overview. Heading anchors are
preserved only when present at the destination. Editorial pages outside `/docs/` are unaffected.
Navigation is generated by `src/lib/docs-navigation.ts` and applied at build time through
`src/docs-route-data.ts`; stable and active-candidate URLs remain versioned, while retired
prerelease URLs redirect to their canonical upstream tags.

Generation: normative section pages are produced by `scripts/import-spec.mjs` (§5), which
reads the upstream `sections/*.md` for a given version and writes the versioned `.mdx`
pages without repeated provenance notices. Generated pages are committed and become the
frozen, editable source for that version (annotations added by hand afterwards).

---

## 4. Relationship to existing pages

- `/format` (marketing) stays the friendly overview and CTA; it links **into**
  `/docs/specification/` for the normative detail.
- No duplication of normative text on marketing pages — they summarize and link.
- `/docs` index gains a link to the Specification section.

---

## 5. Sync procedure (when upstream changes)

When upstream releases a new spec version (e.g. 0.7.1 or 0.8.0):

1. **Import:** run `scripts/import-spec.mjs <version> --path <release-source-path> --tag <release-tag>` to generate
   `/docs/specification/<version>/**` from the upstream `sections/` at an **immutable tag**
  (the path is `spec/<version>` for stable releases and `spec/draft` for an active candidate;
  defaults target `mcpdesc/mcpdesc-specification`, `spec/draft`, and `v<version>`, while
  `--repo`/`--path`/`--tag` override them). Generated upstream links point at that exact tag,
  never the moving `main` branch. Check the vendored clone
   under `ref/<repo-name>/` out at the same tag (the script warns if it is not).
2. **Schema:** run `node scripts/publish-schema.mjs <version> <source-file-or-url>` to
  validate and publish the schema under `/schema/mcp-description/<version>.json`. The
  publisher preserves exact source bytes and refuses to overwrite an existing version.
  Use `--kind validation-rule` or `--kind validation-result` for companion schemas,
  with their independently versioned identities. The
  [schema publication skill](../.github/skills/publish-mcpdesc-schema/SKILL.md) covers
  headers, deployment, and live publication checks. Schema hosting
  may precede the upstream tag from an approved preparation commit; docs and catalogs
  still require the final immutable tag. A maintainer may hand off publication by
  copying the schema into `public/schema/mcp-description/<version>.json` and asking
  for deployment. Trust the maintainer-supplied bytes and preserve them without
  rewriting; add headers, build and deploy the site with the required approval,
  and verify the canonical URL. A schema-only handoff does not require upstream
  release checks, a specification import, or a bundle.
3. **Landing:** author the version landing page. The importer generates examples and
  migration guidance when those sources exist; the site links to, rather than copies, the
  upstream changelog.
4. **Version index:** register the stable or candidate channel in
  `scripts/build-spec-bundle.mjs`.
5. **Sidebar:** add the mirrored version to the Specification group.
6. **Editor's notes:** author any new annotations directly in the new frozen version.
7. **Terminology:** re-confirm arbitration C still holds for any new/changed wording.
8. **AI-retrieval bundles:** run `node scripts/build-spec-bundle.mjs` to
   regenerate `public/specification/**` (single-file bundles + `index.json`) and commit the
   result. See §6.

Released stable version folders are **never rewritten** for normative changes. During a
pre-final series, keep only the active RC in the site; when another RC is published, replace
the prior candidate mirror and redirect its former URLs to the immutable upstream tag. When
the series becomes stable, remove the candidate mirror and redirect its former URLs to its
immutable tag. The canonical repository retains every prerelease snapshot. Patch vs. minor
vs. major handling follows upstream SemVer (spec §4): patch = errata, minor =
additive/back-compatible, major = breaking.

---

## 6. AI-retrieval artifacts: single-file bundles & version index

So AI assistants and build tools can fetch the whole spec in **one request** (no
cross-domain GitHub fetch, no link-following) and discover which versions exist, the site
publishes committed static artifacts under `public/specification/`, generated by
[`scripts/build-spec-bundle.mjs`](../scripts/build-spec-bundle.mjs):

- `<version>/mcpdesc.md` — every section of a version concatenated into one Markdown file
  (immutable once released).
- `latest/mcpdesc.md` — a copy of the stable version.
- `index.json` — a machine-readable index of all versions: the current `stable` and
  `candidate`, compatibility aliases `latest` and `next`, and each version's full-file,
  canonical (view + raw), and schema URLs plus a `sha256`.

The generator reads the **committed** section pages (§3) — not `ref/`, which is gitignored
and absent at Cloudflare build time — so output is reproducible. Output is deterministic (no
embedded timestamps); rerun after any import (§5) and commit. The endpoints are advertised in
`public/llms.txt`, the spec landing pages, and `public/_headers`.

For registry entries in the `previous` channel, existing committed bundles are retained
byte-for-byte during regeneration. Active versions are rebuilt from their committed pages;
an absent historical bundle can be generated from its mirror. Routine candidate imports
must not refresh archived bundles with newer editorial chrome.

The **`VERSIONS` registry at the top of the script is the editorial source of truth** for
the index (channels, maturity, dates, canonical ref, and canonical path).

## 7. Versioned validation rules

Rule documentation is versioned alongside stable releases and the active prerelease under
`/docs/rules/<version>/`; earlier prerelease records remain available from their canonical
upstream tags, not as duplicate site pages. `/docs/rules/` is a mutable alias to the latest
published stable catalog, or the active candidate when no stable catalog is published.
Import rules with
[`scripts/import-rules.mjs`](../scripts/import-rules.mjs) from the same immutable upstream tag
as the specification. The importer validates rule records, source locations, fixtures and
JSON Pointers, and requirement anchors before writing static pages. It also adds “Checked by”
links to the corresponding versioned specification pages. Never import from `main` or rewrite
a published rules version without reviewing its source tag.

Draft.1 and draft.2 rule pages use rule IDs as page titles and sidebar labels; summaries
remain unmodified body content. The importer carries the source `surface` field into
site-only `ruleSurface` frontmatter. This is presentation metadata, not a change to the
upstream registry schema or rule applicability.

From draft.3 the importer reads rule-format 1.1.0 records, draft.4 uses 1.2.0, and RC.1 to RC.3 use
1.3.0; 0.9.1 RC.1 and RC.2 also use 1.3.0 (validated against the tag's `rule.schema.json`: `title`, `description`, `details`,
fixture `outcome`, `documentSchema`, and protocol-version applicability). Each rule page uses the record's `title` as its H1 and the rule ID as its
sidebar label; rules are listed flat by ID under each owner (MCP, JSON Schema, `mcpdesc`).
Examples are labeled and ordered by fixture `outcome`: passes, warning, error, then
not-applicable. Labels also reflect the fixture kind: validation, projection, view, merge, or
serialization (shown verbatim, since those fixtures are intentionally malformed YAML). When the
tag has `validation/unchecked-requirements.yaml`, it is validated and rendered as an
"Unchecked requirements" page.
The page remains directly accessible but is omitted from the sidebar and overview.
RC.3 keeps rule format 1.3.0 and 85 rules, updates schema ownership and fixture citations,
and uses validation result format 1.4.0 for structured diagnostic details and related
component-definition locations. Its unchecked-requirement inventory includes 95 entries.
Snapshots imported earlier were generated by older importer revisions and are frozen;
reproducing them requires the matching script version from git history.

Rule catalogs are exported upstream from the annotated tag
(`npm run rules:export`) and copied byte-for-byte to `public/validation/catalogs/<snapshot>/`.
Deploy and verify their immutable URLs live (`npm run rules:check-publication`) before updating
the mutable `public/validation/catalogs/index.json`, which is published last. The stable
0.9.0 catalog uses rule format 1.3.0 and validation result format 1.4.0.

The importer reads the marked overview excerpt in the upstream `validation/README.md` and
preserves its wording, rewriting relative links only. It fails if the expected marker pair is
missing or malformed. The informative `rule-history-0.8.md` is not mirrored; links to it point
at the immutable source tag. The protocol-version applicability section is omitted for
`mcpdesc` rules that record none or apply uniformly to every supported protocol version;
omission never implies universal applicability.

The site selector lists stable releases and, when present, one active pre-final snapshot as
Draft. When a new RC is published, replace the previous prerelease mirror and redirect its
former site URLs to the corresponding immutable upstream tag. When the series becomes stable,
retire its RC mirror the same way. Keep already-published schema and catalog artifact URLs
available for compatibility.

---

## 8. Decisions log

Signed off 2026-07-16:

1. **A** — multi-page per section. ✅
2. **B** — fully versioned URLs (`/docs/specification/<version>/**`), frozen folders. ✅
3. **C** — verbatim normative text (keep "contract"); house style only on our own pages. ✅
4. **D** — mirror examples on-site; link guides out. ✅ *(Later revised: guides are now
   mirrored under each version's `guides/` directory; see §2D.)*

Implementation proceeds section by section, with one provenance notice on each version
overview as described in §2E.

## Rule history

Use a clean `ref/mcpdesc-specification` checkout at the exact upstream tag.
Run the usual imports in order, for example for a future candidate:

```sh
node scripts/import-spec.mjs "$VERSION" --path spec/draft --tag "v$VERSION"
node scripts/import-rules.mjs "$VERSION" --path spec/draft --tag "v$VERSION"
```

For stable versions use `spec/<version>`. Register the snapshot and build
the specification index as usual for the version picker. No separate history
command is needed. A tag alone does not run the site import or deployment.

With 0040, the rules importer validates the source manifest and contributions
before replacing pages. It reads the stable baseline from the same Git tree,
renders `/docs/rules/<version>/changelog/` and adds History to affected rules.
Older tags without 0040 retain their original rendering. The sidebar links
the changelog only when generated. Check same-day ordering, replacement links,
schema tables and the previous version link. Current history covers the
release pair, with links back to older rule pages.
When the tag contains `validation/catalog-changes-<base-version>.md`, the importer
also mirrors it as the catalog migration notes and links it in the rules sidebar.

Run `node --test scripts/rule-history.test.mjs`, `npm run build` and
`npm run check`. Never use working preview data as a fallback for a tagged import.
