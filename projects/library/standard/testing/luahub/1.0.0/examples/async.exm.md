# Asynchronous Stale Result Scenario

## Basis

When a newer refresh starts, an older completion must not overwrite the newer displayed data.

## Arrange

Use two controllable refresh operations, A and B. The harness can independently signal their completion. Start A, then B.

## Act and Assert

| Action | Expected Observation |
| --- | --- |
| Complete B with label "current". | The displayed label becomes "current". |
| Complete A with label "old". | The displayed label remains "current". |
| End scenario. | Both owned operations are observed or released according to the lifecycle contract. |

Wait for meaningful synchronization conditions with a bounded timeout rather than sleeping for a fixed arbitrary duration. A complete test must observe the old result's handling before verifying that no overwrite occurred.

The scenario does not prove every possible scheduler interleaving. Additional cancellation, failure and shutdown cases are required if relevant to the contract.
