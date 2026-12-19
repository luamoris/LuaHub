-- Requires schema.exm.sql. Fixed synthetic values; bind actual runtime inputs.
-- The unique email constraint is the conflict arbiter.
INSERT INTO example_app.customers (email, display_name)
VALUES ('alex@example.invalid', 'Alex Morgan')
ON CONFLICT (email) DO UPDATE
SET display_name = EXCLUDED.display_name
RETURNING id, email, display_name;

-- Expected on the sample fixture: the existing row changes its name;
-- the identity is retained. Returned data is not a commit guarantee.
