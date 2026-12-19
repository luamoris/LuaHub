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

| Command | Purpose | Output | Version effect |
| --- | --- | --- | --- |
| `npm run dev` | Start the development server. | Local development session. | None. |
| `npm run build` | Create production output. | `.next/` or configured export output. | None. |
| `npm run start` | Start a previously built Node.js deployment. | Local production server. | None. |
| `npm run check:content` | Validate local declarative data through the registered script. | Diagnostic exit status. | None. |

Prerequisites: installed locked dependencies and the project's required configuration. The start command applies only to the server deployment mode. A static export is served by its target static host. Commands propagate failures; none publishes or changes the version. The content check command is illustrative and assumes the script described in SCRIPTS.md is implemented and registered.

<!-- LINKS -->

[commands]: #command-interface
