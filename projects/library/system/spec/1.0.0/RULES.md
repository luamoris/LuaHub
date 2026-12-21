---
version: "1.0.0"
language: en
---

# LuaHub Specification

## Contents

- [Terminology][terminology]
- [JSON Contracts][json-contracts]
   - [Specification Index][specification-index]
      - [requirements][requirements]
      - [Category][category]
   - [Requirement Record][requirement-record]
      - [dependencies[]][dependencies]
- [Principles][principles]
- [File Organization][file-organization]
- [Registration and Permissions][registration-and-permissions]
- [Identity and Allocation][identity-and-allocation]
- [Narrative Specification][narrative-specification]
- [Requirement Engineering][requirement-engineering]
   - [Classification][classification]
   - [Requirement Quality][requirement-quality]
   - [Acceptance][acceptance]
- [Traceability][traceability]
- [Maintenance][maintenance]
   - [Initialization][initialization]
   - [Requirement Changes][requirement-changes]
   - [Consistency and Recovery][consistency-and-recovery]
- [Validation][validation]
- [Templates and Examples][templates-and-examples]
- [Procedures][procedures]
   - [Create a Requirement][create-a-requirement]
   - [Change or Remove a Requirement][change-or-remove-a-requirement]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                        | Definition                                                                               |
| --------------------------- | ---------------------------------------------------------------------------------------- |
| Specification               | Approved target behavior, product qualities and constraints for a project.               |
| `SPEC.md`                     | Narrative context for the specification subsystem.                                       |
| Requirement                 | One independently identifiable approved obligation.                                      |
| Functional Requirement (FR) | Required behavior or capability.                                                         |
| Quality Requirement (QR)    | Required property of product quality.                                                    |
| Constraint (CON)            | Required limitation on the product or its implementation.                                |
| Acceptance Criterion        | An objective condition used to evaluate a requirement.                                   |
| Dependency                  | A directed reference to a prerequisite or constraint necessary to satisfy a requirement. |
| Traceability                | Association of requirements with related obligations, tasks and verification records.    |

## JSON Contracts

### Specification Index

File: _spec/index.json.

| Resource | File                                                       |
| -------- | ---------------------------------------------------------- |
| Schema   | [schemas/index.schema-1.json][schemas-index-schema-1-json] |
| Template | [templates/index.tmp-1.json][templates-index-tmp-1-json]   |
| Example  | [examples/_spec/index.exm-1.json][examples-spec-index-json]      |

| Field        | Type    | Required | Description                           |
| ------------ | ------- | -------- | ------------------------------------- |
| `type` | string  | Yes      | Fixed value `spec-index`.               |
| `schema` | integer | Yes      | Schema revision; 1 for this contract. |
| `requirements` | object  | Yes      | All supported requirement categories. |

#### requirements

| Field | Type   | Required | Description                       |
| ----- | ------ | -------- | --------------------------------- |
| `fr` | object | Yes      | Functional requirements category. |
| `qr` | object | Yes      | Quality requirements category.    |
| `con` | object | Yes      | Constraints category.             |

#### Category

| Field       | Type             | Required | Description                                       |
| ----------- | ---------------- | -------- | ------------------------------------------------- |
| `name` | string           | Yes      | Category display name.                            |
| `description` | string           | Yes      | Brief category purpose.                           |
| `path` | string           | Yes      | Category directory relative to index.json.        |
| `count` | integer          | Yes      | Number of registered identifiers.                 |
| `next` | integer          | Yes      | Next available positive sequence number.          |
| `items` | array of strings | Yes      | Ordered requirement identifiers in this category. |

- Category paths MUST be _fr, _qr and _con respectively and MUST NOT contain other directory segments.
- Category names and descriptions MUST identify their corresponding semantics; display text MUST NOT determine category identity.
- `count` MUST equal the number of items.
- `next` MUST be greater than every registered numeric suffix and MUST preserve the allocation history.
- `items` MUST be unique, match the category prefix and be sorted by numeric suffix.
- The index MUST NOT contain per-record paths, requirement descriptions, acceptance criteria, dependency copies, calculated coverage or implementation status.

### Requirement Record

File: a category directory containing a JSON file named by its requirement identifier.

| Resource | File                                                                   |
| -------- | ---------------------------------------------------------------------- |
| Schema   | [schemas/requirement.schema-1.json][schemas-requirement-schema-1-json] |
| Template | [templates/requirement.tmp-1.json][templates-requirement-tmp-1-json]   |
| Example  | [examples/_spec/_fr/fr_001.exm-1.json][examples-spec-fr-fr001-json]          |

| Field        | Type             | Required | Description                                     |
| ------------ | ---------------- | -------- | ----------------------------------------------- |
| `id` | string           | Yes      | Stable project-local identifier.                |
| `type` | string           | Yes      | Fixed value `requirement`.                        |
| `schema` | integer          | Yes      | Schema revision; 1 for this contract.           |
| `name` | string           | Yes      | Concise meaningful requirement title.           |
| `description` | string           | Yes      | Approved normative requirement statement.       |
| `acceptance` | array of strings | Yes      | Additional objective conditions for acceptance. |
| `dependencies` | array of objects | Yes      | References to direct prerequisite requirements. |

#### dependencies[]

| Field       | Type   | Required | Description                                                                |
| ----------- | ------ | -------- | -------------------------------------------------------------------------- |
| `project` | string | Yes      | Persistent identifier of the owning project of the referenced requirement. |
| `requirement` | string | Yes      | Stable local identifier of the referenced requirement.                     |

- All categories MUST use the same requirement schema.
- The requirement category MUST be derived from its identifier prefix and verified against its location and index registration.
- `name` and `description` MUST be substantive and MUST NOT be blank.
- `acceptance` and `dependencies` MUST remain present as arrays even when empty.
- Acceptance criteria MUST be supplied when verification conditions cannot be determined unambiguously from the description itself.
- Individual acceptance criteria MUST NOT contain blank or duplicate entries.
- Record dependencies MUST comply with [Traceability][traceability].
- No independent requirement category field, duplicated path, task status, test result or implementation percentage MUST be stored in a requirement record.
- Unknown fields MUST be rejected under this schema revision.

## Principles

- The specification subsystem MUST define the approved target product rather than the current implementation, execution history or task backlog.
- `SPEC.md` MUST provide the narrative context; structured requirements MUST have their authoritative statements in JSON records.
- An approved requirement MUST remain part of the specification after implementation unless its target obligation is changed or withdrawn through an authorized decision.
- Requirements MUST be reusable across project types and implementation technologies.
- Requirement creation and review MUST apply the relevant principles of [ISO/IEC/IEEE 29148][iso-29148], [ISO/IEC 25010][iso-25010], [IREB requirements management][ireb] and [NASA requirements guidance][nasa].
- These sources MUST support requirement quality and classification; their unrelated process artifacts MUST NOT be imposed on every LuaHub project.
- The LuaHub contracts in this document MUST govern local storage and integration. Their adoption MUST NOT be represented as full formal certification against an external standard.
- KISS MUST preserve mandatory information, traceability and validation while avoiding duplicated content and unnecessary administrative records.

## File Organization

```text
_spec/
├── SPEC.md
├── index.json
├── _fr/
│   ├── fr_001.json
│   └── fr_003.json
├── _qr/
│   └── qr_001.json
└── _con/
    └── con_001.json
```

| Path       | Responsibility                                                   |
| ---------- | ---------------------------------------------------------------- |
| `_spec/`     | Optional specification subsystem of a project node.              |
| `SPEC.md`    | Narrative purpose, scope and requirement context.                |
| `index.json` | Category registration, identifier lists and allocation counters. |
| `_fr/`       | Functional requirement records.                                  |
| `_qr/`       | Quality requirement records.                                     |
| `_con/`      | Constraint records.                                              |

- A single or multi project MUST support enabling the subsystem beside its own luahub.json.
- When enabled, the node MUST contain exactly one canonical `_spec/SPEC.md` and one _spec/index.json.
- Each requirement MUST have its own JSON file in its category directory.
- A category directory MUST exist when it has registered requirements. Empty category directories MUST NOT be required.
- The index MUST contain all three categories even when no requirements exist.
- An enabled subsystem with no approved requirements MUST have a valid empty index; no dummy requirement records MUST be generated.
- Legacy standalone `SPEC.md` discovery MUST be treated as a migration case, not as a second authoritative specification.

## Registration and Permissions

- The project catalog MUST register `_spec/` as a directory and `SPEC.md` and `index.json` as documents within it.
- Registered `SPEC.md` MUST bind `system.spec`, `standard.markdown.luahub` and `standard.kiss.luahub` as required, plus any applicable selected documentation rules.
- Registered `index.json` MUST bind `system.spec` and `standard.json.luahub` as required, and MUST identify the registered `index.schema-1.json` resource.
- Dynamic requirement records MUST resolve `system.spec`, `standard.json.luahub` and `requirement.schema-1.json` through the owning subsystem.
- Dynamic requirement records MUST NOT require individual entries in the project document catalog.
- The index document permission MUST govern requirement record writes, including creation, modification and deletion. Any additional applicable protection MUST remain effective.
- New `index.json` and `SPEC.md` registrations MUST default to `approval` unless the user explicitly selects another supported permission.
- `automatic` permission MUST remain within the authorized task under `system.workflow`. It MUST NOT authorize unilateral modification of agreed product requirements.
- `approval` permission MUST require the applicable separate authorization before writing; `readonly` MUST prohibit writes, including indirect writes.
- User approval of a specification change MUST NOT imply authorization to implement the change or execute tests.
- The rule set MUST be mandatory in the enabled subsystem; enabling the subsystem itself MUST remain optional.
- The Library protection flag and the permissions of project documents MUST remain distinct.
- Text content MUST use the resolved project documentation language; technical field names, identifiers and directory names MUST remain unchanged.

## Identity and Allocation

- Requirement identifiers MUST use the prefix fr, qr or con, one underscore and a positive decimal suffix padded to at least three digits.
- Sequence numbers MUST start at one and each category MUST maintain a separate counter.
- Values from one to 999 MUST have exactly three digits. Values from 1000 upward MUST use their full decimal representation without unnecessary leading zeros.
- The format MUST NOT impose a three-digit maximum.
- Allocators and validators MUST use exact integer arithmetic for accepted numeric values. Unsupported numeric ranges MUST be reported rather than rounded, truncated or wrapped.
- The record `id` MUST equal the filename without its .json extension, including lowercase spelling.
- The relative file path MUST be derived as category path, slash, identifier and .json extension.
- A path MUST NOT be read from an identifier containing traversal, separator, absolute path or other invalid syntax.
- Every resolved file MUST remain within the owning project specification directory, including after resolving filesystem aliases.
- Reordering or editing a requirement MUST NOT change its identifier.
- The next counter MUST NOT be lowered during normal updates, deletion, sorting or repair.
- A removed identifier MUST NOT be allocated again.
- An interrupted operation or import MUST preserve the highest known allocated counter. When the allocation history cannot be established, the tool MUST report the uncertainty and MUST NOT guess a lower counter.
- A genuine reclassification that changes the prefix MUST allocate a new identifier and reconcile affected references during an authorized migration; it MUST NOT silently rename an existing record.
- References across projects MUST use the persistent project identifier and local requirement identifier together.

## Narrative Specification

- `SPEC.md` MUST contain the project purpose, scope and sufficient context for interpreting the structured requirements.
- Single `SPEC.md` MUST describe the target behavior and boundaries of its own implementation.
- Multi `SPEC.md` MUST explain the overall product or system and responsibilities of its registered child projects.
- Project-specific sections MUST be included when they clarify approved context, objectives, users, workflows, interfaces, data concepts, integration or unresolved questions.
- `SPEC.md` MUST reference structured requirements through their registered identifiers or resolvable document references when needed.
- The normative statement, its acceptance criteria and direct requirement dependencies MUST have one authoritative source in the corresponding record.
- Narrative text MUST NOT duplicate all requirement contents, redefine obligations through conflicting prose or become an independent requirements registry.
- Product proposals, open questions, assumptions requiring approval and explicitly excluded ideas MUST be distinguishable from approved obligations.
- A proposal MUST NOT be entered into the approved requirement index until the necessary approval is established.
- The document MUST NOT contain duplicate task plans, test histories, file inventories, release notes or claims about implementation completion.
- Full `SPEC.md` documents and their complete templates and examples MUST follow the applicable Markdown and documentation standards, including the prescribed document header and contents navigation.
- This subsystem MUST NOT redefine general Markdown formatting. Short illustrative fragments MUST be identifiable as fragments rather than complete documents.
- The specification MUST NOT contain credentials, private keys or unnecessary personal data.

## Requirement Engineering

### Classification

| Category | Description                                                                                  |
| -------- | -------------------------------------------------------------------------------------------- |
| `fr` | Required product behavior, operations, responses or capabilities.                            |
| `qr` | Measurable or observable qualities of the product.                                           |
| `con` | Binding limits on technology, platform, data handling, interfaces or implementation choices. |

- A requirement MUST be classified by its primary purpose rather than duplicated in multiple categories.
- Separately verifiable behavior and quality obligations MUST be separate requirements when their acceptance conditions differ materially.
- A technical implementation choice MUST be a constraint only when the choice is genuinely binding.
- Quality review MUST consider relevant ISO/IEC 25010 product quality characteristics: functional suitability, performance efficiency, compatibility, interaction capability, reliability, security, maintainability, flexibility and safety.
- Irrelevant categories or quality topics MUST NOT be populated with artificial requirements merely to fill the index.

### Requirement Quality

| Characteristic | Expected property                                                             |
| -------------- | ----------------------------------------------------------------------------- |
| Necessary      | Linked to a legitimate product need or approved constraint.                   |
| Clear          | Interpretable by developers, stakeholders and agents.                         |
| Unambiguous    | Contains an identifiable obligation with defined critical conditions.         |
| Singular       | One independently assessable obligation.                                      |
| Complete       | Includes material behavior, limits and conditions needed for understanding.   |
| Feasible       | Achievable within established constraints or explicitly resolved assumptions. |
| Verifiable     | Supports objective evidence of conformity.                                    |
| Consistent     | Does not conflict with other approved requirements.                           |
| Traceable      | Identifiable through stable project and requirement identifiers.              |

- A requirement MUST specify the responsible system, necessary behavior or property and meaningful conditions.
- Normative requirement statements MUST clearly distinguish mandatory obligations and prohibitions; English examples use MUST and MUST NOT.
- The project documentation language MUST preserve the same normative meaning.
- Requirements MUST define observable error paths, access rules, conditions, units, thresholds and reference environments when these materially affect acceptance.
- Numerical claims MUST NOT use invented values or unsupported assumptions.
- Key terms MUST retain their meaning throughout the specification.
- Alternative designs MUST remain proposals until an approved obligation requires a specific design.
- An independently testable obligation MUST NOT be hidden inside a long compound requirement.
- A requirement MUST NOT be weakened to fit an incorrect implementation.

### Acceptance

- Acceptance criteria MUST describe expected evidence or conditions and MUST correspond to the same requirement.
- Verification approaches MUST be proportionate to the obligation, such as inspection, analysis, demonstration or test.
- Quantitative criteria MUST specify the conditions needed for reproducible evaluation.
- Acceptance criteria MUST NOT replace actual test definitions, execution evidence or test results.
- Empty acceptance arrays MUST be permitted when the normative statement itself provides a clear verification condition.
- Implementation, test coverage, successful verification and product acceptance MUST remain distinct.
- Absence of test evidence MUST NOT be treated as proof of conformity.

## Traceability

- Each `dependencies` entry MUST resolve to one existing requirement in an accessible registered project.
- Local and cross-project references MUST use the same project and requirement pair.
- The `project` value MUST be the persistent 128-bit lowercase hexadecimal project id, not a path, display name or array position.
- Dependencies MUST express direct prerequisite or constraint relationships, not arbitrary association or task scheduling.
- Duplicate references, self-dependencies and cycles in the directed dependency graph MUST be rejected.
- Unavailable external projects or unresolved requirements MUST be reported as unresolved; an incomplete graph MUST NOT be represented as cycle-free.
- Tasks and test records MUST reference requirements from their owning subsystem contracts when applicable.
- Requirement records MUST NOT maintain reverse lists of task IDs, test IDs or dependent requirements.
- Reverse links, coverage views and traceability matrices MUST be derived from authoritative records.
- A mapped task or test MUST NOT by itself imply an implemented or verified requirement.
- Changes to or removal of a requirement MUST account for incoming references, including from other projects.
- An operation with unresolved incoming references MUST NOT claim a safe complete removal.
- A parent multi requirement and a child implementation requirement MUST remain separately identifiable; project structure MUST NOT implicitly inherit every requirement into every child.

## Maintenance

### Initialization

- The subsystem MUST be enabled only through authorized setup or migration.
- Initialization MUST create the narrative document using the selected single or multi outline, an empty valid index and only needed category directories.
- Unfilled Library templates MUST NOT be copied as operational records.
- All variable text placeholders MUST be resolved and illustrative array items removed where no real data is available.
- Index counters for a new empty subsystem MUST be one, counts zero and items empty.
- The catalog MUST be updated to identify the actual subsystem documents and applicable permissions.
- A legacy specification MUST be classified into narrative context, approved requirements and unresolved questions without treating uncertain text as approved.
- Migration MUST preserve material existing decisions, update affected references, validate the target records and retire the old canonical location only with authorization.

### Requirement Changes

- Creation MUST establish user-approved content, category, acceptance criteria, dependencies and applicable permissions before allocating an identifier.
- A new requirement MUST use the category next value; successful allocation MUST advance that counter and update items and count.
- An edit MUST retain the identifier when the same requirement is being clarified or changed within its category.
- Material target behavior or acceptance changes MUST be authorized and assessed against related requirements, implementation, tasks and tests.
- The agent MUST NOT change a specification merely to make a failed verification pass.
- Existing approved requirements MUST remain registered after implementation.
- Removal MUST be authorized and MUST reconcile all affected references; the allocated sequence MUST remain reserved.
- A reclassification MUST follow the identity migration contract rather than change the meaning of the old identifier silently.
- The narrative document MUST be updated only if its context or references change.

### Consistency and Recovery

- The index and its referenced files MUST be treated as a single logical subsystem state.
- Changes MUST be coordinated to prevent concurrent writers from allocating the same number or losing user changes.
- The future Core MUST stage and validate the intended changes before committing the coordinated operation and provide recoverable handling of partial writes.
- Atomic replacement of a single file MUST NOT be represented as an atomic multi-file transaction.
- Until Core exists, agents MUST perform relevant read-only consistency checks and preserve recoverable state for authorized multi-file changes.
- Failed operations MUST report actual state, avoid silently reusing assigned numbers and leave unresolved inconsistencies explicit.
- A missing index or record MUST NOT be repaired by fabricating requirement content, discarding references or lowering an allocation counter.
- Published Library rule revisions MUST remain immutable under META; project requirement edits MUST NOT modify their governing schemas or templates.

## Validation

- JSON schemas MUST validate document types, required fields, value types, identifiers and disallowed fields.
- Semantic validation MUST verify category paths, index counts, numeric ordering, allocation bounds and record membership.
- Each registered requirement MUST resolve to exactly one existing file with the same id and a valid schema revision.
- Every requirement record within a category directory MUST be registered in its index; orphan or incorrectly located records MUST be reported.
- Validation MUST reject path escapes, incompatible schema revisions, duplicate JSON keys and inconsistent file identifiers.
- A next value not greater than all current registered numbers MUST be rejected.
- Current index data alone MUST NOT be represented as proof that no deleted identifier has ever been reused; allocation history MUST be preserved operationally.
- Reference validation MUST evaluate the accessible project graph and report missing targets, duplicate edges and cycles.
- Narrative validation MUST verify required content, applicable document standards, actual reference targets and consistency with approved record contents.
- Semantic review MUST assess requirement quality and meaningful acceptance criteria; schema validity MUST NOT imply requirement correctness or stakeholder approval.
- Metadata validation MUST remain separate from any runtime, build or test execution.
- Validation MUST report unresolved checks without silently fixing project data or inventing evidence.

## Templates and Examples

The example is a complete illustrative specification subsystem for a single project with id a82f01c4e7b24910b33f8c56d902ac71. The missing fr_002 illustrates an allocation gap; no record for that identifier is required.

- Library example filenames MUST follow META naming while retaining the operational directory structure and requirement identifiers. Adoption MUST remove the .exm or .exm-1 resource marker to obtain `SPEC.md`, `index.json` and `identifier.json` filenames.
- Document links MUST resolve within the supplied Library example tree. Adoption MUST update resource-suffixed document links to their operational filenames; requirement identifiers MUST NOT change.
- Resource filename markers MUST NOT become part of operational requirement identifiers or introduce extra identifier directories.
- Individual Library templates and schemas MUST follow META naming.
- Example resources MUST be registered under their META-compliant filenames; operational path verification MUST account for the defined adoption mapping without altering stored record identities.
- Each template MUST be completed from actual project information. Blank illustrative strings and array items MUST NOT remain in an initialized project.
- Full-document outlines MUST be rendered, localized and formatted according to the actual applicable documentation rules before use.
- The example project identity is illustrative and MUST NOT be copied into unrelated projects.

| Resource | File                                                                   |
| -------- | ---------------------------------------------------------------------- |
| Schema   | [schemas/index.schema-1.json][schemas-index-schema-1-json]             |
| Schema   | [schemas/requirement.schema-1.json][schemas-requirement-schema-1-json] |
| Template | [templates/MULTI.tmp.md][templates-multi-tmp-md]                       |
| Template | [templates/SINGLE.tmp.md][templates-single-tmp-md]                     |
| Template | [templates/index.tmp-1.json][templates-index-tmp-1-json]               |
| Template | [templates/requirement.tmp-1.json][templates-requirement-tmp-1-json]   |
| Example  | [examples/_spec/SPEC.exm.md][examples-spec-spec-md]                        |
| Example  | [examples/_spec/_con/con_001.exm-1.json][examples-spec-con-con001-json]      |
| Example  | [examples/_spec/_fr/fr_001.exm-1.json][examples-spec-fr-fr001-json]          |
| Example  | [examples/_spec/_fr/fr_003.exm-1.json][examples-spec-fr-fr003-json]          |
| Example  | [examples/_spec/_qr/qr_001.exm-1.json][examples-spec-qr-qr001-json]          |
| Example  | [examples/_spec/index.exm-1.json][examples-spec-index-json]                  |

## Procedures

### Create a Requirement

Prerequisites: enabled valid subsystem, approved obligation and authorized write.

1. Review relevant existing requirements and determine the category.
2. Establish the statement, evidence conditions and direct dependencies.
3. Reserve the category next number through coordinated allocation.
4. Prepare the requirement file and updated index.
5. Check schema, path, counter, membership and references.
6. Commit the coordinated changes and report the assigned identifier or any recovery issue.

Result: one registered obligation with a preserved allocation counter.

### Change or Remove a Requirement

Prerequisites: existing registered requirement, authorized scope and relevant incoming reference information.

1. Resolve the current requirement and direct and incoming references.
2. Establish the requested change and assess affected approvals and verification.
3. Preserve the identifier for an in-category change; use the migration contract for reclassification.
4. Prepare affected records and index changes, retaining the allocation history.
5. Validate related references and the intended resulting state.
6. Commit authorized changes, update affected context and report pending implementation or verification.

Result: a consistent approved specification or a clearly reported blocked change.

## Validation Criteria

| Requirement                                                  | Verification condition                                                                                          |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| [Principles][principles]                                     | Only approved product obligations are stored as records and authoritative data is not duplicated.               |
| [File Organization][file-organization]                       | Enabled subsystem, required index and category records use the prescribed locations.                            |
| [Registration and Permissions][registration-and-permissions] | Catalog entries and dynamic permissions resolve correctly for applicable rules and schemas.                     |
| [JSON Contracts][json-contracts]                             | Both JSON contracts validate with the correct schema revision and required fields.                              |
| [Identity and Allocation][identity-and-allocation]           | Identifiers, computed paths and monotonic counters satisfy the allocation contract.                             |
| [Narrative Specification][narrative-specification]           | Full `SPEC.md` contains contextual scope and correct references without normative duplication.                    |
| [Requirement Engineering][requirement-engineering]           | Requirements are classified appropriately, clear, feasible and objectively verifiable.                          |
| [Traceability][traceability]                                 | Direct dependency graph resolves without duplicates, self-references or cycles; reverse references are derived. |
| [Maintenance][maintenance]                                   | Authorized updates preserve identity, allocation history and coherent records.                                  |
| [Validation][validation]                                     | Structural and semantic checks are distinguished from implementation evidence and report actual findings.       |
| [Templates and Examples][templates-and-examples]             | Templates complete to valid forms and example artifacts can be instantiated without dangling local references.  |

<!-- LINKS -->

[schemas-index-schema-1-json]: ./schemas/index.schema-1.json
[schemas-requirement-schema-1-json]: ./schemas/requirement.schema-1.json
[templates-multi-tmp-md]: ./templates/MULTI.tmp.md
[templates-single-tmp-md]: ./templates/SINGLE.tmp.md
[templates-index-tmp-1-json]: ./templates/index.tmp-1.json
[templates-requirement-tmp-1-json]: ./templates/requirement.tmp-1.json
[examples-spec-spec-md]: ./examples/_spec/SPEC.exm.md
[examples-spec-con-con001-json]: ./examples/_spec/_con/con_001.exm-1.json
[examples-spec-fr-fr001-json]: ./examples/_spec/_fr/fr_001.exm-1.json
[examples-spec-fr-fr003-json]: ./examples/_spec/_fr/fr_003.exm-1.json
[examples-spec-qr-qr001-json]: ./examples/_spec/_qr/qr_001.exm-1.json
[examples-spec-index-json]: ./examples/_spec/index.exm-1.json
[iso-29148]: https://www.iso.org/standard/72089.html
[iso-25010]: https://www.iso.org/standard/78176.html
[ireb]: https://cockpit.ireb.org/media/pages/downloads/cpre-requirements-management-handbook/bb31fbe9d6-1730296784/ireb-cpre-handbook-for-requirements-management-en-v2.1.pdf
[nasa]: https://science.nasa.gov/wp-content/uploads/2023/04/nasa_systems_engineering_handbook_0.pdf
[terminology]: #terminology
[principles]: #principles
[file-organization]: #file-organization
[registration-and-permissions]: #registration-and-permissions
[json-contracts]: #json-contracts
[specification-index]: #specification-index
[requirements]: #requirements
[category]: #category
[requirement-record]: #requirement-record
[dependencies]: #dependencies
[identity-and-allocation]: #identity-and-allocation
[narrative-specification]: #narrative-specification
[requirement-engineering]: #requirement-engineering
[classification]: #classification
[requirement-quality]: #requirement-quality
[acceptance]: #acceptance
[traceability]: #traceability
[maintenance]: #maintenance
[initialization]: #initialization
[requirement-changes]: #requirement-changes
[consistency-and-recovery]: #consistency-and-recovery
[validation]: #validation
[templates-and-examples]: #templates-and-examples
[procedures]: #procedures
[create-a-requirement]: #create-a-requirement
[change-or-remove-a-requirement]: #change-or-remove-a-requirement
[validation-criteria]: #validation-criteria
