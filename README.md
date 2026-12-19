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
| [STANDARD][standard] | Language, technology, format and methodology standards.       |
| [ARCHITECTURE][architecture] | Project organization and architectural responsibility boundaries. |

Each rule set has its own metadata and versioned instructions, with schemas, templates and examples where applicable. Read the selected version's `RULES.md` and resource registry before applying it.

The four-collection contract uses library schema 1 and is documented in [META 1.0.0][meta-rules]. The library is still preparing its first release; the existing 1.0.0 edition is updated in place during this development phase. Architecture contains six product-type categories: desktop, web, server, library, ui-library and cli. Specialized categories are desktop/windows, web/react and web/react-nextjs, each containing a luahub rule set. Windows desktop, React and React Next.js architectures are prepared as 1.0.0 with rules, templates and examples. Server, library, ui-library and cli retain their existing direct luahub beta scaffolds without specialized subcategories. Rule sets use the existing metadata and project binding mechanisms, without implicit dependencies on language or technology standards.

XML is prepared as 1.0.0 with one template and six examples, including an illustrative XSD contract. MSBuild is prepared as 1.0.0 with three templates and eight examples covering native and managed projects, shared configuration and incremental operations. The empty Rust scaffold has been removed from the current development scope. WinUI 3 is prepared as 1.0.0 with five templates and sixteen examples. Qt is prepared as 1.0.0 with three templates and sixteen example resources. Win32 is prepared as 1.0.0 with two templates and seven examples. CMake is prepared as 1.0.0 with three templates and eleven examples. PowerShell is prepared as 1.0.0 with five templates and fourteen examples. Python is prepared as 1.0.0 with six templates and twenty-five examples. OOP is prepared as 1.0.0 with two language-neutral Markdown templates and eight examples. Testing is prepared as 1.0.0 with four language-neutral Markdown templates and fourteen examples. SQL is prepared as 1.0.0 with five templates and seventeen examples. PostgreSQL is prepared as 1.0.0 with seven templates and twenty examples. A global consistency review is planned after all standard and architecture rule sets have been populated.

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
[architecture]: ./projects/library/architecture/collection.json
[meta-rules]: ./projects/library/meta/library/1.0.0/RULES.md
[license-file]: ./LICENSE
