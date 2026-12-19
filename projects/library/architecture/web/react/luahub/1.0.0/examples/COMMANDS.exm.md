---
created: 2026-12-16
updated: 2026-12-16
version: 1
language: en
---

# Commands

## Contents

- [Command Interface][commands]

## Command Interface

| Invocation | Purpose | Output | Version effect |
| --- | --- | --- | --- |
| `npm run dev` | Start Vite development server. | Local development session. | None. |
| `npm run build` | Prepare production output. | `dist/`. | None. |
| `npm run preview` | Inspect an existing production build locally. | Local preview session. | None. |
| `npm run check:content` | Validate local content. | Diagnostic exit status. | None. |

Prerequisites: compatible Node.js, installed locked dependencies and required public configuration. Commands propagate failures. None publishes artifacts. The content command assumes the corresponding script has been implemented and registered. Preview is not production hosting.

<!-- LINKS -->

[commands]: #command-interface
