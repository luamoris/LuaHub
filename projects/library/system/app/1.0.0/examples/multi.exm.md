---
created: "2026-12-07"
updated: "2026-12-07"
version: 1
language: en
---

# Reading Workspace

An integrated system for saving articles and tracking reading progress from a browser.

## Contents

- [Projects][projects]
- [Functionality][functionality]
- [Integrations][integrations]
- [Limitations][limitations]

## Projects

| Project | Responsibility |
| --- | --- |
| Reading Client | Browser interface for personal reading lists. |
| Reading List API | Account-scoped reading-list operations and persistence. |

## Functionality

- A signed-in reader can browse and update a personal reading list through the browser interface.
- Reading status persists when the browser is closed and is available on subsequent authenticated visits.

## Integrations

Reading Client sends reading-list requests to Reading List API. The service validates access and owns persisted records. The client presents service errors without claiming a failed update succeeded.

## Limitations

The system does not archive article contents or synchronize reading progress with external services.

<!-- LINKS -->

[projects]: #projects
[functionality]: #functionality
[integrations]: #integrations
[limitations]: #limitations
