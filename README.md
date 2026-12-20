# LuaHub

A file-based system for organizing projects, documentation and reusable rules for AI-assisted development.

## Contents

- [Overview][overview]
- [Rules Library][library]
- [License][license]

## Overview

LuaHub separates project implementation from agent documentation and structured metadata. Markdown describes requirements and meaning, while JSON and JSON Schema define machine-readable data and contracts.

The planned tools will operate locally, with a shared Core serving a command-line interface, a local server and a web interface. Projects are intended to remain usable independently of the running application.

## Rules Library

Start with the [library index][library-index]. Its collections organize the available sets:

| Collection           | Purpose                                                       |
| -------------------- | ------------------------------------------------------------- |
| [META][meta]         | Library organization and metadata contracts.                  |
| [SYSTEM][system]     | Agent workflows, entry points and project document contracts. |
| [STANDARD][standard] | Language, technology, format and methodology standards.       |
| [ARCHITECTURE][architecture] | Project organization and architectural responsibility boundaries. |

Each rule set has its own metadata and versioned instructions, with schemas, templates and examples where applicable. Read the selected version's `RULES.md` and resource registry before applying it.

## License

LuaHub is distributed under the [MIT License][license-file].

<!-- LINKS -->

[overview]: #overview
[library]: #rules-library
[license]: #license

[library-index]: ./projects/library/library.json
[meta]: ./projects/library/meta/collection.json
[system]: ./projects/library/system/collection.json
[standard]: ./projects/library/standard/collection.json
[architecture]: ./projects/library/architecture/collection.json
[license-file]: ./LICENSE
