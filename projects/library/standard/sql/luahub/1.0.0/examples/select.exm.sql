-- Requires schema.exm.sql and seed.exm.sql.
-- One row per active reservation; expected reservation IDs: 100, 101.
SELECT
    r.id AS reservation_id,
    c.display_name,
    e.title AS event_title,
    r.quantity,
    r.booked_on
FROM reservations AS r
INNER JOIN customers AS c
    ON c.id = r.customer_id
INNER JOIN events AS e
    ON e.id = r.event_id
WHERE r.cancelled_on IS NULL
ORDER BY r.booked_on, r.id;
