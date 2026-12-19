# Reservation Capacity Contract

## Responsibility

Maintain independent capacity accounting for one reservation pool. This is an in-memory counter example, not a persistent booking service.

## Invariants

- Capacity is a nonnegative integer within the supported implementation range.
- Reserved is an integer between zero and capacity, inclusive.
- Capacity cannot change during the object's lifetime.
- Available is derived as capacity minus reserved.

## Operations

| Operation | Preconditions | Successful Result | Rejected Result |
| --- | --- | --- | --- |
| Create | Valid capacity. | Reserved is zero. | No usable object is created. |
| Reserve | Positive count within the supported range and not greater than available. | Reserved increases by count. | Invalid count produces an input error; insufficient capacity returns false. State is unchanged. |
| Release | Positive count within the supported range and not greater than reserved. | Reserved decreases by count. | Invalid count produces an input error; insufficient reservations returns false. State is unchanged. |
| Available | Valid instance. | Derived available count. | Not applicable for a valid instance. |

All operations execute sequentially under one owner. Concurrent access, persistence and actual booking identity require additional contracts and are outside this example.

## Design

The counter and fixed capacity are internal to the owner. Callers receive values rather than mutable references to its state. No repository, abstract base class, factory, setter or event mechanism is needed.

## Verification Cases

| Input or Sequence | Expected Outcome |
| --- | --- |
| Create capacity 5 | Available is 5. |
| Reserve 3 | Success; available is 2. |
| Reserve 3 again | Rejected; available remains 2. |
| Release 2 | Success; available is 4. |
| Release 2 again | Rejected; available remains 4. |
| Reserve or release 0 | Input error; state unchanged. |
| Create negative capacity | Input error. |
| Create separate instances | Changes to one do not change another. |

These cases are a language-neutral verification specification, not executed results.
