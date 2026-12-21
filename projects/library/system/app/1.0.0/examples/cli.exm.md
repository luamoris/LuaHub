---
created: "2026-12-07"
updated: "2026-12-07"
version: 1
language: en
---

# Folder Summary

Command-line utility for inspecting local directory contents.

## Contents

- [Functionality][functionality]
   - [Commands][commands]
   - [Output][output]
- [Limitations][limitations]

## Functionality

### Commands

| Command | Behavior |
| --- | --- |
| `scan` | Reports the number and total size of matching files. |
| `compare` | Compares two directory summaries without changing the directories. |

Help and version information are available through their corresponding options.

### Output

The default output is human-readable. JSON mode emits a structured result without progress text in the result stream.

Invalid input and inaccessible required paths produce diagnostics and a nonzero exit status.

## Limitations

The utility only reads local directories. It does not modify files or access remote storage.

<!-- LINKS -->

[functionality]: #functionality
[commands]: #commands
[output]: #output
[limitations]: #limitations
