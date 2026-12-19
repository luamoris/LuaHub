-- Fresh isolated database.
CREATE SCHEMA example_math;

CREATE FUNCTION example_math.percent_of(
    amount numeric,
    percentage numeric
)
RETURNS numeric
LANGUAGE sql
IMMUTABLE
STRICT
SECURITY INVOKER
AS $function$
    SELECT amount * percentage / 100;
$function$;

SELECT example_math.percent_of(250, 12);
-- Expected: 30 (numeric scale may vary).
-- No table lookup or mutable session value is used.
