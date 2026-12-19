---
version: "1.0.0"
language: en
---

# PostgreSQL

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
   - [Authoritative Documentation][authoritative-documentation]
   - [Version and Feature Policy][version-and-feature-policy]
- [Resources][resources]
- [SQL Style][sql-style]
- [Object Organization][object-organization]
   - [Databases and Schemas][databases-and-schemas]
   - [Ownership and Dependencies][ownership-and-dependencies]
- [Data Types][data-types]
   - [Scalar Types][scalar-types]
   - [Temporal Types][temporal-types]
   - [Identity, Sequences and UUID][identity-sequences-and-uuid]
   - [JSON, Arrays and Specialized Values][json-arrays-and-specialized-values]
   - [Enums, Domains and Composite Types][enums-domains-and-composite-types]
- [Tables and Constraints][tables-and-constraints]
   - [Table Definitions][table-definitions]
   - [Primary, Unique and Foreign Keys][primary-unique-and-foreign-keys]
   - [Check and Exclusion Constraints][check-and-exclusion-constraints]
- [Query and Mutation Extensions][query-and-mutation-extensions]
   - [PostgreSQL Query Features][postgresql-query-features]
   - [RETURNING and Data Modification][returning-and-data-modification]
   - [Conflict Handling and MERGE][conflict-handling-and-merge]
   - [COPY and Bulk Operations][copy-and-bulk-operations]
   - [Full-Text and Similarity Search][full-text-and-similarity-search]
- [Transactions and MVCC][transactions-and-mvcc]
   - [Visibility and Isolation][visibility-and-isolation]
   - [Row Locks][row-locks]
   - [Table and Advisory Locks][table-and-advisory-locks]
   - [Transaction Boundaries and Durability][transaction-boundaries-and-durability]
- [Views and Materialized Views][views-and-materialized-views]
- [Functions and Procedures][functions-and-procedures]
   - [Routine Contracts][routine-contracts]
   - [PL/pgSQL][plpgsql]
   - [Dynamic SQL][dynamic-sql]
   - [SECURITY DEFINER][security-definer]
- [Triggers and Notifications][triggers-and-notifications]
- [Indexes][indexes]
   - [Index Methods][index-methods]
   - [Composite, Partial and Expression Indexes][composite-partial-and-expression-indexes]
   - [Index Lifecycle][index-lifecycle]
- [Query Planning and Performance][query-planning-and-performance]
   - [Plan Inspection][plan-inspection]
   - [Statistics and Prepared Plans][statistics-and-prepared-plans]
   - [Workload and Memory][workload-and-memory]
- [Partitioning][partitioning]
- [Extensions][extensions]
- [Foreign Data and Integration][foreign-data-and-integration]
- [Client SQL Execution][client-sql-execution]
- [Authentication and Connections][authentication-and-connections]
   - [Server Access][server-access]
   - [pg_hba.conf][pghbaconf]
   - [Pooling and Session State][pooling-and-session-state]
- [Roles and Privileges][roles-and-privileges]
   - [Role Design][role-design]
   - [Object Grants and Default Privileges][object-grants-and-default-privileges]
- [Row-Level Security][row-level-security]
- [Migrations][migrations]
   - [Schema Change Planning][schema-change-planning]
   - [Transaction and Lock Strategy][transaction-and-lock-strategy]
   - [Completion and Recovery][completion-and-recovery]
- [Server Configuration][server-configuration]
   - [Configuration Authority][configuration-authority]
   - [Runtime Limits][runtime-limits]
- [Maintenance][maintenance]
   - [VACUUM and Autovacuum][vacuum-and-autovacuum]
   - [ANALYZE, Bloat and Rebuilds][analyze-bloat-and-rebuilds]
- [Monitoring and Diagnostics][monitoring-and-diagnostics]
   - [Server Observability][server-observability]
   - [Logs and Errors][logs-and-errors]
- [WAL and Durability][wal-and-durability]
- [Backup and Restore][backup-and-restore]
   - [Backup Selection][backup-selection]
   - [Logical Export and Restore][logical-export-and-restore]
   - [Recovery Verification][recovery-verification]
- [Replication and Availability][replication-and-availability]
   - [Physical Replication][physical-replication]
   - [Logical Replication][logical-replication]
   - [Failover and Recovery][failover-and-recovery]
- [Major and Minor Upgrades][major-and-minor-upgrades]
- [Testing][testing]
   - [PostgreSQL-Specific Verification][postgresql-specific-verification]
   - [Operational Verification][operational-verification]
- [Implementation Stability][implementation-stability]
- [Procedures][procedures]
   - [Prepare a PostgreSQL Schema Change][prepare-a-postgresql-schema-change]
   - [Prepare a Privileged Database Interface][prepare-a-privileged-database-interface]
   - [Investigate a Performance Problem][investigate-a-performance-problem]
   - [Prepare Backup and Recovery][prepare-backup-and-recovery]
   - [Prepare a Version Upgrade][prepare-a-version-upgrade]
- [Validation Criteria][validation-criteria]

## Terminology

| Term             | Definition                                                                                                             |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Cluster          | PostgreSQL server instance managing a collection of databases under one data directory and shared cluster-level state. |
| Database         | Named logical database within a cluster.                                                                               |
| Schema           | Namespace for objects within a database.                                                                               |
| Role             | PostgreSQL identity or group of identities capable of owning objects and receiving privileges.                         |
| Object Owner     | Role with the inherent control associated with ownership of a database object.                                         |
| Extension        | Packaged collection of installable database objects with a managed version.                                            |
| MVCC             | Multi-version concurrency control used to manage row visibility.                                                       |
| Snapshot         | Visibility state used to determine which row versions a transaction or statement can observe.                          |
| Tuple            | Physical or logical row representation in PostgreSQL terminology.                                                      |
| WAL              | Write-ahead log used for crash recovery and supported replication and recovery mechanisms.                             |
| LSN              | Position within the WAL stream.                                                                                        |
| HOT Update       | Heap-only tuple update avoiding certain new index entries when its conditions are met.                                 |
| Vacuum           | Maintenance of obsolete row versions, visibility information and transaction-ID safety.                                |
| Analyze          | Collection of statistics used by the query planner.                                                                    |
| RLS              | Row-level security enforcing applicable row policies.                                                                  |
| GUC              | PostgreSQL runtime configuration parameter.                                                                            |
| SQLSTATE         | Structured SQL error code indicating a failure category and condition.                                                 |
| TOAST            | PostgreSQL mechanism for compressing or storing oversized attribute values out of line.                                |
| Partition        | Child relation belonging to a partitioned table and holding data according to its bounds.                              |
| Replication Slot | Server-side state tracking required replication progress and associated retained resources.                            |
| PITR             | Point-in-time recovery using a suitable base backup and WAL history.                                                   |
| RPO              | Recovery point objective, expressing acceptable data loss.                                                             |
| RTO              | Recovery time objective, expressing acceptable service restoration time.                                               |
| Standby          | Server receiving changes from a primary or upstream source for recovery or replication.                                |
| Pooler           | Connection management intermediary that reuses server connections according to its pooling mode.                       |

## Principles

| Principle               | Requirement                                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------------------------------ |
| Native First            | Official PostgreSQL semantics and supported native mechanisms MUST govern implementation.                    |
| Relational Foundation   | The applicable general SQL and relational modeling requirements MUST remain effective.                       |
| Version Awareness       | Features, tools and operational behavior MUST be verified against the deployed major version.                |
| Database Integrity      | Persistent invariants MUST be protected using appropriate database mechanisms.                               |
| Least Privilege         | Runtime, migration, ownership and administrative capabilities MUST be restricted to actual responsibilities. |
| Concurrency Correctness | MVCC visibility, transaction boundaries and locking MUST be considered together.                             |
| Evidence-Based Tuning   | Performance decisions MUST account for measured workload, resource impact and correctness.                   |
| Recoverability          | Required service and data recovery MUST be supported by appropriate verified procedures.                     |
| KISS                    | Additional extensions, procedures, partitioning and server infrastructure MUST have an established need.     |

## Compatibility

### Authoritative Documentation

| Reference                             | Responsibility                                                                      |
| ------------------------------------- | ----------------------------------------------------------------------------------- |
| [PostgreSQL Documentation][pg-docs]   | Version-specific language, server, client, administration and operational behavior. |
| [Versioning Policy][pg-versioning]    | Supported releases, major and minor update policy.                                  |
| [SQL Syntax][pg-syntax]               | Native lexical, expression and statement conventions.                               |
| [SQL Conformance][pg-conformance]     | Supported and unsupported formal SQL features.                                      |
| [Data Types][pg-types]                | Built-in representations, conversions and type semantics.                           |
| [Data Definition][pg-ddl]             | Tables, constraints, schemas, partitioning and object contracts.                    |
| [Concurrency Control][pg-concurrency] | MVCC, isolation and locking semantics.                                              |
| [Indexes][pg-indexes]                 | Index methods, operator classes and supported index designs.                        |
| [Server Administration][pg-admin]     | Runtime configuration, authentication and maintenance.                              |
| [Backup and Restore][pg-backup]       | Supported backup and recovery approaches.                                           |

- This standard MUST complement `standard.sql.luahub`, not replace its relational modeling, general SQL style and integrity requirements.
- Official PostgreSQL grammar and documented behavior MUST take precedence over a conflicting generic assumption.
- The selected architecture MUST govern project directories, service boundaries, commands and deployment layout.
- The applicable language standard MUST govern driver usage and application code; this standard defines database-side contracts.
- Security, testing and project workflow standards MUST govern their respective cross-cutting responsibilities.
- The versioned PostgreSQL 18 documentation in this document is a stable reference baseline, not a mandatory minimum or maximum target version.
- Each actual deployment MUST use documentation for its selected major version and applicable extensions.
- PostgreSQL-specific SQL MUST NOT be presented as portable standard SQL merely because it uses familiar SQL keywords.
- The standard MUST NOT require an ORM, external migration framework, high-availability stack, particular Linux distribution, container system or managed-service provider.

### Version and Feature Policy

- The project MUST identify supported server major versions and the client tools, extensions and interfaces relevant to compatibility.
- New deployments MUST select a supported release appropriate to the operating environment.
- Existing unsupported deployments MUST have an identified upgrade or risk-remediation plan rather than silently being treated as supported.
- Minor security and bug-fix releases MUST be evaluated and applied promptly through the authorized maintenance process.
- Major upgrades MUST follow the compatible upgrade mechanism, extension requirements and release notes.
- A feature MUST NOT be assumed available merely because it appears in the newest documentation.
- Version-dependent behavior MUST be checked for SQL features, configuration names, catalog columns, authentication, backup utilities and extensions.
- Examples using identity columns, generated columns, exclusion constraints or other features MUST be checked against the supported target before adaptation.
- PostgreSQL-compatible products and managed variants MUST be evaluated for their actual capabilities and restrictions.
- Version requirements MUST have one authoritative project location; this standard MUST NOT impose a second version registry.

## Resources

| Resource | File                                                                           |
| -------- | ------------------------------------------------------------------------------ |
| Example  | [backup-recovery.exm.md][examples-backup-recovery-exm-md]                      |
| Example  | [concurrent-index.exm.sql][examples-concurrent-index-exm-sql]                  |
| Example  | [diagnostics.exm.sql][examples-diagnostics-exm-sql]                            |
| Example  | [exclusion.exm.sql][examples-exclusion-exm-sql]                                |
| Example  | [isolation.exm.md][examples-isolation-exm-md]                                  |
| Example  | [jsonb.exm.sql][examples-jsonb-exm-sql]                                        |
| Example  | [migration-constraint.exm.sql][examples-migration-constraint-exm-sql]          |
| Example  | [operational-safety.exm.md][examples-operational-safety-exm-md]                |
| Example  | [partial-index.exm.sql][examples-partial-index-exm-sql]                        |
| Example  | [partitioning.exm.sql][examples-partitioning-exm-sql]                          |
| Example  | [pool-context.exm.md][examples-pool-context-exm-md]                            |
| Example  | [queue-claim.exm.sql][examples-queue-claim-exm-sql]                            |
| Example  | [rls.exm.sql][examples-rls-exm-sql]                                            |
| Example  | [role-design.exm.md][examples-role-design-exm-md]                              |
| Example  | [routine.exm.sql][examples-routine-exm-sql]                                    |
| Example  | [schema.exm.sql][examples-schema-exm-sql]                                      |
| Example  | [security-definer.exm.md][examples-security-definer-exm-md]                    |
| Example  | [temporal.exm.sql][examples-temporal-exm-sql]                                  |
| Example  | [trigger.exm.sql][examples-trigger-exm-sql]                                    |
| Example  | [upsert.exm.sql][examples-upsert-exm-sql]                                      |
| Template | [deployment.tmp.md][templates-deployment-tmp-md]                               |
| Template | [function.tmp.sql][templates-function-tmp-sql]                                 |
| Template | [migration.tmp.md][templates-migration-tmp-md]                                 |
| Template | [performance-investigation.tmp.md][templates-performance-investigation-tmp-md] |
| Template | [recovery.tmp.md][templates-recovery-tmp-md]                                   |
| Template | [table.tmp.sql][templates-table-tmp-sql]                                       |
| Template | [upgrade.tmp.md][templates-upgrade-tmp-md]                                     |

- SQL examples use synthetic data and separate illustrative namespaces.
- Each example MUST be used only after checking its declared prerequisites, supported target features and execution permissions.
- Example roles, schema names, identifiers and values MUST be replaced by the actual project contract where appropriate.
- Operational examples and templates MUST NOT be interpreted as permission to connect to, modify, back up or restore a real database.
- SQL templates containing angle-bracket markers MUST be completed before parsing or execution.
- A conceptual worksheet MUST NOT duplicate information already maintained in an authoritative project record.
- Example validation in an isolated database MUST NOT be described as validation of a production deployment.

## SQL Style

- Authored PostgreSQL SQL MUST follow the formatting and naming rules of the applicable SQL standard.
- Existing consistent SQL formatting and native tool syntax MUST be preserved; the PostgreSQL standard MUST NOT introduce a Spacious Code variant.
- In the absence of an established applicable SQL style, the SQL standard's conventional four-space layout MUST be used.
- Unquoted identifiers MUST account for PostgreSQL folding to lowercase; quoted mixed-case names MUST NOT be introduced without an actual compatibility requirement.
- Identifier length limits MUST be considered in generated object names; truncation MUST NOT create ambiguous names.
- PostgreSQL casts using `::` and standard CAST expressions MUST be used consistently within the selected style.
- Dollar quoting MUST preserve routine and literal content; tags MUST be chosen so they do not conflict with enclosed text.
- Client commands beginning with a backslash MUST be treated as psql input, not ordinary SQL.
- Formatting tools MUST use PostgreSQL syntax and MUST NOT reformat generated dumps as authored source.

## Object Organization

### Databases and Schemas

- Database and schema separation MUST follow required isolation, ownership, access and lifecycle boundaries.
- Separate databases MUST NOT be chosen merely as namespaces when normal schema separation is sufficient.
- Cross-database access MUST NOT be assumed to provide ordinary local table or transaction semantics.
- Application objects MUST reside in an intentionally selected schema with appropriate ownership.
- The public schema MUST be reviewed for actual privileges and upgrade history; a default name MUST NOT be treated as a security guarantee.
- System namespaces and PostgreSQL-managed objects MUST NOT be used for ordinary project objects.
- Schema ownership MUST be assigned to an authorized role, not implicitly to an uncontrolled runtime identity.
- Object names in administrative and security-sensitive SQL MUST resolve to the intended schema.
- The effective search_path MUST exclude schemas writable by untrusted roles where object resolution is security-sensitive.
- Project setup MUST distinguish cluster-level roles and database-level schemas and objects.
- A schema MUST NOT be treated as a sufficient tenant security boundary without the required privilege controls.

### Ownership and Dependencies

- Object creation MUST occur under the intended owning role or be followed by verified ownership assignment.
- Ownership transfer MUST account for implicit control, dependent objects, default privileges and security-definer routines.
- Dependencies MUST be inspected before dropping, replacing or moving an object.
- DROP CASCADE MUST NOT be used as a generic remedy for dependency errors.
- System catalogs MUST NOT be modified directly as an ordinary migration or maintenance technique.
- Extension-managed objects MUST be updated through supported extension mechanisms.
- Temporary objects MUST have a defined lifetime compatible with transaction and connection reuse.
- Temporary schemas MUST NOT be implicitly trusted by privileged routines.
- Unlogged tables MUST be limited to data whose documented crash-loss and replication characteristics are acceptable.
- Tablespaces MUST be introduced only when storage placement or operational requirements justify them.

## Data Types

### Scalar Types

- PostgreSQL types MUST represent the actual domain and required operations.
- smallint, integer and bigint MUST be selected according to range and lifecycle growth rather than arbitrary type uniformity.
- numeric or decimal MUST be used for exact decimal calculations where floating-point approximation is unacceptable.
- Floating-point and numeric special values MUST be considered where domain validity excludes infinity or NaN.
- The money type MUST NOT be selected without assessing its locale-dependent behavior and the actual currency contract.
- Boolean fields MUST use boolean unless an external interface requires a distinct representation.
- text and varchar MUST be selected according to the actual length contract; varchar limits MUST NOT be introduced for assumed performance benefits.
- char blank-padding semantics MUST be understood before using fixed-width character storage.
- bytea MUST be distinguished from text and from the large-object facility.
- Implicit casts MUST NOT make equality, operator selection or indexed lookup ambiguous.
- Types shared across foreign keys, partitions and related operations MUST have compatible equality semantics.

### Temporal Types

- date MUST be used when the domain represents a calendar date without time.
- timestamp with time zone (timestamptz) MUST be used for instants where conversion relative to time zone is required.
- timestamp without time zone MUST be used for local calendar times only when that is the intended semantic contract.
- timestamptz MUST NOT be assumed to retain the original input zone or zone name.
- A future local event requiring its original time zone MUST store the applicable zone identity separately.
- The session TimeZone and DateStyle MUST be controlled where interpretation or output depends on them.
- Inputs MUST use unambiguous representations; implicit interpretations of ambiguous date strings MUST NOT define a persistent contract.
- CURRENT_TIMESTAMP, statement_timestamp() and clock_timestamp() MUST be selected according to the required transaction, statement or wall-clock behavior.
- Interval arithmetic MUST account for calendar units and time-zone transitions where relevant.
- Naive timestamps MUST NOT be converted to instants without an identified source time zone.
- Timestamp precision MUST satisfy the ordering and measurement requirements of the domain.

### Identity, Sequences and UUID

- New automatic integer identities MUST prefer supported GENERATED AS IDENTITY declarations over legacy serial shorthand where their behavior meets requirements.
- ALWAYS or BY DEFAULT MUST be selected according to authorized explicit identity insertion.
- Identity generation MUST be accompanied by an actual key constraint when uniqueness is required.
- Sequence values MUST NOT be treated as gapless or as proof of commit ordering.
- Sequence privileges MUST be granted separately where required by the actual generation mechanism.
- Sequence reset or synchronization after explicit imports MUST be controlled against existing values and concurrent writers.
- UUID MUST use the native uuid type when the domain requires UUID identity.
- UUID generation MUST use a supported native function or explicitly required extension; availability and version MUST be checked.
- Identity values MUST NOT be considered confidential tokens or authorization proof.
- Physical system columns such as ctid and xmin MUST NOT become durable external row identifiers.

### JSON, Arrays and Specialized Values

- jsonb MUST be selected for document processing and indexing where its normalized representation satisfies the contract.
- json MUST be selected instead where preserving the original textual representation is a genuine requirement.
- jsonb MUST NOT be assumed to preserve key order, whitespace or duplicate keys.
- Required document shape, scalar types and missing-field behavior MUST be validated according to the domain.
- JSON null and SQL NULL MUST be distinguished where their meanings differ.
- JSON documents MUST NOT replace ordinary foreign keys, relational associations or constrained facts without justification.
- JSON operators and indexes MUST match actual lookup operators and desired semantics.
- Arrays MUST be used only where their ordered or value-collection semantics are suitable; independently referenced entities MUST retain appropriate relations.
- Array dimensionality, lower bounds, NULL elements and empty arrays MUST be considered where relevant.
- Native range and multirange types MUST be considered when they express interval containment or overlap more accurately.
- Range bound inclusivity, emptiness and unbounded values MUST match the domain.
- inet, cidr, geometric, XML and full-text types MUST follow their native operator and validation contracts.

### Enums, Domains and Composite Types

- An enum MUST represent a relatively stable closed set whose ordering and evolution characteristics suit the domain.
- Enum changes MUST account for the target version's transaction and deployment restrictions.
- Independently managed or extensible domain values MUST NOT be forced into an enum solely for convenience.
- A domain MUST centralize genuinely shared scalar constraints rather than create a separate type for every column.
- Domain nullability and constraints MUST be checked in contexts that can yield NULL values.
- Composite types MUST have an identifiable value contract and dependency lifecycle.
- Changes to types used by tables, routines or views MUST account for existing values and dependent consumers.
- User-defined casts and operators MUST have unambiguous semantics and a justified need.

## Tables and Constraints

### Table Definitions

- Column defaults MUST use supported expressions that represent actual omitted-value semantics.
- Generated columns MUST use supported generation modes, expression restrictions and version-dependent capabilities.
- Stored or virtual generation MUST be chosen according to actual storage, computation and feature requirements.
- Generated values MUST NOT become a second independently writable source of truth.
- Table persistence, fillfactor and storage options MUST NOT be tuned arbitrarily.
- Table inheritance MUST NOT be used as a substitute for declarative partitioning or relational ownership without an explicit contract.
- System catalog metadata MUST NOT be duplicated in a manually maintained database registry.

### Primary, Unique and Foreign Keys

- Primary and unique constraints MUST define actual identity and business uniqueness independently of identity generation.
- PostgreSQL-created supporting indexes MUST be considered before introducing equivalent indexes.
- Unique constraints MUST account for the chosen treatment of NULL values.
- NULLS NOT DISTINCT MUST be used only when the desired NULL uniqueness behavior requires it and the target supports it.
- Partial unique indexes MUST be distinguished from ordinary unique constraints, including their use as conflict arbiters and foreign-key targets.
- Foreign keys MUST reference supported eligible keys and compatible types.
- Referencing columns MUST be evaluated for lookup and referential-action performance; PostgreSQL MUST NOT be assumed to auto-create their indexes.
- DEFERRABLE constraints MUST be selected only where delayed checking is required and supported.
- Deferral MUST NOT be assumed available for every kind of constraint or compatible with every conflict-handling operation.
- Foreign keys referencing partitioned relations MUST follow the target's supported constraint rules.
- Cascades MUST be reviewed for affected rows, lock behavior and downstream trigger effects.

### Check and Exclusion Constraints

- CHECK expressions MUST be suitable for PostgreSQL row-local constraint evaluation.
- CHECK MUST NOT query other rows or relations indirectly as a substitute for continuously maintained cross-row invariants.
- CHECK semantics MUST remain valid if a referenced function or operator changes; affected rows MUST be revalidated when required.
- NOT NULL MUST be used independently where NULL is invalid and a CHECK could succeed through UNKNOWN.
- Exclusion constraints MUST be considered for requirements such as conflicting interval overlap that ordinary uniqueness cannot express.
- Operator classes, access method and any required extension MUST be verified before an exclusion constraint is introduced.
- NOT VALID constraints MUST NOT be described as verified for all existing rows before successful validation.
- Constraint names and SQLSTATE mapping MUST permit meaningful failure handling.

## Query and Mutation Extensions

### PostgreSQL Query Features

- Native LIMIT and OFFSET or standard FETCH syntax MUST preserve the general SQL ordering and pagination contract.
- DISTINCT ON MUST use a compatible ORDER BY with an intentional first-row rule and deterministic tie-breaker.
- LATERAL MUST be used only when correlation is required and expected row multiplicity is understood.
- FILTER clauses on aggregates MUST express the actual qualifying population.
- PostgreSQL's NULL ordering defaults MUST NOT substitute for an explicit NULL placement when ordering is part of an interface.
- ILIKE and pattern operators MUST account for collation, case and indexing semantics.
- Regular-expression searches MUST consider externally controlled complexity and resource use.
- set-returning functions MUST be used in a relation context when that improves clarity and preserves required cardinality.
- CTE materialization and inlining MUST be evaluated using actual target semantics rather than assumed optimization barriers.
- MATERIALIZED or NOT MATERIALIZED MUST be used only when the required evaluation or measured optimization justifies it.
- Recursive CTE traversal MUST account for cycle behavior and supported SEARCH or CYCLE clauses when used.
- SELECT FOR UPDATE and other locking clauses MUST follow [Row Locks][row-locks].

### RETURNING and Data Modification

- RETURNING MUST expose the actual columns needed to identify or observe affected rows.
- A returned row MUST NOT be reported as durable before successful commit where the transaction remains open.
- Version-specific RETURNING capabilities MUST NOT be used on older targets without support verification.
- UPDATE FROM and DELETE USING MUST define intended matching and mutation scope.
- UPDATE FROM MUST NOT depend on an arbitrary source row when one target can match several source rows.
- Whole-table TRUNCATE MUST account for strong locks, foreign-key dependencies, identity behavior and transactional scope.
- Data-modifying CTEs MUST account for shared snapshot semantics and communication through RETURNING.
- The execution order of mutually dependent data-modifying CTEs MUST NOT be inferred from textual order.
- Independent changes to the same target row in a single data-modifying CTE statement MUST be avoided when results are not well defined.

### Conflict Handling and MERGE

Reference: [INSERT][pg-insert] and [MERGE][pg-merge].

- INSERT ON CONFLICT MUST use an appropriate supported unique or exclusion arbiter according to the selected action.
- The conflict target MUST represent the actual domain identity; an unrelated constraint violation MUST NOT be suppressed.
- DO NOTHING MUST be intentional when missing RETURNING rows or ignored conflicts affect downstream behavior.
- DO UPDATE MUST identify which incoming values replace existing values and which state remains unchanged.
- EXCLUDED values and target-row values MUST be distinguished in update expressions.
- A multi-row upsert MUST NOT attempt to update the same target row ambiguously.
- Partial unique index inference MUST account for the actual predicate.
- ON CONFLICT MUST NOT be assumed equivalent to MERGE under concurrent writes.
- MERGE MUST be used only with supported action syntax and a matching condition that conveys the required source-target contract.
- Conflict paths MUST be verified with concurrent transactions and relevant constraint violations.
- An upsert MUST NOT replace a proper idempotency contract for externally visible operations.

### COPY and Bulk Operations

- COPY FROM and COPY TO MUST distinguish server-side file access from client-side input and output.
- psql \copy and driver streaming MUST be treated as client operations with their own privileges and file context.
- Server-side file or program execution privileges MUST NOT be granted to ordinary application roles without an explicit requirement.
- Bulk import MUST define format, encoding, delimiters, escaping, NULL markers and column order.
- CSV headers MUST NOT be assumed to perform arbitrary field mapping.
- Large loads MUST account for WAL volume, transaction scope, constraints, identity sequences and maintenance impact.
- COPY error handling and partial acceptance features MUST be verified against the target version.
- COPY and RLS interactions MUST be checked before using bulk writes on protected tables.
- Imported data MUST be validated before it becomes authoritative; staging relations MUST be used where required.
- Bulk export MUST omit unauthorized data and follow protected file handling.
- COPY PROGRAM MUST be limited to explicitly authorized operations; untrusted input MUST NOT become a shell command.

### Full-Text and Similarity Search

- Native full-text search MUST distinguish tsvector document representation from tsquery search expressions.
- Text-search configuration MUST reflect the required language, dictionaries and tokenization rather than relying on an uncontrolled session default.
- Raw search input MUST be converted through an appropriate supported query-construction function rather than treated as arbitrary tsquery syntax.
- Full-text search indexes MUST match the document expression and configured language.
- Ranking MUST use the documented meaning of the selected ranking function and a deterministic ordering rule where results are paginated.
- Trigram similarity MUST use its supported extension and an explicit similarity contract when needed; it MUST NOT be conflated with linguistic search.
- Search relevance, accents, case and multilingual behavior MUST be verified using representative data.

## Transactions and MVCC

### Visibility and Isolation

- The effective transaction isolation MUST be explicitly assessed for every consistency-critical operation.
- The ordinary READ COMMITTED behavior MUST be understood as command-level snapshots with special concurrent modification behavior, not a transaction-wide snapshot.
- READ UNCOMMITTED MUST NOT be expected to expose dirty reads in PostgreSQL.
- REPEATABLE READ MUST NOT be treated as a guarantee against every serialization anomaly.
- SERIALIZABLE MUST be selected where its guarantees are necessary and the operation supports whole-transaction retry.
- A serialization error MUST restart all dependent transaction decisions using a fresh transaction.
- A locking read at higher isolation MUST account for concurrent row changes and possible serialization failure.
- Transaction-local settings MUST be established before the statements whose behavior they control.
- An error that aborts a transaction MUST be recovered using supported rollback or an appropriate savepoint before further dependent commands.
- Long-running transactions and idle-in-transaction sessions MUST be controlled where they obstruct vacuum or retain locks.
- Exported snapshots MUST have a defined lifetime and supported import conditions.
- Transaction-ID and row-version internals MUST NOT be exposed as durable domain version tokens.

### Row Locks

- FOR UPDATE, FOR NO KEY UPDATE, FOR SHARE and FOR KEY SHARE MUST be chosen according to actual conflicting operations.
- When joining several tables, lock targets MUST be restricted with a supported OF clause when unrelated rows must remain unlocked.
- Row locking MUST occur within the transaction that relies on the lock.
- Locking an existing row MUST NOT be treated as locking a nonexistent row or a whole predicate range.
- NOWAIT MUST have defined lock-unavailable handling.
- SKIP LOCKED MUST be used only where skipping busy rows is part of the contract, such as a work queue.
- SKIP LOCKED MUST NOT be used to claim a complete consistent result set.
- Work-queue claiming MUST combine selection and state transition atomically with bounded ownership or recovery semantics.
- A row lock MUST NOT be held during unrelated slow external processing when a durable claim can represent ownership instead.

### Table and Advisory Locks

- DDL and maintenance operations MUST account for their actual table lock modes and conflicts.
- Explicit table locks MUST use the weakest sufficient mode for the required invariant or operation.
- Lock ordering MUST be consistent for cooperating operations where practical.
- Advisory locks MUST be used only when all relevant participants follow the same lock-key and ownership contract.
- Advisory locks MUST NOT be treated as database-enforced constraints against noncooperating writers.
- Transaction-level advisory locks MUST be preferred for transaction-scoped coordination.
- Session-level advisory locks MUST account for connection reuse, explicit release and session termination.
- Lock and statement timeouts MUST reflect workload and operational requirements; blanket disabling of timeouts MUST NOT conceal blocking problems.
- Deadlock and timeout handling MUST preserve transaction integrity and useful diagnostics.

### Transaction Boundaries and Durability

- An application transaction MUST retain its required backend connection for all participating commands.
- Nested transaction emulation MUST use savepoints according to the selected interface.
- Prepared transactions MUST NOT be enabled solely to avoid ordinary transaction design.
- Two-phase commit MUST identify its coordinator, prepared-state recovery and impact on resources when required.
- synchronous_commit settings MUST correspond to actual durability and replication expectations.
- fsync and full_page_writes MUST NOT be disabled for authoritative persistent data as ordinary performance tuning.
- Commit acknowledgment MUST NOT be interpreted as replica visibility without the relevant replication guarantee.
- Uncertain commit outcomes after disconnect or failover MUST follow the SQL standard's reconciliation and idempotency requirements.

## Views and Materialized Views

- Views MUST expose a defined result shape and privilege contract.
- View-owner and caller privilege behavior MUST be distinguished; security_invoker views MUST be assessed when caller permissions and RLS must apply.
- security_barrier views MUST be used only where their documented evaluation boundary is required.
- A filtered view MUST NOT be assumed to provide complete row security.
- Automatically updatable views MUST be checked for supported mutation semantics and required CHECK OPTION behavior.
- INSTEAD OF triggers or rules MUST NOT be introduced where a simple supported view suffices.
- Materialized views MUST have an explicit refresh owner, acceptable staleness and recovery policy.
- REFRESH MATERIALIZED VIEW CONCURRENTLY MUST meet the target's unique-index and populated-state prerequisites.
- Refresh operations MUST account for locks, resource use and overlapping schedules.
- A materialized view MUST NOT be assumed to refresh automatically or preserve query order.

## Functions and Procedures

### Routine Contracts

- Native SQL functions MUST take precedence over unnecessary procedural implementations when a single SQL expression or query satisfies requirements.
- PL/pgSQL MUST be used where supported procedural control is needed.
- Other procedural languages MUST have an explicit operational and security justification.
- Routine arguments, return types, NULL handling and side effects MUST be explicit.
- Parameter names MUST NOT cause ambiguous references to relation columns.
- Routine changes MUST account for overloads, dependent objects and the limits of CREATE OR REPLACE.
- IMMUTABLE, STABLE and VOLATILE declarations MUST reflect actual behavior under PostgreSQL's documented execution rules.
- A routine depending on table contents, session configuration or current time MUST NOT be falsely declared immutable to permit indexing.
- STRICT or RETURNS NULL ON NULL INPUT MUST be selected only when that behavior is correct.
- Parallel safety and cost declarations MUST reflect supported behavior and justified planner assumptions.
- SQL-language routine bodies and PL/pgSQL dollar-quoted bodies MUST follow the supported target syntax.

### PL/pgSQL

- Procedural blocks MUST distinguish declarations, executable statements and exception handling.
- SELECT INTO behavior MUST be distinguished from ordinary SQL table creation syntax.
- SELECT INTO STRICT MUST be used where exactly one row is required and its error behavior fits the contract.
- FOUND and GET DIAGNOSTICS results MUST be read before another statement changes them.
- Set operations MUST take precedence over unnecessary row-by-row loops.
- RAISE statements MUST use appropriate severity and meaningful diagnostics without sensitive data.
- Exceptions MUST NOT be swallowed to conceal failed integrity or mutation operations.
- Exception blocks MUST account for subtransaction behavior and cost.
- Procedures MUST use transaction control only within supported invocation contexts.
- Functions MUST NOT attempt to commit or roll back an enclosing SQL transaction.

### Dynamic SQL

- Runtime values in PL/pgSQL dynamic SQL MUST use EXECUTE ... USING where the statement supports data parameters.
- Dynamic identifiers MUST be mapped from permitted choices and formatted using identifier-aware quoting such as format with %I.
- Utility commands that cannot bind values MUST use the appropriate supported literal quoting mechanism with validated inputs.
- Identifier quoting MUST NOT replace authorization checks on selected objects.
- Dynamic structure MUST NOT be concatenated from unrestricted input.
- Dollar quoting MUST NOT be used as an escaping mechanism for untrusted data.
- Dynamic execution MUST preserve the intended role, search_path and object identity.
- Dynamic SQL MUST NOT be introduced when a static statement meets the operation's requirements.

### SECURITY DEFINER

Reference: [CREATE FUNCTION][pg-createfunction].

- SECURITY INVOKER MUST remain the default unless controlled privilege elevation is required.
- SECURITY DEFINER routines MUST have a narrowly privileged owner and explicitly controlled input and output.
- Privileged routines MUST set a secure search_path containing only trusted schemas, with pg_temp explicitly placed last.
- Privileged object references MUST be qualified where required to prevent shadowing.
- Default PUBLIC execution privileges MUST be reviewed and restricted when the routine is not intended for public invocation.
- Creation and restrictive grants MUST occur in the same transaction when needed to prevent temporary unintended access.
- Privileged routines MUST NOT trust caller-supplied relation names, role names or tenant identifiers without authorization.
- RLS and owner-bypass implications MUST be reviewed for security-definer execution.
- Changes to an elevated routine's owner or dependencies MUST trigger a privilege review.

## Triggers and Notifications

- Trigger function return contracts MUST match the trigger event and timing.
- OLD and NEW MUST be accessed only where their event-specific values exist.
- BEFORE, AFTER, INSTEAD OF and deferred constraint triggers MUST be selected according to the actual invariant.
- Row-level and statement-level triggers MUST account for multi-row changes.
- Transition tables MUST be used only when their supported event and trigger restrictions are satisfied.
- Trigger order MUST NOT depend on accidental names; documented ordering MUST be explicitly considered where effects interact.
- Recursive triggers MUST have an explicit termination or re-entry policy.
- session_replication_role MUST NOT be changed to suppress ordinary integrity checks.
- Trigger-based auditing MUST distinguish actor identity, transaction context and sensitive recorded values.
- Event triggers MUST be limited to justified DDL-level responsibilities.
- LISTEN and NOTIFY MUST NOT be treated as durable event storage or a reliable message queue.
- Notifications MUST contain no sensitive payload exposed to unauthorized listeners.
- Notification-dependent workflows MUST account for transaction boundaries, listener reconnects and payload limits.
- A persistent event or outbox relation MUST be used where reliable replay and delivery state are required.

## Indexes

### Index Methods

| Method  | Applicable concern                                                                    |
| ------- | ------------------------------------------------------------------------------------- |
| B-tree  | Equality, ordered ranges and ordering for supported operator classes.                 |
| Hash    | Equality lookups supported by the hash operator class.                                |
| GIN     | Inverted lookup structures for supported composite or document-like values.           |
| GiST    | Extensible search strategies such as supported range, spatial and overlap operations. |
| SP-GiST | Extensible partitioned search strategies for suitable value distributions.            |
| BRIN    | Block-range summaries for suitable physical correlation and large relations.          |

- Index methods MUST match the actual query operators, distribution and required ordering.
- Operator classes, collations and operator families MUST be compatible with indexed predicates.
- B-tree MUST be the ordinary candidate for general equality and ordered access when appropriate.
- A specialized index MUST NOT be introduced merely because its method is available.
- BRIN MUST be evaluated against physical correlation and acceptable lossy matching.
- GIN and GiST choices MUST consider update cost, pending work, operator support and storage impact.
- Extension-provided methods and operator classes MUST follow the extension lifecycle requirements.

### Composite, Partial and Expression Indexes

- Composite key order MUST follow relevant predicates and ordering rather than blindly placing the most selective column first.
- Query planning MUST account for actual target capabilities, including version-dependent multicolumn access optimizations.
- An INCLUDE column MUST be treated as a non-key payload, not part of uniqueness or ordinary search-key semantics.
- Index-only scans MUST NOT be guaranteed solely by including every requested column; visibility and planner decisions also matter.
- Partial index predicates MUST match the intended population and be implied by actual query conditions.
- Prepared queries MUST be evaluated for generic-plan effects when they depend on partial index predicates.
- Expression indexes MUST use expressions and function properties permitted by PostgreSQL.
- Queries relying on expression indexes MUST use semantically matching expressions.
- Unique partial indexes MUST enforce only the intended subset; other rows MUST retain required separate integrity controls.
- Duplicate or overlapping indexes MUST be reviewed for actual dependency and workload differences before removal.

### Index Lifecycle

Reference: [CREATE INDEX][pg-createindex].

- Index creation MUST account for lock behavior, disk usage, WAL and workload impact.
- CREATE INDEX CONCURRENTLY MUST be used only where its operational tradeoff and target restrictions suit the deployment.
- Concurrent index builds MUST NOT run inside a transaction block.
- A concurrent build MUST NOT be described as lock-free or guaranteed nonblocking.
- A failed concurrent index build MUST be inspected for remaining invalid catalog entries and possible continued write overhead.
- IF NOT EXISTS MUST NOT be treated as proof that an existing index has the intended definition.
- REINDEX and DROP INDEX operations MUST account for constraint ownership and target support.
- Concurrent reindexing and dropping MUST follow their own restrictions.
- Index changes MUST be verified against the actual resulting definition and required validity state.

## Query Planning and Performance

### Plan Inspection

Reference: [Using EXPLAIN][pg-explain].

- EXPLAIN MUST be used to inspect planner choices when plan evidence is needed.
- EXPLAIN ANALYZE MUST be treated as executing the statement, not as a harmless static diagnostic.
- Mutating EXPLAIN ANALYZE MUST NOT run against real data without explicit authorization and consideration of nonrollbackable effects such as sequences or external operations.
- BUFFERS and other supported diagnostic options MUST be selected according to the investigation.
- Estimated and actual row counts MUST be compared where evidence suggests cardinality estimation problems.
- Plans MUST be interpreted in the context of statistics, parameters, cache state, indexes and actual data distribution.
- A sequential scan MUST NOT be assumed inferior to an index scan solely from its node name.
- Cost estimates MUST NOT be interpreted as wall-clock milliseconds.
- Total workload and repeated execution MUST be considered rather than optimizing an isolated query at the expense of the system.
- Query plans and diagnostic exports MUST be handled as potentially sensitive.

### Statistics and Prepared Plans

- ANALYZE statistics MUST be maintained for relevant relations after substantial data distribution changes.
- Per-column statistics targets MUST be adjusted only for a demonstrated estimation need.
- Extended statistics MUST be considered for correlated attributes or distributions where supported and relevant.
- Statistics MUST NOT be assumed to enforce data constraints.
- Generic and custom plans for prepared statements MUST be considered when parameter distributions differ materially.
- plan_cache_mode changes MUST have an actual plan-quality justification.
- Planner method switches MUST NOT be used as permanent arbitrary fixes without investigation.
- Routine volatility, casts, expression matching and collation MUST be evaluated where they affect planning.

### Workload and Memory

- work_mem MUST be treated as a limit relevant to individual operations, potentially multiplied by plan nodes, workers and concurrent sessions.
- maintenance_work_mem and autovacuum-related memory MUST be assessed against simultaneous maintenance activity.
- shared_buffers, effective_cache_size and parallel-worker settings MUST be selected using actual deployment resources and workload.
- effective_cache_size MUST NOT be treated as allocated memory.
- Global tuning recommendations MUST NOT assume a fixed fraction of RAM suitable for every environment.
- Temporary-file use, sort spills and hash batching MUST be investigated using representative evidence.
- Parallel query execution MUST account for worker availability and total resource costs.
- Large result sets MUST use appropriate streaming, batching or pagination when client memory and transfer costs matter.
- Repeated query patterns MUST be assessed for round-trip and planning overhead before introducing new caching layers.

## Partitioning

- Declarative partitioning MUST be introduced only for actual retention, access, maintenance or scale requirements.
- Range, list or hash partitioning MUST reflect the required data distribution and query predicates.
- The partition key MUST be selected with pruning, update behavior, retention and uniqueness restrictions in mind.
- Partition bounds MUST cover the required data without unintended overlaps or gaps.
- A default partition MUST have a policy for unexpected rows and later partition attachment.
- Parent primary and unique constraints MUST satisfy the target's partition-key requirements.
- Global uniqueness beyond supported partition-local constraints MUST have an explicit alternative integrity design where required.
- Foreign keys, triggers and indexes MUST be checked for target-specific partition behavior.
- Partition pruning MUST be verified against representative predicates and parameters.
- Excessive partition counts MUST NOT be introduced without accounting for catalog, planning and maintenance costs.
- Index creation on partitioned tables MUST follow the supported parent/child attachment and concurrent-build rules.
- ATTACH PARTITION MUST account for validation scans, constraints, locks and the default partition.
- DETACH and DROP operations MUST account for data retention, concurrent access, dependencies and authorization.
- New partitions MUST be created before required inserts encounter missing bounds.
- Partitioning MUST NOT be confused with distributed sharding or a replacement for indexes.

## Extensions

- Every extension MUST have a required capability, supported version, installation authority and maintenance owner.
- Native built-in features MUST take precedence over unnecessary extensions.
- Extension availability MUST be checked in the actual deployment environment.
- CREATE EXTENSION IF NOT EXISTS MUST NOT be treated as verification of version or installed objects.
- Extension schema placement MUST follow relocatability, security and dependency rules.
- Extension installation and upgrades MUST occur under authorized privileges and trusted schema resolution.
- Extension objects MUST NOT be edited directly as a substitute for extension-supported upgrades.
- Extension licenses, native libraries and external dependencies MUST follow applicable project requirements.
- Extensions requiring shared_preload_libraries MUST account for server configuration and restart needs.
- Extensions MUST be included in backup, restore, replication and major-upgrade assessments.
- Removal MUST inspect dependents; CASCADE MUST NOT be used to bypass required dependency review.

## Foreign Data and Integration

- Foreign data wrappers MUST be introduced for actual cross-system access requirements rather than routine local relationships.
- Server definitions and user mappings MUST be limited to authorized remote identities and secured configuration.
- Foreign tables MUST NOT be treated as ordinary local tables with identical constraint, transaction and snapshot semantics.
- Remote operations MUST account for pushdown, network failures, read consistency and supported write behavior.
- Credentials in user mappings and foreign server options MUST be protected from unauthorized inspection and MUST NOT be committed in project SQL.
- Local transaction completion MUST NOT be treated as proof of distributed atomicity without an explicitly supported coordination mechanism.
- External systems and wrappers MUST be included in relevant recovery and extension compatibility plans.

## Client SQL Execution

- Runtime values MUST be sent through the selected driver's supported parameter interface.
- PostgreSQL positional parameters such as `$1` MUST NOT be confused with psql variable substitution or a particular driver's application placeholder convention.
- Prepared statements MUST have defined parameter types where inference is ambiguous.
- Input and output mappings MUST account for PostgreSQL array, JSON, numeric, UUID and temporal representations where used.
- Connection settings affecting interpretation or permissions MUST be controlled according to the actual executor.
- psql scripts MUST distinguish server SQL and client meta-commands.
- Script error handling MUST stop or record failures according to the required operation contract; psql ON_ERROR_STOP behavior MUST be selected explicitly where required.
- psql variable substitution MUST use the appropriate literal or identifier quoting mechanism and MUST NOT insert arbitrary untrusted SQL.
- Script paths, connection targets and provisioned role context MUST be validated before an authorized administrative operation.
- Driver or tool success MUST NOT be inferred solely from visible console text; required server outcomes MUST be verified.

## Authentication and Connections

### Server Access

- PostgreSQL MUST listen only on interfaces required by the deployment contract.
- Network access MUST be restricted by the applicable infrastructure security policy.
- Remote connections MUST use an authorized secure transport with peer verification appropriate to the deployment.
- libpq TLS connections requiring server identity verification MUST use verify-full with a trusted certificate chain and matching server identity; equivalent driver settings MUST be used where applicable.
- Encryption without identity verification MUST NOT be treated as equivalent to verified server authentication.
- Password authentication MUST use SCRAM-SHA-256 where supported by both server and clients; legacy mechanisms MUST follow an explicit migration plan.
- Credentials MUST NOT be committed in SQL, connection strings, scripts or example configurations.
- Trust authentication MUST NOT be used for untrusted access.
- Managed-service authentication MUST follow supported provider mechanisms without weakening database authorization.

### pg_hba.conf

Reference: [Client Authentication Rules][pg-hba].

- Authentication rules MUST be ordered with awareness that the first matching record controls authentication.
- Rules MUST restrict connection type, database, role and source network to required access.
- Broad network ranges and role wildcard rules MUST NOT bypass the intended access boundary.
- hostssl rules MUST be paired with actual supported TLS setup and verified rule coverage.
- Local socket authentication MUST be selected according to operating-system identity and deployment requirements.
- Authentication changes MUST preserve an authorized administrative recovery path.
- Configuration syntax and effective matching MUST be verified before relying on changed authentication.
- Reload and restart requirements MUST follow the actual configuration change and deployment tooling.

### Pooling and Session State

- The connection budget MUST include application instances, maintenance, background work and required administrative capacity.
- A pool size MUST NOT be independently chosen without considering the total number of pools and server limits.
- Session state MUST be restored or scoped transaction-locally when connections are reused.
- Transaction pooling MUST NOT rely on persistent backend-session identity across transactions.
- Temporary tables, LISTEN, session advisory locks and prepared statements MUST be checked against the actual pooler's compatibility.
- SET LOCAL MUST be used where transaction-scoped settings are sufficient.
- Connections with failed or open transactions MUST be cleaned before reuse.
- Cancellation and timeout handling MUST distinguish canceled statements, aborted transactions and lost connections.
- Reconnect behavior MUST NOT blindly duplicate a transaction whose commit result is unknown.

## Roles and Privileges

### Role Design

- Ownership roles, runtime logins, migration identities and administrators MUST be separated when their privilege requirements differ.
- NOLOGIN roles MUST be used for ownership or group privileges where direct login is unnecessary.
- Application runtime roles MUST NOT have superuser, BYPASSRLS, CREATEROLE, CREATEDB or replication rights without an established requirement.
- Ordinary runtime roles MUST NOT own protected application relations when owner privileges would defeat the intended boundary.
- Role membership, INHERIT and SET ROLE behavior MUST be verified against the selected version.
- Role grants MUST NOT unintentionally allow membership administration or privilege escalation.
- Passwords and other authentication material MUST be provisioned through authorized secret handling.
- Cluster-wide role names MUST be coordinated across databases where necessary.
- Administrative tasks MUST use narrowly scoped identities where PostgreSQL supports the required delegated capability.

### Object Grants and Default Privileges

- CONNECT, schema USAGE, table privileges, sequence privileges and routine execution MUST be evaluated separately.
- A schema USAGE grant MUST NOT be treated as granting access to every contained relation.
- Runtime roles MUST receive only required operation and object privileges.
- PUBLIC privileges MUST be reviewed in the actual database, including existing databases upgraded from older versions.
- CREATE on trusted schemas MUST be restricted to authorized object creators.
- Default privileges MUST be configured for the role that actually creates future objects.
- ALTER DEFAULT PRIVILEGES MUST NOT be assumed to change existing objects.
- GRANT ALL MUST NOT substitute for identifying an application's required operations.
- New routines MUST have execution privileges appropriate to their security contract.
- Changes in role membership, object ownership or default grants MUST be verified using representative authorized and denied operations.

## Row-Level Security

Reference: [Row Security Policies][pg-rls].

- RLS MUST be used when database-enforced row access is required and its policy model is suitable.
- The identity used in policies MUST originate from an authenticated and authorized context.
- A caller-controlled custom setting MUST NOT be accepted as proof of tenant identity unless the runtime trust boundary prevents unauthorized modification.
- The application role MUST NOT own the RLS-protected table or have BYPASSRLS when the design depends on policy enforcement.
- FORCE ROW LEVEL SECURITY MUST be evaluated where policies must apply to the table owner; it MUST NOT be assumed to constrain superusers or BYPASSRLS roles.
- Policy design MUST distinguish USING visibility conditions from WITH CHECK new-row validity.
- INSERT, UPDATE, DELETE and SELECT policies MUST account for their different applicable checks and privilege requirements.
- Policy combinations MUST account for permissive OR and restrictive AND semantics and the need for applicable permissive access.
- An enabled RLS table without an applicable permissive policy MUST be understood as denying normal row access.
- RLS MUST NOT be assumed to constrain every operation, including TRUNCATE and referential-integrity checks.
- Uniqueness and foreign-key errors MUST be reviewed for information leakage where tenants share constrained relations.
- Related tables, views, partitions and privileged routines MUST be reviewed for alternate access paths.
- Policy predicates MUST preserve correctness under concurrent state changes when they consult other relations.
- RLS behavior MUST be verified using actual roles and connection contexts, not only an administrator.
- Connection pooling MUST NOT leak one request's tenant context into another request.

## Migrations

### Schema Change Planning

Reference: [ALTER TABLE][pg-altertable].

- The general SQL migration authority and recovery requirements MUST be followed.
- Each PostgreSQL migration MUST account for version-specific locking, rewrites, validation scans and WAL effects.
- ALTER TABLE operations MUST be assessed individually rather than treated as uniformly lightweight.
- Adding a column with a default MUST account for expression volatility and target behavior.
- Data type changes MUST account for conversion expressions, possible rewrites and dependent objects.
- Adding uniqueness MUST verify existing duplicate and NULL semantics.
- Constraint creation using NOT VALID MUST be restricted to constraint types supported by the target.
- Subsequent VALIDATE CONSTRAINT MUST be planned with its actual lock and scan requirements.
- Introducing NOT NULL MUST account for existing NULL values and supported ways to avoid redundant scans.
- Renaming or replacing types, routines and views MUST account for dependent consumers and target restrictions.
- Generated artifacts and migration runners MUST preserve the project's authoritative migration sequence.

### Transaction and Lock Strategy

- Transactional DDL MUST be used where supported and where the operation's lifecycle permits it.
- Commands disallowed inside a transaction block MUST run through an explicitly nontransactional migration phase.
- Concurrent index creation, database creation and VACUUM MUST NOT be placed in an incompatible transaction block.
- A migration combining transactional and nontransactional actions MUST define restart and partial-completion behavior.
- Migrations MUST use a compatible lock coordination strategy to avoid simultaneous runners.
- Lock timeout and statement timeout settings MUST reflect authorized deployment limits.
- A migration MUST NOT wait indefinitely while obstructing service work unless an approved maintenance window permits it.
- Large backfills MUST use controlled batches where a single transaction creates unacceptable locks, WAL or vacuum pressure.
- A backfill MUST have stable targeting, progress and retry semantics.
- Dependency checks MUST precede DROP, ownership transfer and extension changes.

### Completion and Recovery

- Migration success MUST be based on actual resulting schema and data, not merely a runner exit code.
- Invalid indexes, unvalidated constraints and partially applied statements MUST be identified.
- IF EXISTS and IF NOT EXISTS MUST NOT conceal unexpected schema drift.
- Nontransactional failure MUST be reconciled before the migration is marked applied.
- Rollback MUST account for actual data loss, previous application compatibility and engine-specific restrictions.
- A reverse migration MUST NOT be assumed capable of reconstructing deleted facts.
- Recovery involving backup restoration MUST follow the approved recovery scope and expected service impact.
- Migration testing MUST cover realistic earlier database states and relevant concurrent writers.

## Server Configuration

### Configuration Authority

- The effective server configuration MUST have a defined authoritative source appropriate to deployment.
- postgresql.conf, included files, ALTER SYSTEM, environment or managed-service configuration MUST NOT compete without documented precedence.
- Effective settings and their source MUST be inspected using supported interfaces when diagnosing configuration.
- ALTER SYSTEM MUST NOT be used casually to override managed or version-controlled configuration.
- Configuration changes MUST identify whether reload, restart or session reconnection is required.
- Settings requiring restart MUST NOT be reported as effective merely because a file was changed.
- Secrets and private infrastructure information MUST NOT appear in distributed example configuration.
- Environment-specific values MUST be obtained from authorized deployment configuration.
- Extensions and library preload settings MUST be checked for version compatibility and operational prerequisites.

### Runtime Limits

- max_connections MUST be selected according to memory, pool capacity and workload.
- Reserved connection capacity MUST be maintained for appropriate administration and recovery.
- statement_timeout, lock_timeout and idle_in_transaction_session_timeout MUST be assessed for application and migration responsibilities.
- A universal timeout value MUST NOT be imposed across different workload classes.
- TimeZone, encoding and locale settings MUST support the actual data contract.
- Locale or collation changes MUST account for dependent comparisons, indexes and uniqueness.
- Configuration tuning MUST include a resource baseline, reason and verification approach.
- Safety-critical durability and recovery settings MUST NOT be weakened merely to improve benchmark numbers.

## Maintenance

### VACUUM and Autovacuum

Reference: [Routine Vacuuming][pg-vacuum].

- Autovacuum MUST remain enabled for ordinary persistent production relations unless a documented supported alternative provides equivalent maintenance and transaction-ID safety.
- Vacuum frequency MUST account for update/delete rates, table sizes, dead row versions and actual workload.
- Autovacuum thresholds and scale factors MUST be adjusted only based on relation-specific maintenance requirements and evidence.
- Vacuum progress and transaction-ID age MUST be monitored where operational responsibility requires it.
- Long transactions, old snapshots and other retention sources that obstruct cleanup MUST be investigated.
- VACUUM MUST NOT be assumed to return ordinary table space to the operating system.
- VACUUM FULL MUST be treated as a rewriting, strongly locking maintenance operation requiring appropriate space and authorization.
- VACUUM MUST NOT execute inside an explicit transaction block.
- Manual cleanup MUST NOT substitute for resolving ongoing workload or configuration causes of bloat.
- Freeze-related maintenance MUST NOT be disabled or deferred beyond safe operational limits.

### ANALYZE, Bloat and Rebuilds

- Analyze maintenance MUST maintain sufficiently representative statistics for important workloads.
- Large imports and substantial data distribution changes MUST be evaluated for additional ANALYZE needs.
- Partitioned parent statistics MUST be considered separately from individual child statistics.
- Index and heap bloat MUST be diagnosed using actual evidence rather than table size alone.
- REINDEX, CLUSTER and table rewrites MUST account for locks, disk space, WAL and service impact.
- HOT update opportunities and fillfactor MUST be considered only when write behavior justifies tuning.
- Routine maintenance MUST preserve enough disk capacity for temporary and WAL growth.
- Maintenance scheduling MUST avoid conflicting high-cost operations where availability requirements demand coordination.

## Monitoring and Diagnostics

### Server Observability

- Operational monitoring MUST cover the database signals required by the service's availability and recovery objectives.
- Relevant signals MUST include connection pressure, active and idle-in-transaction work, waiting locks, errors, disk capacity, WAL retention and maintenance progress where applicable.
- pg_stat_activity MUST be interpreted with transaction and wait-event context.
- pg_locks and blocking-session functions MUST be used with actual lock ownership and workload context.
- Cumulative statistics MUST be interpreted relative to resets, sampling intervals and server restart behavior.
- Extension-based monitoring such as pg_stat_statements MUST follow extension and privilege requirements.
- Observability queries MUST avoid unnecessary load on the monitored server.
- Diagnostic access MUST use appropriate delegated privileges instead of an unrestricted superuser solely for visibility.
- Queries and metrics MUST NOT expose sensitive parameter values or tenant information unnecessarily.

### Logs and Errors

- SQLSTATE MUST be used to distinguish structured server error categories where supported by the client.
- Relevant constraint, object and diagnostic fields MUST be used rather than parsing unstable message text.
- Unique violations, foreign-key violations, deadlocks, serialization failures and cancellation MUST have distinct handling where outcomes differ.
- Logging MUST identify necessary context without unnecessarily collecting SQL parameters, credentials or sensitive content.
- SQL statement logging MUST be enabled only at a scope appropriate to operational and data protection requirements.
- Logs, statistics and captured diagnostics MUST follow the project's retention and access policy.
- Session cancellation and termination MUST distinguish interrupting a statement from disconnecting and rolling back a session.
- A blocking session MUST NOT be terminated merely because it appears in diagnostics; impact and authorization MUST be assessed.
- Monitoring MUST NOT be represented as proof of successful backup or recovery.

## WAL and Durability

- WAL handling MUST preserve PostgreSQL crash-recovery requirements.
- WAL size and generation MUST be assessed against disk capacity, checkpoint behavior, backup and replication.
- Checkpoint settings MUST account for write distribution, recovery duration and resource limits.
- max_wal_size MUST NOT be treated as a hard upper bound on WAL disk usage.
- WAL archiving MUST report failures reliably and preserve the required archive history when used for recovery.
- Archived WAL MUST NOT be discarded while required by the approved backup or recovery retention window.
- Replication slots and archiving failures MUST be monitored where they can retain WAL.
- WAL files MUST NOT be manually removed from the live server's WAL directory to resolve disk pressure.
- Durability settings MUST be evaluated together with storage reliability and acknowledgment requirements.
- An unlogged table or asynchronous commit MUST NOT be described as providing the same durability contract as fully logged synchronous local commit.

## Backup and Restore

### Backup Selection

- Backup strategy MUST be derived from required RPO, RTO, database size and recovery scope.
- Logical backups MUST be selected when their object-level flexibility, portability and restoration characteristics satisfy requirements.
- pg_dump MUST be understood as a single-database logical export, not a complete cluster backup.
- Cluster-global roles and tablespaces MUST be accounted for separately where logical recovery requires them.
- Physical backups MUST preserve required cluster and WAL consistency according to supported tools or provider mechanisms.
- PITR MUST have an appropriate base backup and complete required WAL chain.
- Replication MUST NOT replace backups because destructive or invalid changes can propagate.
- Filesystem copies or snapshots MUST use a PostgreSQL-compatible consistency mechanism; arbitrary copying of a running data directory MUST NOT be treated as a valid backup.
- Backup tooling MUST be compatible with the source and recovery target.
- Extensions, required configuration, credentials and keys needed for restoration MUST have appropriate protected recovery arrangements.
- Backup access, encryption, retention and offsite storage MUST follow actual security and recovery requirements.

### Logical Export and Restore

- pg_dump format MUST be selected according to required restore flexibility and supported tools.
- Archive formats MUST use the compatible pg_restore workflow; plain SQL dumps MUST use a compatible SQL executor.
- Dumped roles, ownership and privileges MUST be assessed for the restore environment.
- Single-table or schema selection MUST NOT be assumed to include all dependencies.
- pg_dump client compatibility MUST be checked before exporting a server of a different major version.
- Dump files MUST be treated as executable database content where restoration executes their statements.
- Untrusted dumps MUST NOT be restored into a privileged or shared environment without inspection and isolation.
- Restore tooling MUST stop or record errors according to the required completion contract.
- A restore MUST verify objects, data, constraints, permissions, sequences and required extensions.
- Destructive cleanup options MUST NOT target an existing database without explicit authorization.

### Recovery Verification

- Backup success MUST be supported by actual job outcome, artifact availability and required integrity checks.
- A backup artifact MUST NOT be treated as proven recoverability merely because creation returned success.
- Recovery tests MUST use an isolated authorized destination and verify relevant application-level data.
- PITR recovery MUST identify the target time, transaction or WAL position and its timeline context where applicable.
- Restored servers MUST NOT accidentally accept production traffic before verification and intended cutover.
- Required recovery duration and data loss MUST be measured or otherwise assessed against stated objectives.
- Recovery procedures MUST include dependent operational configuration and external data where needed.
- Backup and restore limitations MUST be recorded accurately when tests have not been performed.

## Replication and Availability

### Physical Replication

Reference: [Standby Servers][pg-standby].

- Physical streaming replication MUST follow compatible server versions and supported cluster configuration.
- The standby's recovery role, read-only behavior and replay lag MUST be considered for routed queries.
- A replica MUST NOT be assumed current immediately after a primary commit without the required consistency mechanism.
- Synchronous replication MUST define which standby acknowledgments are required and the resulting latency and availability tradeoff.
- Replication slots MUST be monitored for retained WAL and inactive consumers.
- max_slot_wal_keep_size and related limits MUST be selected according to recovery and resource requirements where used.
- A slot MUST NOT be deleted solely to free space without assessing consumer recovery consequences.
- Standby queries MUST account for recovery conflicts and their effect on replay.
- hot_standby_feedback MUST be assessed for both query benefits and primary maintenance impact.

### Logical Replication

Reference: [Logical Replication Restrictions][pg-logical-restrictions].

- Publications, subscriptions and replica identity MUST match the tables and operations requiring replication.
- For updates and deletes, replica identity MUST be adequate for the publication contract.
- Initial copy, change application and schema compatibility MUST be coordinated.
- Logical replication MUST NOT be assumed to replicate all DDL, sequences, roles, large objects or global state.
- Schema changes on publisher and subscriber MUST follow compatible deployment ordering.
- Replication conflicts MUST have a resolution policy; skipping transactions MUST NOT silently corrupt downstream state.
- Logical slots MUST be treated as a resource-retention responsibility.
- Sensitive tables and columns MUST be included only within the authorized publication boundary.

### Failover and Recovery

- High availability MUST be introduced according to service requirements rather than as mandatory infrastructure for every PostgreSQL project.
- Failover MUST have an authoritative promotion and routing decision process.
- The former primary MUST be fenced or otherwise prevented from accepting conflicting writes during promotion.
- Split-brain prevention MUST NOT rely solely on client connection retries.
- Failover MUST account for possible lost or uncertain commits and required downstream reconciliation.
- Automatic failover systems MUST have tested failure detection, promotion, rejoin and recovery policies.
- A former primary MUST rejoin through a supported rewind or rebuild path after divergence.
- A replica backup or failover configuration MUST NOT be described as tested unless the actual verification occurred.

## Major and Minor Upgrades

- Minor updates MUST follow supported package or provider procedures and relevant release notes.
- A version change MUST include compatibility review of clients, extensions, authentication and configuration.
- Major upgrades MUST use a supported logical restore, pg_upgrade or planned replication-based migration approach.
- A data directory MUST NOT be opened by a different major server binary as an unsupported upgrade shortcut.
- pg_upgrade checks, extension binaries, collations and server configuration MUST be assessed for the actual target.
- Upgrade modes that share or transfer underlying files MUST follow their documented rollback restrictions.
- Logical replication-based upgrades MUST account for schema changes, sequences and nonreplicated data.
- An upgrade MUST include recovery or rollback planning before irreversible cutover.
- After upgrading, required extension updates, statistics collection, index work and documented remediation MUST be completed as applicable.
- The resulting version, schema, integrity, access and service connectivity MUST be verified.
- Old data directories and backups MUST NOT be removed until required recovery and retention conditions are satisfied.

## Testing

### PostgreSQL-Specific Verification

- Verification MUST follow the applicable general SQL and testing standards.
- Actual PostgreSQL behavior MUST be verified with the supported PostgreSQL server version when required.
- SQLite, in-memory substitutes and SQL parsers MUST NOT be used as proof of PostgreSQL transaction, type, privilege or constraint semantics.
- Test data and databases MUST be isolated from production and from unrelated development state.
- Schema verification MUST include relevant identity behavior, constraints, defaults, generated values, indexes and installed extensions.
- Query verification MUST cover relevant NULL, jsonb, range, collation, timezone, cast and conflict cases.
- Role and RLS tests MUST use the actual relevant role and demonstrate both allowed and denied outcomes.
- Constraint and trigger tests MUST examine database effects through each supported write path.
- Concurrency tests MUST use distinct connections and controlled interleavings where needed.
- Queue and advisory lock tests MUST verify ownership, retry and release behavior.
- EXPLAIN and performance tests MUST distinguish static plans, executed measurements and production evidence.

### Operational Verification

- Migration tests MUST cover supported prior schema versions, representative rows and upgrade paths.
- Concurrent or nontransactional migration failures MUST have relevant recovery tests where used.
- Backups and recovery procedures MUST be verified according to the actual service recovery contract.
- Replication and failover verification MUST account for stale reads, promotion and client behavior where those features are deployed.
- Configuration checks MUST distinguish intended files from effective server settings.
- SQL fixtures MUST NOT depend on an uncontrolled current schema, role or time zone.
- Tests MUST NOT execute on an unauthorized database.
- Prepared or statically inspected examples MUST NOT be represented as executed or passed tests.

## Implementation Stability

- Agents MUST inspect the supported version, schema, execution role and operational context before changing PostgreSQL behavior.
- The existing working migration and deployment mechanisms MUST be preserved unless a change is required.
- Engine-specific complexity MUST be introduced only for actual product or deployment requirements.
- Database changes MUST preserve unrelated data and contracts.
- An agent MUST NOT resolve an error by bypassing authentication, disabling constraints, deleting WAL, broadening privileges or weakening durability without an authorized and justified plan.
- A generated dump, index inventory or configuration projection MUST NOT replace its authoritative source.
- Real database access, test execution, migrations, backup restoration, maintenance and server changes MUST remain within authorized scope.
- Evidence MUST distinguish checked documentation, static review, actual execution and unresolved prerequisites.

## Procedures

### Prepare a PostgreSQL Schema Change

**Prerequisites:** The actual server version, schema state, change contract and migration owner are identifiable.

1. Inspect relevant target capabilities using [Compatibility][compatibility] and the existing schema.
2. Select native types and constraints using [Data Types][data-types] and [Tables and Constraints][tables-and-constraints].
3. Assess ownership, dependencies and access using [Object Organization][object-organization] and [Roles and Privileges][roles-and-privileges].
4. Define locking, migration phases and recovery using [Migrations][migrations].
5. Prepare applicable checks using [Testing][testing].

**Result:** A reviewed migration design with target compatibility, integrity and execution prerequisites.

### Prepare a Privileged Database Interface

**Prerequisites:** A defined caller, operation, authorized access boundary and target database are known.

1. Identify owning and runtime roles using [Roles and Privileges][roles-and-privileges].
2. Determine whether ordinary grants and invoker behavior suffice.
3. If elevation is required, apply [SECURITY DEFINER][security-definer] and [Dynamic SQL][dynamic-sql].
4. Review [Row-Level Security][row-level-security] where the operation crosses row access boundaries.
5. Prepare allowed and denied execution cases using [PostgreSQL-Specific Verification][postgresql-specific-verification].

**Result:** A reviewed least-privilege interface with defined security assumptions.

### Investigate a Performance Problem

**Prerequisites:** The affected workload, target version, authorized diagnostic access and expected behavior are known.

1. Establish relevant operational symptoms using [Monitoring and Diagnostics][monitoring-and-diagnostics].
2. Collect appropriate plan and workload evidence using [Query Planning and Performance][query-planning-and-performance].
3. Evaluate access paths, maintenance and configuration using [Indexes][indexes], [Maintenance][maintenance] and [Server Configuration][server-configuration].
4. Prepare the smallest justified change and verify its operational impact.
5. Record what was actually observed and any unverified hypothesis.

**Result:** An evidence-based diagnosis or change proposal preserving correctness and service requirements.

### Prepare Backup and Recovery

**Prerequisites:** Recovery scope, RPO, RTO, target environment and authorized responsibility are known.

1. Select the required backup approach using [Backup Selection][backup-selection].
2. Determine configuration, roles, dependencies and required WAL or global state.
3. Prepare the recovery destination and supported restoration mechanism.
4. Define checks and service cutover according to [Recovery Verification][recovery-verification].
5. Execute only through authorized operational workflow and record observed outcomes.

**Result:** An actionable recovery procedure with explicit verification and limitations.

### Prepare a Version Upgrade

**Prerequisites:** Source and target versions, extension requirements, service constraints and recovery policy are known.

1. Review the applicable version policy and release notes.
2. Select the supported upgrade approach using [Major and Minor Upgrades][major-and-minor-upgrades].
3. Establish recovery readiness using [Backup and Restore][backup-and-restore].
4. Evaluate compatibility, downtime, replication and cutover prerequisites.
5. Prepare actual upgrade verification using [Operational Verification][operational-verification].

**Result:** A reviewed upgrade plan with identified recovery boundaries and verification obligations.

## Validation Criteria

| Requirement                                                      | Verification condition                                                                       |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [Principles][principles]                                         | Design uses native supported mechanisms with justified complexity.                           |
| [Compatibility][compatibility]                                   | Target versions, relevant features and responsibility boundaries are identified.             |
| [SQL Style][sql-style]                                           | Authored SQL uses applicable general conventions and supported PostgreSQL syntax.            |
| [Object Organization][object-organization]                       | Actual object ownership, schema resolution and dependencies are controlled.                  |
| [Data Types][data-types]                                         | Representations, identity, temporal and structured-value semantics fit the domain.           |
| [Tables and Constraints][tables-and-constraints]                 | Required invariants and supported constraint semantics are enforced.                         |
| [Query and Mutation Extensions][query-and-mutation-extensions]   | Native extensions preserve required result and mutation semantics.                           |
| [Transactions and MVCC][transactions-and-mvcc]                   | Visibility, locks, retries and durability meet the transaction contract.                     |
| [Views and Materialized Views][views-and-materialized-views]     | Result, privilege and refresh contracts are identifiable.                                    |
| [Functions and Procedures][functions-and-procedures]             | Routine execution, volatility and privilege contracts match actual behavior.                 |
| [Triggers and Notifications][triggers-and-notifications]         | Trigger effects and notification reliability boundaries are understood.                      |
| [Indexes][indexes]                                               | Access methods, definitions, validity and lifecycle are appropriate.                         |
| [Query Planning and Performance][query-planning-and-performance] | Performance claims have relevant evidence and preserve correctness.                          |
| [Partitioning][partitioning]                                     | Partition bounds, identity, pruning and maintenance satisfy actual needs.                    |
| [Extensions][extensions]                                         | Required extensions have supported versions, privileges and lifecycle.                       |
| [Foreign Data and Integration][foreign-data-and-integration]     | Remote access, credentials and consistency boundaries are controlled.                        |
| [Client SQL Execution][client-sql-execution]                     | Binding, result mapping and script execution honor the actual interface.                     |
| [Authentication and Connections][authentication-and-connections] | Authentication, transport, pooling and session behavior meet the access boundary.            |
| [Roles and Privileges][roles-and-privileges]                     | Effective rights and object ownership meet least-privilege requirements.                     |
| [Row-Level Security][row-level-security]                         | Required row access is enforced for actual roles and entry paths.                            |
| [Migrations][migrations]                                         | Changes account for version behavior, locks, partial states and recoverability.              |
| [Server Configuration][server-configuration]                     | Effective settings have identified ownership and justified values.                           |
| [Maintenance][maintenance]                                       | Routine maintenance and transaction-ID safety meet workload requirements.                    |
| [Monitoring and Diagnostics][monitoring-and-diagnostics]         | Relevant signals and diagnostic access are controlled.                                       |
| [WAL and Durability][wal-and-durability]                         | WAL retention and durability controls support required recovery.                             |
| [Backup and Restore][backup-and-restore]                         | Backup approach and recovery verification satisfy actual objectives.                         |
| [Replication and Availability][replication-and-availability]     | Deployed replication and failover mechanisms meet consistency and availability requirements. |
| [Major and Minor Upgrades][major-and-minor-upgrades]             | Upgrade compatibility, recovery and resulting state are addressed.                           |
| [Testing][testing]                                               | Relevant PostgreSQL behavior is verified or explicitly identified as unverified.             |
| [Implementation Stability][implementation-stability]             | Changes respect operational authority and existing contracts.                                |

<!-- LINKS -->

[examples-backup-recovery-exm-md]: ./examples/backup-recovery.exm.md
[examples-concurrent-index-exm-sql]: ./examples/concurrent-index.exm.sql
[examples-diagnostics-exm-sql]: ./examples/diagnostics.exm.sql
[examples-exclusion-exm-sql]: ./examples/exclusion.exm.sql
[examples-isolation-exm-md]: ./examples/isolation.exm.md
[examples-jsonb-exm-sql]: ./examples/jsonb.exm.sql
[examples-migration-constraint-exm-sql]: ./examples/migration-constraint.exm.sql
[examples-operational-safety-exm-md]: ./examples/operational-safety.exm.md
[examples-partial-index-exm-sql]: ./examples/partial-index.exm.sql
[examples-partitioning-exm-sql]: ./examples/partitioning.exm.sql
[examples-pool-context-exm-md]: ./examples/pool-context.exm.md
[examples-queue-claim-exm-sql]: ./examples/queue-claim.exm.sql
[examples-rls-exm-sql]: ./examples/rls.exm.sql
[examples-role-design-exm-md]: ./examples/role-design.exm.md
[examples-routine-exm-sql]: ./examples/routine.exm.sql
[examples-schema-exm-sql]: ./examples/schema.exm.sql
[examples-security-definer-exm-md]: ./examples/security-definer.exm.md
[examples-temporal-exm-sql]: ./examples/temporal.exm.sql
[examples-trigger-exm-sql]: ./examples/trigger.exm.sql
[examples-upsert-exm-sql]: ./examples/upsert.exm.sql
[templates-deployment-tmp-md]: ./templates/deployment.tmp.md
[templates-function-tmp-sql]: ./templates/function.tmp.sql
[templates-migration-tmp-md]: ./templates/migration.tmp.md
[templates-performance-investigation-tmp-md]: ./templates/performance-investigation.tmp.md
[templates-recovery-tmp-md]: ./templates/recovery.tmp.md
[templates-table-tmp-sql]: ./templates/table.tmp.sql
[templates-upgrade-tmp-md]: ./templates/upgrade.tmp.md
[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[authoritative-documentation]: #authoritative-documentation
[version-and-feature-policy]: #version-and-feature-policy
[resources]: #resources
[sql-style]: #sql-style
[object-organization]: #object-organization
[databases-and-schemas]: #databases-and-schemas
[ownership-and-dependencies]: #ownership-and-dependencies
[data-types]: #data-types
[scalar-types]: #scalar-types
[temporal-types]: #temporal-types
[identity-sequences-and-uuid]: #identity-sequences-and-uuid
[json-arrays-and-specialized-values]: #json-arrays-and-specialized-values
[enums-domains-and-composite-types]: #enums-domains-and-composite-types
[tables-and-constraints]: #tables-and-constraints
[table-definitions]: #table-definitions
[primary-unique-and-foreign-keys]: #primary-unique-and-foreign-keys
[check-and-exclusion-constraints]: #check-and-exclusion-constraints
[query-and-mutation-extensions]: #query-and-mutation-extensions
[postgresql-query-features]: #postgresql-query-features
[returning-and-data-modification]: #returning-and-data-modification
[conflict-handling-and-merge]: #conflict-handling-and-merge
[copy-and-bulk-operations]: #copy-and-bulk-operations
[full-text-and-similarity-search]: #full-text-and-similarity-search
[transactions-and-mvcc]: #transactions-and-mvcc
[visibility-and-isolation]: #visibility-and-isolation
[row-locks]: #row-locks
[table-and-advisory-locks]: #table-and-advisory-locks
[transaction-boundaries-and-durability]: #transaction-boundaries-and-durability
[views-and-materialized-views]: #views-and-materialized-views
[functions-and-procedures]: #functions-and-procedures
[routine-contracts]: #routine-contracts
[plpgsql]: #plpgsql
[dynamic-sql]: #dynamic-sql
[security-definer]: #security-definer
[triggers-and-notifications]: #triggers-and-notifications
[indexes]: #indexes
[index-methods]: #index-methods
[composite-partial-and-expression-indexes]: #composite-partial-and-expression-indexes
[index-lifecycle]: #index-lifecycle
[query-planning-and-performance]: #query-planning-and-performance
[plan-inspection]: #plan-inspection
[statistics-and-prepared-plans]: #statistics-and-prepared-plans
[workload-and-memory]: #workload-and-memory
[partitioning]: #partitioning
[extensions]: #extensions
[foreign-data-and-integration]: #foreign-data-and-integration
[client-sql-execution]: #client-sql-execution
[authentication-and-connections]: #authentication-and-connections
[server-access]: #server-access
[pghbaconf]: #pg_hbaconf
[pooling-and-session-state]: #pooling-and-session-state
[roles-and-privileges]: #roles-and-privileges
[role-design]: #role-design
[object-grants-and-default-privileges]: #object-grants-and-default-privileges
[row-level-security]: #row-level-security
[migrations]: #migrations
[schema-change-planning]: #schema-change-planning
[transaction-and-lock-strategy]: #transaction-and-lock-strategy
[completion-and-recovery]: #completion-and-recovery
[server-configuration]: #server-configuration
[configuration-authority]: #configuration-authority
[runtime-limits]: #runtime-limits
[maintenance]: #maintenance
[vacuum-and-autovacuum]: #vacuum-and-autovacuum
[analyze-bloat-and-rebuilds]: #analyze-bloat-and-rebuilds
[monitoring-and-diagnostics]: #monitoring-and-diagnostics
[server-observability]: #server-observability
[logs-and-errors]: #logs-and-errors
[wal-and-durability]: #wal-and-durability
[backup-and-restore]: #backup-and-restore
[backup-selection]: #backup-selection
[logical-export-and-restore]: #logical-export-and-restore
[recovery-verification]: #recovery-verification
[replication-and-availability]: #replication-and-availability
[physical-replication]: #physical-replication
[logical-replication]: #logical-replication
[failover-and-recovery]: #failover-and-recovery
[major-and-minor-upgrades]: #major-and-minor-upgrades
[testing]: #testing
[postgresql-specific-verification]: #postgresql-specific-verification
[operational-verification]: #operational-verification
[implementation-stability]: #implementation-stability
[procedures]: #procedures
[prepare-a-postgresql-schema-change]: #prepare-a-postgresql-schema-change
[prepare-a-privileged-database-interface]: #prepare-a-privileged-database-interface
[investigate-a-performance-problem]: #investigate-a-performance-problem
[prepare-backup-and-recovery]: #prepare-backup-and-recovery
[prepare-a-version-upgrade]: #prepare-a-version-upgrade
[validation-criteria]: #validation-criteria
[pg-docs]: https://www.postgresql.org/docs/18/
[pg-versioning]: https://www.postgresql.org/support/versioning/
[pg-syntax]: https://www.postgresql.org/docs/18/sql-syntax.html
[pg-conformance]: https://www.postgresql.org/docs/18/features.html
[pg-types]: https://www.postgresql.org/docs/18/datatype.html
[pg-ddl]: https://www.postgresql.org/docs/18/ddl.html
[pg-concurrency]: https://www.postgresql.org/docs/18/mvcc.html
[pg-indexes]: https://www.postgresql.org/docs/18/indexes.html
[pg-admin]: https://www.postgresql.org/docs/18/admin.html
[pg-backup]: https://www.postgresql.org/docs/18/backup.html
[pg-insert]: https://www.postgresql.org/docs/18/sql-insert.html
[pg-merge]: https://www.postgresql.org/docs/18/sql-merge.html
[pg-createfunction]: https://www.postgresql.org/docs/18/sql-createfunction.html
[pg-rls]: https://www.postgresql.org/docs/18/ddl-rowsecurity.html
[pg-createindex]: https://www.postgresql.org/docs/18/sql-createindex.html
[pg-explain]: https://www.postgresql.org/docs/18/using-explain.html
[pg-altertable]: https://www.postgresql.org/docs/18/sql-altertable.html
[pg-hba]: https://www.postgresql.org/docs/18/auth-pg-hba-conf.html
[pg-vacuum]: https://www.postgresql.org/docs/18/routine-vacuuming.html
[pg-standby]: https://www.postgresql.org/docs/18/warm-standby.html
[pg-logical-restrictions]: https://www.postgresql.org/docs/18/logical-replication-restrictions.html
