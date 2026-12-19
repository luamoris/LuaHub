-- Requires queue-claim.exm.sql.
-- Candidate index for the fixed pending predicate and id ordering.
CREATE INDEX idx_jobs_pending_id
ON example_queue.jobs (id)
WHERE state = 'pending';

-- Inspect plan without executing the SELECT.
EXPLAIN
SELECT id
FROM example_queue.jobs
WHERE state = 'pending'
ORDER BY id
LIMIT 1;

-- Small fixtures may use a sequential scan; no performance claim is made.
