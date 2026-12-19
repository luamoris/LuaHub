# Staged Schema Evolution

Add a required booking reference to an existing populated reservations table. Old and new clients must coexist during deployment.

1. Introduce a nullable reference column using the supported migration mechanism.
2. Deploy compatible readers and writers; define which source supplies the reference.
3. Backfill existing rows in bounded batches if necessary. Track resumable state in the existing migration mechanism.
4. Verify missing values, collisions, reference semantics, and concurrent writes.
5. Once old writers are retired, prevent new nulls and enforce NOT NULL and any intended uniqueness.
6. Retire temporary compatibility behavior once no longer required.

Do not generate arbitrary references for existing records unless the domain explicitly defines that assignment.

Recovery depends on the stage, engine DDL semantics and data effects. Removing a new column does not recover information discarded by a later migration. Determine the real recovery path before deployment.

No SQL is executed by this illustration.
