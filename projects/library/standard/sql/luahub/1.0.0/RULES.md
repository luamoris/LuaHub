---
version: "1.0.0"
language: en
---

# SQL

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
   - [Authoritative References][authoritative-references]
   - [Responsibility Boundaries][responsibility-boundaries]
   - [Dialect Selection][dialect-selection]
- [Resources][resources]
- [SQL File Organization][sql-file-organization]
   - [Ownership and Placement][ownership-and-placement]
   - [File Contracts][file-contracts]
- [Formatting][formatting]
   - [Established Style][established-style]
   - [Whitespace and Line Layout][whitespace-and-line-layout]
   - [Literals and Comments][literals-and-comments]
- [Naming][naming]
   - [Identifiers][identifiers]
   - [Tables, Columns and Relationships][tables-columns-and-relationships]
   - [Constraints, Indexes and Queries][constraints-indexes-and-queries]
- [Relational Data Modeling][relational-data-modeling]
   - [Domain and Grain][domain-and-grain]
   - [Relationship Modeling][relationship-modeling]
- [Schemas and Tables][schemas-and-tables]
- [Data Types][data-types]
   - [Selection and Representation][selection-and-representation]
   - [Numeric and Boolean Values][numeric-and-boolean-values]
   - [Text and Temporal Values][text-and-temporal-values]
   - [Structured and Specialized Values][structured-and-specialized-values]
- [Keys and Relationships][keys-and-relationships]
   - [Identity][identity]
   - [Referential Integrity][referential-integrity]
- [Data Integrity][data-integrity]
   - [Declarative Constraints][declarative-constraints]
   - [Cross-Row and Cross-Table Invariants][cross-row-and-cross-table-invariants]
- [Normalization][normalization]
- [NULL and Logical Expressions][null-and-logical-expressions]
- [Expressions and Functions][expressions-and-functions]
- [SELECT and Data Retrieval][select-and-data-retrieval]
- [Data Manipulation][data-manipulation]
   - [INSERT][insert]
   - [UPDATE][update]
   - [DELETE][delete]
   - [Merge and Conflict Handling][merge-and-conflict-handling]
- [Joins][joins]
- [Aggregation and Grouping][aggregation-and-grouping]
- [Subqueries][subqueries]
- [Set Operations][set-operations]
- [Common Table Expressions][common-table-expressions]
- [Window Functions][window-functions]
- [Sorting and Pagination][sorting-and-pagination]
- [Views][views]
- [Stored Routines][stored-routines]
- [Triggers][triggers]
- [Transactions][transactions]
   - [Transaction Boundaries][transaction-boundaries]
   - [Atomicity and External Effects][atomicity-and-external-effects]
- [Concurrency and Isolation][concurrency-and-isolation]
   - [Isolation and Invariants][isolation-and-invariants]
   - [Conflicts, Retries and Ordering][conflicts-retries-and-ordering]
- [Indexes][indexes]
   - [Index Design][index-design]
   - [Index Lifecycle][index-lifecycle]
- [Query Performance][query-performance]
   - [Workload and Measurement][workload-and-measurement]
   - [Query Design][query-design]
- [Migrations][migrations]
   - [Authority and Ordering][authority-and-ordering]
   - [Compatibility and Existing Data][compatibility-and-existing-data]
   - [Execution and Recovery][execution-and-recovery]
- [Data Management][data-management]
   - [Initialization and Import][initialization-and-import]
   - [Retention and Recovery][retention-and-recovery]
- [Security and Access Control][security-and-access-control]
   - [Authorization][authorization]
   - [Dynamic SQL][dynamic-sql]
- [Error Handling][error-handling]
- [Documentation][documentation]
- [Testing][testing]
   - [Database Verification][database-verification]
   - [Migration and Operational Verification][migration-and-operational-verification]
- [Implementation Stability][implementation-stability]
- [Procedures][procedures]
   - [Design a Relational Model][design-a-relational-model]
   - [Prepare a Query or Data Operation][prepare-a-query-or-data-operation]
   - [Prepare a Migration][prepare-a-migration]
   - [Investigate Query Performance][investigate-query-performance]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                  | Definition                                                                                                                |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| DBMS                  | Database management system.                                                                                               |
| SQL Dialect           | SQL syntax, features and behavior implemented by a particular DBMS.                                                       |
| Relation              | Logical set of tuples defined over named attributes; an SQL table represents related data but has SQL-specific semantics. |
| Schema                | Named database namespace or, in a modeling context, the definition of database objects and their relationships.           |
| Row                   | A record of values belonging to a table or query result.                                                                  |
| Column                | Named attribute with a declared data type.                                                                                |
| Grain                 | The fact represented by one row of a relation or query result.                                                            |
| Candidate Key         | Minimal set of attributes that uniquely identifies a row.                                                                 |
| Primary Key           | Selected candidate key used as the primary row identity.                                                                  |
| Foreign Key           | Constraint referencing an eligible unique key.                                                                            |
| Natural Key           | Key derived from domain attributes.                                                                                       |
| Surrogate Key         | Key introduced specifically to identify a row.                                                                            |
| Cardinality           | Number of participating rows or the multiplicity of a relationship.                                                       |
| Functional Dependency | Constraint under which a set of attributes determines another set.                                                        |
| Constraint            | Declarative condition enforced by the database.                                                                           |
| Invariant             | Condition that must hold at the defined consistency boundary.                                                             |
| NULL                  | SQL marker for missing or unknown information, interpreted through SQL null semantics.                                    |
| Three-Valued Logic    | SQL predicate evaluation using TRUE, FALSE and UNKNOWN.                                                                   |
| DDL                   | Statements defining database objects.                                                                                     |
| DML                   | Statements manipulating stored data.                                                                                      |
| Transaction           | Unit of database work with a defined completion or rollback boundary.                                                     |
| Isolation Level       | Transaction visibility and concurrency guarantees.                                                                        |
| Lock                  | Mechanism restricting conflicting access to a resource.                                                                   |
| Deadlock              | Cycle of incompatible waits.                                                                                              |
| Migration             | Ordered change to an existing database's schema or data contract.                                                         |
| Backfill              | Population or correction of existing rows for an introduced or changed contract.                                          |
| Seed Data             | Data supplied to establish required initial application state.                                                            |
| Index                 | Auxiliary access structure maintained to support database operations.                                                     |
| Query Plan            | DBMS-selected operations for obtaining a query result or performing a change.                                             |
| CTE                   | Common table expression; named query expression scoped to a statement.                                                    |
| Window                | Set of rows available to a window function relative to a current row.                                                     |
| View                  | Named query exposed as a relation.                                                                                        |
| Materialized Result   | Persisted query result refreshed according to an explicit policy.                                                         |
| Parameter             | Value supplied through a defined binding interface separately from SQL structure.                                         |
| Idempotency           | Property of an operation whose repeated application has the intended equivalent effect.                                   |

## Principles

| Principle              | Requirement                                                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Standards First        | SQL grammar and semantics MUST follow the applicable ISO/IEC 9075 specifications and the supported target implementation. |
| Correctness            | Data operations MUST preserve the intended relational and business contracts.                                             |
| Integrity              | Enforceable persistent invariants MUST be protected at the database boundary.                                             |
| Single Source of Truth | Each authoritative fact MUST have one defined owner.                                                                      |
| Simplicity             | The simplest model and operation satisfying the actual requirements MUST take precedence.                                 |
| Explicitness           | Types, identity, relationships, result grain and mutation scope MUST be identifiable.                                     |
| Atomicity              | Changes belonging to one atomic invariant MUST share an appropriate transaction boundary.                                 |
| Security               | Access and data processing MUST remain within authorized boundaries.                                                      |
| Portability            | Unnecessary dialect dependencies MUST NOT be introduced.                                                                  |
| Performance            | Optimization MUST be justified by representative workloads and evidence.                                                  |
| Evolution              | Changes MUST account for existing data and deployed consumers.                                                            |
| Verification           | Tests and claims MUST correspond to actual supported database behavior.                                                   |

## Compatibility

### Authoritative References

| Reference                                         | Responsibility                                                          |
| ------------------------------------------------- | ----------------------------------------------------------------------- |
| [ISO/IEC 9075-1:2023][iso-framework]              | SQL framework, terminology and specification conventions.               |
| [ISO/IEC 9075-2:2023][iso-foundation]             | Foundational SQL grammar and semantics.                                 |
| [SQLFluff layout documentation][sqlfluff-layout]  | Established configurable SQL formatting conventions.                    |
| [SQLFluff layout defaults][sqlfluff-defaults]     | Reference for common indentation and comma placement.                   |
| [OWASP SQL injection prevention][owasp-injection] | Secure separation of query structure and data, and access restrictions. |

- Formal SQL language requirements MUST take precedence over incompatible local style rules.
- The applicable parts and edition of ISO/IEC 9075 MUST be identified when formal standards compliance is required.
- The actual DBMS and supported versions MUST be identified before implementation or deployment.
- Documented behavior of the target DBMS MUST govern execution, including deviations from standard semantics.
- This standard MUST NOT be represented as a reproduction of ISO/IEC 9075, certification of conformance or guarantee that every ISO SQL feature works in every DBMS.
- The SQL:2023 framework and foundation are the reference baseline; optional features and additional parts require separate support verification.
- Official vendor syntax and documented restrictions MUST take precedence when implementing an explicitly selected dialect.
- A supported feature MUST NOT be inferred solely from its presence in an ISO edition.

### Responsibility Boundaries

- This standard MUST govern relational modeling, SQL statements and the correctness of their persistent effects.
- A selected DBMS standard MUST govern dialect extensions, engine configuration, native storage internals, engine-specific indexing and operational commands.
- The selected architecture MUST govern repository layout, module placement and operational interfaces.
- Language and framework standards MUST govern application source, binding APIs, driver interfaces and object-relational mapping code.
- The applicable security and testing standards MUST govern cross-cutting controls and verification practice; this standard defines database-specific obligations.
- Project systems MUST govern persistent documentation, registries, approvals and release records.
- SQL MUST NOT require an ORM, external migration framework, formatter, particular driver or a dedicated database server when the project does not need it.
- SQL-like query languages and nonrelational data stores MUST NOT be assumed to implement relational SQL contracts.

### Dialect Selection

- A project MUST define the supported engine versions and required database features using its existing configuration or documentation.
- A project supporting several engines MUST identify the common feature subset and any deliberate adaptations.
- The common SQL implementation MUST use standard constructs where they meet requirements and are supported by the targets.
- A necessary engine-specific implementation MUST be isolated at a meaningful boundary rather than duplicated throughout unrelated queries.
- A dialect extension MUST have a documented reason when portability is a project requirement.
- A project targeting one engine MUST NOT add speculative compatibility wrappers merely to simulate portability.
- Compatibility checks MUST account for reserved words, identifier folding, quoting, limits, types, implicit conversions, collation, constraint behavior, transaction semantics and available functions.
- A change to supported versions MUST account for deprecated features, changed behavior and affected migrations.
- Emulated SQL features MUST be verified for semantic equivalence, not merely accepted syntax.

## Resources

| Resource | File                                                         |
| -------- | ------------------------------------------------------------ |
| Example  | [aggregation.exm.sql][examples-aggregation-exm-sql]          |
| Example  | [concurrency.exm.md][examples-concurrency-exm-md]            |
| Example  | [cte.exm.sql][examples-cte-exm-sql]                          |
| Example  | [existence.exm.sql][examples-existence-exm-sql]              |
| Example  | [index-design.exm.md][examples-index-design-exm-md]          |
| Example  | [migration.exm.md][examples-migration-exm-md]                |
| Example  | [normalization.exm.md][examples-normalization-exm-md]        |
| Example  | [pagination.exm.sql][examples-pagination-exm-sql]            |
| Example  | [parameterization.exm.md][examples-parameterization-exm-md]  |
| Example  | [relationships.exm.md][examples-relationships-exm-md]        |
| Example  | [schema.exm.sql][examples-schema-exm-sql]                    |
| Example  | [seed.exm.sql][examples-seed-exm-sql]                        |
| Example  | [select.exm.sql][examples-select-exm-sql]                    |
| Example  | [transaction.exm.sql][examples-transaction-exm-sql]          |
| Example  | [verification.exm.md][examples-verification-exm-md]          |
| Example  | [view.exm.sql][examples-view-exm-sql]                        |
| Example  | [window.exm.sql][examples-window-exm-sql]                    |
| Template | [migration.tmp.md][templates-migration-tmp-md]               |
| Template | [query-review.tmp.md][templates-query-review-tmp-md]         |
| Template | [relational-model.tmp.md][templates-relational-model-tmp-md] |
| Template | [select.tmp.sql][templates-select-tmp-sql]                   |
| Template | [table.tmp.sql][templates-table-tmp-sql]                     |

- SQL examples use standard SQL constructs and synthetic data; support of individual constructs still depends on the target.
- Example scripts MUST be adapted to the target dialect, namespace, types, identity policy and authorized execution environment.
- Examples that depend on the sample schema MUST use the dependency order stated in their comments.
- Templates MUST be completed and reviewed before implementation; placeholders MUST NOT reach executable production SQL.
- Templates MUST NOT create additional project records when the respective information already has an authoritative location.
- No resource constitutes an instruction or authorization to execute a database operation.

## SQL File Organization

### Ownership and Placement

- A SQL artifact MUST have an identifiable owner and responsibility.
- Schema definitions, migrations, queries, views, routines, fixtures and operational statements MUST be distinguishable when their lifecycle or execution permissions differ.
- Groups of related statements MUST remain together when separation obscures a single atomic operation or its dependency order.
- Unrelated database objects MUST NOT accumulate in a single file when independent ownership makes maintenance difficult.
- A statement used only by one application operation MUST remain associated with its owner unless the architecture establishes another location.
- A reusable database object MUST have one authoritative definition or an ordered migration history defining its evolution.
- A baseline schema reconstructed from migrations MUST be recognized as derived unless the project explicitly selects a different schema source of truth.
- A project MUST NOT require both independently maintained schema snapshots and migrations defining the same state.
- Optional directories MUST be introduced only when actual content or execution boundaries require them.
- Generated SQL, third-party schemas and migration-tool conventions MUST retain their required organization.

### File Contracts

- Standalone executable SQL script filenames MUST use the extension recognized by the selected toolchain; ordinary SQL files use `.sql`.
- Names MUST describe the owned object, operation or migration according to [Naming][naming].
- Migration sequence identifiers MUST follow the selected migration system; names MUST NOT imply execution order that the runner does not guarantee.
- Multi-statement scripts MUST make statement boundaries explicit according to the executor's grammar.
- Client-specific batch directives, variable substitution and meta-commands MUST NOT be represented as portable SQL.
- Required execution prerequisites and dependencies MUST be identifiable from authoritative project configuration or concise file documentation.
- Scripts MUST NOT depend on an undeclared current database, schema, session mode or previous interactive statement.
- Mixed read-only and mutating operations MUST be separated when different authorization or execution contexts are required.
- Source files MUST NOT contain generated query plans, database dumps or production credentials as ordinary authored SQL.

## Formatting

### Established Style

ISO SQL specifies language grammar and interpretation, not one mandatory visual layout. This standard adopts conventional readable formatting only where no applicable official or established project convention defines it.

- Mandatory native syntax, official environment-specific conventions and an established compatible project SQL style MUST take precedence over the fallback below.
- New unconstrained SQL files MUST use a consistent, conventional layout: four spaces per indentation level, uppercase keywords, lowercase unquoted identifiers and trailing commas between multiline list items.
- Existing consistent SQL files MUST NOT be reformatted solely to introduce a different indentation width or keyword case.
- SQL formatting MUST preserve token boundaries, literal contents, quoted identifiers and statement semantics.
- Tabs and spaces MUST NOT be mixed for indentation in authored files.
- Authored SQL MUST use UTF-8 and LF unless the actual consumer requires another encoding or line ending.
- SQL statements in standalone scripts MUST end with the appropriate statement terminator.
- Ordinary SQL MUST NOT use decorative separators, artificial blank lines within every block or headings copied from unrelated programming languages.

### Whitespace and Line Layout

- Major clauses of a multi-clause query MUST be visually distinguishable.
- Short expressions and simple statements MUST remain compact when readable.
- Multi-column or complex projection lists MUST use one expression per line when a single line obscures their structure.
- Continuation lines inside a logical nested expression MUST be indented consistently.
- Multiline column lists and value lists MUST align each item with its peers.
- A comma MUST separate adjacent list items; an extra comma MUST NOT be introduced where the grammar does not permit it.
- Binary operators MUST have readable spacing; unary operators and punctuation MUST retain their correct lexical meaning.
- Function calls MUST NOT contain arbitrary spaces between the function name and opening parenthesis unless required by syntax or the established style.
- Parentheses MUST visually delimit nested queries and compound conditions.
- Long logical predicates MUST be separated at meaningful operators; grouped conditions MUST remain identifiable.
- JOIN clauses MUST align consistently with the FROM clause or follow the established project convention.
- JOIN predicates MUST be indented or laid out so the relationship condition is distinguishable from row filtering.
- CASE branches MUST align consistently and make the result expressions visible.
- CTE bodies MUST be indented within their enclosing parentheses.
- Multiline window definitions MUST distinguish partitioning, ordering and frame clauses.
- Blank lines MUST separate independent statements or meaningful logical groups, not fragment ordinary expressions.
- Comment placement MUST identify the exact statement or decision it explains.
- Formatting tools MUST use the actual target dialect; automated fixes MUST NOT be applied without reviewing semantic changes.

### Literals and Comments

- Character literals MUST use SQL single quoting and the target's correct representation for embedded characters.
- Delimited identifiers MUST use the supported identifier quoting syntax; they MUST NOT be confused with strings.
- Quoted literal contents MUST NOT be capitalized or normalized by a formatter.
- Numeric, temporal and interval literals MUST use unambiguous supported syntax.
- Comments MUST describe relevant intent, nonobvious constraints or operational prerequisites rather than restate SQL tokens.
- Comment syntax MUST be compatible with the target executor.
- Commented-out obsolete statements MUST be removed unless needed as explicitly maintained documentation.
- Sensitive values MUST NOT appear in comments.

## Naming

### Identifiers

- Names MUST identify the domain meaning and distinguish different responsibilities.
- New unconstrained identifiers MUST use lowercase snake_case where supported without quoting.
- Reserved words, ambiguous abbreviations and unnecessary special characters MUST be avoided.
- Naming MUST account for target identifier length limits, identifier normalization and uniqueness scope.
- Names that differ only by letter case MUST NOT be used where supported tools or engines cannot distinguish them reliably.
- Identifiers MUST NOT introduce quoting dependencies without an actual naming or compatibility requirement.
- Conventional existing names MUST remain consistent; naming changes affecting persistent consumers MUST follow [Migrations][migrations].
- Names MUST NOT contain mutable business values, credentials or sensitive personal information.

### Tables, Columns and Relationships

- A convention for singular or plural table names MUST be consistently applied; plural entity-table names are the fallback for new unconstrained schemas.
- Columns MUST denote the represented attribute, not its storage implementation unless that distinction is meaningful.
- Primary identity columns MUST use a consistent domain-appropriate convention; a generic `id` MUST NOT replace a meaningful composite or natural identity.
- Reference columns MUST identify their referenced entity and role; `customer_id` and `billing_customer_id` are examples of distinct meanings.
- Bridge-table names MUST identify the association or its domain meaning.
- Boolean names MUST express an understandable condition, including when NULL is valid.
- Temporal names MUST distinguish dates, instants, intervals and domain events; an `_at` suffix is suitable for an event timestamp.
- Units MUST be apparent when identical numeric types could represent different quantities.
- Generic audit or deletion columns MUST NOT be added to every table without a corresponding lifecycle requirement.

### Constraints, Indexes and Queries

- Persisted constraint and index names MUST be deterministic when their names are part of maintenance or migration operations.
- If the project has no established convention, explicit constraint names MUST use `pk_<table>`, `fk_<table>_<reference>`, `uq_<table>_<attributes>` and `ck_<table>_<condition>` when names fit target limits.
- Explicit nonconstraint index names MUST use a consistent convention such as `idx_<table>_<attributes>`; suffixes MUST distinguish meaningful differences.
- Names MUST NOT claim uniqueness or referential behavior that is not actually enforced.
- Aliases MUST clarify source relationships and calculated attributes.
- Reusable constraints, views and routines MUST NOT use undifferentiated names such as `data` or `process` where a more precise domain name exists.

## Relational Data Modeling

### Domain and Grain

- Modeling MUST begin with the facts, operations, invariants and required queries of the actual domain.
- Each base table MUST have a definable row grain before columns or keys are selected.
- Each attribute MUST describe the fact at that grain.
- Independent collections of facts MUST NOT be combined merely because they appear together in an interface.
- Entity identity MUST be distinguished from labels, external references and mutable display information.
- State, historical events and derived summaries MUST be distinguished when they have different meaning or lifetimes.
- Relationships MUST state minimum and maximum participation where those constraints matter.
- Business rules requiring several records MUST identify the consistency boundary at which they must hold.
- The model MUST distinguish explicitly unknown, not applicable, empty and logically absent data where those states have different required meaning.

### Relationship Modeling

- One-to-many relationships MUST associate the reference with the appropriate owning side.
- A one-to-one relationship MUST enforce uniqueness on the reference when the model guarantees at most one related row.
- A many-to-many relationship MUST use a relation for the association when its membership is independently queryable or constrained.
- Relationship attributes MUST belong to the association, not arbitrarily to either endpoint.
- Self-referential relationships MUST identify direction and any required prohibition of cycles.
- Polymorphic references MUST NOT bypass necessary referential guarantees without an explicit integrity strategy.
- Tenant ownership and relationship constraints MUST prevent invalid cross-tenant associations where tenant separation is required.
- Optional relationships MUST reflect actual optionality instead of using fabricated placeholder keys.
- Model diagrams and descriptive records MUST reflect implemented constraints and identify relevant constraints enforced elsewhere.

## Schemas and Tables

- Namespaces MUST reflect genuine ownership, lifecycle, permission or collision boundaries.
- A project MUST NOT create a schema per entity or tenant without a demonstrated isolation or operational need.
- References MUST be qualified where namespace resolution is ambiguous or security-sensitive.
- The effective search or resolution context MUST be controlled for privileged execution.
- Each persistent table MUST declare its identity contract and required integrity constraints.
- Column order MUST support comprehension but MUST NOT be relied upon by consumers that require stable mappings.
- Tables MUST NOT contain unrelated attributes solely to avoid introducing a meaningful relation.
- Temporary and staging tables MUST have controlled lifetimes, ownership and cleanup behavior.
- Staging tables MUST NOT be confused with authoritative validated data.
- A table rename, move or change of ownership MUST account for dependent views, routines, privileges and clients.

## Data Types

### Selection and Representation

- Column types MUST represent the domain and supported value range, not merely a convenient application serialization.
- Bounds, precision and scale MUST be chosen from actual requirements.
- Types MUST account for storage, ordering, comparison and conversion semantics in the target.
- Values MUST NOT be stored as arbitrary text when typed validation and computation are required.
- Text lengths MUST NOT be arbitrarily restricted without a domain or operational reason.
- Binary data MUST NOT be stored as textual encoding unless an interface requires it.
- Types and defaults MUST agree with the column's nullability and constraints.
- A change in representation MUST address existing values and the potential loss of information.

### Numeric and Boolean Values

- Exact numeric types MUST be used for quantities requiring exact decimal arithmetic.
- Approximate numeric types MUST NOT be used when their rounding behavior violates a domain invariant.
- Numeric precision, integer range, overflow and rounding MUST be considered in calculations, aggregates and casts.
- Monetary values MUST have an identifiable currency and scale; arithmetic across incompatible currencies MUST NOT occur without an explicit conversion contract.
- Boolean values MUST use the target's supported boolean representation and explicit semantic mapping when native boolean columns are unavailable.
- NULL booleans MUST NOT be treated as FALSE unless that is the declared behavior.

### Text and Temporal Values

- Character encoding and supported text repertoires MUST satisfy required data.
- Collation and case sensitivity MUST be selected according to equality, ordering and uniqueness requirements.
- Text normalization and case folding MUST NOT silently alter significant domain identifiers.
- Dates, local wall-clock times, instants and durations MUST use representations matching their meaning.
- Instant storage and transfer MUST identify the time-zone interpretation and precision.
- Future local scheduled events MUST preserve required zone and recurrence information rather than assume a fixed offset represents all future dates.
- Time calculations MUST consider boundary precision, time-zone transitions and calendar rules where relevant.
- Time-zone-dependent defaults MUST NOT rely on an uncontrolled session setting.

### Structured and Specialized Values

- JSON, XML, arrays, spatial and other specialized representations MUST be selected only when their semantics serve requirements.
- Structured payloads MUST NOT replace relational constraints on independently related facts without a justified tradeoff.
- Required validation and access patterns for structured content MUST be identifiable.
- Native specialized types MUST follow the selected engine's standards and supported semantics.
- Large values and external object references MUST have explicit ownership and consistency behavior where stored separately.

## Keys and Relationships

### Identity

- A key MUST identify a row uniquely within its declared scope.
- A chosen primary key MUST be non-null and stable for the intended identity lifecycle.
- Candidate keys representing actual business uniqueness MUST be enforced even when a surrogate primary key exists.
- Surrogate keys MUST NOT obscure required natural-key uniqueness.
- A composite key MUST contain the attributes necessary for identity and no redundant identity components.
- Generated identifiers MUST use a documented supported generation strategy when automatic identity is required.
- Sequential, random and externally assigned identifier strategies MUST be selected according to actual collision, exposure, distribution and lifecycle requirements.
- Ordering MUST NOT be inferred from identifiers unless guaranteed by their contract.
- Identifiers exposed externally MUST NOT be treated as authorization secrets.
- Identity reuse, merging and reassignment MUST be controlled when external references depend on identity stability.

### Referential Integrity

- Foreign keys MUST reference supported eligible keys with compatible types and comparison semantics.
- Composite references MUST preserve the intended association across all constituent columns.
- Nullability and matching behavior of composite references MUST be verified for partially null values.
- Referential actions on update and deletion MUST reflect the ownership and lifecycle of related facts.
- Cascading removal MUST NOT be chosen merely to make a delete statement succeed.
- SET NULL behavior MUST be consistent with column nullability and domain meaning.
- Deferred constraint enforcement MUST be used only when its required transaction behavior is supported and understood.
- External references that the database cannot directly constrain MUST have a defined validation and reconciliation policy where integrity is required.
- Reference paths MUST account for cycles and cascading effects before schema deployment.

## Data Integrity

### Declarative Constraints

- Required attributes MUST use NOT NULL when missing values are invalid.
- UNIQUE constraints MUST enforce candidate-key uniqueness within the actual required scope.
- CHECK constraints MUST express supported row-local invariants with correct NULL behavior.
- A CHECK predicate whose UNKNOWN result is accepted MUST NOT be relied upon to prohibit NULL independently of NOT NULL.
- Multi-column invariants MUST express the actual combination constraints rather than unrelated single-column approximations.
- Defaults MUST represent a legitimate omitted-value behavior; defaults MUST NOT silently repair invalid supplied values.
- Constraints MUST NOT be disabled to bypass an ordinary application error.
- Any authorized temporary relaxation of constraints MUST include isolation, revalidation and restoration of enforcement.
- Constraint enforcement MUST remain effective for all relevant writers and import paths.
- Constraint naming and diagnostic mapping MUST allow expected violations to be distinguished.

### Cross-Row and Cross-Table Invariants

- Invariants not expressible using supported declarative constraints MUST have an explicit concurrency-safe enforcement mechanism.
- An application precheck alone MUST NOT be treated as an atomic guarantee against another writer.
- An aggregate, capacity or overlap invariant MUST account for concurrent inserts, updates and deletions.
- A mechanism spanning several systems MUST NOT claim database transaction atomicity for effects outside that transaction's control.
- Denormalized values MUST maintain or explicitly define their permitted divergence from authoritative facts.
- Integrity validation MUST include affected preexisting rows when a constraint is introduced or strengthened.

## Normalization

| Form         | Design concern                                                                                                                                 |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 1NF          | Attributes and row structure represent the intended relational facts without repeating groups of independently related facts.                  |
| 2NF          | Non-key attributes do not depend on only part of a candidate key.                                                                              |
| 3NF          | Functional dependencies satisfy the third normal form condition; non-key facts are not maintained through unjustified transitive dependencies. |
| BCNF         | Every determinant of a nontrivial functional dependency is a superkey.                                                                         |
| Higher Forms | Independent multivalued or join dependencies require separate treatment when applicable.                                                       |

- The initial relational model MUST analyze relevant functional dependencies and avoid insertion, update and deletion anomalies.
- Third normal form MUST be the baseline design objective for ordinary transactional schemas unless a documented domain or performance need justifies a different representation.
- Candidate keys, not only the selected primary key, MUST be considered when evaluating dependencies.
- Decomposition MUST preserve the required relationships and avoid information loss from invalid reconstruction.
- Repeated facts MUST NOT be separately authoritative.
- Values with meaningful independent membership or attributes MUST NOT be encoded as comma-separated strings.
- Repeated numbered columns MUST NOT stand in for an open-ended association.
- Atomicity MUST be interpreted in the domain context rather than prohibit all dates, strings or structured values.
- Denormalization MUST identify the authoritative source, maintained copies, synchronization policy, failure behavior and measured or required benefit.
- Derived aggregates MUST NOT replace base facts when the base facts are necessary for correction, auditing or recomputation.
- Modeling MUST NOT introduce redundant tables or joins solely to pursue higher normalization forms without a relevant dependency.

## NULL and Logical Expressions

- NULL MUST be interpreted according to the domain's absent-value contract.
- IS NULL and IS NOT NULL MUST be used for null tests.
- Ordinary equality or inequality MUST NOT be used as if it were a null test.
- Predicate logic MUST account for UNKNOWN in conjunctions, disjunctions, negation, filters and constraints.
- WHERE and HAVING conditions MUST NOT assume that UNKNOWN selects a row.
- Nullable operands in NOT IN MUST be considered; use a null-safe alternative such as correctly correlated NOT EXISTS when exclusion semantics require it.
- Null-safe equality MUST use an appropriate supported construct or explicit equivalent.
- Outer join null-extension MUST be distinguished from actual stored NULL where the result depends on that distinction.
- COALESCE and defaults MUST NOT erase meaningful distinctions between missing, empty and zero values.
- Aggregates MUST account for whether NULL values are ignored and what an empty input produces.
- NULL behavior in uniqueness constraints, ordering and grouping MUST be verified in the target.
- Logical conditions mixing AND and OR MUST use explicit parentheses where precedence could obscure the intended outcome.

## Expressions and Functions

- Expressions MUST preserve required types and comparison semantics.
- Explicit casts MUST be used where implicit conversion could produce ambiguous, lossy or engine-dependent behavior.
- Conversion of external values MUST have a defined invalid-value policy.
- Division, overflow, rounding and conversion failures MUST be considered for computed values.
- CASE expressions MUST cover all meaningful branches and handle the default outcome intentionally.
- Conditional expression evaluation MUST NOT be assumed to suppress all errors or side effects without a supported guarantee.
- Built-in standard functions MUST take precedence over unnecessary custom equivalents where their behavior matches requirements.
- String operations MUST consider Unicode, collation, case and character versus byte length where relevant.
- Pattern matching MUST distinguish literal text from wildcard syntax and define escaping.
- Volatile time, random or session-dependent expressions MUST NOT be reused as though they were stable across an operation without a guarantee.
- Computed output columns MUST have clear aliases when exposed to consumers.
- Generated columns MUST be treated as derived values and follow supported determinism and dependency restrictions.

## SELECT and Data Retrieval

- Each query MUST identify the result grain, required columns, filters and multiplicity.
- Stable consumer-facing queries MUST explicitly select their required columns rather than depend on wildcard expansion.
- SELECT * MUST NOT be used in a stable interface whose shape changes when table columns change.
- Wildcards MUST remain limited to contexts in which expansion is intentional, including suitable ad hoc inspection; COUNT(*) has separate aggregate semantics.
- Column references MUST be qualified where ambiguity is possible.
- Output aliases MUST reflect the semantics expected by consumers.
- A result expected to contain at most one row MUST be supported by uniqueness or another explicit selection rule.
- Empty and multiple-row outcomes MUST be handled according to the caller's contract rather than silently selecting an arbitrary row.
- Predicates MUST select the intended population before any aggregation, window or pagination operation whose input depends on that population.
- Read queries MUST use the necessary consistency and authorization context.
- SQL queries MUST NOT expose unnecessary sensitive columns.
- Row multiplicity MUST NOT be removed with DISTINCT merely to conceal an incorrect join.
- A query requiring a particular order MUST explicitly request it at the final relevant result boundary.

## Data Manipulation

### INSERT

- INSERT statements MUST name target columns unless the contract specifically requires another supported form.
- Supplied values MUST correspond to the target columns and required types.
- Omitted columns MUST have legitimate defaults or valid absence semantics.
- Identity generation and returned identity acquisition MUST use the documented target mechanism.
- INSERT from a query MUST verify mapping, source multiplicity and target uniqueness.
- Duplicate-key handling MUST reflect whether the operation is create-only, idempotent or conflict-resolving.
- A pre-insert existence check MUST NOT replace a required unique constraint.
- Bulk inserts MUST define how partial failures, invalid rows and atomicity are handled.

### UPDATE

- UPDATE statements MUST change only their intended attributes and rows.
- A missing WHERE clause MUST be accepted only for an explicitly intended and authorized whole-table mutation.
- Predicates MUST identify rows by the actual targeting contract rather than a mutable display name when stable identity is required.
- An update deriving values from other relations MUST ensure the defined source match multiplicity.
- Affected-row expectations MUST be checked when they are part of correctness, including optimistic conflict detection.
- Lost updates MUST be prevented when a write depends on previously observed state.
- Assignment evaluation order MUST NOT be assumed beyond target guarantees.
- Unnecessary updates MUST be avoided when they cause material trigger, locking, audit or replication effects.

### DELETE

- DELETE statements MUST identify the intended removal scope.
- Whole-table deletion, truncation and cascading operations MUST meet the authorization and recovery requirements in [Data Management][data-management].
- A deletion MUST consider dependent references, required retention and externally stored resources.
- Soft deletion MUST NOT be used as though it enforces physical removal.
- Hard deletion MUST NOT be performed when the required lifecycle calls for retention or reversibility.
- A zero-row or multiple-row outcome MUST be handled according to the deletion contract.

### Merge and Conflict Handling

- Combined insert-or-update behavior MUST use a supported atomic or concurrency-safe mechanism.
- MERGE implementations and dialect-specific upsert mechanisms MUST be checked for matching, concurrency and error behavior.
- Source records MUST NOT ambiguously match the same target row when the target requires a unique match.
- Conflict handling MUST distinguish the intended uniqueness conflict from unrelated integrity violations.
- Replacement semantics that delete and recreate a row MUST NOT be used as ordinary updates when identity or dependent effects must persist.
- Retried writes MUST follow the idempotency and transaction contract.

## Joins

- Join type MUST correspond to required preservation or exclusion of unmatched rows.
- INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL JOIN and CROSS JOIN support and behavior MUST be verified where used.
- Explicit JOIN clauses MUST distinguish the join condition from additional result filtering.
- A relationship join MUST include all required key components and any necessary ownership scope.
- Every join MUST account for possible one-to-many and many-to-many multiplication.
- CROSS JOIN MUST be intentional and bounded by the query's required product.
- NATURAL JOIN MUST NOT be used in maintained interfaces when schema evolution can change its implicit matching columns.
- Predicates on an optional joined side MUST be located according to the intended preservation of unmatched rows.
- Self-joins MUST use distinct aliases with clear roles.
- Joins used only to test existence MUST NOT multiply rows unnecessarily; EXISTS or an equivalent semijoin is appropriate.
- Anti-join logic MUST consider nullable references and the actual absence criterion.
- Multiple independent one-to-many aggregates MUST be pre-aggregated or otherwise protected from cross-multiplication when totals depend on original grain.
- Join strategy changes MUST preserve result multiplicity, NULL semantics and filtering.

## Aggregation and Grouping

- Grouping keys MUST represent the intended output grain.
- Nonaggregated selected expressions MUST be valid under the target grouping rules and unambiguously determined by the grouping contract.
- WHERE MUST filter source rows where required; HAVING MUST filter groups where required.
- COUNT(*) MUST be used when counting rows; COUNT(expression) counts non-null expression values.
- DISTINCT within aggregates MUST be chosen according to the meaning of the counted or aggregated values, not as a generic duplicate fix.
- SUM, AVG, MIN and MAX MUST account for NULL, empty sets, type promotion and precision.
- Average-of-averages MUST NOT be used where a weighted average over original observations is required.
- Aggregated results MUST retain required units and currency distinctions.
- Grouping sets, rollups and cubes MUST distinguish subtotal rows from actual null dimension values when used.
- Aggregation MUST NOT rely on source row order without a documented order-sensitive aggregate contract.
- Aggregate filters and joins MUST be tested for groups with zero, one and several contributing rows.

## Subqueries

- Subqueries MUST return the cardinality required by the surrounding expression.
- Scalar subqueries MUST have defined behavior for no rows and protection against unexpected multiple rows.
- Correlated subqueries MUST reference the intended outer scope using unambiguous aliases.
- EXISTS MUST express existence rather than depend on the selected subquery values.
- IN and quantified comparisons MUST account for empty inputs and NULL behavior.
- Derived tables MUST expose names and types appropriate to their consumer.
- A subquery's order MUST NOT be assumed to determine the outer result order.
- Correlation MUST NOT be removed solely for presumed performance without verifying equivalent results.
- Complex repeated subqueries MUST be considered for a clearer CTE or relation when the actual evaluation semantics remain correct.

## Set Operations

- UNION, UNION ALL, INTERSECT and EXCEPT MUST be chosen according to the required duplicate and membership semantics.
- Operands MUST expose compatible column counts and types in the intended positional order.
- Output names MUST remain unambiguous to downstream consumers.
- UNION ALL MUST NOT be substituted when duplicate elimination is required.
- UNION MUST NOT be substituted for UNION ALL solely to hide duplicated or overlapping sources.
- NULL and collation semantics of set comparison MUST be accounted for where identity depends on them.
- Parentheses MUST distinguish the intended grouping when combining different operators.
- Ordering and row limits MUST be attached to the appropriate operand or final result boundary.

## Common Table Expressions

- CTE names MUST describe intermediate relations or meaningful processing stages.
- CTEs MUST be used to clarify logical decomposition without introducing unnecessary layers.
- Dependent CTEs MUST be organized in valid dependency order.
- Column names and types MUST remain stable when used by subsequent expressions.
- A CTE MUST NOT be assumed to be cached, materialized or evaluated only once unless the engine guarantees it.
- A recursive CTE MUST define an anchor, a recursive step and a termination condition.
- Recursive traversal MUST account for cycles, duplicate paths and maximum acceptable resource use.
- Recursive result order MUST NOT be assumed without a final ordering contract.
- Writable CTE extensions MUST follow the target dialect, including evaluation and visibility rules.

## Window Functions

- A window function MUST preserve or intentionally use the input row grain.
- PARTITION BY MUST define the correct independent groups.
- ORDER BY within a window MUST define the ordering required for the function, distinct from final result ordering.
- Tie handling MUST match the distinction between row numbering, rank and dense rank.
- Deterministic positional functions MUST include sufficient ordering keys.
- Aggregate windows, running totals and value-selection functions MUST use an explicit frame when defaults could change results.
- RANGE, ROWS and GROUPS frame behavior MUST be verified for peer rows and target support.
- LAG and LEAD boundaries MUST have an intentional missing-value outcome.
- Filtering window-derived values MUST occur at a supported query stage.
- Window computations MUST NOT be confused with grouped aggregation that collapses rows.

## Sorting and Pagination

- A result MUST NOT be assumed ordered without ORDER BY at its final relevant boundary.
- Ordering MUST reflect the required collation, direction and NULL placement.
- Pagination MUST use a deterministic total order, including a stable tie-breaker where the primary sort values are not unique.
- Offset pagination MUST define its behavior under concurrent insertions, deletions and changes to ordering values when consistency matters.
- Keyset pagination MUST use comparisons consistent with every sort key, direction, tie-breaker and NULL policy.
- Cursor values MUST be validated and scoped to the filter and ordering contract.
- Row limits MUST use target-supported syntax; a limit alone MUST NOT define which rows are returned.
- Page size MUST be controlled according to resource and interface constraints where input is external.
- Snapshot consistency across multiple pages MUST be explicitly provided when required; stable ordering alone does not provide it.
- Expensive total-count queries MUST NOT be added merely because the implementation supports them.

## Views

- Views MUST expose a defined relational contract with explicit column names and intended grain.
- A view used as a stable interface MUST NOT expose uncontrolled wildcard expansion.
- View dependencies MUST be included in schema evolution and permission review.
- A sorted view MUST NOT be treated as a guarantee of outer query result order.
- View updatability MUST be checked before using it as a mutation interface.
- View security MUST account for execution context, privileges and predicate behavior in the target.
- A view MUST NOT be assumed to enforce access isolation merely by filtering rows.
- Materialized results MUST identify refresh policy, staleness limits, availability during refresh and recovery behavior.
- A view or materialized result MUST NOT duplicate an authoritative definition without a clear contract.

## Stored Routines

- A stored function or procedure MUST have a distinct responsibility and supported language contract.
- Parameters, return values, expected errors and meaningful side effects MUST be identifiable.
- Routines MUST NOT repeat application logic without an established reason to place it at the database boundary.
- The execution privilege context and namespace resolution MUST be controlled.
- Routines MUST use parameter binding for dynamic data where supported; dynamic structure MUST follow [Dynamic SQL][dynamic-sql].
- Routine transactions and exception behavior MUST follow the target restrictions.
- Functions MUST NOT be declared deterministic or side-effect-free where the implementation violates that contract.
- Routine overload resolution and implicit casts MUST NOT make public calls ambiguous.
- Routine changes MUST account for dependent objects, privileges and consumers.
- Cursor-based row processing MUST be justified where a clearer equivalent set operation exists.

## Triggers

- Triggers MUST have a documented event, timing, row or statement scope, and intended effect.
- A trigger MUST NOT replace a simpler declarative constraint that enforces the same invariant.
- Trigger behavior MUST account for multi-row statements and supported transition data.
- Cascading trigger effects, recursion and ordering dependencies MUST be identified and bounded.
- Trigger execution MUST remain within the supported transaction and privilege model.
- A trigger MUST NOT perform externally irreversible side effects as though they were rolled back with SQL.
- Trigger failures MUST preserve the integrity of the owning transaction.
- Hidden mutations MUST be documented where they affect consumers, migrations or audit behavior.
- Trigger behavior MUST be tested through all relevant write paths, including imports and bulk operations.

## Transactions

### Transaction Boundaries

- Operations preserving one atomic invariant MUST execute within the same supported transaction boundary.
- A transaction MUST have an identifiable owner responsible for commit or rollback.
- A routine or nested service MUST NOT commit an outer operation unexpectedly.
- Transaction behavior MUST account for autocommit, implicit transaction starts and connection lifetime.
- A transaction MUST start and finish according to the selected executor and engine contract.
- Required intermediate changes MUST NOT become externally visible before the intended commit boundary.
- Transactions MUST NOT include unrelated work, indefinite user interaction or avoidable slow external calls.
- Savepoints MUST be used only when partial rollback is required and supported; they MUST NOT be treated as independent commits.
- After an error, the transaction MUST be recovered or rolled back according to actual engine state before further dependent work.
- Connection reuse MUST NOT leak open transactions, session changes or temporary privilege state.

### Atomicity and External Effects

- Required transactional consistency MUST be established using constraints and correctly scoped operations.
- Durable success MUST NOT be reported before the required commit outcome is established.
- Commit failures or uncertain commit outcomes MUST be distinguished from confirmed rollback.
- Transaction durability MUST be interpreted using actual configured persistence and replication guarantees.
- Effects outside the database MUST have an explicit coordination, idempotency or compensation strategy when they are required to correspond to committed state.
- A remote call or file operation MUST NOT be assumed reversible by SQL ROLLBACK.
- Transactional DDL, implicit commits and nontransactional operations MUST be verified before an atomic migration is promised.

## Concurrency and Isolation

### Isolation and Invariants

| Isolation concept     | Concern                                                                         |
| --------------------- | ------------------------------------------------------------------------------- |
| Dirty Read            | Reading uncommitted changes from another transaction.                           |
| Nonrepeatable Read    | A repeated read observes changed or removed previously read data.               |
| Phantom Read          | Repeated predicate queries observe a changed qualifying set.                    |
| Serialization Anomaly | Concurrent outcome inconsistent with some serial execution of the transactions. |
| Lost Update           | A write unintentionally overwrites another valid concurrent write.              |
| Write Skew            | Concurrent changes to different records jointly violate an invariant.           |

- The required isolation level MUST be chosen from the invariants and read consistency of the operation.
- SQL isolation level names MUST NOT be treated as proof of identical behavior across implementations.
- Database defaults MUST be identified rather than assumed adequate for all operations.
- Operations depending on several read values MUST account for concurrent changes to the complete invariant.
- Read-then-write patterns MUST use suitable atomic operations, locking, version checks or isolation guarantees.
- Constraints and transaction isolation MUST be considered together for competing writes.
- Locking reads MUST follow the target's lock scope, waiting and transaction restrictions.
- Long-lived snapshots MUST be justified by required consistency and resource effects.

### Conflicts, Retries and Ordering

- Lock acquisition order MUST be consistent where controlled by operations sharing resources.
- Deadlocks and serialization failures MUST be treated as possible outcomes even in correctly designed concurrent operations.
- Retries MUST be limited to documented retryable outcomes and bounded by the caller's contract.
- A serialization retry MUST recreate the required transaction and recompute decisions from valid state.
- A retry MUST NOT repeat irreversible external effects or duplicate a committed operation.
- Optimistic version checks MUST detect conflicting updates using an atomic predicate and observed outcome.
- Uncertain commit MUST be reconciled or guarded by a stable idempotency contract before a write is repeated.
- Lock waits, statement timeouts and cancellation MUST have defined failure behavior where resource contention matters.
- Race conditions MUST be verified with controlled competing transactions rather than only sequential tests.

## Indexes

### Index Design

- Indexes MUST be selected according to required access paths, constraints, joins, ordering and measured workload.
- Indexes enforcing uniqueness MUST preserve the intended uniqueness and NULL semantics.
- Existing index structures introduced by constraints MUST be considered before adding equivalent indexes.
- Foreign-key referencing columns MUST be evaluated for relevant lookup and referential-action costs; automatic indexing MUST NOT be assumed.
- Composite index column order MUST reflect actual filtering, ordering and supported access rules.
- An index MUST NOT be added to every column by default.
- Covering, expression, filtered, partial and specialized indexes MUST follow target support and behavior.
- Indexes MUST account for write amplification, storage, maintenance and operational impact.
- Index design MUST NOT change domain identity solely to satisfy one access path.
- Redundant indexes MUST be evaluated before removal for dependencies and workload effects.

### Index Lifecycle

- Index builds and removals MUST account for locking, resource use and availability.
- Online or concurrent index operations MUST follow the target-specific restrictions.
- Invalid, incomplete or failed index operations MUST be detected and reconciled.
- Index statistics and maintenance MUST use the engine's supported operational policy.
- Index effectiveness MUST be verified through actual relevant plans and representative data when execution is authorized.

## Query Performance

### Workload and Measurement

- Query optimization MUST preserve correctness before improving performance.
- Performance objectives MUST identify the relevant workload, expected data volume and acceptable resource use.
- Measurement MUST account for data distribution, parameters, caching, concurrency and environment.
- Query plans MUST be interpreted using actual engine behavior rather than generic assumptions about join algorithms or index use.
- Operations that execute a statement while collecting plan statistics MUST be treated as execution, including mutations and side effects.
- A single fast execution MUST NOT establish a general performance claim.
- Relevant repeated round trips, row counts, returned bytes and database resource use MUST be considered.
- Optimizations MUST have meaningful comparison evidence when a performance improvement is claimed.

### Query Design

- Queries MUST avoid unnecessary returned rows and columns when they are not required.
- Repeated per-item queries MUST be evaluated for batching or set operations when round trips are significant.
- Predicates MUST preserve the required type and semantics; expressions that obstruct useful access paths MUST be evaluated when query performance matters.
- Functions, casts and leading-wildcard searches MUST NOT be categorically prohibited without regard to requirements or indexing support.
- DISTINCT, sorts, materialization and repeated aggregations MUST be introduced for actual semantics rather than speculative tuning.
- Large writes and scans MUST have an appropriate batching or resource control strategy when necessary.
- Hints and implementation-specific tuning MUST be justified and documented when used.
- Caches and materialized summaries MUST document invalidation, consistency and recovery where they are needed.
- Partitioning and sharding MUST NOT be introduced without a demonstrated workload or operational requirement.

## Migrations

### Authority and Ordering

- Schema evolution MUST have one authoritative mechanism for tracking applied changes.
- A migration MUST identify its applicable starting state, ordering dependencies and intended resulting contract.
- Applied shared migration history MUST NOT be rewritten to conceal changes; corrections MUST follow the project migration policy.
- Migration artifacts MUST be version-controlled when they are authoritative deployment inputs.
- Schema drift MUST be detected before relying on migration assumptions.
- Re-execution behavior MUST be defined; idempotency MUST NOT be simulated by indiscriminately ignoring failures.
- Migration history identifiers, checksums and status MUST follow the selected tool or project mechanism rather than a competing registry.
- Baseline creation and upgrading existing data MUST produce equivalent required schema contracts.

### Compatibility and Existing Data

- A migration MUST account for existing values, constraints, dependents and supported application versions.
- New NOT NULL, uniqueness and reference constraints MUST be checked against existing data before enforcement.
- Type conversions MUST account for incompatible values, range, rounding and precision loss.
- Renames, drops and representation changes MUST preserve consumers throughout the required deployment compatibility period.
- A staged expand-and-contract change MUST be used where old and new consumers must coexist and direct replacement is unsafe.
- Backfills MUST be bounded when needed and define ordering, concurrency, restart behavior and validation.
- Dual writes MUST have a reconciliation and eventual removal policy when introduced.
- A migration MUST NOT silently discard rows or fabricate domain values to satisfy new constraints.

### Execution and Recovery

- Execution MUST identify the authorized target, current migration state and privileges.
- Destructive or irreversible migration steps MUST have explicit authorization and an appropriate recovery strategy.
- Transactional support, implicit commits, locks, estimated duration, space and compatibility MUST be assessed for the target.
- Concurrent migration runners MUST be coordinated using an appropriate exclusive execution mechanism.
- Errors MUST stop dependent steps and retain enough information to determine actual applied state.
- Recovery MUST restore a valid state through supported rollback, forward correction or tested restore according to the migration's effects.
- A reverse schema statement MUST NOT be described as recovering lost data.
- Migration completion MUST include verification of the resulting schema and affected data before success is reported.

## Data Management

### Initialization and Import

- Seed data MUST be distinguished from transient fixtures and user-generated records.
- Required reference data MUST have stable identity and a defined conflict policy.
- Repeated initialization MUST NOT overwrite existing user data unintentionally.
- Imports MUST define encoding, field mapping, type conversion, validation and rejection policy.
- Input data MUST be treated as untrusted even when supplied in a database export.
- Staging and validation MUST be used when direct import risks violating important invariants.
- Imported identifiers MUST be reconciled with existing identity and reference contracts.
- Partial import success MUST be explicitly reported and handled according to the required atomicity.

### Retention and Recovery

- Data lifecycle MUST define relevant retention, archive, deletion and recovery requirements.
- A soft-deleted record MUST have an explicit visibility and uniqueness policy where such behavior is used.
- Archive operations MUST preserve required relationships and retrieval semantics.
- Data removal MUST be bounded to authorized scope and verify intended affected records.
- Destructive operations MUST have suitable safeguards, including a recovery path when required.
- Backups MUST satisfy actual recovery objectives and applicable data protection requirements.
- A backup MUST NOT be treated as sufficient recovery evidence until restore capability is verified as required.
- Backup, restore and replication commands MUST follow the engine-specific operational standard.
- Restored data MUST be checked for schema compatibility, integrity, access restrictions and expected scope.
- Retention and deletion controls MUST account for derived copies, logs, archives and backups according to applicable obligations.

## Security and Access Control

### Authorization

- Database access MUST use the least privileges necessary for the operation.
- Routine application identities MUST NOT receive administrative, migration or unrestricted object-creation privileges without a requirement.
- Permissions MUST distinguish reading, writing, schema management and administration where these responsibilities differ.
- Credentials and connection secrets MUST be managed through authorized secure configuration rather than committed SQL or diagnostics.
- The application MUST enforce authorization for every relevant operation; database grants and constraints MUST protect their corresponding boundaries.
- Multitenant queries MUST preserve the actual tenant isolation contract.
- Privileged views and routines MUST control object resolution and execution context.
- Access to sensitive data MUST be limited to necessary columns, rows and purposes.
- Transport and storage protection MUST follow the applicable security and deployment requirements.
- Error messages and query logs MUST NOT expose secrets or unnecessary personal data.

### Dynamic SQL

- Runtime data values MUST be bound through supported parameterization wherever they enter executable SQL.
- Untrusted text MUST NOT be concatenated or interpolated as SQL syntax.
- Parameter marker syntax MUST follow the selected interface; no marker notation is universally valid.
- Dynamic identifiers, sort directions and other non-value syntactic choices MUST come from a controlled mapping of permitted structures.
- Identifier quoting MUST follow the actual interface and MUST NOT be treated as authorization.
- Variable-length lists MUST use supported value binding or another safe structured mechanism.
- Dynamic SQL in routines, migrations and administrative tooling MUST obey the same separation of trusted structure and untrusted values.
- Stored procedures and ORM mechanisms MUST NOT be presumed immune to injection.
- Escaping alone MUST NOT replace supported parameterization for data values.
- Pattern wildcard escaping MUST be handled separately from SQL injection prevention when literal matching is required.

## Error Handling

- Integrity violations, connection failures, concurrency conflicts, authorization failures and invalid input MUST be distinguishable where their recovery differs.
- Error classification MUST follow documented driver and DBMS error codes or supported categories.
- Human-readable message text MUST NOT be parsed when a stable error identifier is available.
- Expected business conflicts MUST NOT be reported as generic database corruption.
- Errors MUST NOT be silently swallowed to claim successful execution.
- Failed transactions MUST be handled according to [Transactions][transactions].
- Partial completion and uncertain commit outcomes MUST be communicated accurately.
- Retry decisions MUST follow [Conflicts, Retries and Ordering][conflicts-retries-and-ordering].
- Diagnostic context MUST identify the operation and relevant safe state without disclosing bound secrets or unnecessary data.

## Documentation

- The authoritative model MUST identify significant tables, row grain, keys, dependencies and ownership.
- Important constraints and invariants not obvious from schema definitions MUST be documented at their actual owner.
- Public query, view and routine contracts MUST identify results, inputs and meaningful side effects.
- Dialect-specific decisions MUST identify the supported context and justification when relevant.
- Migration documentation MUST identify nonobvious prerequisites, compatibility effects and recovery limitations.
- Important data lifecycle and security policies MUST reference their authoritative project requirements.
- Generated diagrams and inventories MUST be treated as derived artifacts when reconstructed from authoritative schema or metadata.
- Documentation MUST NOT duplicate the complete SQL schema in a separate manually maintained description.
- File placement and documentation artifacts MUST follow existing project architecture and systems.

## Testing

### Database Verification

- New and changed data contracts MUST have risk-appropriate verification under the general testing standard.
- Schema tests MUST verify required types, keys, nullability, constraints and referential actions.
- Query tests MUST include relevant empty results, NULL values, duplicates, unmatched relationships and boundary values.
- Aggregation cases MUST verify result grain, counts and totals independently of implementation expressions.
- Mutation tests MUST check intended affected rows, unchanged unrelated rows and constraint violations.
- Transaction tests MUST cover rollback, partial failure and concurrency-sensitive outcomes when required.
- A portability claim MUST be limited to the engine versions and features actually verified.
- A mock, parser or substitute database MUST NOT be reported as proof of another engine's constraints, execution semantics or performance.

### Migration and Operational Verification

- Migration tests MUST cover relevant prior schema and data states, not only an empty installation.
- Upgrade verification MUST check data preservation, changed constraints and consumer compatibility.
- Restart or recovery cases MUST be included when migrations have nontransactional or batched steps.
- Security verification MUST cover applicable privilege restrictions, tenant boundaries and dynamic input handling.
- Performance verification MUST use the relevant workload and target when required.
- Fixtures MUST be isolated, synthetic or appropriately protected; production data MUST NOT be copied into tests without authorization and controls.
- Test-related writes MUST target disposable or explicitly owned test state.
- Tests and database operations MUST NOT execute outside authorized workflow or environment boundaries.
- Prepared, skipped, blocked and executed verification MUST be distinguished in project reports.

## Implementation Stability

- Existing supported SQL contracts MUST NOT be changed solely for formatting, naming or theoretical portability preferences.
- An agent MUST inspect the actual schema, query consumers and target configuration before proposing a change.
- A change MUST preserve unrelated data and behavior.
- A generated artifact MUST be edited through its authoritative source when regeneration would overwrite manual changes.
- A new abstraction, stored routine, migration tool or database dependency MUST have an established need.
- Logic MUST NOT be duplicated between SQL and application code without a defined reason and consistency policy.
- A database failure MUST NOT be hidden by weakening invariants, removing constraints or ignoring errors.
- An agent MUST distinguish proposed SQL, reviewed SQL and actually executed SQL.
- Agents MUST NOT initiate real database operations, destructive operations, migrations or test runs without applicable authorization.

## Procedures

### Design a Relational Model

**Prerequisites:** Domain requirements, supported DBMS context and required data lifecycle are identifiable.

1. Establish row grain, authoritative facts and invariants following [Relational Data Modeling][relational-data-modeling].
2. Determine dependencies, keys and relationships following [Normalization][normalization] and [Keys and Relationships][keys-and-relationships].
3. Select types and enforceable constraints following [Data Types][data-types] and [Data Integrity][data-integrity].
4. Review lifecycle, security and expected access paths using [Data Management][data-management], [Security and Access Control][security-and-access-control] and [Indexes][indexes].
5. Prepare schema definitions and applicable verification following [Testing][testing].

**Result:** An identified relational design with explicit integrity and verification obligations.

### Prepare a Query or Data Operation

**Prerequisites:** The required result or state change, input contract, schema and supported executor are known.

1. Identify result grain or mutation scope and required input semantics.
2. Select supported SQL constructs following [Compatibility][compatibility] and the relevant query or manipulation requirements.
3. Control dynamic input and permissions following [Security and Access Control][security-and-access-control].
4. Select appropriate transaction and concurrency behavior following [Transactions][transactions] and [Concurrency and Isolation][concurrency-and-isolation].
5. Prepare applicable result, effect and failure verification following [Testing][testing].

**Result:** A reviewed SQL operation with defined input, result or effect, and execution prerequisites.

### Prepare a Migration

**Prerequisites:** Current schema, affected consumers, required state and migration mechanism are identifiable.

1. Establish migration authority, ordering and compatibility using [Migrations][migrations].
2. Assess affected data, constraints, dependencies and operational effects.
3. Define any staged changes, backfills and recovery boundaries required by [Execution and Recovery][execution-and-recovery].
4. Prepare the migration artifacts and relevant verification using [Migration and Operational Verification][migration-and-operational-verification].
5. Review the intended execution scope and unresolved prerequisites before requesting or relying on execution authorization.

**Result:** A prepared migration and identified verification and recovery requirements, not a claim of execution.

### Investigate Query Performance

**Prerequisites:** A reproducible workload, actual target and performance concern are identified.

1. Establish the correct result and representative baseline using [Workload and Measurement][workload-and-measurement].
2. Inspect relevant query structure, available access paths and authorized diagnostic evidence.
3. Identify the smallest justified change using [Query Design][query-design] and [Indexes][indexes].
4. Prepare correctness and measurement verification using [Testing][testing].
5. Distinguish observed improvements from unverified hypotheses.

**Result:** An evidence-based change or documented investigation outcome without unsupported performance claims.

## Validation Criteria

| Requirement                                                  | Verification condition                                                                    |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| [Principles][principles]                                     | Design decisions preserve correctness, integrity and the required minimum complexity.     |
| [Compatibility][compatibility]                               | Target support, feature boundaries and official precedence are identifiable.              |
| [SQL File Organization][sql-file-organization]               | Authoritative ownership, dependencies and execution contexts are distinguishable.         |
| [Formatting][formatting]                                     | Authored SQL follows the applicable conventional style without changing semantics.        |
| [Naming][naming]                                             | Identifiers identify domain meaning and satisfy target restrictions.                      |
| [Relational Data Modeling][relational-data-modeling]         | Row grain, relationships, optionality and invariants are defined.                         |
| [Schemas and Tables][schemas-and-tables]                     | Namespaces and table definitions reflect actual ownership and identity.                   |
| [Data Types][data-types]                                     | Types, precision, nullability and temporal semantics match domain contracts.              |
| [Keys and Relationships][keys-and-relationships]             | Identity, candidate uniqueness and required references are enforced.                      |
| [Data Integrity][data-integrity]                             | Constraints and coordinated operations cover required invariants.                         |
| [Normalization][normalization]                               | Relevant dependencies are addressed and deliberate redundancy is justified.               |
| [NULL and Logical Expressions][null-and-logical-expressions] | Missing values and three-valued predicates have intended outcomes.                        |
| [Expressions and Functions][expressions-and-functions]       | Conversions, calculations and function behavior satisfy supported semantics.              |
| [SELECT and Data Retrieval][select-and-data-retrieval]       | Result shape, grain, filtering and multiplicity match requirements.                       |
| [Data Manipulation][data-manipulation]                       | Mutations target the intended records and preserve required state.                        |
| [Joins][joins]                                               | Join type, predicates and multiplicity match required relationships.                      |
| [Aggregation and Grouping][aggregation-and-grouping]         | Groups and aggregates represent the intended facts and correct input population.          |
| [Subqueries][subqueries]                                     | Scope, cardinality and null behavior are correct.                                         |
| [Set Operations][set-operations]                             | Operand compatibility and duplicate policy match the query contract.                      |
| [Common Table Expressions][common-table-expressions]         | Intermediate relations and recursion satisfy dependency and termination contracts.        |
| [Window Functions][window-functions]                         | Partition, ordering, ties and frames match required window semantics.                     |
| [Sorting and Pagination][sorting-and-pagination]             | Final ordering and pagination consistency match the declared contract.                    |
| [Views][views]                                               | Exposed columns, dependencies, refresh and privileges meet applicable contracts.          |
| [Stored Routines][stored-routines]                           | Routine parameters, execution context and effects are defined.                            |
| [Triggers][triggers]                                         | Trigger events, scope, effects and failure behavior are controlled.                       |
| [Transactions][transactions]                                 | Ownership, atomicity, commit and rollback behavior are appropriate.                       |
| [Concurrency and Isolation][concurrency-and-isolation]       | Competing transactions cannot violate required invariants under the supported guarantees. |
| [Indexes][indexes]                                           | Index choices and lifecycle satisfy actual access and maintenance requirements.           |
| [Query Performance][query-performance]                       | Claims are supported by relevant authorized evidence without sacrificing correctness.     |
| [Migrations][migrations]                                     | Ordering, existing-data compatibility and recovery are accounted for.                     |
| [Data Management][data-management]                           | Initialization, imports, retention and recovery have controlled behavior.                 |
| [Security and Access Control][security-and-access-control]   | Privileges, dynamic SQL and sensitive data handling meet security contracts.              |
| [Error Handling][error-handling]                             | Failure classification and recovery preserve state and diagnostic safety.                 |
| [Documentation][documentation]                               | Nonobvious contracts are recorded at their authoritative locations.                       |
| [Testing][testing]                                           | Applicable verification covers actual database behavior and evidence status is accurate.  |
| [Implementation Stability][implementation-stability]         | Changes preserve unrelated contracts and respect authorized scope.                        |

<!-- LINKS -->

[examples-aggregation-exm-sql]: ./examples/aggregation.exm.sql
[examples-concurrency-exm-md]: ./examples/concurrency.exm.md
[examples-cte-exm-sql]: ./examples/cte.exm.sql
[examples-existence-exm-sql]: ./examples/existence.exm.sql
[examples-index-design-exm-md]: ./examples/index-design.exm.md
[examples-migration-exm-md]: ./examples/migration.exm.md
[examples-normalization-exm-md]: ./examples/normalization.exm.md
[examples-pagination-exm-sql]: ./examples/pagination.exm.sql
[examples-parameterization-exm-md]: ./examples/parameterization.exm.md
[examples-relationships-exm-md]: ./examples/relationships.exm.md
[examples-schema-exm-sql]: ./examples/schema.exm.sql
[examples-seed-exm-sql]: ./examples/seed.exm.sql
[examples-select-exm-sql]: ./examples/select.exm.sql
[examples-transaction-exm-sql]: ./examples/transaction.exm.sql
[examples-verification-exm-md]: ./examples/verification.exm.md
[examples-view-exm-sql]: ./examples/view.exm.sql
[examples-window-exm-sql]: ./examples/window.exm.sql
[templates-migration-tmp-md]: ./templates/migration.tmp.md
[templates-query-review-tmp-md]: ./templates/query-review.tmp.md
[templates-relational-model-tmp-md]: ./templates/relational-model.tmp.md
[templates-select-tmp-sql]: ./templates/select.tmp.sql
[templates-table-tmp-sql]: ./templates/table.tmp.sql
[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[authoritative-references]: #authoritative-references
[responsibility-boundaries]: #responsibility-boundaries
[dialect-selection]: #dialect-selection
[resources]: #resources
[sql-file-organization]: #sql-file-organization
[ownership-and-placement]: #ownership-and-placement
[file-contracts]: #file-contracts
[formatting]: #formatting
[established-style]: #established-style
[whitespace-and-line-layout]: #whitespace-and-line-layout
[literals-and-comments]: #literals-and-comments
[naming]: #naming
[identifiers]: #identifiers
[tables-columns-and-relationships]: #tables-columns-and-relationships
[constraints-indexes-and-queries]: #constraints-indexes-and-queries
[relational-data-modeling]: #relational-data-modeling
[domain-and-grain]: #domain-and-grain
[relationship-modeling]: #relationship-modeling
[schemas-and-tables]: #schemas-and-tables
[data-types]: #data-types
[selection-and-representation]: #selection-and-representation
[numeric-and-boolean-values]: #numeric-and-boolean-values
[text-and-temporal-values]: #text-and-temporal-values
[structured-and-specialized-values]: #structured-and-specialized-values
[keys-and-relationships]: #keys-and-relationships
[identity]: #identity
[referential-integrity]: #referential-integrity
[data-integrity]: #data-integrity
[declarative-constraints]: #declarative-constraints
[cross-row-and-cross-table-invariants]: #cross-row-and-cross-table-invariants
[normalization]: #normalization
[null-and-logical-expressions]: #null-and-logical-expressions
[expressions-and-functions]: #expressions-and-functions
[select-and-data-retrieval]: #select-and-data-retrieval
[data-manipulation]: #data-manipulation
[insert]: #insert
[update]: #update
[delete]: #delete
[merge-and-conflict-handling]: #merge-and-conflict-handling
[joins]: #joins
[aggregation-and-grouping]: #aggregation-and-grouping
[subqueries]: #subqueries
[set-operations]: #set-operations
[common-table-expressions]: #common-table-expressions
[window-functions]: #window-functions
[sorting-and-pagination]: #sorting-and-pagination
[views]: #views
[stored-routines]: #stored-routines
[triggers]: #triggers
[transactions]: #transactions
[transaction-boundaries]: #transaction-boundaries
[atomicity-and-external-effects]: #atomicity-and-external-effects
[concurrency-and-isolation]: #concurrency-and-isolation
[isolation-and-invariants]: #isolation-and-invariants
[conflicts-retries-and-ordering]: #conflicts-retries-and-ordering
[indexes]: #indexes
[index-design]: #index-design
[index-lifecycle]: #index-lifecycle
[query-performance]: #query-performance
[workload-and-measurement]: #workload-and-measurement
[query-design]: #query-design
[migrations]: #migrations
[authority-and-ordering]: #authority-and-ordering
[compatibility-and-existing-data]: #compatibility-and-existing-data
[execution-and-recovery]: #execution-and-recovery
[data-management]: #data-management
[initialization-and-import]: #initialization-and-import
[retention-and-recovery]: #retention-and-recovery
[security-and-access-control]: #security-and-access-control
[authorization]: #authorization
[dynamic-sql]: #dynamic-sql
[error-handling]: #error-handling
[documentation]: #documentation
[testing]: #testing
[database-verification]: #database-verification
[migration-and-operational-verification]: #migration-and-operational-verification
[implementation-stability]: #implementation-stability
[procedures]: #procedures
[design-a-relational-model]: #design-a-relational-model
[prepare-a-query-or-data-operation]: #prepare-a-query-or-data-operation
[prepare-a-migration]: #prepare-a-migration
[investigate-query-performance]: #investigate-query-performance
[validation-criteria]: #validation-criteria
[iso-framework]: https://www.iso.org/standard/76583.html
[iso-foundation]: https://www.iso.org/standard/76584.html
[sqlfluff-layout]: https://docs.sqlfluff.com/en/stable/configuration/layout
[sqlfluff-defaults]: https://docs.sqlfluff.com/en/stable/configuration/defaults.html
[owasp-injection]: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
