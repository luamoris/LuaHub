# Investigating an Unreliable Test

## Observed Symptom

Assume a refresh test sometimes fails because it checks the displayed text before asynchronous work completes.

## Investigation

- Preserve the original failing observation and run context.
- Identify the actual completion condition.
- Determine whether product behavior violates the contract or the test assumes an unsupported timing guarantee.
- Replace arbitrary delay with bounded synchronization when that addresses the cause.
- Retain the expected output assertion after synchronization.

If the product fails to finish within its required contract, the test must still report that failure.

A temporary quarantine requires a repair obligation and an explicit account of the missing verification. A favorable rerun does not erase the earlier failure.

This is an illustrative investigation process, not an observed project result.
