# Enforcing Reservation Capacity

## Invariant

For each event, the sum of active reservation quantities must not exceed its capacity. Positive quantities and foreign keys alone do not enforce it.

## Concurrent Case

Event capacity is 5, with 4 places already reserved. Two transactions independently attempt to reserve one more place. Both must not succeed.

## Design

Select a supported mechanism that serializes decisions affecting the invariant. For example, take the same exclusive event-row lock in every capacity-affecting transaction, then read the current qualifying reservations under a visibility policy that includes the latest committed modifications. Check available capacity, write the reservation and commit while holding the lock.

Changes to capacity, cancellation, reactivation and quantity must participate in the same coordination contract. A previously acquired snapshot that cannot see the earlier writer is insufficient. Verify exact lock and visibility semantics in the selected DBMS; the lock alone is not a universal proof.

Alternatively, maintain an atomically constrained capacity counter with transactional updates to bookings, or use a proven serializable transaction strategy with bounded whole-transaction retries.

## Expected Verification

At most one of the two competing requests succeeds; final active total is at most 5. Verify the actual outcome using distinct controlled sessions. This is a designed scenario, not an executed test.
