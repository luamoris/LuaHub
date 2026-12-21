---
version: "1.0.0"
language: en
---

# LuaHub Project

## Contents

- [Terminology][terminology]
- [JSON Contracts][json-contracts]
   - [luahub.json][luahubjson]
      - [Manifest Fields][manifest-fields]
      - [rules][rules]
      - [Rule Bindings][rule-bindings]
      - [documentation][documentation]
      - [documentation.product][documentationproduct]
      - [documents][documents]
      - [Document Entry][document-entry]
      - [Directory Entry][directory-entry]
      - [Schema Reference][schema-reference]
- [Principles][principles]
- [Project Model][project-model]
   - [Single Projects][single-projects]
   - [Multi Projects][multi-projects]
- [Project Structure][project-structure]
   - [Workspace Layout][workspace-layout]
   - [System Locations][system-locations]
   - [Required and Optional Elements][required-and-optional-elements]
- [Project Identification][project-identification]
- [Manifest Maintenance][manifest-maintenance]
- [Document Catalog][document-catalog]
- [Registries][registries]
- [Rule References][rule-references]
   - [Project Bindings][project-bindings]
   - [Document Bindings][document-bindings]
   - [Protection and Scope][protection-and-scope]
- [Agent Permissions][agent-permissions]
- [Documentation Settings][documentation-settings]
- [Local Configuration][local-configuration]
- [Relative Paths][relative-paths]
- [Versioning][versioning]
- [Project Lifecycle][project-lifecycle]
   - [Creation and Registration][creation-and-registration]
   - [Rename and Move][rename-and-move]
   - [Copy, Import and Export][copy-import-and-export]
   - [Removal and Migration][removal-and-migration]
- [Data Integrity][data-integrity]
- [Procedures][procedures]
   - [Initialize a Project][initialize-a-project]
   - [Add a Child Project][add-a-child-project]
   - [Register a Document][register-a-document]
   - [Prepare a Migration][prepare-a-migration]
- [Validation Criteria][validation-criteria]

## Terminology

| Term             | Definition                                                                              |
| ---------------- | --------------------------------------------------------------------------------------- |
| Workspace        | Root directory containing `AGENTS.md`, `agents/` and `projects/`.                             |
| Project Node     | One identified single or multi project.                                                 |
| Single           | Project node owning implementation and no child project nodes.                          |
| Multi            | Project node grouping child projects without its own implementation.                    |
| Manifest         | The `luahub.json` passport of a project node.                                             |
| Document Catalog | Manifest metadata describing registered documents and directories, not their content.   |
| Registry         | A separate authoritative data store for a particular project responsibility.            |
| Rule Binding     | A reference to a rule by its stable key in an applicable context.                       |
| Required Rule    | A rule that cannot be detached while applicable.                                        |
| Optional Rule    | An active rule that can be detached when no longer selected.                            |
| Protected Rule   | A rule whose modification or deletion is restricted by the applicable Library contract. |

## JSON Contracts

### luahub.json

Each project node MUST have exactly one authoritative luahub.json.

| Resource | File                                                                                                                                     |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Schema   | [schemas/luahub.schema-1.json][schemas-luahub-schema-1-json]                                                                             |
| Template | [templates/manifest-use.tmp.md][templates-manifest-use-tmp-md]                                                                           |
| Template | [templates/multi/luahub.tmp-1.json][templates-multi-luahub-tmp-1-json]                                                                   |
| Template | [templates/single/luahub.tmp-1.json][templates-single-luahub-tmp-1-json]                                                                 |
| Example  | [examples/manifest-use.exm.md][examples-manifest-use-exm-md]                                                                             |
| Example  | [examples/multi/luahub.exm-1.json][examples-multi-luahub-exm-1-json]                                                                     |
| Example  | [examples/multi/projects/application/luahub.exm-1.json][examples-multi-projects-application-luahub-exm-1-json]                           |
| Example  | [examples/multi/projects/application/projects/api/luahub.exm-1.json][examples-multi-projects-application-projects-api-luahub-exm-1-json] |
| Example  | [examples/multi/projects/cli/luahub.exm-1.json][examples-multi-projects-cli-luahub-exm-1-json]                                           |
| Example  | [examples/single/luahub.exm-1.json][examples-single-luahub-exm-1-json]                                                                   |

Templates contain empty variable values that MUST be completed and unselected illustrative entries removed before operational use. The examples describe illustrative projects and do not claim that future SYSTEM schema resources have already been published.

#### Manifest Fields

| Field         | Type     | Required    | Description                                                                 |
| ------------- | -------- | ----------- | --------------------------------------------------------------------------- |
| id            | string   | Yes         | Persistent lowercase 128-bit hexadecimal project identifier.                |
| type          | string   | Yes         | Single or multi organization type.                                          |
| schema        | integer  | Yes         | Manifest schema number; 1 for this contract.                                |
| name          | string   | Yes         | Project display name.                                                       |
| description   | string   | Yes         | Concise project purpose.                                                    |
| source        | string   | Single only | Implementation directory relative to workspace root.                        |
| projects      | string[] | Multi only  | Direct child manifest paths relative to this manifest directory.            |
| rules         | object   | Yes         | Project-local rule bindings.                                                |
| documentation | object   | Yes         | Documentation language settings and optional managed product documentation. |
| documents     | object   | Yes         | Document catalog.                                                           |

#### rules

| Field        | Type     | Required              | Description                                                      |
| ------------ | -------- | --------------------- | ---------------------------------------------------------------- |
| system       | object   | Yes                   | Required and selected optional system rules at project scope.    |
| architecture | string   | Optional, single only | Selected applicable architecture key.                            |
| standards    | string[] | Single only           | Selected local standard rule keys; empty when none are selected. |

#### Rule Bindings

The following shape is shared by rules.system, document rules and public documentation rules. Project-level system bindings are restricted to system keys and MUST include `system.project` in required.

| Field    | Type     | Required | Description                     |
| -------- | -------- | -------- | ------------------------------- |
| required | string[] | Yes      | Applicable mandatory rule keys. |
| optional | string[] | Yes      | Selected optional rule keys.    |

#### documentation

| Field    | Type   | Required                | Description                                     |
| -------- | ------ | ----------------------- | ----------------------------------------------- |
| language | string | Root; optional on child | Language of internal agent documentation.       |
| product  | object | Optional, single only   | Configuration for managed public documentation. |

#### documentation.product

| Field        | Type     | Required | Description                                                             |
| ------------ | -------- | -------- | ----------------------------------------------------------------------- |
| path         | string   | Yes      | Source-relative docs directory.                                         |
| language     | string   | Yes      | Original documentation language.                                        |
| translations | string[] | Yes      | Additional translation languages, empty if none.                        |
| registry     | string   | Yes      | Manifest-relative _registry/DOCS.json.                                  |
| rules        | object   | Yes      | Required and selected optional rule bindings for product documentation. |

#### documents

| Field       | Type     | Required | Description               |
| ----------- | -------- | -------- | ------------------------- |
| files       | object[] | Yes      | Direct document entries.  |
| directories | object[] | Yes      | Direct directory entries. |

#### Document Entry

| Field       | Type   | Required        | Description                                             |
| ----------- | ------ | --------------- | ------------------------------------------------------- |
| name        | string | Yes             | Readable display name.                                  |
| description | string | Yes             | Document purpose.                                       |
| path        | string | Yes             | File name relative to the containing catalog directory. |
| rules       | object | Yes             | Required and selected optional rule bindings.           |
| permission  | string | Yes             | automatic, approval or readonly.                        |
| schema      | object | When applicable | Reference to the applicable JSON Schema resource.       |

#### Directory Entry

| Field       | Type     | Required | Description                                                  |
| ----------- | -------- | -------- | ------------------------------------------------------------ |
| name        | string   | Yes      | Readable display name.                                       |
| description | string   | Yes      | Directory purpose.                                           |
| path        | string   | Yes      | Directory name relative to the containing catalog directory. |
| files       | object[] | Yes      | Direct document entries.                                     |
| directories | object[] | Yes      | Direct child directory entries; same recursive contract.     |

#### Schema Reference

| Field | Type   | Required | Description                                                             |
| ----- | ------ | -------- | ----------------------------------------------------------------------- |
| rule  | string | Yes      | Key of the bound rule owning the schema.                                |
| path  | string | Yes      | Registered schema path relative to the resolved rule version directory. |

## Principles

- The workspace filesystem MUST remain the authoritative source of project configuration and implementation.
- Project manifests MUST contain metadata, navigation and configuration, not the contents of other documents or registries.
- Project organization MUST remain independent of programming languages, frameworks and build tools.
- Applicable architecture rules MUST govern implementation layout; this rule set MUST govern the surrounding LuaHub workspace.
- Each project MUST remain discoverable without a running Web UI.
- Project data MUST NOT depend on an external database for its authoritative representation.
- Metadata MUST be sufficient to resolve the project context deterministically.
- Optional subsystems MUST NOT be created solely to reproduce a maximal example tree.
- Requirements and documentation MUST follow KISS without omitting information needed for correctness.

## Project Model

### Single Projects

- A single project MUST own exactly one declared implementation directory.
- A single project MUST NOT contain child project nodes.
- A single project MUST declare source and rules.standards; the latter can be empty.
- A single project MUST NOT declare projects.
- Architecture MUST be selected when required and available for the actual implementation; a simple project with no applicable architecture MUST omit the architecture field.
- The selected architecture and standards MUST reflect the actual implementation rather than hypothetical technology choices.
- Internal application packages, modules and folders MUST NOT automatically become LuaHub child projects.

### Multi Projects

- A multi project MUST group direct single or multi child nodes.
- A multi project MUST NOT own implementation code or declare source.
- A multi project MUST maintain a projects array; an empty container is valid during initialization.
- A multi project MUST NOT declare project architecture or project-level technological standards.
- Shared product documentation within `agents/`, common tasks, review, marketing, legal documents, FAQ and releases MUST remain possible when applicable.
- Each child MUST have its own manifest.
- A child MUST NOT duplicate its parent metadata as a substitute for its own identity.
- Traversal MUST follow direct child references recursively without a prescribed depth limit.
- A project node MUST have at most one parent in an individual workspace tree.
- Cyclic links, duplicate project registrations and overlapping implementation ownership MUST be rejected.
- Conversion between single and multi MUST NOT be treated as an ordinary rename or automatic update in this contract.

## Project Structure

### Workspace Layout

The trees below describe locations, not complete mandatory file lists.

```text
workspace/
├── AGENTS.md
├── agents/
│   ├── luahub.json
│   ├── APP.md
│   ├── _spec/
│   │   ├── SPEC.md
│   │   └── index.json
│   ├── STRUCTURE.json
│   ├── FAQ.md
│   ├── RELEASE.md
│   ├── _rules/
│   ├── _tasks/
│   ├── _tests/
│   ├── _tools/
│   ├── _tmp/
│   ├── _views/
│   ├── _review/
│   ├── _marketing/
│   ├── _legal/
│   └── _registry/
│       ├── regist/
│       ├── LICENSES.json
│       ├── COOKIES.json
│       ├── DOCS.json
│       └── LEGAL.json
└── projects/
    └── project-name/
        └── ...
```

```text
workspace/
├── AGENTS.md
├── agents/
│   ├── luahub.json
│   ├── APP.md
│   ├── _rules/
│   ├── _tasks/
│   ├── _tools/
│   └── projects/
│       ├── core/
│       │   ├── AGENTS.md
│       │   ├── luahub.json
│       │   └── ...
│       └── application/
│           ├── AGENTS.md
│           ├── luahub.json
│           └── projects/
│               └── api/
│                   ├── AGENTS.md
│                   ├── luahub.json
│                   └── ...
└── projects/
    ├── core/
    └── application/
        └── api/
```

- The root `AGENTS.md` MUST be at the workspace root.
- The root manifest MUST be at agents/luahub.json.
- Each child manifest and its local `AGENTS.md` MUST be in the corresponding agents/projects/ branch.
- The physical source tree MUST reside under root `projects/`.
- For a nested single, source MUST mirror its registered logical branch after removing the intermediate metadata `projects/` directory names.
- A root single MUST declare a direct implementation directory under `projects/`.
- A multi grouping branch MUST NOT contain unregistered implementation owned by the grouping node.
- Implementation and metadata directories MUST NOT overlap.
- Project folder names MUST be portable lowercase Latin slug names with hyphens as separators.
- Authored source code MUST remain within the selected implementation architecture rather than within `agents/`.
- The entrypoint and manifest MUST be discovered from their fixed structural locations; the catalog MUST NOT duplicate their registration.
- Additional user documents and directories MUST remain possible when registered with appropriate rules and permissions.

### System Locations

| Location                | Responsibility                                            |
| ----------------------- | --------------------------------------------------------- |
| `AGENTS.md`               | Agent entrypoint; root or child as defined above.         |
| `luahub.json`             | Project manifest.                                         |
| `APP.md`                  | Implemented project functionality.                        |
| `_spec/`                 | Optional specification subsystem and its narrative and requirement records.                          |
| `STRUCTURE.json`          | Single implementation structure.                          |
| `FAQ.md`                  | Optional product questions and answers.                   |
| `RELEASE.md`              | Optional release information.                             |
| `_rules/`                 | Rule bindings and local resolution resources.             |
| `_tasks/`                 | Project tasks, sprints and associated reports.            |
| `_tests/`                 | Single test records and results.                          |
| `_tools/`                 | Workspace-wide agent tooling; one at root only.           |
| `_tmp/`                   | Single project temporary agent files.                     |
| `_views/`                 | Single project auxiliary views and demonstrations.        |
| `_review/`                | Optional review records and criteria.                     |
| `_marketing/`             | Optional marketing materials.                             |
| `_legal/`                 | Optional legal documents.                                 |
| `_registry/`              | Project registries, including optional custom registries. |
| _registry/regist/       | Single software entity registry.                          |
| `_registry/LICENSES.json` | Optional license registry.                                |
| `_registry/COOKIES.json`  | Optional single cookie registry.                          |
| `_registry/DOCS.json`     | Managed public documentation registry.                    |
| `_registry/LEGAL.json`    | Legal document registry when legal management is enabled. |

- System service directories MUST use the names above with the underscore prefix.
- The manifest MUST retain its fixed unprefixed filename luahub.json.
- Product source directories and the independent LuaHub Library MUST NOT be renamed according to agent metadata directory conventions.
- Public documentation MUST reside in the implementation `docs/` directory when managed.
- Project-owned source tests, commands and scripts MUST remain separate from agent metadata and workspace tools.

### Required and Optional Elements

| Element                                    | Single                                        | Multi                            |
| ------------------------------------------ | --------------------------------------------- | -------------------------------- |
| `AGENTS.md`, `luahub.json`, `APP.md`             | Required                                      | Required                         |
| `_rules/`, `_tasks/`                           | Required                                      | Required                         |
| `STRUCTURE.json`, `_tests/`, _registry/regist/ | Required                                      | Not applicable                   |
| `_tmp/`, `_views/`                             | Required                                      | Not applicable                   |
| `_tools/`                                    | Root only, required at root                   | Root only, required at root      |
| `_spec/`, `FAQ.md`, `RELEASE.md`                | Optional                                      | Optional                         |
| `_review/`, `_marketing/`, `_legal/`             | Optional                                      | Optional                         |
| `_registry/LICENSES.json`                    | Optional                                      | Optional                         |
| `_registry/COOKIES.json`                     | Optional                                      | Not applicable                   |
| `_registry/DOCS.json` and `docs/`              | Required when public documentation is managed | Not applicable                   |
| `_registry/LEGAL.json`                       | Required when `_legal/` is enabled              | Required when `_legal/` is enabled |

- Mandatory locations MUST exist in an initialized project according to its node type and position.
- An optional subsystem MUST be registered only when configured and present.
- `_registry/` MUST exist when a mandatory or selected registry requires it.
- A nested node MUST NOT create its own `_tools/`; access to shared root tools MUST respect actual authorization.
- Required index entry points for `_rules/`, `_tasks/`, `_tests/` and _registry/regist/ MUST be registered according to their respective subsystem contracts.
- This rule set MUST NOT freeze the internal data contracts or schemas of other SYSTEM subsystems.
- Further required rules and resources MUST be added through compatible contract updates as SYSTEM is completed; their current absence MUST NOT be represented as a successful validation against unpublished contracts.

## Project Identification

- Project IDs MUST be generated using a collision-resistant 128-bit random identifier.
- IDs MUST be stored as 32 lowercase hexadecimal characters without separators.
- The identifier MUST NOT depend on the name, path, source content or architecture.
- IDs MUST be unique throughout the workspace tree.
- Renaming, relocating, importing as the same entity and restoring a project MUST preserve its ID.
- Creating an independent copy MUST generate new IDs for all copied project nodes and update references within the copy.
- Import or restoration MUST NOT silently overwrite a different project with the same ID.
- Project display names MUST remain independent of folder slugs.
- A change to a display name MUST NOT implicitly rename folders or modify external package identities.
- Description MUST state project purpose concisely and MUST NOT duplicate the `APP.md` content.

## Manifest Maintenance

- `luahub.json` MUST comply with its declared schema number.
- Stored JSON MUST use UTF-8 without BOM, LF line endings, three-space indentation and the field order in the contract.
- Unknown fields, duplicate object keys and non-applicable fields MUST NOT be stored.
- Required arrays MUST be retained when empty and valid for the context.
- Whole values owned by a separate registry MUST NOT be duplicated in the manifest.
- Project name, description and documentation language MUST NOT be inferred from a source package manifest when they have been explicitly configured.
- The manifest MUST NOT store credentials, private keys or secret values.
- Only registered configuration changes or authorized maintenance MUST modify the manifest.
- Project state MUST be derived from its current manifest and actual referenced files rather than an independently maintained duplicate database.

## Document Catalog

- Documents MUST be registered with a display name, concise description, actual relative path, rule bindings and permission.
- A schema reference MUST be included when an applicable JSON Schema is available.
- The catalog MUST represent actual metadata files under the node's manifest directory; it MUST NOT register the source tree as documents.
- Fixed manifest and entrypoint discovery MUST follow the workspace contract rather than circular self-registration.
- A directory's path MUST identify exactly one relative segment.
- Direct files and directories MUST be unique by resolved path; their display names need not be unique.
- The catalog MUST NOT contain conflicting file and directory paths or duplicate registrations through aliases.
- Required system files and subsystem index entry points in scope MUST be registered.
- Dynamic records managed by a subsystem index MUST NOT be repeated individually in the project catalog.
- A subsystem MUST determine its dynamic record contracts, rule bindings and permissions without allowing them to bypass project-level protection.
- Temporary contents, generated view outputs, arbitrary source files and runtime artifacts MUST NOT be individually cataloged merely because they exist.
- User-supplied documents MUST use the same catalog contract and applicable format rules.
- Rule and schema bindings MUST refer to existing resolved resources when the corresponding subsystem has been installed.
- Unavailable required resources MUST be reported as unresolved; they MUST NOT be silently replaced or considered validated.

## Registries

- All project registries MUST be grouped under `_registry/`.
- Each registry MUST preserve a distinct responsibility and its own authoritative data contract.
- Registry indexes MUST support navigation to their owned records where the subsystem uses distributed files.
- Software entity registration MUST be maintained by the regist subsystem, not by the project manifest.
- License, cookie, documentation and legal data MUST remain in their corresponding registries when enabled.
- Legal management MUST register `_registry/LEGAL.json` for both single and multi.
- Managed public documentation MUST register the corresponding `DOCS.json` entry and its manifest link.
- The manifest MUST NOT duplicate registry contents, record identifiers, document versions or hashes.
- User registries MUST be registered under the same directory and document contract without changing the responsibility of existing system registries.

## Rule References

### Project Bindings

- Rule bindings MUST reference stable rule keys rather than physical `RULES.md` paths.
- System keys MUST NOT carry a local implementation suffix such as .luahub.
- Project-level system bindings MUST include `system.project` as required.
- The current schema MUST enforce the project rule; further mandatory system bindings MUST be resolved according to their applicable published contracts.
- A single project MUST maintain its own standard selections and applicable architecture selection.
- A multi project MUST contain only project-level system bindings, not architecture or technological standards.
- Rule registration, resolution, version selection, local copies and protection MUST be governed by `system.rules`.
- The project manifest MUST NOT repeat rule version metadata in each binding; the effective version MUST be obtained from the applicable rule configuration.
- Rule key availability MUST NOT depend on a particular absolute path or a running UI.

### Document Bindings

- Each registered document MUST distinguish required rule keys from selected optional rule keys.
- Required and optional keys MUST be unique within each list and disjoint across the two lists.
- Markdown documents MUST include `standard.markdown.luahub` and `standard.kiss.luahub` as required.
- JSON documents MUST include `standard.json.luahub` as required.
- System-governed files MUST include their applicable subsystem rule as required.
- `APP.md` MUST bind `system.app` as required.
- When specifications are enabled, `_spec/SPEC.md` and `_spec/index.json` MUST be registered within `_spec/` according to `system.spec`; the narrative MUST bind `system.spec`, `standard.markdown.luahub` and `standard.kiss.luahub`, and the index MUST bind `system.spec` and `standard.json.luahub` with its registered schema.
- Requirement records MUST be indexed by the specification subsystem rather than duplicated in the project catalog. A legacy standalone `SPEC.md` MUST be migrated only with authorization, preserving content and references.
- `STRUCTURE.json` MUST bind `system.structure` when registered.
- An applicable JSON Schema MUST identify a registered resource belonging to a rule bound to that document.
- Applicable rules MUST be obeyed while selected, regardless of optional or required status.
- A required binding MUST NOT be removed or reclassified as optional while applicable.
- A missing mandatory rule MUST be reported even if it is absent from both binding lists.

### Protection and Scope

- Required and protected status MUST remain independent.
- Required describes whether a binding can be detached; protected describes whether a rule resource can be modified or removed.
- Mandatory rules MUST NOT be disabled or overridden by custom rules.
- A system rule MUST NOT be substituted with a user-defined implementation using an equivalent name.
- Rules MUST apply only within their actual context, including their declared file applicability.
- Conflicts and unavailable required rule resources MUST be diagnosed through the rule resolution contract, not hidden by changing project metadata.
- Optional selected rules MUST NOT be treated as discretionary instructions to the agent.

## Agent Permissions

| Permission | Meaning                                                          |
| ---------- | ---------------------------------------------------------------- |
| automatic  | Updates within the already authorized task and applicable rules. |
| approval   | Separate user approval before the document write.                |
| readonly   | Read access without agent write access.                          |

- Every registered document MUST declare one allowed permission.
- Permissions MUST constrain the agent's operations in addition to the overall workflow.
- automatic MUST NOT authorize unscheduled tasks, unrelated files, publication or command execution outside the authorized operation.
- approval MUST require authorization before the affected write even if a broader task has been authorized.
- readonly MUST prohibit agent writes, including indirect writes through generators or scripts.
- A permission MUST NOT override mandatory rule protection or other security restrictions.
- Permission changes MUST themselves be authorized.
- Agent permissions for dynamically indexed records MUST be determined from the owning subsystem contract without bypassing restrictions.

## Documentation Settings

- Internal documentation MUST follow concise, KISS documentation requirements.
- The manifest MUST NOT store a documentation mode field; concise documentation is the fixed policy.
- The root manifest MUST specify its internal language.
- A child with an explicit internal language MUST use that language; a child without it MUST resolve the nearest ancestor's internal language.
- Language tags MUST use the contract's portable language-tag syntax and identify the intended languages.
- The language of published rule documents and technical identifiers MUST NOT be changed by documentation language settings.
- A single project with managed public documentation MUST declare documentation.product.
- A single without managed public documentation MUST omit documentation.product.
- Multi MUST NOT declare documentation.product under this contract; its own agent documentation and optional product lifecycle documents remain supported.
- Public documentation MUST use `docs/` and its language subdirectories within the implementation root.
- Product documentation MUST declare its original language, translation array, registered `DOCS.json` reference and rule bindings.
- Translation languages MUST be unique without case ambiguity and MUST NOT duplicate the original language.
- Public documentation MUST bind `standard.kiss.luahub`, `standard.markdown.luahub` and `standard.documentation.luahub` as required.
- When translations are configured, `standard.translation.luahub` MUST be required for applicable translation work.
- `DOCS.json` MUST own document versions, hashes, translation correspondence and synchronization metadata.
- Project metadata MUST NOT claim that translations are current merely because their language is configured.

## Local Configuration

- Project rule selections MUST NOT be inherited from parent nodes.
- Architecture, standard, optional system and custom rule bindings MUST be selected locally in the applicable project or document context.
- A parent multi MUST NOT impose its technological standards on a child.
- Different projects MUST be able to select different rules independently.
- Mandatory workspace and subsystem rules MUST apply by their own authority rather than by copying a parent's rule array.
- Sharing a physical rule resource MUST NOT be interpreted as inheriting the selector or binding.
- Project identity, source, registries, tasks, document catalogs and product documentation settings MUST remain local.
- The only inherited setting defined in this contract is the internal documentation language when omitted, as described in [Documentation Settings][documentation-settings].
- Parent and child relationship metadata MUST NOT create implicit write authorization.

## Relative Paths

| Field                                                | Anchor                                                                |
| ---------------------------------------------------- | --------------------------------------------------------------------- |
| source                                               | Workspace root.                                                       |
| projects[]                                           | Directory of the current manifest.                                    |
| documentation.product.path                           | Implementation directory.                                             |
| documentation.product.registry                       | Directory of the current manifest.                                    |
| documents.files[].path, documents.directories[].path | Containing catalog directory; catalog root is the manifest directory. |
| schema.path                                          | Directory of the effective rule version.                              |

- Manifest paths MUST use forward slashes and relative, nonempty portable names.
- Manifest paths MUST NOT use absolute locations, drive letters, backslashes, dot segments, parent traversal, Windows device names, trailing dots or trailing spaces.
- Stored manifest paths MUST NOT contain a leading ./; Library metadata paths follow their separate META contract.
- Catalog entries MUST contain one path segment rather than duplicate their ancestors.
- Child references MUST identify direct `projects/`<slug>/luahub.json paths.
- Source paths MUST identify the corresponding implementation directory beneath workspace `projects/`.
- Physical path resolution MUST check containment after resolving symbolic links and aliases.
- Paths MUST NOT identify the same target ambiguously because of case differences or platform-specific normalization.
- A move MUST update affected references using their specified anchors.
- Registry links and schema links MUST be verified against the associated contextual resource rather than resolved from the process working directory.

## Versioning

- The manifest schema number MUST identify the data contract used by this file.
- The rule set version, manifest schema number, Library version, LuaHub software version and product version MUST remain distinct.
- A rule revision MUST NOT cause a project identity change.
- A schema number MUST NOT be incremented merely because a rule text is clarified without changing its schema.
- Incompatible manifest contract changes MUST use an appropriate new schema revision and an authorized migration.
- Product and document versions MUST remain in the corresponding authoritative product metadata or registry rather than being duplicated in the passport.
- An unsupported schema number MUST produce an explicit diagnostic rather than automatic reinterpretation under the current version.
- Existing projects MUST NOT be silently migrated when a newer rule or schema is available.

## Project Lifecycle

### Creation and Registration

- Creation MUST establish the chosen node type, identity, display metadata, implementation or child links, rule selection and documentation settings.
- Creation MUST initialize the required metadata and directories for that context.
- A new child MUST be created only under a multi parent.
- Parent registration and child creation MUST preserve an internally consistent tree.
- An existing path or ID collision MUST NOT overwrite existing data.
- Optional subsystems MUST be created only when selected.
- An initialized project MUST NOT be reported as complete while required structural resources or rule bindings remain unresolved.

### Rename and Move

- Rename and move operations MUST preserve the project identity.
- Physical moves MUST preserve the mirrored source and metadata structure.
- Affected child links, catalog paths and implementation paths MUST be updated.
- Internal and external references MUST be evaluated before an authorized move.
- A project MUST NOT be moved into itself or any descendant.
- A single node MUST NOT become a parent through a move.
- Existing source and user changes MUST NOT be overwritten by moving metadata.

### Copy, Import and Export

- The operation MUST distinguish importing the same identity from creating an independent copy.
- An independent copy MUST create new node identities and update internal project references.
- Import, copy and export MUST preserve necessary source, manifests, registered resources and applicable rule resolution data.
- External references, unavailable resources and omitted nonessential generated contents MUST be reported.
- Secret handling and inclusion of history MUST follow explicit project and security requirements.
- No original project MUST be removed as an implicit consequence of copying or exporting.

### Removal and Migration

- Destructive operations MUST require explicit authorization and show affected nodes and references.
- Removing registration MUST be distinguished from deleting physical source or metadata.
- A node with registered children MUST NOT be deleted silently.
- Migration of an existing project MUST preserve source, relevant Git history and necessary user data.
- A migration plan MUST identify paths, schema changes, expected resource initialization and unresolved references before changes.
- Incompatible migrations MUST preserve recovery data and MUST NOT be applied automatically.
- Migration and metadata validation MUST NOT execute product code or deploy a product without separate authorization.

## Data Integrity

- Core MUST validate JSON Schema and separately verify semantic, physical and cross-file invariants.
- Schema validation alone MUST NOT be claimed as proof of workspace validity.
- Metadata changes MUST use safe replacement and conflict detection appropriate to the actual filesystem.
- Multi-file changes MUST preserve recoverability and MUST NOT report success before required references and files are consistent.
- Concurrent changes MUST be detected rather than overwritten silently.
- Rebuildable indexes and derived views MUST NOT replace authoritative records.
- Missing files, conflicting IDs, unresolved rules, malformed paths and incompatible schemas MUST be reported with the affected project and resource.
- Validation MUST NOT modify authoritative data as an implicit repair.
- This rule set MUST NOT define a Core implementation, CLI command syntax or data contracts belonging to other SYSTEM rules.

## Procedures

### Initialize a Project

Prerequisites: authorized creation, selected workspace location, node type and configured project requirements.

1. Establish identity, name, description and the type-specific source or child references.
2. Select local rule bindings and internal documentation language.
3. Create the required manifest, entrypoint, directories and selected subsystem resources.
4. Register the actual document paths and applicable rule and permission bindings.
5. Validate the schema and the physical tree; report unresolved resources.

Result: an initialized project with a consistent manifest or an explicit failure describing incomplete resources.

### Add a Child Project

Prerequisites: an existing multi parent and authorization to add the child.

1. Determine the child slug and corresponding metadata and implementation locations.
2. Initialize the child using its own selected rule bindings.
3. Add its direct manifest path to the parent projects array.
4. Verify unique identity, mirrored layout and parent reference consistency.

Result: a newly registered independent child node.

### Register a Document

Prerequisites: an authorized document and identifiable owning project or subsystem.

1. Locate the file or subsystem index using its catalog-relative path.
2. Establish display name, purpose, applicable required and optional rules and permission.
3. Add a schema reference when applicable.
4. Validate the catalog entry and confirm that the resource resolves.

Result: a discoverable document without duplicating its content.

### Prepare a Migration

Prerequisites: identified old project or manifest schema and a defined target contract.

1. Inspect source, metadata, current rules and existing references without unauthorized modification.
2. Specify planned directory changes, preserved IDs, migrated fields and necessary resources.
3. Identify destructive consequences, conflicts, backup requirements and unresolved contracts.
4. Obtain authorization before applying the migration.
5. Validate resulting schema, paths, references and recovery status.

Result: a verified migrated project or a report of unresolved issues without silent data loss.

## Validation Criteria

| Requirement                                      | Verification condition                                                                   |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| [JSON Contracts][json-contracts]                 | Manifest, nested fields and references satisfy the registered schema.                    |
| [Principles][principles]                         | Authoritative project metadata and content remain distinct and filesystem-based.         |
| [Project Model][project-model]                   | Node types, ownership, direct child links and traversal are valid.                       |
| [Project Structure][project-structure]           | Required locations, mirrored source tree and optional subsystem boundaries are correct.  |
| [Project Identification][project-identification] | IDs are unique, persistent and correctly assigned for the operation.                     |
| [Manifest Maintenance][manifest-maintenance]     | Field order, encoding, applicability and metadata integrity match the contract.          |
| [Document Catalog][document-catalog]             | Document paths, catalog structure and subsystem index registration are consistent.       |
| [Registries][registries]                         | Registry placement, links and responsibilities match selected subsystems.                |
| [Rule References][rule-references]               | Required and optional bindings are valid, disjoint and resolved in the correct context.  |
| [Agent Permissions][agent-permissions]           | Every registered document has valid permissions and authorized modifications.            |
| [Documentation Settings][documentation-settings] | Language selection, documentation links and applicable rule requirements are coherent.   |
| [Local Configuration][local-configuration]       | Project rules are local and mandatory policies apply without implicit inheritance.       |
| [Relative Paths][relative-paths]                 | Paths resolve within their declared anchors without ambiguity or escape.                 |
| [Versioning][versioning]                         | Schema and other version responsibilities remain distinct and compatible.                |
| [Project Lifecycle][project-lifecycle]           | Operations preserve identity, links, source data and authorization boundaries.           |
| [Data Integrity][data-integrity]                 | Schema and semantic checks are distinguished; unresolved issues are accurately reported. |

<!-- LINKS -->

[schemas-luahub-schema-1-json]: ./schemas/luahub.schema-1.json
[templates-manifest-use-tmp-md]: ./templates/manifest-use.tmp.md
[templates-multi-luahub-tmp-1-json]: ./templates/multi/luahub.tmp-1.json
[templates-single-luahub-tmp-1-json]: ./templates/single/luahub.tmp-1.json
[examples-manifest-use-exm-md]: ./examples/manifest-use.exm.md
[examples-multi-luahub-exm-1-json]: ./examples/multi/luahub.exm-1.json
[examples-multi-projects-application-luahub-exm-1-json]: ./examples/multi/projects/application/luahub.exm-1.json
[examples-multi-projects-application-projects-api-luahub-exm-1-json]: ./examples/multi/projects/application/projects/api/luahub.exm-1.json
[examples-multi-projects-cli-luahub-exm-1-json]: ./examples/multi/projects/cli/luahub.exm-1.json
[examples-single-luahub-exm-1-json]: ./examples/single/luahub.exm-1.json
[terminology]: #terminology
[json-contracts]: #json-contracts
[luahubjson]: #luahubjson
[manifest-fields]: #manifest-fields
[rules]: #rules
[rule-bindings]: #rule-bindings
[documentation]: #documentation
[documentationproduct]: #documentationproduct
[documents]: #documents
[document-entry]: #document-entry
[directory-entry]: #directory-entry
[schema-reference]: #schema-reference
[principles]: #principles
[project-model]: #project-model
[single-projects]: #single-projects
[multi-projects]: #multi-projects
[project-structure]: #project-structure
[workspace-layout]: #workspace-layout
[system-locations]: #system-locations
[required-and-optional-elements]: #required-and-optional-elements
[project-identification]: #project-identification
[manifest-maintenance]: #manifest-maintenance
[document-catalog]: #document-catalog
[registries]: #registries
[rule-references]: #rule-references
[project-bindings]: #project-bindings
[document-bindings]: #document-bindings
[protection-and-scope]: #protection-and-scope
[agent-permissions]: #agent-permissions
[documentation-settings]: #documentation-settings
[local-configuration]: #local-configuration
[relative-paths]: #relative-paths
[versioning]: #versioning
[project-lifecycle]: #project-lifecycle
[creation-and-registration]: #creation-and-registration
[rename-and-move]: #rename-and-move
[copy-import-and-export]: #copy-import-and-export
[removal-and-migration]: #removal-and-migration
[data-integrity]: #data-integrity
[procedures]: #procedures
[initialize-a-project]: #initialize-a-project
[add-a-child-project]: #add-a-child-project
[register-a-document]: #register-a-document
[prepare-a-migration]: #prepare-a-migration
[validation-criteria]: #validation-criteria
