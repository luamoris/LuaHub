# Example: unresolved approval and required verification

This is an illustrative scenario.

User request: "Apply the schema migration and update its documentation." The request identifies the intended change but does not authorize destructive production data migration. The agent determines that a protected data operation and an approval-mode documentation write are required, and the precise destructive effects or affected document have not been authorized.

| Action | Decision |
| --- | --- |
| Read existing schema, migration policy and references | Proceed within read-only task scope. |
| Prepare non-destructive migration changes and necessary tests | Proceed only where the implementation scope explicitly allows them and they cannot cause the blocked effect. |
| Execute production migration | Pause; obtain explicit authorization for the target and effects. |
| Modify approval-mode document | Pause unless the user explicitly authorizes that specific write. |
| Run integration tests | Do not run until execution is authorized. |
| Report pending work | Identify the exact operation, reason, and required user decision. |

## Illustrative outcome

- Prepared migration code and tests, if authorized; production data unchanged.
- Required execution and acceptance remain pending.
- Documentation requiring separate authorization remains pending.
- Task is not accepted as fully completed.

Do not weaken the protection settings, choose an unrelated workaround, or mark migration success without evidence. If the user later authorizes the exact blocked actions, verify that context and scope remain current before resuming.
