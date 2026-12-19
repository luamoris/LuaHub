# Selecting Test Levels

## Behavior

An authorized reservation request decreases available capacity and persists the new reservation. The user sees the confirmed result only after the required commit.

| Verification Objective | Suitable Scope | Meaningful Observation |
| --- | --- | --- |
| Reject a nonpositive count. | Unit | Input failure and unchanged state. |
| Update capacity correctly. | Unit | Exact remaining capacity. |
| Enforce persistence constraints. | Integration with real isolated storage | Stored value and rejected conflicting update. |
| Preserve state if storage fails. | Integration or focused fault-injection case | Observed valid failure state and no false confirmation. |
| Complete the user reservation workflow. | End-to-end | Authorized request, actual persisted reservation and visible confirmed result. |
| Satisfy agreed product acceptance criteria. | Acceptance | Evidence for the agreed user outcome in the required environment. |

A test with an in-memory substitute can verify orchestration. It cannot prove the real storage constraints. The same behavior may be checked at more than one level when distinct boundaries matter.
