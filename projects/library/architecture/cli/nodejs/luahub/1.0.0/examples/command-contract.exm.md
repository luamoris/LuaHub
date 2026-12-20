# Command Contract Example

| Item | Contract |
| --- | --- |
| Canonical command | `file create` |
| Aliases | f c |
| Inputs | Existing target directory, supplied explicitly. |
| Effects | Create one named file, never overwrite. |
| Preview | Report the intended target with `applied=false`; do not write. |
| Result | Canonical operation, stages, intended changes and application status. |
| Failure | Usage error, missing directory or existing target. |
| Exit | 0 success, 1 operation failure, 2 usage error. |

The full executable JavaScript example demonstrates this contract. Larger applications define their own operation-specific result structures and constraints.
