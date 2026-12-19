-- Requires schema.exm.sql; use a fresh independent fixture.
INSERT INTO example_app.preferences (customer_id, category, scope, settings)
SELECT
    id,
    'notifications',
    NULL,
    '{"email": true, "frequency": "weekly"}'::jsonb
FROM example_app.customers
WHERE email = 'alex@example.invalid';

SELECT
    customer_id,
    settings ->> 'frequency' AS frequency
FROM example_app.preferences
WHERE settings @> '{"email": true}'::jsonb;

-- Candidate access path only if containment lookups justify it.
CREATE INDEX idx_preferences_settings
ON example_app.preferences USING gin (settings jsonb_path_ops);

-- This operator class supports containment; other operators can require
-- another operator class. JSON shape beyond the object check is not enforced.
