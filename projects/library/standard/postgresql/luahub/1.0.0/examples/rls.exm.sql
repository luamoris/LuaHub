-- Run only in an explicitly authorized disposable cluster.
-- Prerequisites: preprovisioned NOLOGIN owner example_rls_owner and
-- distinct ordinary test roles example_reader_a, example_reader_b.
-- Test roles must not inherit owner rights or have BYPASSRLS/superuser.
-- Execute object creation as example_rls_owner with required schema rights.
CREATE SCHEMA example_private;

CREATE TABLE example_private.notes (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    reader name NOT NULL,
    body text NOT NULL
);

INSERT INTO example_private.notes (reader, body)
VALUES
    ('example_reader_a', 'Sample A'),
    ('example_reader_b', 'Sample B');

ALTER TABLE example_private.notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY notes_reader
ON example_private.notes
FOR SELECT
TO example_reader_a, example_reader_b
USING (reader = CURRENT_USER);

GRANT USAGE ON SCHEMA example_private
TO example_reader_a, example_reader_b;

GRANT SELECT ON example_private.notes
TO example_reader_a, example_reader_b;

-- Verify through each actual test role, not the owner.
-- Each reader sees only its own sample. Neither has a write grant.
-- The table owner normally bypasses RLS; this is intentional for setup.
-- This role-per-reader illustration does not implement a pooled
-- application identity or a custom tenant-context mechanism.
