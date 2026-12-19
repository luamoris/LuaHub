# Backup and Recovery Selection

For a single small database that can tolerate restoration of the most recent logical export, a protected logical dump with separately managed global roles may satisfy the recovery requirement.

For a service requiring recovery to an intermediate point, plan compatible physical backups and an uninterrupted required WAL archive. Record the base backup, recovery target and timeline considerations.

In either case, verify recovery into an isolated destination, including required extensions, privileges, data, sequences and application queries. Compare actual recovery time and recovered data to the agreed objectives.

A replica is not a substitute for these artifacts: an accidental deletion can propagate. Never restore over a live database merely to test backup availability.

Commands and endpoints depend on the authorized deployment and are intentionally not provided as universally executable instructions.
