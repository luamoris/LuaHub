-- Requires schema.exm.sql and seed.exm.sql.
-- Customers without active reservations: customer 3.
SELECT
    c.id,
    c.display_name
FROM customers AS c
WHERE NOT EXISTS (
    SELECT 1
    FROM reservations AS r
    WHERE r.customer_id = c.id
        AND r.cancelled_on IS NULL
)
ORDER BY c.id;
