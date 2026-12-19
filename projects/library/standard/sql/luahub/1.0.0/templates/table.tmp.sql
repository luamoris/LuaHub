-- Illustrative placeholders; adapt identity, column names and types.
-- Replace all angle-bracket markers before parsing or execution.
CREATE TABLE <table_name> (
    <identity_column> <identity_type> NOT NULL,
    <required_column> <required_type> NOT NULL,
    CONSTRAINT <primary_key_name> PRIMARY KEY (<identity_column>)
);
