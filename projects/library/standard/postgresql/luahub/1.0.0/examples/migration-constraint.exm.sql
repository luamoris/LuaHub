-- Requires schema.exm.sql and independent synthetic fixtures.
-- Validate a new nonempty display-name rule in two controlled phases.
BEGIN;

ALTER TABLE example_app.customers
ADD CONSTRAINT ck_customers_display_name
CHECK (length(btrim(display_name)) > 0) NOT VALID;

COMMIT;

-- Existing invalid rows, if any, must be corrected by an authorized
-- domain-specific backfill before the validation phase.
ALTER TABLE example_app.customers
VALIDATE CONSTRAINT ck_customers_display_name;

-- The NOT VALID phase still checks applicable new/updated rows.
-- The constraint is verified for existing rows only after validation.
