---
version: "1.0.0"
language: en
---

# LuaHub Library — META

## Contents

- [Terminology][terminology]
- [JSON Contracts][json-contracts]
   - [Library][library]
   - [Collection][collection]
   - [Category][category]
   - [Rule][rule]
   - [Version][version]
   - [Items][items]
- [KISS][kiss]
- [Library Structure][library-structure]
   - [Collections][collections]
   - [Architectural Rule Sets][architectural-rule-sets]
   - [Categories][categories]
   - [Rule Sets][rule-sets]
   - [Version Structure][version-structure]
- [RULES.md Maintenance][rules-md]
- [JSON Maintenance][json]
- [Schemas, Templates and Examples][resources]
- [Naming][naming]
- [Relative Paths][paths]
- [Identifiers][identifiers]
- [Protection and Requirements][protection]
- [Versioning][versioning]
- [SHA-256][sha-256]
- [Metadata Synchronization][synchronization]
- [Procedures][procedures]
- [Validation Criteria][validation]

## Terminology

| Term              | Definition                                                                         |
| ----------------- | ---------------------------------------------------------------------------------- |
| Library           | A library of collections and rule sets.                                            |
| Collection        | A collection of categories and rule sets.                                          |
| Category          | A group of rule sets and nested categories.                                        |
| Rule              | An independently versioned rule set.                                               |
| Version           | A specific revision of a rule set.                                                 |
| Schema            | A machine-readable data contract.                                                  |
| Template          | A starting structure for creating a document.                                      |
| Example           | A populated illustrative document.                                                 |
| Metadata          | Structured information describing an entity.                                       |
| Item              | A node in a collection or category tree.                                           |
| HEX ID            | A persistent 128-bit identifier.                                                   |
| Key               | A unique human-readable rule set key.                                              |
| SemVer            | Semantic Versioning.                                                               |
| Glob Pattern      | A pattern identifying applicable files.                                            |
| SHA-256           | A cryptographic hash algorithm.                                                    |
| Protected         | Restricted from unauthorized modification.                                         |
| Required          | Mandatory in the applicable context.                                               |
| Published Version | An explicitly released, completed and immutable rule set version without the `-beta` suffix. |
| Source of Truth   | The authoritative source of data or requirements.                                  |
| Derived Data      | Data generated from authoritative sources.                                         |

## JSON Contracts

### Library

File: `library.json`. Root library metadata.

| Resource | File                                      |
| -------- | ----------------------------------------- |
| Schema   | [library.schema-1.json][library-schema-1] |
| Template | [library.tmp-1.json][library-template-1]  |
| Example  | [library.exm-1.json][library-example-1]   |

#### library.json Fields

| Field       | Type    | Required | Description                    |
| ----------- | ------- | -------- | ------------------------------ |
| type        | string  | Yes      | Fixed metadata type `library`. |
| schema      | integer | Yes      | Metadata schema number.        |
| version     | string  | Yes      | Library version.               |
| name        | string  | Yes      | Library name.                  |
| description | string  | Yes      | Brief library description.     |
| language    | string  | Yes      | Primary library language.      |
| collections | array   | Yes      | Registered collections.        |

#### collections[]

| Field | Type   | Required | Description                         |
| ----- | ------ | -------- | ----------------------------------- |
| name  | string | Yes      | Unique collection name.             |
| path  | string | Yes      | Relative path to `collection.json`. |

- The library MUST register exactly four collections: `meta`, `system`, `standard` and `architecture`.
- `library.json` MUST use schema `1` for the initial four-collection contract.
- Collection names MUST be unique.
- Paths MUST comply with [Relative Paths][paths].
- Versions MUST comply with [Versioning][versioning].

### Collection

File: `collection.json`. Collection metadata and recursive tree.

| Resource | File                                            |
| -------- | ----------------------------------------------- |
| Schema   | [collection.schema-1.json][collection-schema-1] |
| Template | [collection.tmp-1.json][collection-template-1]  |
| Example  | [collection.exm-1.json][collection-example-1]   |

#### collection.json Fields

| Field       | Type    | Required | Description                                 |
| ----------- | ------- | -------- | ------------------------------------------- |
| type        | string  | Yes      | Fixed metadata type `collection`.           |
| schema      | integer | Yes      | Metadata schema number.                     |
| name        | string  | Yes      | Collection name.                            |
| description | string  | Yes      | Brief collection description.               |
| protected   | boolean | Yes      | Collection protection.                      |
| items       | array   | Yes      | Recursive tree of categories and rule sets. |

The `items` contract is defined in [Items][items].

- The collection name MUST match its directory and registration in `library.json`.
- Protection MUST comply with [Protection and Requirements][protection].
- The tree MUST comply with [Metadata Synchronization][synchronization].

### Category

File: `category.json`. Category metadata and recursive tree.

| Resource | File                                        |
| -------- | ------------------------------------------- |
| Schema   | [category.schema-1.json][category-schema-1] |
| Template | [category.tmp-1.json][category-template-1]  |
| Example  | [category.exm-1.json][category-example-1]   |

#### category.json Fields

| Field       | Type    | Required | Description                                 |
| ----------- | ------- | -------- | ------------------------------------------- |
| type        | string  | Yes      | Fixed metadata type `category`.             |
| schema      | integer | Yes      | Metadata schema number.                     |
| name        | string  | Yes      | Category name.                              |
| description | string  | Yes      | Brief category description.                 |
| items       | array   | Yes      | Recursive tree of categories and rule sets. |

The `items` contract is defined in [Items][items].

- The category name MUST match its directory and parent registration.
- Categories MUST support recursive nesting.
- The tree MUST comply with [Metadata Synchronization][synchronization].

### Rule

File: `rule.json`. Independent rule set metadata.

| Resource | File                                |
| -------- | ----------------------------------- |
| Schema   | [rule.schema-1.json][rule-schema-1] |
| Template | [rule.tmp-1.json][rule-template-1]  |
| Example  | [rule.exm-1.json][rule-example-1]   |

#### rule.json Fields

| Field       | Type           | Required | Description                                                  |
| ----------- | -------------- | -------- | ------------------------------------------------------------ |
| id          | string         | Yes      | Persistent rule set identifier.                              |
| type        | string         | Yes      | Fixed metadata type `rule`.                                  |
| schema      | integer        | Yes      | Metadata schema number.                                      |
| latest      | string or null | Yes      | Highest eligible stable version, or null for beta-only sets. |
| key         | string         | Yes      | Unique human-readable key.                                   |
| name        | string         | Yes      | Display name.                                                |
| description | string         | Yes      | Brief rule set description.                                  |
| author      | string         | Yes      | Rule set author.                                             |
| protected   | boolean        | Yes      | Rule set protection.                                         |
| required    | boolean        | Yes      | Mandatory status in the applicable context.                  |
| versions    | array          | Yes      | Registered stable and beta versions.                         |

#### versions[]

| Field   | Type   | Required | Description                      |
| ------- | ------ | -------- | -------------------------------- |
| version | string | Yes      | Rule set version.                |
| path    | string | Yes      | Relative path to `version.json`. |

- IDs and keys MUST comply with [Identifiers][identifiers].
- Protection and mandatory status MUST comply with [Protection and Requirements][protection].
- Versions MUST comply with [Versioning][versioning].
- Version numbers in `versions` MUST be unique.
- `versions` MUST register existing available stable and beta versions with their exact metadata paths.
- `latest` MUST identify the highest eligible registered stable version according to [Versioning][versioning], or contain null when the set has only beta versions.
- Beta versions MUST NOT be selected through `latest`; explicit beta selection MUST use its registered version number.
- Schema validation MUST enforce the stable-versus-beta nullability rules; semantic validation MUST also verify that `latest` identifies the highest eligible registered stable version.

### Version

File: `version.json`. Version metadata and resource registry.

| Resource | File                                      |
| -------- | ----------------------------------------- |
| Schema   | [version.schema-1.json][version-schema-1] |
| Template | [version.tmp-1.json][version-template-1]  |
| Example  | [version.exm-1.json][version-example-1]   |

#### version.json Fields

| Field       | Type           | Required | Description                                          |
| ----------- | -------------- | -------- | ---------------------------------------------------- |
| type        | string         | Yes      | Fixed metadata type `version`.                       |
| schema      | integer        | Yes      | Metadata schema number.                              |
| version     | string         | Yes      | Rule set version.                                    |
| hash        | string or null | Yes      | Version content hash; null only for unfinished beta. |
| description | string         | Yes      | Brief revision description.                          |
| date        | string         | Yes      | Edition date.                                        |
| language    | string         | Yes      | Rule language.                                       |
| include     | array          | Yes      | Glob patterns identifying applicable files.          |
| exclude     | array          | Yes      | Glob patterns identifying excluded files.            |
| rules       | object         | Yes      | Main rules document.                                 |
| schemas     | array          | Yes      | Registered schemas.                                  |
| templates   | array          | Yes      | Registered templates.                                |
| examples    | array          | Yes      | Registered examples.                                 |

#### include[] and exclude[]

| Type   | Description                                                        |
| ------ | ------------------------------------------------------------------ |
| string | Glob pattern identifying included or excluded files, respectively. |

#### rules

| Field       | Type   | Required | Description                  |
| ----------- | ------ | -------- | ---------------------------- |
| path        | string | Yes      | Relative path to `RULES.md`. |
| description | string | Yes      | Brief document description.  |

#### schemas[]

| Field       | Type    | Required | Description               |
| ----------- | ------- | -------- | ------------------------- |
| path        | string  | Yes      | Relative schema path.     |
| description | string  | Yes      | Brief schema description. |
| schema      | integer | Yes      | Schema number.            |

#### templates[] and examples[]

| Field       | Type    | Required    | Description                    |
| ----------- | ------- | ----------- | ------------------------------ |
| path        | string  | Yes         | Relative resource path.        |
| description | string  | Yes         | Brief resource description.    |
| schema      | integer | Conditional | Associated JSON Schema number. |

`schema` is present for resources associated with a JSON Schema and absent for other resources.

- The version MUST match its registered entry in `rule.json`; the directory name MUST equal its `N.0.0` edition number without the optional `-beta` suffix, according to [Versioning][versioning].
- A non-null hash MUST be calculated according to [SHA-256][sha-256].
- An unfinished beta version MUST use null when its hash has not been finalized. A null hash MUST NOT be reported as verified integrity.
- Stable versions MUST contain a valid non-null hash. Finalized beta versions MUST contain a valid hash when integrity verification is claimed.
- The date MUST use `YYYY-MM-DD`.
- The language MUST match the `RULES.md` metadata.
- Paths MUST comply with [Relative Paths][paths].
- Resources MUST comply with [Schemas, Templates and Examples][resources].
- Each substantive file other than `version.json` MUST be registered in the version metadata.
- Registered resource paths MUST be unique across all resource fields.
- `exclude` MUST take precedence over `include`.
- An empty `include` MUST represent no automatic restriction by file pattern; it MUST NOT automatically attach a rule to a project.
- `include` MUST specify applicable patterns when the target files can be identified in advance.

### Items

Shared recursive contract for collection and category elements.

#### items[] — category

| Field | Type   | Required | Description                       |
| ----- | ------ | -------- | --------------------------------- |
| type  | string | Yes      | Fixed type `category`.            |
| name  | string | Yes      | Category name.                    |
| path  | string | Yes      | Relative path to `category.json`. |
| items | array  | Yes      | Recursive tree of child elements. |

#### items[] — rule

| Field | Type   | Required | Description                   |
| ----- | ------ | -------- | ----------------------------- |
| type  | string | Yes      | Fixed type `rule`.            |
| name  | string | Yes      | Rule set directory name.      |
| path  | string | Yes      | Relative path to `rule.json`. |

- An item MUST have type `category` or `rule`.
- Category items MUST contain `items`.
- Rule items MUST NOT contain `items`.
- Item names MUST be unique among siblings and match their directories.
- Paths MUST comply with [Relative Paths][paths].
- Trees MUST NOT contain cycles or impose a fixed nesting depth.
- Derived items MUST comply with [Metadata Synchronization][synchronization].

## KISS

All library rule sets and resources MUST comply with the following principles.

| Principle              | Requirement                                                                                    |
| ---------------------- | ---------------------------------------------------------------------------------------------- |
| Simplicity             | Solutions MUST use the least complexity necessary to satisfy all requirements.                 |
| Minimalism             | Documentation MUST contain only information necessary to understand and apply requirements.    |
| Single Responsibility  | Each file and section MUST have a defined responsibility.                                      |
| Single Source of Truth | Each requirement and authoritative datum MUST have one authoritative source.                   |
| Reusability            | Reusable definitions MUST be placed in independent sections.                                   |
| References             | Reusable definitions MUST be referenced instead of repeated.                                   |
| Explicitness           | Requirements MUST be concrete and unambiguous.                                                 |
| Consistency            | Terminology, naming and document organization MUST be consistent.                              |
| Separation             | Rules, schemas, templates, examples and metadata MUST be stored separately.                    |
| No Duplication         | Documentation MUST NOT duplicate requirements or authoritative data.                           |
| No Redundancy          | Documentation MUST NOT contain empty sections, redundant explanations or unnecessary metadata. |
| No Overengineering     | Architecture MUST NOT contain mechanisms without an established need.                          |
| Completeness           | Simplification MUST NOT remove necessary requirements, constraints or information.             |

Derived data used for navigation and automated processing is not an independent source of truth.

## Library Structure

The library MUST follow this hierarchy:

```text
library/
├── library.json
└── <collection>/
    ├── collection.json
    ├── <category>/
    │   ├── category.json
    │   ├── <category>/
    │   │   └── category.json
    │   └── <rule>/
    │       ├── rule.json
    │       └── 1.0.0/
    │           ├── version.json
    │           ├── RULES.md
    │           ├── schemas/
    │           │   └── *.schema-1.json
    │           ├── templates/
    │           │   ├── *.tmp-1.json
    │           │   └── *.tmp.md
    │           └── examples/
    │               ├── *.exm-1.json
    │               └── *.exm.md
    └── <rule>/
        ├── rule.json
        └── 1.0.0/
            ├── version.json
            ├── RULES.md
            ├── schemas/
            ├── templates/
            └── examples/
```

Angle-bracket names represent actual directory names; wildcard resource names illustrate naming conventions, not mandatory individual files. Both beta and stable states of a rule set edition use the same `N.0.0/` directory; metadata identifies the state.

- Each organizational level MUST have the corresponding metadata file.
- Each rule set MUST be registered in its parent collection or category.
- Each published version MUST be registered in `rule.json`.
- Library organizational directories MUST NOT use the service prefix `_`.
- The library MUST NOT contain unregistered rule sets or published versions.
- Metadata MUST comply with [JSON Contracts][json-contracts].

### Collections

| Collection   | Responsibility                                                        |
| ------------ | --------------------------------------------------------------------- |
| meta         | Library organization, maintenance and metadata contracts.             |
| system       | Project, agent, documentation and development workflow requirements. |
| standard     | Language, technology, format and methodology requirements.            |
| architecture | Language-independent project organization and responsibility boundaries. |

- Each collection MUST contain `collection.json` and organize categories or rule sets.
- Collections MUST NOT contain rule versions directly.
- The `meta` and `system` collections MUST be protected.
- The `standard` and `architecture` collections MUST support independent rule sets and versions.

### Architectural Rule Sets

The initial `architecture` collection MUST use the following categories.

| Category   | Project Type            |
| ---------- | ----------------------- |
| desktop    | Desktop application.    |
| web        | Web application.        |
| server     | Server application.     |
| library    | Software library.       |
| ui-library | User interface library. |
| cli        | Command-line application. |

- Architecture categories and rule sets MUST use the existing collection, category, rule and version metadata contracts.
- Product-type categories MUST support nested architecture-type categories through the existing recursive category contract.
- The approved specialized categories MUST be `desktop/windows`, `web/react`, `web/react-nextjs` and `server/nodejs-express`.
- Specialized rule set keys MUST follow `architecture.<product-type>.<architecture-type>.<rule-name>` and match their actual locations.
- LuaHub-authored rule sets MUST use the directory name `luahub`.
- The `server` category MUST use `nodejs-express` for its Node.js and Express architecture rule set; the product-type root MUST NOT retain a duplicate direct rule set.
- Existing `library`, `ui-library` and `cli` categories MUST retain their current rule sets without introducing specialized subcategories in advance.
- Empty categories MUST retain `items: []` until actual child categories or rule sets are registered.
- Architectural rules MUST define project organization, directory responsibilities, program area boundaries and resource placement.
- Architecture-type categories MUST identify actual project organization differences, including platform or framework constraints when those affect architecture.
- Architectural rules MUST NOT replace language or technology implementation requirements defined in `standard`.
- JavaScript and TypeScript MUST NOT form separate architecture categories without substantial architectural differences.
- Language and technology rules MUST define implementation requirements for program entities according to their responsibilities in `standard`.
- Architectural and technological rules MUST use the existing project rule binding mechanism.
- Collection membership MUST NOT introduce hidden mandatory dependencies between rule sets.
- Architecture metadata MUST NOT introduce a separate format, dependency registry or architecture management mechanism.
- Additional architecture categories, including a general `architecture.project` category, MUST NOT be introduced without separate approval.
- Categories MUST NOT register rule sets, versions or resources that do not exist.

### Categories

- Each category MUST contain `category.json`.
- Categories MUST group rule sets and nested categories.
- Nested categories MUST use the same structure as parent categories.
- Categories MUST NOT contain their own rule versions or replace independent rule sets.

### Rule Sets

- Each rule set MUST contain `rule.json`.
- Each completed rule set MUST contain at least one published version, except for prepared stable sets during [Initial Library Development][initial-library-development].
- An unfinished beta scaffold MUST NOT be presented as a completed or published rule set. An empty `RULES.md` MUST be permitted only for an unfinished beta scaffold. A scaffold with an empty rules document MUST retain a null hash; completed document checks MUST remain required before finalization.
- Each rule set MUST have a defined responsibility and comply with [Identifiers][identifiers].
- Rule sets MUST be versioned independently.
- Rule sets MUST NOT contain nested rule sets or duplicate the responsibility of other sets.

### Version Structure

| Element      | Responsibility                          |
| ------------ | --------------------------------------- |
| version.json | Version metadata and resource registry. |
| RULES.md     | Version-specific requirements.          |
| schemas/     | JSON Schema resources.                  |
| templates/   | Document templates.                     |
| examples/    | Document examples.                      |

- Each version MUST contain all listed files and directories, including empty resource directories.
- Version directories MUST follow [Versioning][versioning].
- Resource directories MUST NOT contain their own metadata files.
- Resources MUST be stored in their corresponding directories and registered in `version.json`.
- Published version contents MUST remain immutable according to [Versioning][versioning].

## RULES.md Maintenance

All library rules documents MUST follow a common opening and ending.

| Element             | Required              | Position                       |
| ------------------- | --------------------- | ------------------------------ |
| YAML Front Matter   | Yes                   | Beginning of the document.     |
| Title               | Yes                   | After metadata.                |
| Contents            | Yes                   | After the title.               |
| Terminology         | When needed           | Beginning of the main content. |
| JSON contracts      | When schemas exist    | After terminology or contents. |
| Requirements        | Yes                   | Main content.                  |
| Procedures          | When operations exist | After the main requirements.   |
| Validation criteria | Yes                   | End of substantive content.    |
| Link definitions    | When links exist      | End of the file.               |

The remaining sections depend on the rule set content.

### Metadata

- Metadata MUST use YAML Front Matter at the beginning of the file, delimited by lines containing `---`.
- Metadata MUST contain only the following fields.

| Field    | Type   | Description        |
| -------- | ------ | ------------------ |
| version  | string | Rule set version.  |
| language | string | Document language. |

- Values MUST match `version.json`.
- Published rules documents MUST use English.

### Title and Contents

- A document MUST contain one H1 heading identifying the rule set, immediately after the front matter.
- The contents MUST follow the title and reflect the document structure.
- Contents entries MUST link to existing sections and be updated when the structure changes.
- Links MUST comply with [Links][links].

### Terminology Format

- Reusable specialized terms MUST be defined at the beginning of the main content in a table with columns `Term` and `Definition`.
- Each term MUST have one consistent definition throughout the document.

### JSON Contract Descriptions

- Each contract MUST have its own section identifying the regulated file.
- Each section MUST include a resource link table and describe all contract fields.
- Field tables MUST use the following columns.

| Column      | Responsibility                 |
| ----------- | ------------------------------ |
| Field       | Field name.                    |
| Type        | Data type.                     |
| Required    | Whether the field is required. |
| Description | Field responsibility.          |

- Nested objects and array items MUST have separate tables.
- Shared contracts MUST be defined once and referenced.
- Field order MUST match the corresponding template.
- Descriptions MUST match the registered schema.
- Tables MUST NOT unnecessarily repeat regular expressions or machine-readable constraints.
- RULES.md MUST NOT embed complete schemas, templates or examples.

### Requirement Wording

| Operator | Meaning                |
| -------- | ---------------------- |
| MUST     | Mandatory requirement. |
| MUST NOT | Prohibited action.     |

- Normative requirements MUST use uppercase MUST or MUST NOT.
- Requirements MUST define unambiguous, concrete expected behavior.
- Reusable requirements MUST comply with [KISS][kiss].
- Requirements MUST NOT use MAY, SHOULD or SHOULD NOT, ambiguous conditions or unjustified exceptions.

### Main Content

- The main content MUST contain the requirements of the rule set and organize sections by responsibility.
- File structure MUST be described when the rule set regulates files or directories.
- Reusable algorithms, formats and constraints MUST be defined in independent sections.
- The main content MUST NOT contain empty sections, duplicate metadata or separate purpose and scope sections when those are defined in JSON.

### Procedure Format

- Procedures MUST follow the main requirements and describe ordered actions, prerequisites and expected results.
- Reusable operations MUST be defined once and referenced.
- Procedures MUST NOT include actions unrelated to the expected result.

### Validation Criteria Format

- Each rules document MUST end its substantive content with concrete, verifiable validation criteria.
- Criteria MUST reference requirements instead of repeating algorithms.

### Links

- All Markdown links MUST use reference-style links.
- Link definitions MUST appear at the end of the document in the standard Markdown reference syntax, after the `<!-- LINKS -->` comment.
- Link identifiers MUST be unique, use lowercase letters, digits and hyphens, and reuse one definition per destination.
- Internal links MUST identify existing sections.
- Resource links MUST use relative paths.
- Documents MUST NOT contain inline links, unused link definitions or a separate visible link-definition section.

## JSON Maintenance

- JSON documents MUST comply with their registered schemas, except unfinished templates as defined in [Templates][templates].
- JSON documents MUST use UTF-8 without BOM, LF line endings and three-space indentation.
- LuaHub-defined metadata keys MUST use camelCase and follow the field order of the applicable template.
- JSON Schema keywords, externally defined property names and dynamic keys MUST retain the spelling required by their authoritative contracts; general metadata naming conventions MUST NOT rename them.
- Fixed values and required fields MUST comply with the schema.
- Text metadata MUST use English.
- Empty arrays MUST be retained where the schema permits them and no items are present.
- JSON documents MUST NOT contain duplicate keys, unregistered fields or comments.
- Completed operational metadata MUST NOT contain fabricated data.

## Schemas, Templates and Examples

- Resources MUST correspond to the rule set responsibility and have a brief description in `version.json`.
- Associated schemas, templates and examples MUST use the same schema number.
- Resources MUST comply with [Naming][naming] and be referenced from the rules document.

### Schemas

- JSON Schema MUST be stored in `schemas/` and use Draft 2020-12.
- Schemas MUST define structure, field types, required fields, allowed values and constraints.
- Each field MUST have an English description.
- Unknown fields MUST be rejected unless the contract explicitly defines their use.
- Shared structures MUST use reusable definitions.
- Schema numbers MUST match filenames and registered `schema` values.
- Schemas MUST comply with [Versioning][versioning].
- Local validation MUST NOT depend on unavailable remote resources.

### Templates

- Templates MUST be stored in `templates/`.
- Each JSON contract MUST have a corresponding template containing its defined fields.
- Fixed values and agreed defaults MUST be populated; variable string fields MUST use empty strings.
- Nullable draft-state fields MUST use the null default defined by their contracts; new rule and version templates MUST initialize `latest` and `hash` to null respectively.
- Objects MUST contain their defined structure.
- Each array MUST contain at least one illustrative item with the applicable fields.
- Arrays supporting multiple item types MUST illustrate each type.
- Recursive arrays MUST illustrate nesting and terminate with an empty array at the final category level.
- Arrays that the schema requires to be empty MUST remain empty.
- Templates MUST conform to their schema after variable fields are completed and unused illustrative items are removed.
- Templates MUST NOT contain fabricated IDs, hashes or populated demonstration values in variable fields.

### Examples

- Examples MUST be stored in `examples/`.
- Each JSON contract MUST have a corresponding example.
- Examples MUST contain populated illustrative values and comply with their associated schema.
- Examples MUST demonstrate the expected structure, nested elements and supported item types where applicable.
- Rule and version examples illustrating unfinished beta states MUST use matching beta version references, a null `latest` and a null `hash`. Stable operational META metadata MUST demonstrate the corresponding non-null state.
- Examples MUST use valid identifier, version and path formats.
- Examples MUST NOT contain incomplete required fields or confidential data.
- Illustrative hashes MUST NOT be presented as verified hashes of actual published versions.

## Naming

### Directories

- Collection, category and rule set directory names MUST use lowercase Latin letters, digits and hyphens.
- Names MUST be concise, unambiguous and consistent with registered paths.
- Version directory names MUST follow [Versioning][versioning].
- Names MUST NOT contain spaces or characters incompatible with supported filesystems.

### Metadata

| File            | Responsibility          |
| --------------- | ----------------------- |
| library.json    | Library metadata.       |
| collection.json | Collection metadata.    |
| category.json   | Category metadata.      |
| rule.json       | Rule set metadata.      |
| version.json    | Version metadata.       |
| RULES.md        | Version rules document. |

- Metadata filenames MUST match the specified names.

### Resources

| Filename format        | Responsibility                              |
| ---------------------- | ------------------------------------------- |
| `<name>.schema-N.json` | JSON Schema number N.                       |
| `<name>.tmp-N.json`    | Template associated with schema N.          |
| `<name>.exm-N.json`    | Example associated with schema N.           |
| `<name>.tmp.<ext>`     | Template without an associated JSON Schema. |
| `<name>.exm.<ext>`     | Example without an associated JSON Schema.  |

- Associated resources MUST use the same base name and schema number.
- Resources without an associated JSON Schema MUST NOT include a schema number.
- Schema numbers MUST NOT be used as independent template or example versions.

## Relative Paths

- Metadata paths MUST be relative, start with `./` and use `/` separators.
- Paths MUST resolve relative to the directory of the JSON file containing the field, including nested `items`.
- Paths MUST identify registered files of the corresponding type and match the actual filename case.
- Paths MUST be recalculated when a derived tree is copied to parent metadata.
- Paths MUST NOT escape the library; version resource paths MUST NOT escape the version directory.
- Paths MUST NOT contain absolute addresses, backslashes or ambiguous segments.
- Symbolic links MUST NOT be used to bypass path restrictions.

## Identifiers

### HEX ID

- Each rule set MUST have a persistent, unique 128-bit ID containing 32 lowercase hexadecimal characters.
- IDs MUST be generated when rule sets are created.
- All versions MUST retain the identity of their rule set.
- Renaming or moving a rule set MUST NOT change its ID.
- Deleted rule set IDs MUST NOT intentionally be assigned to other rule sets.

### Key

- Each rule set MUST have a unique readable key composed of its collection, category and rule directory names separated by dots.
- The key MUST match the rule set location and be updated when that location changes.
- The key MUST NOT include a version number or replace the persistent ID.

A stable reference to a specific revision consists of the rule set ID and version number.

## Protection and Requirements

| protected | required | Meaning                          |
| --------- | -------- | -------------------------------- |
| true      | true     | Mandatory protected rule set.    |
| true      | false    | Optional protected rule set.     |
| false     | true     | Mandatory customizable rule set. |
| false     | false    | Optional customizable rule set.  |

- Protection and mandatory status MUST be treated independently.
- Collection protection MUST apply to all its rule sets.
- Protected rule sets MUST NOT be modified by unauthorized users or agents.
- Child rule sets MUST NOT override parent collection protection.
- Protected rule sets MUST be updated only by an authorized library maintainer.
- Mandatory rule sets MUST be applied in their applicable project context and MUST NOT be disabled within that context.
- Optional status MUST NOT waive schema requirements once the corresponding subsystem is enabled.
- Customizable rule sets MUST be changed through local copies or new versions.
- Published versions MUST remain immutable regardless of protection status.

## Versioning

| Entity      | Format            |
| ----------- | ----------------- |
| Library     | SemVer.           |
| Rule set    | SemVer.           |
| JSON Schema | Positive integer. |

The three versioning levels are independent.

### Initial Library Development

- Before the first library release, current rule sets MUST remain within initial major version `1` and metadata contracts MUST retain schema `1`.
- A rule set MUST NOT be treated as published solely because its directory is named `1.0.0` or its metadata version has no `-beta` suffix.
- Publication MUST require an explicit release decision.
- Before publication, authorized changes MUST update the existing initial edition and recalculate affected version hashes.
- New rule set or schema numbers MUST NOT be introduced solely for changes made during initial unpublished development.
- A prepared stable initial version MUST be eligible for `latest` before the first library release; selection MUST NOT constitute publication.

### Library Version

- The library version MUST be stored in `library.json` and updated for new library releases.
- A library version change MUST NOT automatically change existing rule set versions.

### Rule Set Version

- Rule set versions MUST use `N.0.0-beta` during development and `N.0.0` after publication, where N is a positive integer.
- The first version MUST be `1.0.0-beta`.
- MINOR and PATCH version numbers MUST remain zero.
- Changes during beta development MUST retain the existing version number and directory.
- Each new revision of a published rule set MUST increment the MAJOR version number and start in the beta state.
- A new version directory MUST be created only for the first version or a new MAJOR version.
- The version directory MUST be named `N.0.0` for both `N.0.0-beta` and `N.0.0` metadata versions; directory names MUST NOT contain the `-beta` suffix.
- Publication MUST remove the `-beta` suffix from the metadata version and `RULES.md` front matter without renaming the edition directory or changing its registered path.
- Each published version MUST be registered in `rule.json` and contain a valid hash according to [SHA-256][sha-256].
- Each MAJOR edition MUST have one registration in `rule.json`; publication MUST replace its beta registration with the stable version while retaining the same path.
- A registered version path MUST be `./N.0.0/version.json`, where N matches the MAJOR number of its stable or beta version.
- `latest` MUST identify the highest registered published stable version by SemVer precedence, including prepared stable initial versions only under [Initial Library Development][initial-library-development].
- A beta-only set MUST use `latest: null` and MUST retain its registered beta versions; a fabricated stable version MUST NOT be created to populate `latest`.
- Previous published versions MUST be retained and MUST NOT be modified.

### Schema Version

- JSON Schema numbers MUST start at `1` and be positive integers.
- Metadata `schema` MUST identify the applicable contract version.
- Changes to published contract structures or constraints MUST create the next schema number.
- Previous published schemas MUST be retained and MUST NOT be modified under the existing number.
- Associated templates and examples MUST follow [Naming][naming].
- A rule set version change MUST NOT automatically increment schema numbers.

### Migration

- Updates to attached rule versions MUST be explicit.
- Incompatible contract changes MUST define a migration procedure.
- Migration MUST preserve necessary user data and validate the result against the target schema.
- New library releases MUST NOT automatically change attached project rule versions.
- Unknown schema numbers MUST NOT be interpreted as the latest known schema.

## SHA-256

The hash identifies the content of a specific rule set version.

### Calculation Scope

| Resource     | Representation                           |
| ------------ | ---------------------------------------- |
| version.json | Canonical JSON without the `hash` field. |
| RULES.md     | File bytes.                              |
| schemas/     | Bytes of registered schema files.        |
| templates/   | Bytes of registered template files.      |
| examples/    | Bytes of registered example files.       |

- Each registered substantive file and its relative path MUST participate in the calculation.
- Unregistered substantive files MUST be treated as structural errors.
- The `hash` field itself, parent metadata, `.gitkeep`, filesystem metadata and empty directories MUST NOT participate in the calculation.
- The absolute library location MUST NOT affect the result.

### Data Representation

- Hash input paths MUST be relative to the version directory, use `/` and omit the leading `./`.
- Text resources stored in the library MUST use UTF-8 without BOM and LF line endings.
- Generated files MUST use the encoding required by their target consumer. A generator MUST add a required encoding signature when producing an artifact, without changing the stored resource bytes or the hash calculation scope.
- Invalid storage formats MUST be treated as validation errors.
- File content MUST NOT be automatically normalized or repaired during verification.
- `version.json` without `hash` and the final hash manifest MUST be serialized using JSON Canonicalization Scheme as defined in [RFC 8785][rfc-8785].
- Canonical serialization MUST be used for hashing only; stored metadata MUST retain the agreed formatting.

### Calculation Algorithm

1. Read `version.json` and its registered resource list.
2. Verify path existence, uniqueness and containment.
3. Remove the `hash` property from the parsed version metadata object.
4. Canonicalize the resulting object according to [RFC 8785][rfc-8785].
5. Calculate SHA-256 of its UTF-8 representation and associate it with `version.json`.
6. Calculate SHA-256 of the raw bytes of each registered resource.
7. Build an array of objects containing relative paths and individual hashes.
8. Sort the array lexicographically by the UTF-8 bytes of each path.
9. Canonicalize the array according to [RFC 8785][rfc-8785].
10. Calculate SHA-256 of the canonical UTF-8 representation.
11. Return the result as 64 lowercase hexadecimal characters.

#### Hash Manifest Item

| Field | Type   | Required | Description              |
| ----- | ------ | -------- | ------------------------ |
| path  | string | Yes      | Relative file path.      |
| hash  | string | Yes      | Individual SHA-256 hash. |

### Verification

- Verification MUST recalculate a finalized version hash and compare it with the stored `hash` value.
- A null hash on an unfinished beta MUST be reported as not finalized, not as successful integrity verification. Structural and schema checks MUST still apply to its metadata.
- A mismatch MUST be treated as a version integrity failure.
- Verification MUST NOT overwrite the stored hash or modify verified files.
- A checksum MUST NOT be represented as proof of authorship or protection against deliberate replacement.

## Metadata Synchronization

| Source          | Responsibility                                           |
| --------------- | -------------------------------------------------------- |
| library.json    | Registration of collections.                             |
| collection.json | Collection description and direct item registration.     |
| category.json   | Category description and direct item registration.       |
| rule.json       | Rule set description and published version registration. |
| version.json    | Version description and resource registration.           |
| Nested items    | Derived representation of child categories.              |

- Direct items MUST be defined in their own collection or category metadata.
- Nested `items` MUST be generated from child metadata and remain consistent with authoritative data.
- Changes to authoritative data MUST update affected derived representations.
- Derived paths MUST be recalculated according to [Relative Paths][paths].
- Core MUST synchronize derived representations automatically when available.
- Until Core exists, agents MUST maintain metadata consistency manually.
- Automatic synchronization MUST NOT modify authoritative data without approval, invent missing substantive data or modify published versions.

## Procedures

### Create a Collection

Prerequisite: the collection responsibility and name are defined.

1. Create the collection directory and metadata from the corresponding template.
2. Populate the required fields and register the collection in `library.json`.
3. Apply [Validation Criteria][validation].

Result: a registered collection.

### Create a Category

Prerequisite: the parent and category responsibility are defined.

1. Create the category directory and metadata from the corresponding template.
2. Populate the required fields and register the category in its parent metadata.
3. Apply [Metadata Synchronization][synchronization] and [Validation Criteria][validation].

Result: a registered category and consistent parent tree.

### Create a Rule Set

Prerequisite: the responsibility, name and location are defined and no equivalent set exists.

1. Create the rule set directory and metadata from the corresponding template.
2. Generate its ID and key according to [Identifiers][identifiers].
3. Populate the metadata and create the first version.
4. Publish the version and register the rule set in parent metadata.
5. Apply [Metadata Synchronization][synchronization] and [Validation Criteria][validation].

Result: a registered rule set with its first published version.

### Create a Version

Prerequisite: the rule set and new version number are defined.

1. Create the directory according to [Version Structure][version-structure].
2. Create the document according to [RULES.md Maintenance][rules-md].
3. Create the necessary schemas, templates and examples.
4. Create `version.json` from its template and register the resources.
5. Prepare the version for publication.

Result: a version candidate ready for publication checks.

### Publish a Version

Prerequisite: the candidate content is complete and approved for publication.

1. Check the rules document, metadata, registered resources, paths, templates and examples against their requirements. Validate candidate metadata except its not-yet-calculated hash.
2. Remove the `-beta` suffix from the version in `version.json` and the `RULES.md` front matter. Replace the beta registration in `rule.json` with the stable version according to [Versioning][versioning], retaining its existing directory and path.
3. Calculate and store the hash according to [SHA-256][sha-256].
4. Validate the complete `version.json` and verify the stored hash by recalculation.
5. Register the release version and its final path in `rule.json` and update `latest`.
6. Apply [Validation Criteria][validation].

Result: a version is published only after all required checks succeed.

### Create a Schema Revision

Prerequisite: the required contract changes are defined.

1. Determine the next schema number and create the revised schema.
2. Create its associated template and example.
3. Update the contract descriptions in RULES.md.
4. Register the resources in the new rule set version and retain previous published schemas.
5. Define migration procedures for incompatible changes.
6. Publish the new rule set version.

Result: a new registered schema revision with its resources.

### Update a Metadata Tree

Prerequisite: an authoritative metadata change is identified.

1. Identify affected parent categories and collections.
2. Read current direct child items.
3. Rebuild derived nested `items` and recalculate paths.
4. Update affected derived representations.
5. Check consistency and the absence of cycles.

Result: derived trees consistent with their authoritative sources.

## Validation Criteria

| Area            | Criterion                                                    |
| --------------- | ------------------------------------------------------------ |
| Library         | Root metadata complies with the Library contract.            |
| Collections     | Collections are registered and follow their structure.       |
| Categories      | Categories are registered and support recursive nesting.     |
| Rules           | Rule sets have valid metadata and published versions.        |
| Versions        | Versions match their structure and registration.             |
| Metadata        | Operational JSON documents comply with applicable schemas.   |
| Items           | Tree elements comply with supported types.                   |
| Structure       | Required files and directories exist.                        |
| Identification  | IDs and keys comply with their requirements.                 |
| Paths           | Paths are relative, valid and resolve to existing files.     |
| RULES.md        | Rules documents comply with their required organization.     |
| KISS            | No unjustified structures, requirements or repetition exist. |
| Schemas         | Schemas are valid and registered.                            |
| Templates       | Templates contain the required illustrative structure.       |
| Examples        | Examples conform to their associated schemas.                |
| Naming          | Names comply with the naming conventions.                    |
| Protection      | Protected sets contain no unauthorized changes.              |
| Versioning      | Library, rule set and schema versions are consistent.        |
| SHA-256         | Version hashes match actual version content.                 |
| Links           | Document links resolve correctly.                            |
| Synchronization | Derived trees match authoritative metadata.                  |
| Integrity       | No unregistered substantive files exist.                     |

- Failure to satisfy a mandatory criterion MUST be treated as a validation error.
- Validation MUST NOT be reported as successful when required checks remain incomplete.
- Validation MUST NOT automatically repair authoritative data or modify published versions.

<!-- LINKS -->

[terminology]: #terminology
[json-contracts]: #json-contracts
[library]: #library
[collection]: #collection
[category]: #category
[rule]: #rule
[version]: #version
[items]: #items
[kiss]: #kiss
[library-structure]: #library-structure
[collections]: #collections
[architectural-rule-sets]: #architectural-rule-sets
[categories]: #categories
[rule-sets]: #rule-sets
[version-structure]: #version-structure
[rules-md]: #rulesmd-maintenance
[json]: #json-maintenance
[resources]: #schemas-templates-and-examples
[templates]: #templates
[links]: #links
[naming]: #naming
[paths]: #relative-paths
[identifiers]: #identifiers
[protection]: #protection-and-requirements
[versioning]: #versioning
[initial-library-development]: #initial-library-development
[sha-256]: #sha-256
[synchronization]: #metadata-synchronization
[procedures]: #procedures
[validation]: #validation-criteria

[library-schema-1]: ./schemas/library.schema-1.json
[library-template-1]: ./templates/library.tmp-1.json
[library-example-1]: ./examples/library.exm-1.json

[collection-schema-1]: ./schemas/collection.schema-1.json
[collection-template-1]: ./templates/collection.tmp-1.json
[collection-example-1]: ./examples/collection.exm-1.json

[category-schema-1]: ./schemas/category.schema-1.json
[category-template-1]: ./templates/category.tmp-1.json
[category-example-1]: ./examples/category.exm-1.json

[rule-schema-1]: ./schemas/rule.schema-1.json
[rule-template-1]: ./templates/rule.tmp-1.json
[rule-example-1]: ./examples/rule.exm-1.json

[version-schema-1]: ./schemas/version.schema-1.json
[version-template-1]: ./templates/version.tmp-1.json
[version-example-1]: ./examples/version.exm-1.json

[rfc-8785]: https://www.rfc-editor.org/rfc/rfc8785
