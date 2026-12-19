-- Requires schema.exm.sql and seed.exm.sql.
-- Remaining capacity: event 10 = 9, event 20 = 8.
WITH booked_capacity AS (
    SELECT
        event_id,
        SUM(quantity) AS reserved_capacity
    FROM reservations
    WHERE cancelled_on IS NULL
    GROUP BY event_id
)
SELECT
    e.id,
    e.title,
    e.capacity - COALESCE(b.reserved_capacity, 0) AS remaining_capacity
FROM events AS e
LEFT JOIN booked_capacity AS b
    ON b.event_id = e.id
ORDER BY e.id;
