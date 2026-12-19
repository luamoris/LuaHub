# Concurrent Capacity Reservation

Event capacity is 5, with 4 places booked. Two independent transactions request the last place.

A READ COMMITTED design can serialize writers through a shared event-row lock, followed by a separate query to observe committed bookings after the lock is acquired. Every operation affecting the invariant must cooperate, including changes to capacity and active bookings.

A transaction using REPEATABLE READ cannot assume a new statement will refresh its established snapshot. A SERIALIZABLE design instead uses the supported serializability guarantees and retries the entire transaction on a serialization failure.

Expected result: only one additional request succeeds, final capacity remains valid, and any retry recomputes from a fresh transaction. This is a verification scenario, not an executed test.
