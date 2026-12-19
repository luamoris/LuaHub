-- Sample reservation domain. Use an empty, isolated namespace.
-- Identifiers are supplied explicitly to avoid engine-specific generation.
CREATE TABLE customers (
    id INTEGER NOT NULL,
    email VARCHAR(254) NOT NULL,
    display_name VARCHAR(100) NOT NULL,
    CONSTRAINT pk_customers PRIMARY KEY (id),
    CONSTRAINT uq_customers_email UNIQUE (email)
);

CREATE TABLE events (
    id INTEGER NOT NULL,
    title VARCHAR(200) NOT NULL,
    capacity INTEGER NOT NULL,
    CONSTRAINT pk_events PRIMARY KEY (id),
    CONSTRAINT ck_events_capacity CHECK (capacity > 0)
);

CREATE TABLE reservations (
    id INTEGER NOT NULL,
    customer_id INTEGER NOT NULL,
    event_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    booked_on DATE NOT NULL,
    cancelled_on DATE,
    CONSTRAINT pk_reservations PRIMARY KEY (id),
    CONSTRAINT fk_reservations_customer FOREIGN KEY (customer_id)
        REFERENCES customers (id),
    CONSTRAINT fk_reservations_event FOREIGN KEY (event_id)
        REFERENCES events (id),
    CONSTRAINT ck_reservations_quantity CHECK (quantity > 0),
    CONSTRAINT ck_reservations_dates CHECK (
        cancelled_on IS NULL OR cancelled_on >= booked_on
    )
);
-- The model does not itself enforce total active reservations <= event
-- capacity. See the concurrency example for that additional invariant.
