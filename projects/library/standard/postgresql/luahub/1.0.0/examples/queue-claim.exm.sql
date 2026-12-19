-- Fresh isolated database; demonstration schema.
CREATE SCHEMA example_queue;

CREATE TABLE example_queue.jobs (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    payload jsonb NOT NULL,
    state text NOT NULL DEFAULT 'pending',
    claim_until timestamptz,
    CONSTRAINT ck_jobs_state CHECK (
        (state = 'pending' AND claim_until IS NULL)
        OR (state = 'claimed' AND claim_until IS NOT NULL)
        OR (state = 'done' AND claim_until IS NULL)
    )
);

INSERT INTO example_queue.jobs (payload)
VALUES ('{"task": "sample"}'::jsonb);

-- One atomic claim. The worker must commit before external processing.
-- Fixed lease is illustrative; actual work requires a recovery and
-- fencing/idempotency design, not just this SQL statement.
WITH candidates AS (
    SELECT id
    FROM example_queue.jobs
    WHERE state = 'pending'
    ORDER BY id
    LIMIT 1
    FOR UPDATE SKIP LOCKED
)
UPDATE example_queue.jobs AS j
SET
    state = 'claimed',
    claim_until = statement_timestamp() + INTERVAL '5 minutes'
FROM candidates AS c
WHERE j.id = c.id
RETURNING j.id, j.payload, j.claim_until;

-- This illustration does not implement reclamation or completion.
