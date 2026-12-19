# Index Evaluation

The reservation listing filters by event_id and cancelled_on and sorts by booked_on and id. The required result grain is one booking.

Assess the existing primary key and any engine-created constraint indexes first. An additional composite index beginning with event_id and including relevant subsequent filter and ordering keys is a candidate, not an automatic requirement.

Measure representative event sizes, active-to-cancelled ratio, read frequency and write overhead using the selected DBMS's plan and measurement tools. A filtered index may be useful if the target supports it and the active predicate matches the actual workload.

Keep the index only when its required access path or observed benefit justifies the maintenance cost. Index DDL and online-build behavior are intentionally left to the target engine.
