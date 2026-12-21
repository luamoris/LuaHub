---
version: "1.0.0"
language: en
---

# LuaHub Project Structure

## Contents

- [Terminology][terminology]
- [JSON Contract][json-contract]
   - [Root Object][root-object]
   - [Entry Object][entry-object]
- [Principles][principles]
- [Placement and Scope][placement-and-scope]
- [Entry Types and Ordering][entry-types-and-ordering]
- [Exclusions][exclusions]
   - [Pattern Syntax][pattern-syntax]
   - [Scope Configuration][scope-configuration]
- [Path Resolution and Safety][path-resolution-and-safety]
- [Annotations and Information Boundaries][annotations-and-information-boundaries]
- [Registration and Lifecycle][registration-and-lifecycle]
   - [Manifest and Permissions][manifest-and-permissions]
   - [Initialization][initialization]
   - [Synchronization][synchronization]
- [Validation][validation]
- [Template and Example Resources][template-and-example-resources]
- [Procedures][procedures]
   - [Initialize or Synchronize the Tree][initialize-or-synchronize-the-tree]
   - [Validate a Tree][validate-a-tree]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                | Definition                                                                                                             |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Implementation Root | Physical source directory identified by the owning single project's source field.                                      |
| Structure Tree      | Recursive representation of included physical filesystem entries.                                                      |
| Entry               | One directory, file or symbolic link represented by its actual name and type.                                          |
| Annotation          | Meaningful human-maintained description of an entry's responsibility.                                                  |
| Exclusion           | Root-relative path pattern that removes matching entries from the represented tree.                                    |
| Synchronization     | Reconciliation of the represented physical entries with an observed implementation tree, preserving valid annotations. |

## JSON Contract

File: STRUCTURE.json.

| Resource | File                                                               |
| -------- | ------------------------------------------------------------------ |
| Schema   | [schemas/structure.schema-1.json][schemas-structure-schema-1-json] |
| Template | [templates/structure.tmp-1.json][templates-structure-tmp-1-json]   |
| Example  | [examples/structure.exm-1.json][examples-structure-json]                 |

### Root Object

| Field   | Type             | Required | Description                                    |
| ------- | ---------------- | -------- | ---------------------------------------------- |
| `type` | string           | Yes      | Fixed value structure.                         |
| `schema` | integer          | Yes      | Schema revision; 1 for this contract.          |
| `exclude` | array of strings | Yes      | Root-relative exclusion patterns.              |
| `items` | array of objects | Yes      | Direct entries inside the implementation root. |

- Unknown root properties MUST be rejected.
- `exclude` and `items` MUST be retained as arrays even when empty.
- A known empty implementation root MUST have an empty `items` array.
- The absence of readable source data MUST NOT be represented as a confirmed empty implementation.

### Entry Object

| Field       | Type             | Required       | Description                                            |
| ----------- | ---------------- | -------------- | ------------------------------------------------------ |
| `name` | string           | Yes            | Actual filename or directory name as one path segment. |
| `type` | string           | Yes            | directory, file or symlink.                            |
| `description` | string           | No             | Meaningful annotation of the entry's purpose.          |
| `items` | array of objects | Directory only | Direct included children.                              |

- Entries MUST recursively follow the same contract.
- A directory MUST contain `items`, including an empty array when it has no included descendants.
- Files and symbolic links MUST NOT contain `items` or represent other entries as children.
- Unknown entry properties MUST be rejected.
- A present `description` MUST contain meaningful nonblank text.
- The `name` MUST preserve the actual filename spelling and case. It MUST NOT be a display label, absolute path or multi-segment path.
- Names containing separators, control characters, colon, or the traversal segments dot and dot-dot MUST be rejected as unsupported by this portable contract.
- Valid bracketed names, leading dots and meaningful spaces MUST remain representable.
- Unsupported actual filesystem names or entry types MUST be reported without inventing substitutes or silently deleting them.

## Principles

- `STRUCTURE.json` MUST describe the actual implementation tree and the responsibility of its significant entries.
- Physical structure MUST be distinguished from intended architecture, functional behavior and software entity relationships.
- The implementation filesystem MUST remain authoritative for physical existence, names and types.
- `STRUCTURE.json` MUST remain authoritative for its maintained annotations and exclusion configuration.
- The representation MUST be complete within its defined included scope and MUST NOT claim coverage of excluded entries.
- Paths, sizes, file counts and other reproducibly derived properties MUST NOT be independently duplicated in the document.
- The tree MUST follow the least complex representation necessary for accurate navigation and annotations.
- Architecture and technology requirements MUST be resolved through their applicable selected rule sets rather than repeated in this document.

## Placement and Scope

```text
workspace/
├── AGENTS.md
├── agents/
│   ├── luahub.json
│   └── STRUCTURE.json
└── projects/
    └── application/
        ├── src/
        └── tests/
```

- A single project MUST maintain one `STRUCTURE.json` beside its own luahub.json.
- The root of items MUST correspond to the contents of the physical implementation root, not the workspace root or the `agents/` metadata tree.
- The implementation root MUST be obtained from the owning manifest under `system.project`. Its physical path MUST NOT be duplicated in STRUCTURE.json.
- Nested single projects MUST use the same structure contract with their own source root.
- A multi node MUST NOT maintain a duplicate `STRUCTURE.json` for its descendants or claim a source tree of its own.
- An aggregate multi-project tree MUST be derived from registered child nodes and their implementation trees.
- The document MUST represent all included physical entries, including root configuration files, relevant hidden files and empty included directories.
- Generated content or third-party files MUST be excluded through explicit project exclusion configuration when they are not useful to the represented scope.
- Required source or developer configuration files MUST NOT be silently omitted merely because their names resemble common generated directories.

## Entry Types and Ordering

| Type      | Meaning                                                              |
| --------- | -------------------------------------------------------------------- |
| `directory` | Physical directory that can contain direct entries.                  |
| `file` | Regular file, regardless of format or extension.                     |
| `symlink` | Symbolic link to a file or directory; represented without traversal. |

- Multimedia, fonts, source code, configuration and documents MUST use `file` as their physical type when they are regular files.
- Visual classifications and icons MUST be derived externally rather than stored as additional physical types.
- Symbolic links and equivalent directory redirects such as Windows junctions MUST be represented as `symlink` when their type can be identified reliably without following the target.
- Unknown special files or unrecognized reparse points MUST be reported as unsupported and MUST NOT be traversed.
- Symlink target paths MUST NOT be recorded; dangling or out-of-root links MUST NOT be followed or used to enumerate additional entries.
- Each `items` array MUST list directories first, then files and symlinks together.
- Within each group, names MUST be sorted ascending by Unicode code point, case-sensitive, without locale-specific sorting or normalization.
- Sibling entries MUST NOT resolve to the same actual filesystem name or alias.
- The same spelling in distinct directories MUST be permitted.
- Case-distinct siblings MUST be retained on a filesystem that supports them; collisions on a target filesystem MUST be reported rather than silently merged.

## Exclusions

### Pattern Syntax

- Exclusion patterns MUST be relative to the owning implementation root and use forward slashes.
- A pattern without wildcard tokens MUST match the exact relative path, not every entry sharing its basename.
- An asterisk MUST match zero or more characters within one path segment. A question mark MUST match one character within one segment.
- A double asterisk as an entire segment MUST match zero or more complete path segments.
- Embedded double asterisks, absolute paths, empty path segments, traversal segments, backslashes and control characters MUST be rejected.
- Pattern matching MUST use exact case and treat other supported characters, including square brackets, as literals.
- Braces, character classes, negation, escape sequences and shell expansion MUST NOT introduce additional wildcard syntax.
- Duplicate patterns MUST be rejected.
- Pattern order MUST NOT affect inclusion; an entry is excluded if any pattern matches its path or an ancestor directory path.
- A matched directory MUST be excluded together with all descendants and MUST NOT be traversed solely to discover excluded children.
- A matched symlink MUST be excluded without accessing its target.

### Scope Configuration

- Initial exclusions MUST reflect the actual project and selected architecture, not assume all projects use the same output folders.
- Unnecessary dependencies, build products, caches, temporary data and release artifacts MUST be represented by suitable exclusions when present.
- A broad exclusion MUST NOT hide relevant source content merely to reduce the size of the tree.
- Git ignore configuration MUST NOT be imported automatically as an authoritative structure exclusion list.
- Changing exclusions MUST be a deliberate configuration change; synchronization MUST NOT add new exclusions solely to hide inconsistencies.
- An unmatched exclusion MUST be permitted because output directories and temporary files might not exist at scan time.
- Exclusion application MUST affect representation only and MUST NOT remove physical files or directories.

## Path Resolution and Safety

- An entry path MUST be computed by joining its ancestor directory names and its own name with forward slashes.
- The computed relative path MUST be resolved against the verified implementation root.
- The resolved root MUST comply with the owning project's source and workspace boundary contract.
- Each observed entry MUST be inspected without following symbolic links or directory redirects.
- Traversal MUST NOT escape the implementation root, including through filesystem aliases, altered parent directories or concurrent link replacement.
- A symlink entry MUST remain a leaf even when its target is an existing directory inside the project.
- A path MUST NOT be interpreted as executable input, a shell command or an instruction to create, move or delete source files.
- A read-only structural scan MUST NOT execute source code, builds, scripts, tests or file contents.
- File contents MUST NOT be collected merely to enumerate a tree. Any separate content inspection MUST remain within the task's authorized scope.
- Access errors, unsupported files and unresolved root boundaries MUST be reported as incomplete inspection, not as evidence of absence.
- Absolute host paths, credential values and unnecessary personal data MUST NOT be stored in structure annotations.

## Annotations and Information Boundaries

- Descriptions MUST summarize the responsibility of significant directories, source files, configuration files and entrypoints when it is not already clear from their context.
- Homogeneous assets, translations or other similar resources MUST use a collective directory description where that avoids repetitive descriptions for each file.
- Annotations MUST remain concise and MUST follow the owning project's resolved internal documentation language.
- Exact filenames and technical identifiers MUST NOT be translated.
- A description MUST be grounded in known project responsibilities, not guessed from a file extension or basename alone.
- Unknown responsibilities MUST remain unannotated or be reported for review; generated filler MUST NOT be added to satisfy an annotation count.
- Annotations MUST NOT reproduce file contents, signatures, implementation algorithms, complete API contracts or the project's functional specification.

| Information                                    | Authoritative source          |
| ---------------------------------------------- | ----------------------------- |
| Source location and project identity           | `luahub.json`                   |
| Current product behavior                       | `APP.md`                        |
| Intended requirements and constraints          | _spec/ when enabled           |
| Included physical paths and entry purposes     | `STRUCTURE.json`                |
| Software entities, interfaces and dependencies | _registry/regist/             |
| File extensions, sizes, timestamps and counts  | Filesystem and computed views |
| Task and verification history                  | Their owning SYSTEM records   |

- Paths, IDs for filesystem entries, size, extension, timestamps, hashes, icons, line counts and Git status MUST NOT become redundant fields in the structure tree.
- Software entity identities and their relationships MUST remain in the software registry; one entity can span several files and one file can contain several entities.
- Derived views MUST NOT modify authoritative annotations or the tree as a side effect of reading.

## Registration and Lifecycle

### Manifest and Permissions

- The owning single `luahub.json` MUST register `STRUCTURE.json` with `system.structure` and `standard.json.luahub` as required rules.
- Its schema binding MUST resolve `schemas/structure.schema-1.json` from the selected `system.structure` rule version.
- Any additional applicable selected project or document rules MUST be applied according to `system.rules`.
- The document MUST respect its registered write permission and `system.workflow`.
- `automatic` permission MUST be limited to the authorized task; `approval` MUST require the applicable separate authorization before writing; `readonly` MUST prohibit writes including synchronization.
- The Library protection flag MUST NOT be confused with the project document permission.
- The subsystem MUST NOT modify source files in order to make their structure match the metadata.

### Initialization

- For an authorized initialization, the implementation root and exclusion policy MUST be established before observing the tree.
- The example and template resources MUST NOT be treated as observations of an actual project.
- The template MUST be completed from the real implementation root, actual exclusion policy and known annotations.
- Placeholder entries MUST NOT remain in an initialized document.
- When a source root is missing, inaccessible or not yet initialized, the operation MUST report the actual state rather than generate a misleading inventory.
- Existing useful annotations in a previous authorized structure document MUST be migrated or reconciled without unauthorized data loss.

### Synchronization

- Physical synchronization MUST discover additions, removals and changed physical types within the included scope.
- Existing correct annotations for unchanged entries MUST be preserved.
- A confirmed move or rename MUST transfer the applicable annotation to the new path.
- Name similarity, matching size or an inferred removal/addition pair alone MUST NOT be represented as proof of a move.
- Ambiguous moves MUST be presented as unresolved annotation associations; the tool MUST NOT silently attach old descriptions to unrelated entries.
- When a physical entry changes type or responsibility, its annotation MUST be reviewed and retained only when it remains valid.
- Changed file contents alone MUST NOT trigger a full tree rewrite.
- Removed or newly excluded annotations MUST be reconciled in accordance with authorization; potentially valuable or conflicting user annotations MUST NOT be silently discarded during repair.
- A complete scan MUST establish the scope of any removed entries before their tree entries are removed.
- An incomplete scan MUST NOT replace a known complete tree or infer deletions from unreadable branches.
- Synchronization MUST NOT silently alter `exclude`, overwrite concurrent edits or repeatedly reformat unchanged content.
- The future Core MUST perform coordinated scan, comparison, validation and authorized write operations with conflict detection and recoverable writes.
- Until Core exists, agents MUST perform the applicable consistency verification manually and report any incomplete checks.
- Validation and preview MUST remain read-only; a successful validation MUST NOT imply authorization to repair the document.

## Validation

- JSON validation MUST verify the registered schema revision, entry structure, allowed fields and presence of directory items.
- Semantic validation MUST verify sibling uniqueness, deterministic ordering, normalized path segments and exclusion syntax.
- Filesystem validation MUST establish the actual implementation root and verify names, types and included entry completeness against a successful safe scan.
- Excluded entries MUST NOT appear in the represented tree.
- Unsupported or inaccessible paths, missing source roots and incomplete scans MUST be reported distinctly.
- Annotation review MUST check meaningful purpose and absence of redundant or stale claims.
- The validator MUST distinguish schema validity from actual filesystem correspondence and annotation accuracy.
- Validation MUST NOT invoke builds, scripts or tests merely to inspect the structure.
- Errors MUST be reported without automatically repairing metadata, deleting source files or changing exclusions.

## Template and Example Resources

- The schema and incomplete template MUST follow Library resource naming.
- The complete example MUST use the META resource filename `structure.exm-1.json` in the Library. Adoption MUST rename the file to `STRUCTURE.json` without changing its represented entry names.
- The universal example illustrates all supported entry types, recursive directories, exclusions and annotations without depending on an implementation technology or architecture. It is an illustrative inventory, not an assertion about an existing source directory.
- The example MUST be schema-valid and internally consistent. Its physical correspondence can be verified only against an instantiated corresponding fixture.
- Schema, template and example filenames MUST follow META naming and share the structure base name and schema number.
- The incomplete template illustrates directory, file and symlink entries. Its blank variable values MUST be filled or removed before use.

## Procedures

### Initialize or Synchronize the Tree

Prerequisites: verified single project, accessible implementation root, applicable rules, authorized write when saving, and actual exclusion configuration.

1. Read the current structure, if present, and verify the source boundary and exclusion policy.
2. Enumerate the included physical entries without following symbolic links.
3. Build the recursive tree with exact names, types and deterministic ordering.
4. Reconcile existing annotations and review additions, removals and confirmed moves.
5. Validate the candidate tree and report incomplete observations or conflicts.
6. Write only an authorized complete candidate and report any outstanding annotation work.

Result: a current annotated implementation tree or an explicit unresolved synchronization report.

### Validate a Tree

Prerequisites: readable document, resolved schema and implementation root.

1. Validate the JSON contract and recursive entries.
2. Check exclusion semantics, sibling identity and ordering.
3. Compare against a safe complete scan when filesystem evidence is available.
4. Review relevant annotations and report results separately from implementation checks.

Result: structural, semantic and filesystem findings with unavailable checks identified.

## Validation Criteria

| Requirement                                                                      | Verification condition                                                                              |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [Principles][principles]                                                         | Physical structure and semantic annotations remain distinct from other authoritative records.       |
| [Placement and Scope][placement-and-scope]                                       | Single node source scope and metadata location are correct; multi does not duplicate child trees.   |
| [JSON Contract][json-contract]                                                   | Root and recursive entries conform to the registered schema.                                        |
| [Entry Types and Ordering][entry-types-and-ordering]                             | Actual entry types, sibling uniqueness and deterministic order are preserved.                       |
| [Exclusions][exclusions]                                                         | Patterns are valid and excluded entries are absent without source modification.                     |
| [Path Resolution and Safety][path-resolution-and-safety]                         | Safe root-relative traversal preserves links as leaves and reports incomplete observations.         |
| [Annotations and Information Boundaries][annotations-and-information-boundaries] | Descriptions are meaningful and no derived or unrelated fields are duplicated.                      |
| [Registration and Lifecycle][registration-and-lifecycle]                         | Rule bindings, permissions and synchronization preserve actual state and user annotations.          |
| [Validation][validation]                                                         | Structural, filesystem and semantic findings are distinguished and unresolved evidence is reported. |
| [Template and Example Resources][template-and-example-resources]                 | Completed template and universal operational example validate against the contract.                 |

<!-- LINKS -->

[schemas-structure-schema-1-json]: ./schemas/structure.schema-1.json
[templates-structure-tmp-1-json]: ./templates/structure.tmp-1.json
[examples-structure-json]: ./examples/structure.exm-1.json
[terminology]: #terminology
[principles]: #principles
[placement-and-scope]: #placement-and-scope
[json-contract]: #json-contract
[root-object]: #root-object
[entry-object]: #entry-object
[entry-types-and-ordering]: #entry-types-and-ordering
[exclusions]: #exclusions
[pattern-syntax]: #pattern-syntax
[scope-configuration]: #scope-configuration
[path-resolution-and-safety]: #path-resolution-and-safety
[annotations-and-information-boundaries]: #annotations-and-information-boundaries
[registration-and-lifecycle]: #registration-and-lifecycle
[manifest-and-permissions]: #manifest-and-permissions
[initialization]: #initialization
[synchronization]: #synchronization
[validation]: #validation
[template-and-example-resources]: #template-and-example-resources
[procedures]: #procedures
[initialize-or-synchronize-the-tree]: #initialize-or-synchronize-the-tree
[validate-a-tree]: #validate-a-tree
[validation-criteria]: #validation-criteria
