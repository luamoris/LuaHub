# Example: authorized implementation, tests not run

This illustrative scenario is not a report of actual executed project work.

User request: "Fix the documented empty-list behavior and add a regression test."

| Stage | Example agent action |
| --- | --- |
| Context | Locate the owning single project's manifest, rules and entity index. |
| Analysis | Read the existing list implementation, its contract and tests. Identify the existing owner and avoid adding a duplicate utility. |
| Planning | Fix the empty-list branch, add one regression test and update the existing entity description if affected. Identify expected empty-list output. |
| Approval | The direct request authorizes the scoped implementation and test preparation, but not execution. |
| Implementation | Register or resume the approved task; modify only the existing behavior and test file. |
| Testing | Prepare the regression test. Mark it not run because execution was not requested. |
| Documentation | Update affected automatic-permission records; report any approval-mode write that remains pending. |
| Validation | Inspect the actual changes and perform permitted read-only metadata checks. Do not execute project code. |
| Completion | Report actual changed files, the prepared test and its not-run status. Leave runtime acceptance pending if required. |

## Illustrative completion

- Implementation: empty-list branch updated.
- Verification: regression test prepared; execution not authorized and not run.
- Documentation: affected records updated only where write permission allowed.
- Remaining: runtime acceptance if required; request permission to run the relevant test when appropriate.

A completed code change is not evidence that the regression test passed.
