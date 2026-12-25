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
procedure and checks:

1. Import the requested version from its immutable upstream tag with
   `scripts/import-spec.mjs`, using the appropriate upstream specification path.
2. Import versioned validation rules from the same tag with
   `scripts/import-rules.mjs` where applicable, including rule history checks.
3. Update the version registry, site navigation, channel discovery, aliases,
   and release-specific pages as appropriate to the requested release.
4. Run `scripts/build-spec-bundle.mjs` to regenerate the specification bundles
   and index. Preserve historical immutable schemas, catalogs, and versions.
5. Run the documented checks and the repository's build and diagnostics. Follow
   the normal Git and deployment approval requirements.

Schema hosting may happen separately before the release refresh. Do not create
an upstream tag or publish packages as part of this workflow without approval.