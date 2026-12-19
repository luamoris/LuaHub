# Access Decision Table

## Basis

A document can be modified only by an authenticated actor with edit permission when the document is not archived.

| Authenticated | Edit Permission | Archived | Expected Effect |
| --- | --- | --- | --- |
| No | Irrelevant | Irrelevant | Reject; no mutation. |
| Yes | No | No | Reject; no mutation. |
| Yes | No | Yes | Reject; no mutation. |
| Yes | Yes | Yes | Reject; no mutation. |
| Yes | Yes | No | Accept; apply the authorized change. |

"Irrelevant" consolidates outcomes where the specified condition cannot change the decision. It does not assert that every combination was executed.

For every denied scenario verify that the stored document and related effects remain unchanged. For the accepted case verify the actual intended change.

These are planned scenarios. No authentication or storage system has been exercised.
