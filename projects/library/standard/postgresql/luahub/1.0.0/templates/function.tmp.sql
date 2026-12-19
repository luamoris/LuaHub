-- Replace angle-bracket markers with reviewed identifiers and SQL.
CREATE FUNCTION <schema_name>.<routine_name>(
    <argument_name> <argument_type>
)
RETURNS <return_type>
LANGUAGE sql
SECURITY INVOKER
AS $function$
    SELECT <return_expression>;
$function$;
-- Declare volatility and null behavior only when the contract warrants it.
-- Review actual PUBLIC execution and required explicit grants.
