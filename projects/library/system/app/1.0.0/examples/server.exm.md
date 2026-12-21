---
created: "2026-12-07"
updated: "2026-12-07"
version: 1
language: en
---

# Reading List API

HTTP service for storing a reader's saved articles and reading status.

## Contents

- [Functionality][functionality]
   - [Reading Lists][reading-lists]
   - [Access][access]
- [Data][data]
- [Limitations][limitations]

## Functionality

### Reading Lists

- Authenticated clients can create, retrieve, update and remove their own saved articles.
- Articles can be filtered by reading status.
- Malformed requests are rejected without committing changes.

### Access

Requests without a valid session are rejected for private reading-list operations. A client cannot retrieve another account's saved articles through these operations.

## Data

Article records, ownership and reading status persist in a relational database. Record creation and updates are transactional.

## Limitations

The service does not fetch or archive the contents of external articles.

<!-- LINKS -->

[functionality]: #functionality
[reading-lists]: #reading-lists
[access]: #access
[data]: #data
[limitations]: #limitations
