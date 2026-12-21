---
created: "2026-12-07"
updated: "2026-12-07"
version: 1
language: en
---

# Text Tokens

JavaScript library for transforming plain text into a sequence of typed tokens.

## Contents

- [Functionality][functionality]
   - [Public API][public-api]
- [Integrations][integrations]
- [Limitations][limitations]

## Functionality

### Public API

- Tokenizes input into text, number and separator tokens.
- Preserves the original input order and token boundaries.
- Returns an empty token list for empty text.
- Reports unsupported input types without mutating caller data.

## Integrations

The package exposes an ESM entrypoint usable in the supported browser and Node.js environments. Tokenization requires no network or file-system access.

## Limitations

The library does not parse markup or provide language-specific grammatical analysis.

<!-- LINKS -->

[functionality]: #functionality
[public-api]: #public-api
[integrations]: #integrations
[limitations]: #limitations
