-- Replace all angle-bracket markers with reviewed SQL structure.
-- Runtime values must be bound using the selected executor.
SELECT
    <first_expression>,
    <second_expression>
FROM <source_relation>
WHERE <bound_predicate>
ORDER BY <required_order_keys>;
