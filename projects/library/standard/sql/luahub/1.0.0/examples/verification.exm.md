# Reservation Database Verification

Assume a fresh isolated schema and the sample fixtures. Each mutating scenario has independent setup and cleanup.

| Case | Expected observation |
| --- | --- |
| Insert a reservation with quantity 0. | Rejected by the quantity constraint; no invalid row remains. |
| Insert a reservation referring to an absent event. | Rejected by referential integrity. |
| Insert an existing customer email with another identity. | Rejected by business uniqueness. |
| Read events with active booking totals. | Event 10 has total 3; event 20 has total 0 and remains visible. |
| Read customers without active bookings. | Customer 3 only. |
| Roll back a valid customer edit. | Original customer state is restored. |
| Compete for the last available place. | With the additional capacity enforcement implemented, at most one competing request succeeds. |
| Upgrade an existing data fixture. | All required data and constraints match the expected target state. |

The capacity case requires an additional mechanism not implemented by the illustrative schema. Constraint and query examples must be tested with actual supported engine semantics. No test has been executed.
