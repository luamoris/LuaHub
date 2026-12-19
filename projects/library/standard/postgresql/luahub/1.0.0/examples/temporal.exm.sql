-- These are read-only expressions; no schema prerequisite.
-- The instant represents the supplied offset, not the original zone name.
SELECT
    TIMESTAMPTZ '2026-01-15 09:00:00+01' AT TIME ZONE 'UTC'
        AS utc_wall_time,
    DATE '2026-01-15' AS calendar_date;

-- Expected utc_wall_time: 2026-01-15 08:00:00.
-- The output type of AT TIME ZONE here is timestamp without time zone.

SELECT
    TIMESTAMP '2026-01-15 09:00:00' AT TIME ZONE 'Europe/Berlin'
        AS scheduled_instant;

-- The second output is timestamptz; display depends on session TimeZone.
