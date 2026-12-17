---
created: 2026-12-16
updated: 2026-12-16
version: 1
language: en
---

# Scripts

## Contents

- [Check Content][check-content]

## Check Content

| Field | Description |
| --- | --- |
| Name | Check Content |
| Path | `scripts/CheckContent.mjs` |
| Purpose | Validate authored portfolio content against its established contract. |
| Inputs | `src/content/portfolio.json` and the project content contract. |
| Outputs | Diagnostic messages and exit status. |
| Dependencies | Project Node.js runtime and established validation implementation. |
| Consumers | `npm run check:content`. |
| Side Effects | None beyond diagnostics. |
| Execution | `node scripts/CheckContent.mjs` from the project root. |
| Failure Behavior | Nonzero exit status for invalid content or unsuccessful reads. |

This describes an illustrative tool contract, not an included executable script.

<!-- LINKS -->

[check-content]: #check-content
