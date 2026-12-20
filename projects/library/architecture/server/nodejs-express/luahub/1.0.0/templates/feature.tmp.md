# <Endpoint or Application Operation>

## Contract

<HTTP method/path where applicable, actual operation, validated input, output and failure semantics.>

## Layer Ownership

| Layer | Actual owner |
| --- | --- |
| Routes | <Registration and middleware scope> |
| Controllers | <HTTP translation> |
| Services | <Business operation> |
| Persistence | <Model/repository or other actual access mechanism> |

Omit a row when the responsibility requires no independent file.

## Access and Cross-Domain Behavior

<Trusted actor, resource scope, owning operations, transaction boundary and external effects.>

## Verification

<Relevant isolated cases and execution prerequisites.>
