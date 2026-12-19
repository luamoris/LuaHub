-- Requires schema.exm.sql and seed.exm.sql.
-- SQL-standard FETCH syntax requires target feature support.
-- Illustrative fixed values only. Bind actual cursor and size in production.
SELECT
    id,
    booked_on,
    quantity
FROM reservations
ORDER BY booked_on, id
FETCH FIRST 2 ROWS ONLY;

-- After cursor (2026-01-10, 102), the next row is reservation 101.
SELECT
    id,
    booked_on,
    quantity
FROM reservations
WHERE booked_on > DATE '2026-01-10'
    OR (booked_on = DATE '2026-01-10' AND id > 102)
ORDER BY booked_on, id
FETCH FIRST 2 ROWS ONLY;
