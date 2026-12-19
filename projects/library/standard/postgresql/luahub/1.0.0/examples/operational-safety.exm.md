# Diagnosing WAL Growth

Assume available disk capacity is falling while WAL storage grows.

Check authorized monitoring for failed archiving, inactive replication slots, backup requirements, write rate and checkpoint behavior. Identify which recovery or consumer requirement retains WAL.

Choose a corrective action according to the actual cause and its recovery consequences. For example, restore the failing archive mechanism or recover an expected replication consumer. Removing a slot requires a consumer recovery decision.

Do not delete live WAL files. A checkpoint or configured max_wal_size alone does not guarantee immediate space reclamation.

Preserve required recovery history, assess service availability, and verify that disk usage and retention return to an acceptable state. This is an investigation outline rather than observed server evidence.
