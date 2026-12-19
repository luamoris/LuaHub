-- Fresh isolated database. Single-resource booking calendar.
-- Built-in range GiST operators; no btree_gist extension required.
CREATE SCHEMA example_calendar;

CREATE TABLE example_calendar.bookings (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    period tstzrange NOT NULL,
    CONSTRAINT ck_bookings_period CHECK (
        NOT isempty(period)
        AND NOT lower_inf(period)
        AND NOT upper_inf(period)
        AND isfinite(lower(period))
        AND isfinite(upper(period))
    ),
    CONSTRAINT ex_bookings_overlap EXCLUDE USING gist (period WITH &&)
);

INSERT INTO example_calendar.bookings (period)
VALUES (
    tstzrange(
        TIMESTAMPTZ '2026-01-15 09:00:00+00',
        TIMESTAMPTZ '2026-01-15 10:00:00+00',
        '[)'
    )
);

-- An overlapping booking is rejected. A booking beginning at 10:00
-- with the same half-open bound convention is allowed.
-- This schema models one resource only.
