-- Requires schema.exm.sql and seed.exm.sql.
-- One row per event. Expected active quantities: event 10 = 3, event 20 = 0.
SELECT
    e.id AS event_id,
    e.title,
    COUNT(r.id) AS active_reservations,
    COALESCE(SUM(r.quantity), 0) AS reserved_capacity
FROM events AS e
LEFT JOIN reservations AS r
    ON r.event_id = e.id
    AND r.cancelled_on IS NULL
GROUP BY e.id, e.title
ORDER BY e.id;
