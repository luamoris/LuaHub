# State Transition Testing

## Basis

A draft can be submitted. A submitted item can be approved or rejected. Approved and rejected items are terminal.

| Starting State | Action | Expected State | Expected Result |
| --- | --- | --- | --- |
| Draft | Submit | Submitted | Accepted. |
| Draft | Approve | Draft | Reject. |
| Submitted | Approve | Approved | Accepted. |
| Submitted | Reject | Rejected | Accepted. |
| Submitted | Submit again | Submitted | Reject. |
| Approved | Reject | Approved | Reject. |
| Rejected | Approve | Rejected | Reject. |

Each row begins with a fresh fixture establishing the stated starting state. Include relevant side-effect checks and a workflow case exercising the supported transition sequence.

Do not infer that a transition occurred merely from a success notification. Observe the actual authoritative state.
