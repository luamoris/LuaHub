-- Requires schema.exm.sql and seed.exm.sql; use independent fixtures.
-- Transfer one booked place between reservations for the same event.
-- For an actual capacity-controlled operation, establish the required
-- concurrency coordination before reading or changing the reservations.
-- Both updates must affect exactly one row before committing in a real
-- executor. This illustration does not implement the executor's checks.
-- Verify transaction syntax and executor autocommit in the target.
START TRANSACTION;

UPDATE reservations
SET quantity = quantity - 1
WHERE id = 100
    AND event_id = 10
    AND cancelled_on IS NULL
    AND quantity > 1;

UPDATE reservations
SET quantity = quantity + 1
WHERE id = 101
    AND event_id = 10
    AND cancelled_on IS NULL;

COMMIT;
