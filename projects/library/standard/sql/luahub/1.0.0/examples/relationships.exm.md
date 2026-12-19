# Modeling Relationships

A customer can register several reservations. Each reservation refers to exactly one customer and one event. Both references are mandatory. Each event can have zero or more reservations.

| Relation | Grain | Identity |
| --- | --- | --- |
| customers | One customer | id; email also unique in this sample domain |
| events | One event | id |
| reservations | One booking | id |

The bridge represents a booking with its own quantity, date and cancellation state. It is not equivalent to unique membership of a customer in an event: several bookings are valid in this sample.

If the actual domain instead allows exactly one booking per customer and event, enforce that pair's uniqueness. Do not silently add such a constraint to the sample domain.

The schema enforces local facts and references. Total active booked quantity not exceeding event capacity is a cross-row invariant requiring additional concurrency-safe enforcement. The example SQL is deliberately not a complete reservation application.
