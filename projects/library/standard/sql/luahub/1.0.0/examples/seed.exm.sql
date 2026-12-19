-- Requires schema.exm.sql in an empty, isolated sample namespace.
-- These fixed identifiers are synthetic fixtures, not production seed policy.
INSERT INTO customers (id, email, display_name)
VALUES (1, 'alex@example.invalid', 'Alex');

INSERT INTO customers (id, email, display_name)
VALUES (2, 'sam@example.invalid', 'Sam');

INSERT INTO customers (id, email, display_name)
VALUES (3, 'lee@example.invalid', 'Lee');

INSERT INTO events (id, title, capacity)
VALUES (10, 'Workshop', 12);

INSERT INTO events (id, title, capacity)
VALUES (20, 'Seminar', 8);

INSERT INTO reservations (
    id,
    customer_id,
    event_id,
    quantity,
    booked_on,
    cancelled_on
)
VALUES (100, 1, 10, 2, DATE '2026-01-10', NULL);

INSERT INTO reservations (
    id,
    customer_id,
    event_id,
    quantity,
    booked_on,
    cancelled_on
)
VALUES (101, 2, 10, 1, DATE '2026-01-11', NULL);

INSERT INTO reservations (
    id,
    customer_id,
    event_id,
    quantity,
    booked_on,
    cancelled_on
)
VALUES (102, 1, 20, 1, DATE '2026-01-10', DATE '2026-01-12');
