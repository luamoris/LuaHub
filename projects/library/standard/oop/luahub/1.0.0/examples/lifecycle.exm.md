# Asynchronous Lifecycle

## Scenario

A document session owns a refresh operation that may complete after a newer refresh or after the session is closed.

## Contract

- A session is open or closed.
- The owner starts a refresh only while the session is open.
- Each accepted refresh has an identifiable generation or equivalent ordering token.
- A completion can publish only if its generation remains current and the session is still open.
- Closing prevents additional refreshes, cancels or accounts for unfinished owned work, and releases owned resources according to the actual runtime.

## Reason

Merely using an object does not ensure asynchronous safety. A delayed result can overwrite newer state or access a resource after shutdown unless the lifecycle contract prevents it.

## Failure and Verification

Verify success, refresh failure, out-of-order completion, cancellation and close while work is outstanding. The synchronization and scheduling mechanism must be selected by the implementation's language and runtime. No particular task or threading API is required.
