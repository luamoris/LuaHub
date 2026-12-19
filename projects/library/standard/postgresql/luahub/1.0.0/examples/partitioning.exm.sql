-- Fresh isolated database. Monthly partition lifecycle illustration.
CREATE SCHEMA example_events;

CREATE TABLE example_events.events (
    occurred_on date NOT NULL,
    id bigint NOT NULL,
    payload jsonb NOT NULL,
    PRIMARY KEY (occurred_on, id)
) PARTITION BY RANGE (occurred_on);

CREATE TABLE example_events.events_2026_01
PARTITION OF example_events.events
FOR VALUES FROM ('2026-01-01') TO ('2026-02-01');

CREATE TABLE example_events.events_2026_02
PARTITION OF example_events.events
FOR VALUES FROM ('2026-02-01') TO ('2026-03-01');

-- Identity is the pair (occurred_on, id); id alone is not globally unique.
INSERT INTO example_events.events (occurred_on, id, payload)
VALUES (DATE '2026-01-15', 1, '{}'::jsonb);

-- An out-of-range insert is rejected until a matching partition exists.
EXPLAIN
SELECT id
FROM example_events.events
WHERE occurred_on >= DATE '2026-01-01'
    AND occurred_on < DATE '2026-02-01';
