-- Requires schema.exm.sql and seed.exm.sql; window support is required.
-- Event 10: reservation 100 -> 2, reservation 101 -> 3.
SELECT
    id,
    event_id,
    booked_on,
    quantity,
    SUM(quantity) OVER (
        PARTITION BY event_id
        ORDER BY booked_on, id
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS running_quantity
FROM reservations
WHERE cancelled_on IS NULL
ORDER BY event_id, booked_on, id;
