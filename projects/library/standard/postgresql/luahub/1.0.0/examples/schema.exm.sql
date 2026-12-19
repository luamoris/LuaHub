-- Run only in a fresh authorized disposable database.
-- Requires PostgreSQL 15+ due to NULLS NOT DISTINCT.
CREATE SCHEMA example_app;

CREATE TABLE example_app.customers (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email text NOT NULL UNIQUE,
    display_name text NOT NULL,
    external_reference text,
    created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_customers_external_reference UNIQUE (external_reference)
);

CREATE TABLE example_app.preferences (
    customer_id bigint NOT NULL REFERENCES example_app.customers (id),
    category text NOT NULL,
    scope text,
    settings jsonb NOT NULL DEFAULT '{}'::jsonb,
    CONSTRAINT uq_preferences_scope UNIQUE NULLS NOT DISTINCT (
        customer_id, category, scope
    ),
    CONSTRAINT ck_preferences_settings CHECK (
        jsonb_typeof(settings) = 'object'
    )
);

INSERT INTO example_app.customers (email, display_name)
VALUES ('alex@example.invalid', 'Alex');
