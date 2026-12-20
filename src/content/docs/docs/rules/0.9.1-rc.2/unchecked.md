---
title: Unchecked Requirements
description: Normative MCP Description 0.9.1-rc.2 requirements that no validation rule checks, and why.
slug: docs/rules/0.9.1-rc.2/unchecked
sidebar:
  label: Unchecked requirements
  order: 1
---

116 normative requirements are not checked by any validation rule. Each entry links to the requirement and states why validation cannot check it.

| Reason | Meaning | Requirements |
| --- | --- | --- |
| `runtime` | Runtime behavior of MCP clients, servers, or consumers | 23 |
| `processing` | Behavior of MCP Description tools that document fixtures cannot show | 66 |
| `guidance` | An authoring choice the document cannot decide | 27 |

## 3. Document Structure

- [`req-serialization-order`](/docs/specification/0.9.1-rc.2/document-structure#req-serialization-order) · **processing** — Concerns how tools read a serialization, not a document value.
- [`req-omission-not-absence`](/docs/specification/0.9.1-rc.2/document-structure#req-omission-not-absence) · **runtime** — Constrains how consumers interpret an absent property.
- [`req-primitive-absence`](/docs/specification/0.9.1-rc.2/document-structure#req-primitive-absence) · **runtime** — Constrains how consumers interpret an absent collection.
- [`req-primitive-list-completeness`](/docs/specification/0.9.1-rc.2/document-structure#req-primitive-list-completeness) · **guidance** — Completeness is an author assertion that document validation cannot establish.
- [`req-primitive-list-context`](/docs/specification/0.9.1-rc.2/document-structure#req-primitive-list-context) · **runtime** — Constrains interpretation when external context is unavailable.
- [`req-primitive-list-security`](/docs/specification/0.9.1-rc.2/document-structure#req-primitive-list-security) · **runtime** — Constrains security decisions made using external context.
- [`req-primitive-list-observation`](/docs/specification/0.9.1-rc.2/document-structure#req-primitive-list-observation) · **guidance** — A document cannot establish whether a listing was complete and consistent.
- [`req-primitive-list-incomplete-observation`](/docs/specification/0.9.1-rc.2/document-structure#req-primitive-list-incomplete-observation) · **guidance** — A document cannot establish how an observation was obtained.
- [`req-primitive-list-pagination`](/docs/specification/0.9.1-rc.2/document-structure#req-primitive-list-pagination) · **runtime** — Pagination behavior occurs outside the document.
- [`req-property-order`](/docs/specification/0.9.1-rc.2/document-structure#req-property-order) · **processing** — Concerns how tools read a serialization, not a document value.

## 4. Versioning

- [`req-merge-primitive-context`](/docs/specification/0.9.1-rc.2/versioning#req-merge-primitive-context) · **processing** — External observation context is not encoded in merge inputs.
- [`req-schema-identifier-exact`](/docs/specification/0.9.1-rc.2/versioning#req-schema-identifier-exact) · **guidance** — An authoring choice; omitting or varying $schema does not change conformance.
- [`req-schema-uri-immutable`](/docs/specification/0.9.1-rc.2/versioning#req-schema-uri-immutable) · **processing** — Concerns schema publication, checked by the release publication checks rather than by document validation.
- [`req-schema-bytes-immutable`](/docs/specification/0.9.1-rc.2/versioning#req-schema-bytes-immutable) · **processing** — Concerns schema publication, checked by the release publication checks rather than by document validation.
- [`req-schema-publication-http`](/docs/specification/0.9.1-rc.2/versioning#req-schema-publication-http) · **processing** — Concerns schema publication, checked by the release publication checks rather than by document validation.
- [`req-schema-publication-headers`](/docs/specification/0.9.1-rc.2/versioning#req-schema-publication-headers) · **processing** — Concerns schema publication, checked by the release publication checks rather than by document validation.
- [`req-schema-aliases`](/docs/specification/0.9.1-rc.2/versioning#req-schema-aliases) · **processing** — Concerns schema publication, checked by the release publication checks rather than by document validation.
- [`req-no-network-conformance`](/docs/specification/0.9.1-rc.2/versioning#req-no-network-conformance) · **processing** — Network access by a validator cannot be shown by a document fixture.
- [`req-schema-retrieval-policy`](/docs/specification/0.9.1-rc.2/versioning#req-schema-retrieval-policy) · **processing** — Network access by a consumer cannot be shown by a document fixture.
- [`req-version-support`](/docs/specification/0.9.1-rc.2/versioning#req-version-support) · **processing** — Concerns implementation claims.

## 5. Info Object

- [`req-info-trust`](/docs/specification/0.9.1-rc.2/info-object#req-info-trust) · **runtime** — Constrains how consumers interpret Info values.
- [`req-info-version-semver`](/docs/specification/0.9.1-rc.2/info-object#req-info-version-semver) · **guidance** — A versioning convention; any non-empty version is valid.

## 6. Transports

- [`req-transports-omission`](/docs/specification/0.9.1-rc.2/transports#req-transports-omission) · **runtime** — Constrains how consumers interpret absent transports.
- [`req-transport-selection`](/docs/specification/0.9.1-rc.2/transports#req-transport-selection) · **runtime** — Concerns client connection behavior.

## 7. Security

- [`req-security-schemes-omission`](/docs/specification/0.9.1-rc.2/security#req-security-schemes-omission) · **runtime** — Constrains how consumers interpret absent security schemes.
- [`req-security-transport-variants`](/docs/specification/0.9.1-rc.2/security#req-security-transport-variants) · **guidance** — An authoring choice that a document cannot show.
- [`req-security-no-combined-requirement`](/docs/specification/0.9.1-rc.2/security#req-security-no-combined-requirement) · **processing** — Concerns tool behavior when transports differ.

## 8. Capabilities

- [`req-extensions-not-reinterpreted`](/docs/specification/0.9.1-rc.2/capabilities#req-extensions-not-reinterpreted) · **processing** — Concerns tool transformations, not document values.
- [`req-extensions-catalog-disclosure`](/docs/specification/0.9.1-rc.2/capabilities#req-extensions-catalog-disclosure) · **processing** — Concerns validator metadata and release practice.
- [`req-extensions-profiles`](/docs/specification/0.9.1-rc.2/capabilities#req-extensions-profiles) · **processing** — Concerns optional validation profiles.
- [`req-client-requirements-unconditional`](/docs/specification/0.9.1-rc.2/capabilities#req-client-requirements-unconditional) · **guidance** — Whether a capability is used on every runtime path cannot be decided from the document.
- [`req-client-requirements-extension-compatibility`](/docs/specification/0.9.1-rc.2/capabilities#req-client-requirements-extension-compatibility) · **processing** — Concerns compatibility tools, not documents.
- [`req-client-requirements-compatibility`](/docs/specification/0.9.1-rc.2/capabilities#req-client-requirements-compatibility) · **processing** — Concerns compatibility tools, not documents.
- [`req-capability-independence`](/docs/specification/0.9.1-rc.2/capabilities#req-capability-independence) · **processing** — Concerns tool transformations, not document values.

## 9. Tools

- [`req-tool-schema-closed-recommended`](/docs/specification/0.9.1-rc.2/tools#req-tool-schema-closed-recommended) · **guidance** — Recommends a schema style; both styles are valid.
- [`req-tool-schema-no-fetch`](/docs/specification/0.9.1-rc.2/tools#req-tool-schema-no-fetch) · **processing** — Network access by a validator cannot be shown by a document fixture.
- [`req-tool-schema-consumer-certainty`](/docs/specification/0.9.1-rc.2/tools#req-tool-schema-consumer-certainty) · **runtime** — Advice to consumers about unresolved references.
- [`req-tool-schema-self-contained`](/docs/specification/0.9.1-rc.2/tools#req-tool-schema-self-contained) · **guidance** — An authoring preference; external references remain valid.
- [`req-tool-example-not-inferred`](/docs/specification/0.9.1-rc.2/tools#req-tool-example-not-inferred) · **processing** — Concerns how producers create documents.
- [`req-tool-example-tooling`](/docs/specification/0.9.1-rc.2/tools#req-tool-example-tooling) · **processing** — Concerns documentation and mock tooling.
- [`req-tool-example-no-secrets`](/docs/specification/0.9.1-rc.2/tools#req-tool-example-no-secrets) · **guidance** — Whether a value is a secret cannot be decided from the document.
- [`req-tool-example-untrusted`](/docs/specification/0.9.1-rc.2/tools#req-tool-example-untrusted) · **runtime** — Constrains how consumers use example content.
- [`req-interaction-step-not-wire`](/docs/specification/0.9.1-rc.2/tools#req-interaction-step-not-wire) · **runtime** — Concerns MCP connections, not documents.
- [`req-interaction-no-secrets`](/docs/specification/0.9.1-rc.2/tools#req-interaction-no-secrets) · **guidance** — Whether a value is a secret cannot be decided from the document.
- [`req-interaction-untrusted`](/docs/specification/0.9.1-rc.2/tools#req-interaction-untrusted) · **runtime** — Constrains how consumers use scenario content.
- [`req-tool-annotations-untrusted`](/docs/specification/0.9.1-rc.2/tools#req-tool-annotations-untrusted) · **runtime** — Constrains MCP clients.

## 10. Resources and Resource Templates

- [`req-resource-annotations-hints`](/docs/specification/0.9.1-rc.2/resources#req-resource-annotations-hints) · **runtime** — Constrains how consumers use annotations.
- [`req-resource-example-order`](/docs/specification/0.9.1-rc.2/resources#req-resource-example-order) · **processing** — Concerns how consumers use example contents.
- [`req-resource-example-tooling`](/docs/specification/0.9.1-rc.2/resources#req-resource-example-tooling) · **processing** — Concerns documentation and mock tooling.
- [`req-resource-example-no-secrets`](/docs/specification/0.9.1-rc.2/resources#req-resource-example-no-secrets) · **guidance** — Whether a value is a secret cannot be decided from the document.
- [`req-resource-example-untrusted`](/docs/specification/0.9.1-rc.2/resources#req-resource-example-untrusted) · **runtime** — Constrains how consumers use example content.

## 11. Prompts

- [`req-prompt-example-tooling`](/docs/specification/0.9.1-rc.2/prompts#req-prompt-example-tooling) · **processing** — Concerns documentation and mock tooling.
- [`req-prompt-example-no-secrets`](/docs/specification/0.9.1-rc.2/prompts#req-prompt-example-no-secrets) · **guidance** — Whether a value is a secret cannot be decided from the document.
- [`req-prompt-example-untrusted`](/docs/specification/0.9.1-rc.2/prompts#req-prompt-example-untrusted) · **runtime** — Constrains how consumers use example content.

## 12. Elicitation Declarations

- [`req-elicitation-not-capability`](/docs/specification/0.9.1-rc.2/elicitation#req-elicitation-not-capability) · **runtime** — Constrains how consumers interpret a declaration.
- [`req-elicitations-empty-assertion`](/docs/specification/0.9.1-rc.2/elicitation#req-elicitations-empty-assertion) · **guidance** — The document cannot establish whether the deployed implementation avoids MCP elicitation on every path in the declared context.
- [`req-elicitations-empty-author`](/docs/specification/0.9.1-rc.2/elicitation#req-elicitations-empty-author) · **guidance** — Whether the author has evidence for an absence assertion is external to the document.
- [`req-elicitations-nonempty-not-exhaustive`](/docs/specification/0.9.1-rc.2/elicitation#req-elicitations-nonempty-not-exhaustive) · **runtime** — Constrains consumer interpretation of the declared possible interactions.
- [`req-elicitation-runtime-wording`](/docs/specification/0.9.1-rc.2/elicitation#req-elicitation-runtime-wording) · **runtime** — Concerns the message a server sends at run time.
- [`req-elicitation-url-no-fetch`](/docs/specification/0.9.1-rc.2/elicitation#req-elicitation-url-no-fetch) · **processing** — Network access by a validator cannot be shown by a document fixture.

## 13. Tags

- [`req-tags-display-order`](/docs/specification/0.9.1-rc.2/tags#req-tags-display-order) · **runtime** — Concerns how user interfaces present tags.

## 14. Specification Extensions

- [`req-extension-naming-convention`](/docs/specification/0.9.1-rc.2/specification-extensions#req-extension-naming-convention) · **guidance** — A naming convention; any name matching ^x- is valid.
- [`req-extension-lowercase-prefixes`](/docs/specification/0.9.1-rc.2/specification-extensions#req-extension-lowercase-prefixes) · **guidance** — A naming convention; any name matching ^x- is valid.
- [`req-extension-object-values`](/docs/specification/0.9.1-rc.2/specification-extensions#req-extension-object-values) · **guidance** — An authoring preference; any JSON value is valid.
- [`req-extension-no-core-override`](/docs/specification/0.9.1-rc.2/specification-extensions#req-extension-no-core-override) · **guidance** — Concerns extension design; validation applies core rules regardless of extensions.
- [`req-extension-schema-unavailable`](/docs/specification/0.9.1-rc.2/specification-extensions#req-extension-schema-unavailable) · **processing** — Concerns optional extension validation by tools.
- [`req-extension-documentation`](/docs/specification/0.9.1-rc.2/specification-extensions#req-extension-documentation) · **guidance** — Concerns extension publication, outside the document.
- [`req-extension-mechanisms-separate`](/docs/specification/0.9.1-rc.2/specification-extensions#req-extension-mechanisms-separate) · **processing** — Concerns tool transformations, not document values.
- [`req-extension-no-secrets`](/docs/specification/0.9.1-rc.2/specification-extensions#req-extension-no-secrets) · **guidance** — Whether a value is a secret cannot be decided from the document.
- [`req-extension-untrusted`](/docs/specification/0.9.1-rc.2/specification-extensions#req-extension-untrusted) · **runtime** — Constrains how consumers use extension content.

## 15. Serialization

- [`req-serialization-support`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-support) · **processing** — Concerns implementation capabilities.
- [`req-serialization-json-claims`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-json-claims) · **processing** — Concerns implementation claims.
- [`req-serialization-media-type`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-media-type) · **processing** — Concerns media types used by tools.
- [`req-serialization-yaml-quoted-dates`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-yaml-quoted-dates) · **guidance** — A style recommendation; unquoted dates decode identically.
- [`req-serialization-explicit-reuse`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-explicit-reuse) · **guidance** — An authoring recommendation.
- [`req-serialization-empty-values-preserved`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-empty-values-preserved) · **processing** — Serializers and JSON/YAML converters must preserve property presence and values. Compare the input model with the decoded output to detect an omitted property becoming an empty collection or the reverse.
- [`req-serialization-conversion`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-conversion) · **processing** — scripts/test-serializations.mjs compares a JSON and YAML pair and checks an empty-collection round trip. A single document cannot establish conversion fidelity.
- [`req-serialization-normalized-yaml-explicit`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-normalized-yaml-explicit) · **processing** — Constrains producers that claim or are asked to use the output profile.
- [`req-serialization-normalized-yaml-consumer`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-normalized-yaml-consumer) · **processing** — Prevents presentation style from affecting input document conformance.
- [`req-serialization-normalized-yaml-examples-guidance`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-normalized-yaml-examples-guidance) · **guidance** — Recommends the output presentation for specification-authored examples.
- [`req-serialization-normalized-yaml-model`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-normalized-yaml-model) · **processing** — Constrains normalization of parsed values, not document validity.
- [`req-serialization-normalized-yaml-layout`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-normalized-yaml-layout) · **processing** — Defines output presentation details that document validation does not check.
- [`req-serialization-normalized-yaml-scalars`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-normalized-yaml-scalars) · **processing** — Defines output scalar spelling and type preservation, not input conformance.
- [`req-serialization-normalized-yaml-escaping`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-normalized-yaml-escaping) · **processing** — Defines the escaping used in double-quoted output scalars.
- [`req-serialization-normalized-yaml-keys`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-normalized-yaml-keys) · **processing** — Constrains serialization of string mapping keys.
- [`req-serialization-normalized-yaml-key-types`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-normalized-yaml-key-types) · **processing** — Prevents output parsing from changing mapping-key types.
- [`req-serialization-normalized-yaml-multiline`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-normalized-yaml-multiline) · **processing** — Defines lossless output presentation for multiline strings.
- [`req-serialization-normalized-yaml-ordering`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-normalized-yaml-ordering) · **processing** — Constrains serializer ordering behavior, not document values.
- [`req-serialization-normalized-yaml-examples`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-normalized-yaml-examples) · **guidance** — Provides informative presentation examples without affecting document validity.
- [`req-serialization-numbers`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-numbers) · **processing** — Concerns implementation number handling.
- [`req-serialization-schema-property`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-schema-property) · **guidance** — An authoring recommendation; $schema is optional.
- [`req-serialization-negotiation`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-negotiation) · **processing** — Concerns tool exchanges, not documents.
- [`req-serialization-untrusted`](/docs/specification/0.9.1-rc.2/serialization#req-serialization-untrusted) · **processing** — Resource limits of tools cannot be shown by a document fixture.

## 16. Conformance

- [`req-diagnostic-source-location`](/docs/specification/0.9.1-rc.2/conformance#req-diagnostic-source-location) · **processing** — Specifies validator diagnostic locations; this behavior is exercised by repository diagnostic tests rather than document fixtures.
- [`req-diagnostic-component-provenance`](/docs/specification/0.9.1-rc.2/conformance#req-diagnostic-component-provenance) · **processing** — Specifies component-reference resolution and diagnostic provenance, which document fixtures cannot validate as a conformance property.
- [`req-diagnostic-union-conditionals`](/docs/specification/0.9.1-rc.2/conformance#req-diagnostic-union-conditionals) · **processing** — Constrains schema authoring and repository schema checks, not the contents of an individual description.
- [`req-diagnostic-union-closure`](/docs/specification/0.9.1-rc.2/conformance#req-diagnostic-union-closure) · **processing** — Constrains schema authoring and repository schema checks, not the contents of an individual description.
- [`req-diagnostic-conditional-reduction`](/docs/specification/0.9.1-rc.2/conformance#req-diagnostic-conditional-reduction) · **processing** — Specifies validator error reduction and is tested by repository diagnostic tests rather than document fixtures.
- [`req-diagnostic-rule-attribution`](/docs/specification/0.9.1-rc.2/conformance#req-diagnostic-rule-attribution) · **processing** — Specifies validator rule attribution and is tested by repository diagnostic tests rather than document fixtures.
- [`req-diagnostic-detail`](/docs/specification/0.9.1-rc.2/conformance#req-diagnostic-detail) · **processing** — Defines the validation result format, checked against its result schema rather than document conformance fixtures.
- [`req-diagnostic-deduplication`](/docs/specification/0.9.1-rc.2/conformance#req-diagnostic-deduplication) · **processing** — Specifies validator diagnostic deduplication and is tested by repository diagnostic tests rather than document fixtures.
- [`req-conforming-implementation`](/docs/specification/0.9.1-rc.2/conformance#req-conforming-implementation) · **processing** — Concerns implementation behavior; its checkable parts are separate requirements.
- [`req-stricter-profile`](/docs/specification/0.9.1-rc.2/conformance#req-stricter-profile) · **processing** — Concerns implementation profiles.
- [`req-implementation-recommendations`](/docs/specification/0.9.1-rc.2/conformance#req-implementation-recommendations) · **processing** — Concerns implementation behavior.
- [`req-partial-support`](/docs/specification/0.9.1-rc.2/conformance#req-partial-support) · **processing** — Concerns implementation documentation.
- [`req-conformance-claim`](/docs/specification/0.9.1-rc.2/conformance#req-conformance-claim) · **processing** — Concerns implementation claims.
- [`req-diagnostic-rule`](/docs/specification/0.9.1-rc.2/conformance#req-diagnostic-rule) · **processing** — Concerns validator output; scripts/test-validation-rules.mjs checks it for the candidate validator on every fixture.
- [`req-rule-results`](/docs/specification/0.9.1-rc.2/conformance#req-rule-results) · **processing** — Concerns validator output; scripts/test-validation-rules.mjs checks the candidate validator's rule results against the validation result schema and every fixture citation.
- [`req-rule-results-executed`](/docs/specification/0.9.1-rc.2/conformance#req-rule-results-executed) · **processing** — Concerns validator behavior; scripts/test-validation-rules.mjs checks that every passed result of the candidate validator has a recorded evaluation.

## 17. Reusable Components and Local References

- [`req-component-limits`](/docs/specification/0.9.1-rc.2/components#req-component-limits) · **processing** — Resource limits of tools cannot be shown by a document fixture.

## 18. Document-oriented Serialization Ordering

- [`req-document-ordering-default`](/docs/specification/0.9.1-rc.2/document-ordering#req-document-ordering-default) · **guidance** — Recommends an authoring and serialization presentation policy; property order does not affect document conformance.
- [`req-document-ordering-algorithm`](/docs/specification/0.9.1-rc.2/document-ordering#req-document-ordering-algorithm) · **processing** — Concerns how serializers organize output, not a document value.
- [`req-document-ordering-collections`](/docs/specification/0.9.1-rc.2/document-ordering#req-document-ordering-collections) · **processing** — Constrains preservation of arrays and named-map entries during serialization.
- [`req-document-ordering-recognition`](/docs/specification/0.9.1-rc.2/document-ordering#req-document-ordering-recognition) · **processing** — Constrains serializer traversal and handling of unknown or opaque values.
- [`req-document-ordering-preservation`](/docs/specification/0.9.1-rc.2/document-ordering#req-document-ordering-preservation) · **processing** — Constrains serializer behavior when applying the presentation profile.

## Appendix A: Icon Object

- [`req-icon-client-formats`](/docs/specification/0.9.1-rc.2/appendices#req-icon-client-formats) · **runtime** — Constrains MCP clients that display icons.

Source: [`validation/unchecked-requirements.yaml`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/unchecked-requirements.yaml) at immutable tag [`v0.9.1-rc.2`](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft).
