---
title: 'MCP Description 0.9.1: Clearer root-list semantics'
description: 'MCP Description 0.9.1 clarifies root-list semantics for observed and complete server surfaces in MCP Description documents.'
date: 2026-12-26
author: Stève Sfartz
draft: false
---

**MCP Description 0.9.1 is now stable, with clearer root-list semantics for observed and complete server surfaces.** What began as a small interoperability fix became a closer examination of what a description says—and does not say—about an MCP server.

The release grew out of testing and conversations at API Days Paris, where the participants shared a growing need for governance and description-driven workflows around MCP gateways. Teams need a dependable way to describe the MCP surface they intend to expose at design time, compare it with what they observe, and understand how that surface changes across a server's lifecycle.

## A small gap with a bigger question behind it

While testing popular MCP servers through gateways, a compatibility gap was identified involving MCPHub and the Hugging Face MCP server: an empty `arguments` list could be passed for a prompt with no arguments.

MCP Description 0.9.0 and previous versions did not accept `arguments: []`. The format originally assumed that the `arguments` field would be omitted rather than present and empty. Version 0.9.1 fixes this incorrect assumption.

The fix raised broader questions: **when an MCP Description document omits a list, does that mean the list is empty — or simply that we do not know?**

Also, how should we interpret an MCP Description document: **does it describe a complete surface or a particular observation captured through a connection?** The specification calls this [applicable context and observation](/docs/specification/0.9.1/terminology/#22-definitions). This distinction is particularly important for root primitive lists.

## Describing a surface without overstating what we know

In 0.9.1, the root primitive lists for tools, resources, resource templates, and prompts each have three distinct states:

- **Omitted:** the document makes no assertion for that primitive list.
- **Empty:** the author asserts that the list is empty.
- **Populated:** the author asserts that the listed declarations constitute the complete list for the applicable context and protocol versions.

This distinction lets a document describe some parts of a server's surface without accidentally claiming knowledge of the rest. It also matters when describing an observation: a completed discovery reflects what was visible in a particular context and at a particular time—not necessarily what every user will see or what the server will expose tomorrow.

A present list is an author's assertion, not proof of current server behavior or authorization. An omitted root list makes no assertion about that list: for example, discovery may have failed or been incomplete. It should not be mistaken for an empty list.

The discussion in [mcpdesc/mcpdesc-specification#126](https://github.com/mcpdesc/mcpdesc-specification/issues/126) traces the reasoning behind these root list assertions. 

A related discussion in [mcpdesc/mcpdesc-specification#130](https://github.com/mcpdesc/mcpdesc-specification/issues/130) explores how context affects conclusions about changes between descriptions. 

The [0.9.0-to-0.9.1 migration guide](/docs/specification/0.9.1/guides/migration-0.9-to-0.9.1#primitive-list-assertions) explains how to interpret the lists in 0.9.1 documents.

## Elicitation needed its own answer

Elicitation brought another wrinkle. A declared elicitation is not the same kind of statement as a complete list of tools or prompts.

In 0.9.1, an omitted `elicitations` list makes no assertion; an empty list asserts that no fulfillment path in the described context and protocol scope uses MCP elicitation; and a populated list describes elicitations without claiming to enumerate every possible one. See the [elicitation specification](/docs/specification/0.9.1/elicitation/) for the details.

What looked like a quick empty-array fix for prompt arguments became a couple of weeks of specification work. That iteration was worthwhile: the 0.9.1 format now gives `mcpdesc` authors a clearer vocabulary for distinguishing an assertion of absence from a lack of information. In turn, it provides richer information that design and runtime tooling can use.

## Making validation changes traceable

Once the specification work was done, [another gap](https://github.com/mcpdesc/mcpdesc-specification/issues/132) was identified during the final review. The recently introduced Validation Rules Catalog described individual rules, but it did not yet provide a changelog and full history connecting rule changes to their origins.

The additional work took another week. The [0.9.1 rules changelog](/docs/rules/0.9.1/changelog/) now shows which rules were introduced, updated, or retired and links changes to their originating change proposals or maintenance records.

## Updated tools

The **core** and **validator** libraries, the **mcpdesc Editor** component, and the hosted [Live Editor](https://editor.mcpdesc.org/) support MCP Description 0.9.1.

- [`mcpcontract` CLI 2.4.0](https://www.npmjs.com/package/@cisco_open/mcptoolkit-contract/v/2.4.0) supports MCP Description 0.9.1.
- [`mcpmock` CLI 2.0.0](https://www.npmjs.com/package/@cisco_open/mcptoolkit-mock/v/2.0.0) has been updated from 0.8.0 to 0.9.1 format support. Its MCP protocol runtime support remains on legacy protocol versions up to `2025-11-25`; support for modern `2026` protocol revisions is not yet available.

There are other improvements, including new discovery and reporting features for the `mcpcontract dump` command to help agents troubleshoot when observing live servers.

The compatibility goal is that valid 0.9.0 documents remain valid when retargeted to 0.9.1, but validity does not guarantee unchanged meaning. In particular, a populated root list that was partial in 0.9.0 asserts completeness in 0.9.1. Review the [migration guide](/docs/specification/0.9.1/guides/migration-0.9-to-0.9.1/) and validate the retargeted document.

## Closing notes

If you joined one of our sessions at API Days Paris, it was great meeting you. Thank you for the conversations and feedback that helped shape this release.

If you could not join us, **[the slides are available](https://speakerdeck.com/stevesfartz/why-mcp-needs-an-openapi-moment-governance-fost-paris-dec2026)**.

Try the [Live Editor](https://editor.mcpdesc.org/), read the [0.9.1 specification](/docs/specification/0.9.1/), and share your experience in the [{mcpdesc} discussions](https://github.com/orgs/mcpdesc/discussions) space: how are you approaching design, governance, and change management for MCP servers?
