---
created: "2026-12-14"
updated: "2026-12-14"
version: 1
language: en
---

# LuaHub

A file-based system for organizing projects, documentation and reusable rules for AI-assisted development.

## Contents

- [Overview][overview]
- [Development Status][status]
- [Rules Library][library]
- [License][license]

## Overview

LuaHub separates project implementation from agent documentation and structured metadata. Markdown describes requirements and meaning, while JSON and JSON Schema define machine-readable data and contracts.

The planned tools will operate locally, with a shared Core serving a command-line interface, a local server and a web interface. Projects are intended to remain usable independently of the running application.

## Development Status

The project is in early development. Work currently focuses on the rules library; Core, CLI, Server and Web are not implemented yet.

## Rules Library

Start with the [library index][library-index]. Its collections organize the available sets:

| Collection           | Purpose                                                       |
| -------------------- | ------------------------------------------------------------- |
| [META][meta]         | Library organization and metadata contracts.                  |
| [SYSTEM][system]     | Agent workflows, entry points and project document contracts. |
| [STANDARD][standard] | Reusable development and documentation standards.             |

Each rule set has its own metadata and versioned instructions, with schemas, templates and examples where applicable. Read the selected version's `RULES.md` and resource registry before applying it.

## License

LuaHub is distributed under the [MIT License][license-file].

<!-- LINKS -->

[overview]: #overview
[status]: #development-status
[library]: #rules-library
[license]: #license

[library-index]: ./projects/library/library.json
[meta]: ./projects/library/meta/collection.json
[system]: ./projects/library/system/collection.json
[standard]: ./projects/library/standard/collection.json
[license-file]: ./LICENSE
