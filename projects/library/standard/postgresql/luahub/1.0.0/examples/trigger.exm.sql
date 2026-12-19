-- Requires schema.exm.sql. Adds a statement-time last-update contract.
ALTER TABLE example_app.customers
ADD COLUMN updated_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP;

CREATE FUNCTION example_app.set_customer_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = pg_catalog, pg_temp
AS $function$
BEGIN
    NEW.updated_at := statement_timestamp();
    RETURN NEW;
END;
$function$;

CREATE TRIGGER customers_set_updated_at
BEFORE UPDATE ON example_app.customers
FOR EACH ROW
EXECUTE FUNCTION example_app.set_customer_updated_at();

-- Each affected row gets the statement timestamp on an update.
-- This does not distinguish changed values from no-op UPDATEs.
