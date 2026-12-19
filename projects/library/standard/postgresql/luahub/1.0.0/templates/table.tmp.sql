-- Replace angle-bracket markers before parsing or execution.
CREATE TABLE <schema_name>.<table_name> (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    <required_column> <required_type> NOT NULL
);
-- Add actual candidate keys, foreign keys and domain constraints.
-- Use a different identity strategy when the domain requires it.
