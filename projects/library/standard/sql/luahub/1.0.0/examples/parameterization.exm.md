# Parameterized Query Boundaries

A customer search accepts a name fragment and a sort option.

- Query structure is maintained as trusted SQL.
- The name fragment is bound as a value through the selected database interface.
- If the required search treats wildcard characters literally, escape pattern metacharacters using the documented matching semantics and bind the resulting pattern.
- Sort choices map to predefined supported ORDER BY expressions. A requested column identifier is not inserted as arbitrary SQL syntax.
- Tenant and access restrictions are derived from authorized context and independently enforced.

SQL placeholder syntax is intentionally omitted: it belongs to the actual SQL executor and binding interface. Binding a value does not authorize access to the matching rows.
