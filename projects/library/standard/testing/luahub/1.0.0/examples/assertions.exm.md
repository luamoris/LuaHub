# Meaningful Assertions

## Basis

An operation reserves a positive count from a fixed-capacity pool, rejecting a count larger than the available amount without mutating state. A rejected request does not publish a success notification.

## Case A

Starting available capacity: 5. Requested amount: 3.

Expected: accepted, available capacity is 2.

A test checking only that an error was not raised is insufficient.

## Case B

Starting available capacity: 5. Requested amount: 6.

Expected: rejected, available remains 5, no success notification is published.

Checking just the rejection result omits the required no-mutation guarantee.

## Case C

Starting available capacity: 0. Requested amount: 1.

Expected: rejected, available remains 0.

A generic truthiness assertion for available capacity would incorrectly interpret a valid zero value as failure.

The complete assertions are derived from specified behavior and must not be copied from current implementation output.
