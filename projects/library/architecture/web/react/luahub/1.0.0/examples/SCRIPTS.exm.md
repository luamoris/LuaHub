---
created: 2026-12-16
updated: 2026-12-16
version: 1
language: en
---

# Scripts

## Contents

- [Content Check][content-check]

## Content Check

| Field | Description |
| --- | --- |
| Path | `scripts/CheckContent.mjs` |
| Purpose | Validate declarative application content. |
| Invocation | `node scripts/CheckContent.mjs` from the project root. |
| Inputs | `src/content/` and established content contracts. |
| Outputs | Diagnostics and exit status. |
| Dependencies | Node.js and the established content validator. |
| Consumers | `npm run check:content`. |
| Side Effects | None; source content remains unchanged. |
| Failure Behavior | Report invalid input and return a nonzero exit status. |
| Repeatability | Identical inputs produce equivalent validation results. |

This describes an illustrative tool contract, not an included implementation.

<!-- LINKS -->

[content-check]: #content-check
