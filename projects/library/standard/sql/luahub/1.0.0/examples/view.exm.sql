-- Requires schema.exm.sql; use a fresh isolated namespace.
CREATE VIEW active_reservations AS
SELECT
    id,
    customer_id,
    event_id,
    quantity,
    booked_on
FROM reservations
WHERE cancelled_on IS NULL;

-- The view is a read contract in this example, not authorization.
SELECT
    id,
    event_id,
    quantity
FROM active_reservations
ORDER BY id;
