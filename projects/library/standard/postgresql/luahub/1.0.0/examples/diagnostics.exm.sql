-- Read-only diagnostics; requires appropriate visibility privileges.
-- Query text is deliberately excluded.
SELECT
    pid,
    state,
    wait_event_type,
    wait_event,
    xact_start,
    pg_blocking_pids(pid) AS blocking_pids
FROM pg_stat_activity
WHERE datname = current_database()
    AND pid <> pg_backend_pid()
ORDER BY pid;

-- Maintenance counters are estimates/cumulative statistics, not exact
-- direct measures of bloat, and may be reset.
SELECT
    schemaname,
    relname,
    n_live_tup,
    n_dead_tup,
    last_autovacuum,
    last_autoanalyze
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC, schemaname, relname;
