---
title: Catalog migration notes
description: Validation catalog migration notes for MCP Description 0.9.1-rc.2.
slug: docs/rules/0.9.1-rc.2/migration
sidebar:
  label: Migration notes
---

Use these notes when updating a consumer to the 0.9.1 draft. For individual
rule changes, follow the [history manifest](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/rule-changes/manifest.yaml)
and its contribution files. Read them from the same revision as the catalog.
See the [format changelog](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/CHANGELOG.md) for publication contracts.

## Example rule IDs

If you filter diagnostics by `rule`, use the catalog for the resolved snapshot.
The draft retires `mcpdesc.example.members` and splits its checks by field.

| Field | Earlier catalogs | Current draft |
|---|---|---|
| `examples` | `mcpdesc.example.members` | `mcpdesc.primitive-example.members` |
| `completionExamples` | `mcpdesc.example.members` | `mcpdesc.completion-example.members` |

Match both new IDs to keep a combined filter. Keep the original ID for
historical reports. The split changes rule attribution and individual rule
results. Document validity and the diagnostic code `schema-validation`
remain unchanged by the split.

## Collection handling

| Input | What to preserve |
|---|---|
| Root primitive list | Omission makes no assertion. An empty list asserts that the list is empty in context. Keep that distinction in protocol views and merges. |
| Primitive `tags`, `icons` and example maps | Accept empty values. Keep explicit values during serialization even when merge treats omission as equivalent. |
| Primitive `elicitations` | Omit for unknown behavior. Use `[]` only when no applicable path uses MCP elicitation. A populated list can be partial. |

A [native list projection](/docs/specification/0.9.1-rc.2/versioning#req-native-projection-list-empty)
can return `[]` for an omitted list. Do not infer server inventory from this
result. An individual request with no applicable declaration still fails
with `projection-declaration-not-applicable`.

## Elicitation diagnostics and views

When a Tool declares `elicitations: []`, an elicitation step in an interaction
example produces `interaction-example-elicitation-empty-conflict`. A named
reference also produces `unknown-elicitation-declaration` at the reference.
The 0.9.0 schema rejected the empty array itself.

An [effective view](/docs/specification/0.9.1-rc.2/versioning#req-view-projection-elicitations)
preserves an explicit empty array. Omit the field when filtering removes
the last entry of a populated array. A [merge](/docs/specification/0.9.1-rc.2/versioning#req-merge-elicitations)
must report a conflict for incompatible same-version assertions.

## Requirement coverage

Read [unchecked requirements](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/unchecked-requirements.yaml) separately from
rule results. Consumers and producers still need to check obligations that
depend on external context or on comparing the inputs and outputs of an operation.

:::note[Mirrored migration notes]
These notes mirror [the upstream source](https://github.com/mcpdesc/mcpdesc-specification/blob/v0.9.1-rc.2/spec/draft/validation/catalog-changes-0.9.1.md) at tag `v0.9.1-rc.2`.
:::
