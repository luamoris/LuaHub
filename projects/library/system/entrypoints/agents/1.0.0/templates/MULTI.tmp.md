---
created: "{{CREATED}}"
updated: "{{UPDATED}}"
version: {{DOCUMENT_REVISION}}
language: en
---

# AGENTS

Agent instructions and navigation for this LuaHub project.

## Contents

{{CONTENTS}}

## Project Entry Point

{{ENTRYPOINT_CONTEXT}}

## Project Manifest

Read `{{PROJECT_MANIFEST}}`.

## Context Resolution

This is a multi project and has no implementation of its own. Determine the affected project branches from its registered child manifests. Read the corresponding local `AGENTS.md` and `luahub.json` before working on those nodes. Traverse only necessary branches; each child resolves its own rule bindings. Work on this node's own metadata only when the task affects it.

## Rule Resolution

Resolve applicable rules through the owning project's `_rules/index.json` beside its manifest. Use their exact selected versions from the configured global LuaHub Library or the registered project-owned resources. Use the installed CLI's documented read-only lookup capability when available; otherwise inspect the local index and configured resources directly. Report unresolved applicable resources or conflicts and stop affected changes.

{{ROOT_PROTOCOL}}

<!-- LINKS -->

{{LINK_DEFINITIONS}}
