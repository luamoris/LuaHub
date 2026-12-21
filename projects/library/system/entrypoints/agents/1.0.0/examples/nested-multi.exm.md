---
created: "2026-12-07"
updated: "2026-12-07"
version: 1
language: en
---

# AGENTS

Agent instructions and navigation for this LuaHub project.

## Contents

- [Project Entry Point][project-entry-point]
- [Project Manifest][project-manifest]
- [Context Resolution][context-resolution]
- [Rule Resolution][rule-resolution]

## Project Entry Point

Read `../../../AGENTS.md`, the workspace root `AGENTS.md`, before acting. Its containing directory is the workspace root. Follow its universal workflow.

## Project Manifest

Read `./luahub.json`.

## Context Resolution

This is a multi project and has no implementation of its own. Determine the affected project branches from its registered child manifests. Read the corresponding local `AGENTS.md` and `luahub.json` before working on those nodes. Traverse only necessary branches; each child resolves its own rule bindings. Work on this node's own metadata only when the task affects it.

## Rule Resolution

Resolve applicable rules through the owning project's `_rules/index.json` beside its manifest. Use their exact selected versions from the configured global LuaHub Library or the registered project-owned resources. Use the installed CLI's documented read-only lookup capability when available; otherwise inspect the local index and configured resources directly. Report unresolved applicable resources or conflicts and stop affected changes.

<!-- LINKS -->

[project-entry-point]: #project-entry-point
[project-manifest]: #project-manifest
[context-resolution]: #context-resolution
[rule-resolution]: #rule-resolution
