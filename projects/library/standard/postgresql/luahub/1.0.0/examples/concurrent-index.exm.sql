-- Requires schema.exm.sql; execute outside any transaction block.
-- Do not run this as part of a migration runner's automatic transaction.
CREATE INDEX CONCURRENTLY idx_customers_created_at
ON example_app.customers (created_at, id);

-- Inspect the resulting definition and validity. This does not prove
-- that the index is needed or that the build was free of blocking.
SELECT
    i.indisvalid,
    i.indisready,
    pg_get_indexdef(i.indexrelid) AS definition
FROM pg_index AS i
WHERE i.indexrelid = 'example_app.idx_customers_created_at'::regclass;

-- A failed build can leave an invalid index; inspect state before retry.
