---
version: "1.0.0"
language: en
---

# LuaHub Rules

## Contents

- [Terminology][terminology]
- [JSON Contracts][json-contracts]
   - [_rules/index.json][rulesindexjson]
      - [Index Fields][index-fields]
      - [Rule Entry][rule-entry]
      - [Origin][origin]
- [Principles][principles]
- [Global Library][global-library]
   - [Installation and Ownership][installation-and-ownership]
   - [Version Availability][version-availability]
- [Project Rule Storage][project-rule-storage]
   - [Local and Custom Package Locations][local-and-custom-package-locations]
- [Rule Identity and Namespaces][rule-identity-and-namespaces]
- [Bindings and Contexts][bindings-and-contexts]
   - [Project Bindings][project-bindings]
   - [Document and Product Documentation Bindings][document-and-product-documentation-bindings]
- [Applicability][applicability]
   - [Context and Path Anchors][context-and-path-anchors]
   - [Glob Matching][glob-matching]
- [Resolution][resolution]
   - [Resolving an Original Library Rule][resolving-an-original-library-rule]
   - [Resolving Local and Custom Rules][resolving-local-and-custom-rules]
   - [Retrieving Rule Resources][retrieving-rule-resources]
- [Required Rules and Protection][required-rules-and-protection]
   - [Required Bindings][required-bindings]
   - [Protected Resources][protected-resources]
   - [Conflict Handling][conflict-handling]
- [Local Rule Derivation][local-rule-derivation]
- [Custom Rules][custom-rules]
- [Versioning and Updates][versioning-and-updates]
   - [Version Pinning][version-pinning]
   - [Library Updates][library-updates]
   - [Removal and Retention][removal-and-retention]
- [Developer and Agent Access][developer-and-agent-access]
- [Data Integrity][data-integrity]
- [Procedures][procedures]
   - [Connect a Rule][connect-a-rule]
   - [Retrieve Applicable Rules][retrieve-applicable-rules]
   - [Create a Local Variation][create-a-local-variation]
   - [Update a Rule Selection][update-a-rule-selection]
   - [Detach a Rule][detach-a-rule]
- [Validation Criteria][validation-criteria]

## Terminology

| Term           | Definition                                                                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Global Library | The configured machine-level or user-level installation of LuaHub Library, shared by LuaHub interfaces and independent project workspaces. |
| Rule Index     | The `_rules/index.json` file of a project, mapping rule keys to exact resource versions.                                                     |
| Rule Binding   | An explicit or mandatory association between a rule and a project, document or operation.                                                  |
| Library Rule   | An original published rule from the global Library.                                                                                        |
| Local Rule     | A separately identified project-owned derivative of an eligible Library rule.                                                              |
| Custom Rule    | A project-owned independent rule.                                                                                                          |
| Origin         | The pinned original Library version from which a local rule is derived.                                                                    |
| Required       | A rule binding the user cannot detach while it is mandatory in its context.                                                                |
| Protected      | A resource modification restriction requiring applicable authorization; independent of required status.                                    |
| Resolution     | Finding and verifying the exact resources used by a rule binding.                                                                          |
| Applicability  | The contexts, paths and operations to which a bound rule applies.                                                                          |

## JSON Contracts

### _rules/index.json

Each project node MUST have its own rule index. The index MUST resolve all active rule keys used by its manifest and applicable mandatory contexts. It MUST NOT duplicate rule content or the manifest's binding configuration.

| Resource | File                                                                             |
| -------- | -------------------------------------------------------------------------------- |
| Schema   | [schemas/index.schema-1.json][schemas-index-schema-1-json]                       |
| Template | [templates/index-use.tmp.md][templates-index-use-tmp-md]                         |
| Template | [templates/index.tmp-1.json][templates-index-tmp-1-json]                         |
| Example  | [examples/index.exm-1.json][examples-index-exm-1-json]                           |
| Example  | [examples/library-only/index.exm-1.json][examples-library-only-index-exm-1-json] |
| Example  | [examples/local-and-custom.exm.md][examples-local-and-custom-exm-md]             |
| Example  | [examples/resolution.exm.md][examples-resolution-exm-md]                         |
| Example  | [examples/update.exm.md][examples-update-exm-md]                                 |

Templates use blank values for variable fields. Complete them and remove unused illustrative entries before operational validation. Example indices demonstrate the contract; illustrative identities and hashes do not establish that the referenced resources are installed.

#### Index Fields

| Field  | Type     | Required | Description                                            |
| ------ | -------- | -------- | ------------------------------------------------------ |
| schema | integer  | Yes      | Rule index schema number; 1.                           |
| rules  | object[] | Yes      | Version-pinned resolution entries, one per active key. |

#### Rule Entry

| Field   | Type   | Required              | Description                                                                        |
| ------- | ------ | --------------------- | ---------------------------------------------------------------------------------- |
| key     | string | Yes                   | Rule key used by project and document bindings.                                    |
| id      | string | Yes                   | Persistent lowercase 128-bit hexadecimal rule set ID.                              |
| version | string | Yes                   | Exact selected N.0.0 or N.0.0-beta rule version. |
| source  | string | Yes                   | library, local or custom.                                                          |
| path    | string | Local and custom only | Selected version directory relative to _rules/index.json.                          |
| hash    | string | Yes                   | Expected SHA-256 version content hash according to META.                           |
| origin  | object | Local only            | Pinned identity of the original Library rule version.                              |

#### Origin

| Field   | Type   | Required | Description                            |
| ------- | ------ | -------- | -------------------------------------- |
| key     | string | Yes      | Original standard or architecture key. |
| id      | string | Yes      | Original Library rule set ID.          |
| version | string | Yes      | Exact original N.0.0 or N.0.0-beta version.                |
| hash    | string | Yes      | Expected hash of the original version. |

| Source  | Key namespace                                | path                     | origin    |
| ------- | -------------------------------------------- | ------------------------ | --------- |
| library | meta.*, system.*, standard.*, architecture.* | Forbidden                | Forbidden |
| local   | local.*                                      | Required, under `_local/`  | Required  |
| custom  | custom.*                                     | Required, under `_custom/` | Forbidden |

- Stored metadata MUST use UTF-8 without BOM, LF line endings, three-space indentation and contract field order.
- Unknown fields, duplicate object keys and incorrect source-specific fields MUST be rejected.
- Rule keys MUST be unique inside one index, regardless of source.
- IDs MUST be consistent with actual rule set identities; distinct rule sets in the same resolution context MUST NOT share an ID.
- Version strings MUST identify exact versions, not ranges, latest aliases or unspecified versions.
- Selected and origin versions MUST use N.0.0-beta during development or N.0.0 after publication, where N is a positive integer, according to META.
- The index MUST NOT store absolute Library paths or require project-specific copies of the Library.
- The hash MUST represent the selected version's entire registered META content, not only RULES.md.
- Library metadata MUST remain the source of truth for rule names, author, resource paths, protection, applicability and available versions.
- The origin record MUST remain separate from META `rule.json` and `version.json`; their contracts MUST NOT acquire undeclared fields.

## Principles

- META MUST govern Library metadata, immutable publication, rule resource naming, identification, versioning and version hashing.
- `system.project` MUST govern project and document binding selections and the project hierarchy.
- This rule set MUST govern rule storage, resolution, use, modification, installation and removal constraints.
- Rule bindings MUST be resolved before evaluating whether the rule is applicable to the intended work.
- All active applicable rules MUST be followed regardless of whether the user is allowed to detach them.
- A project binding MUST NOT be inherited automatically from another project.
- Global rule availability MUST NOT imply automatic project selection.
- Rule resources MUST be accessible without running the Web UI.
- Missing or conflicting mandatory requirements MUST NOT be hidden by choosing a convenient alternative.
- Core MUST implement structural and semantic validation; this rule set MUST NOT prescribe its programming language or internal architecture.

## Global Library

### Installation and Ownership

```text
LuaHub data root/
├── config.json
└── library/
    ├── library.json
    ├── meta/
    ├── system/
    ├── standard/
    └── architecture/
```

- LuaHub MUST maintain a single configured global Library location for the relevant installation or user context.
- Core, CLI and the eventual Web UI MUST resolve the same configured Library.
- Installation data, including the Library, MUST remain independent of project workspaces and of replaceable application package files.
- Global Library discovery MUST use the installation's configuration and registered metadata, not hardcoded machine-specific paths in project manifests.
- The data root and installation mechanism MUST be portable across supported systems; platform-specific default directories MUST be determined by the installation contract.
- The original Library structure MUST follow META, including registered collection, category, rule and version metadata.
- Original Library packages MUST NOT be copied into every project or into a shared workspace-local Library directory.
- Rule use in one workspace MUST NOT mutate the global Library.
- A project export MUST retain exact rule references and required local/custom resources; it MUST NOT automatically include the entire global Library.

### Version Availability

- The global Library MUST preserve independently installed versions of a rule.
- Multiple workspaces and project nodes MUST be able to resolve the same original version from one installed location.
- Distinct projects MUST be able to select different versions of the same original rule.
- Discovery of a more recent version MUST NOT alter a project's pinned version.
- When all pinned resources are installed, rule resolution MUST be possible offline.
- When the configured Library or a required version is unavailable, the agent or tooling MUST report the exact missing resource and MUST NOT claim compliance.
- Installing a missing exact version MUST be distinguished from selecting a newer version.
- An optional but selected rule MUST NOT be silently skipped because its resource is unavailable.
- The installation MUST provide a discoverable resource location or equivalent local access instructions so that an agent can read available files without requiring CLI execution.
- Rule versions obtained from an unverified source MUST NOT be trusted solely because their internal checksums match.
- Network retrieval, installation and global mutation MUST follow the authorized installation and update policy.

## Project Rule Storage

```text
agents/
├── luahub.json
├── _rules/
│   ├── index.json
│   ├── _local/
│   └── _custom/
└── projects/
    └── service/
        ├── luahub.json
        └── _rules/
            ├── index.json
            ├── _local/
            └── _custom/
```

| Location          | Responsibility                                         |
| ----------------- | ------------------------------------------------------ |
| `_rules/index.json` | Independent rule resolution index for the owning node. |
| _rules/_local/    | Project-owned derivatives of eligible Library rules.   |
| _rules/_custom/   | Project-owned independent rule packages.               |

- Each project node MUST have its own `_rules/index.json`, including multi nodes.
- `_local/` and `_custom/` MUST be created only when the corresponding resources exist.
- A nested project MUST NOT require physical copies of its parent's local or custom rule resources.
- Local and custom resources MUST remain owned by their declaring project.
- Project-level resolution MUST NOT search a parent's rule index or resource directories as a fallback.
- The index MUST describe selected or mandatory rule resources, not every rule available in the global Library.
- An index entry alone MUST NOT activate an unbound optional rule.
- A local or custom package MUST use the META versioned rule structure, including registered schemas, templates and examples directories.
- Individual version resources MUST retain META relative path conventions.
- Actual project code and project documents MUST NOT be placed in rule package directories merely to make them accessible to the agent.

### Local and Custom Package Locations

```text
_rules/
├── index.json
├── _local/
│   └── typescript/
│       ├── rule.json
│       └── 1.0.0/
│           ├── version.json
│           ├── RULES.md
│           ├── schemas/
│           ├── templates/
│           └── examples/
└── _custom/
    └── components/
        ├── rule.json
        └── 1.0.0/
            ├── version.json
            ├── RULES.md
            ├── schemas/
            ├── templates/
            └── examples/
```

- Local and custom version paths MUST be relative to the owning index directory.
- Key segments after local. or custom. MUST map to matching slash-separated directories under `_local/` or `_custom/`.
- The terminal version directory MUST be N.0.0 for both N.0.0 and N.0.0-beta index versions, with the same positive MAJOR number; the directory MUST NOT contain the -beta suffix.
- Each package's parent `rule.json` MUST register the corresponding version.
- Local path resolution MUST NOT escape `_local/`; custom resolution MUST NOT escape `_custom/`.
- Absolute paths, traversal segments, device names, ambiguous filename normalization and symbolic-link escape MUST be rejected.
- Directory names and key segments MUST use portable lowercase names with hyphens as separators.
- Library rule entries MUST NOT contain a local path because their versions are discovered through the configured global Library metadata.

## Rule Identity and Namespaces

| Namespace      | Responsibility                                                                   |
| -------------- | -------------------------------------------------------------------------------- |
| meta.*         | Rules governing the Library itself; not a substitute for project-specific rules. |
| system.*       | LuaHub system contracts.                                                         |
| standard.*     | Reusable technology and general development standards.                           |
| architecture.* | Implementation architecture requirements.                                        |
| local.*        | Project-owned variations of eligible original standard or architecture sets.     |
| custom.*       | Independent project-owned rules.                                                 |

- Library rule keys MUST correspond to the registered Library hierarchy.
- System keys MUST NOT carry a local implementation suffix.
- Project-owned local and custom keys MUST NOT impersonate a Library namespace.
- A local derivative MUST have a distinct rule key and rule ID from its origin.
- A custom set MUST have an independent persistent identity.
- Each revision of the same set MUST preserve its ID and key in accordance with META.
- Independent copies MUST receive new identities and update their bindings.
- Identity MUST NOT be inferred from display names, folder names or version strings alone.
- The same key MUST resolve to one exact resource version within a given project's selected rule index.
- Ambiguous key or identity resolution MUST be reported as a validation error rather than resolved by file search order.

## Bindings and Contexts

### Project Bindings

- The project manifest MUST remain the authoritative source of project binding selections.
- Single projects MUST select applicable architecture and standards according to `system.project`.
- A multi project MUST NOT apply technological architecture or standards to child implementation by default.
- All projects MUST resolve the applicable mandatory system contracts independently of hierarchy.
- A project-level binding MUST cover only the owning project and applicable implementation or project-level operation.
- Child projects MUST NOT inherit a parent's architecture, standard, local, custom or optional system rule selections.
- A source rule shared physically through the Library MUST NOT be activated in another project solely because that resource is installed.
- Project-wide custom rules and rules limited to particular source paths MUST use the same binding and applicability model.
- Local substitutions MUST be selected in the same architectural or standard role as their origin, not applied as a second competing copy of the origin.

### Document and Product Documentation Bindings

- Registered document bindings MUST apply only to the actual registered document or authorized subsystem scope.
- Public documentation bindings MUST apply to the configured `docs/` surface and its applicable operations.
- Required and optional document bindings MUST retain the contract defined by `system.project`.
- The manifest MUST NOT repeat a project rule for every implementation file when its applicability masks already cover those files.
- A custom rule for an individual document MUST be attached to that document instead of being made project-wide unnecessarily.
- Subsystem indexes MUST resolve dynamically registered records through the owning project's rule index and the applicable subsystem contract.
- Required format rules, system contracts and mandatory context rules MUST NOT be omitted merely because they are not explicitly repeated on every dynamic record.
- Each selected rule key MUST have a resolvable index entry for the owning project.
- The same key used by different documents in one project MUST resolve to the same pinned version.
- Project-wide custom and local architecture/standard selections MUST use the extended `system.project` contract once available. The current initial project schema MUST NOT be bypassed with undeclared fields; until updated, local and custom keys can be used in document rule lists where accepted.
- The rule index MUST NOT act as an unofficial replacement for a missing passport binding field.

## Applicability

### Context and Path Anchors

| Binding Context                            | Matching Anchor                                                                 |
| ------------------------------------------ | ------------------------------------------------------------------------------- |
| Architecture and technology rule on source | Declared single implementation root.                                            |
| Project-level system contract              | Owning workspace or manifest location as defined by the particular system rule. |
| Registered document                        | Owning manifest directory.                                                      |
| Public documentation                       | Configured product documentation directory.                                     |
| Dynamic subsystem record                   | Explicit anchor defined by the owning subsystem contract.                       |

- Resolution MUST identify the affected project and binding context before matching rule paths.
- Include and exclude masks MUST be read from the resolved rule version metadata.
- File matching MUST use normalized portable relative paths with forward slashes.
- An empty include array MUST mean no additional file restriction within the binding's established scope.
- A nonempty include array MUST match at least one mask for file applicability.
- A matching exclude mask MUST exclude the file from that rule's file scope.
- File masks MUST NOT silently exempt a mandatory system contract or architecture-wide structural operation.
- A mandatory document rule that cannot match its intended context MUST be reported as a configuration conflict.
- A rule MUST NOT be applied to child projects merely because a path pattern could match their directories.
- A rule applicable to project structure or lifecycle MUST be evaluated for the relevant operation even when no individual file is involved.

### Glob Matching

- The common portable Glob contract MUST support literal path segments, * for zero or more characters within one segment, ? for one character within one segment, and ** as an entire segment for zero or more directory segments.
- A pattern MUST be relative to the applicable anchor, not the process working directory.
- File matching MUST be deterministic, case-sensitive against the canonical stored relative path and independent of shell expansion.
- Patterns MUST NOT use absolute paths, traversal, backslashes or implicit negation; exclusions belong in the exclude list.
- Additional pattern syntax MUST be defined and validated by the applicable supported matcher before use; unsupported or ambiguous patterns MUST be diagnosed.
- Directory-scoped patterns MUST express recursive contents explicitly.
- Example: **/*.ts selects TypeScript files below the source anchor, including files directly under that anchor.
- Example: src/components/** selects the descendants of the components directory; it MUST NOT activate a rule for a different owning project.

## Resolution

### Resolving an Original Library Rule

- The resolver MUST obtain the key, expected ID, exact version and expected hash from the owning project's index.
- The configured Library registry MUST be used to find the corresponding registered rule and version.
- The resolved `rule.json` MUST match the expected key and ID.
- The resolved `version.json` MUST match the exact expected version and registered resource layout.
- Both the declared version hash and recalculated META hash MUST match the index's expected hash.
- Missing, duplicated, mismatched and unregistered resources MUST be diagnosed.
- The resolver MUST NOT substitute another implementation, another version or an identically named custom rule.
- Relative references to schemas, templates and examples MUST be resolved from the selected version metadata.
- A successful lookup MUST NOT be represented as successful integrity verification before the hash and resource checks are complete.

### Resolving Local and Custom Rules

- The resolver MUST use the exact index-relative path and verify ownership, key, ID, version and hash.
- The corresponding `rule.json` and `version.json` MUST follow META.
- Local and custom resources MUST NOT be looked up through the global Library as fallback.
- A local entry MUST additionally resolve and verify its original Library identity, version and hash to establish provenance.
- Local provenance failure MUST be reported and MUST NOT be treated as verified derivation.
- A local derivative MUST NOT silently update its origin when a newer Library version is installed.
- A custom entry MUST NOT claim Library origin through undeclared origin metadata.
- Moving or transferring a project MUST preserve its local/custom packages and resolution links.

### Retrieving Rule Resources

- Core and CLI MUST be able to resolve rules by key in the selected project's context.
- The retrieval interface MUST distinguish rule text, metadata, schemas, templates and examples.
- A request for an applicable rule set MUST identify the actual resolved versions rather than only list their keys.
- Required resources MUST be retrieved before writing files governed by them.
- A schema lookup MUST verify that the resource belongs to the resolved version of the bound owning rule.
- A missing schema MUST NOT be replaced with a similarly named schema in an unrelated version.
- Resource paths MUST remain contained within the authorized version directories after physical resolution.
- CLI read-only lookup MUST NOT alter bindings, install versions or execute project code without the authorized operation.
- If CLI is unavailable, available files and registered version metadata MUST remain usable directly; unresolved requirements MUST be reported.

## Required Rules and Protection

### Required Bindings

- Required status MUST determine whether the user can detach a rule from its applicable context.
- A mandatory rule MUST remain connected for as long as its governing contract applies.
- Required status MUST be derived from authoritative Library metadata and applicable system contracts, not only from a mutable project array.
- Optional means detachable, not discretionary compliance.
- An optional rule MUST be fully followed while bound and applicable.
- Detaching one document binding MUST NOT remove a resource still used by another binding in that project.
- A missing mandatory binding MUST be diagnosed and MUST NOT be treated as optional merely because its index entry is missing.
- Removal of a mandatory subsystem MUST follow the authorized subsystem lifecycle before its associated requirement ceases to apply.

### Protected Resources

- Protected status MUST govern agent modification of the rule resource and its metadata, not the edit permission of every project file using the rule.
- An agent MUST seek explicit authorization before editing a protected resource where the resource's publication and ownership contract permits modification.
- Original globally published Library revisions MUST remain immutable, including protected SYSTEM editions.
- User permission MUST NOT be interpreted as permission to overwrite an immutable Library version.
- A protected project-owned rule MUST be edited only with the applicable user authorization and versioning requirements.
- Production document edit permissions MUST continue to follow the manifest's automatic, approval or readonly settings and relevant subsystem rules.
- Protected status MUST NOT be inferred from required status or vice versa.
- A change to protection flags MUST NOT be used to bypass already applicable protection.
- Global installation, publication and deletion operations MUST follow their separate explicit authorization requirements.

### Conflict Handling

- Mandatory system contracts and required document invariants MUST NOT be overridden by local or custom rules.
- All simultaneously applicable selected rules MUST be satisfied when compatible.
- Context specificity MUST determine applicability but MUST NOT silently authorize violation of another applicable requirement.
- A user-authorized local replacement of an eligible optional rule MUST be explicit in project bindings.
- A custom addition MUST NOT be treated as an implicit override of an incompatible mandatory or still-active standard.
- When rules conflict, the resolver or agent MUST identify the affected resource, rule keys, exact versions and contradictory requirements.
- An unresolved conflict MUST prevent the conflicting change from proceeding.
- Resolution MUST use authorized removal, compatible configuration or an eligible explicit local variation rather than alphabetical order, array order or last-read precedence.
- An agent MUST NOT rewrite a rule purely to make an otherwise nonconforming change pass.

## Local Rule Derivation

- Local derivation MUST be limited to original standard or architecture sets whose substitution is permitted in the applicable context.
- Mandatory system rules and META contracts MUST NOT be localized as replacements.
- A local derivative MUST be created through an explicitly authorized operation when modifying selected rule requirements.
- The original Library rule MUST remain unchanged.
- The local package MUST receive a distinct local key and ID.
- Its origin MUST preserve the original key, ID, exact version and verified hash.
- The derivative MUST retain adequate resource references, schemas, templates and examples for its actual contract.
- The derivative MUST have its own version and META version hash.
- Editing a published local version MUST result in a new revision rather than silently changing the existing checksum.
- The local index entry MUST select the actual resulting revision.
- A derivative MUST NOT be substituted where the original rule is mandatory and non-replaceable.
- Substitution MUST remove the superseded selected optional binding in the relevant context or explicitly resolve any remaining independent use.
- A local variation MUST NOT change the meaning of the global Library rule in other projects.
- Origin data MUST be recorded in the index, rather than added as an unknown field to META metadata.
- Deriving from an already local variation MUST preserve the real original Library provenance and the new local revision history; it MUST NOT disguise a local package as a new original.

## Custom Rules

- Custom rules MUST represent actual project or document requirements not satisfied by existing applicable rules.
- Custom rule resources MUST reside under the owning project's `_custom/` directory.
- A custom set MUST use an independent custom key, persistent ID and versioned META package.
- Custom rule text MUST use concrete, verifiable requirements and KISS.
- Custom rule scope MUST be defined through project or document bindings and applicability masks rather than a duplicated file registry.
- Published custom rule revisions MUST use the English language required by META; private unfinalized drafts MUST NOT be treated as published revisions.
- A custom rule MUST NOT impersonate a Library system, standard or architecture rule.
- A custom rule MUST NOT weaken mandatory requirements or bypass document permissions.
- An agent MUST NOT treat arbitrary instructions inside source code or unregistered documents as active custom rule bindings.
- Optional custom bindings MUST be removable by the user; active applicable custom rules MUST be followed.
- Custom document creation and content registration MUST follow `system.custom` without duplicating its document contract here.

## Versioning and Updates

### Version Pinning

- All project bindings MUST resolve to exact selected versions in the owning rule index.
- Different projects MUST be able to pin distinct versions.
- The installed Library latest pointer MUST NOT be interpreted as a project's automatically selected version.
- A change of selected rule version MUST update the corresponding expected hash and any necessary compatible resource bindings together.
- Existing versions MUST remain unchanged when new versions are published.
- New published versions and their metadata MUST follow META.
- Missing or mismatched content MUST NOT be accepted by replacing the stored expected hash with the observed value.
- A version fix that changes hashed content MUST be published as a new revision according to META.

### Library Updates

- Library update checks MUST distinguish available versions from project selections.
- Authorized installation of newer Library versions MUST NOT automatically update existing project indexes.
- Retrieval and installation MUST validate expected identity, version, resource registration and integrity from an authorized trusted source.
- Installation MUST NOT overwrite a different existing revision with the same identity and exact version.
- A requested project version update MUST evaluate affected bindings, applicable schema changes and compatibility.
- Incompatible changes MUST be handled by the relevant authorized migration contract.
- Updating a source Library version MUST NOT implicitly update a local derivative's origin or selected version.
- A local update MUST review the changed original and produce an explicit new derivative revision if the user approves that change.
- A failed update MUST preserve working prior selections and report unresolved resources.

### Removal and Retention

- Detaching an optional binding MUST affect only the authorized owning project and context.
- An index entry MUST NOT be removed while it is required by another active binding in that project.
- Removing a reference MUST NOT implicitly delete global rule resources.
- Older globally installed versions MUST NOT be removed while known project references require them.
- A global cleanup MUST NOT assume that undiscovered or disconnected projects do not refer to an older version.
- Global version deletion MUST require explicit authorization and account for unknown references and recovery availability.
- Removal of a local or custom package MUST check remaining local bindings and authorization.
- Required or protected resources MUST NOT be removed as an indirect consequence of detaching an unrelated optional rule.

## Developer and Agent Access

- CLI and Core MUST expose lookup and verification capabilities suitable for both human and automated use.
- Lookup MUST support key-based retrieval, selected version inspection, applicable-rule resolution and resource retrieval.
- Mutation operations MUST distinguish attaching, detaching, installing, updating, deriving and removing rule resources.
- Mutation operations MUST require the authorization appropriate to their effects.
- Machine-readable responses MUST report key, version, source, applicable context and errors when relevant.
- A dry-run or preview MUST NOT mutate the global Library, project manifest or rule index.
- A read-only validation MUST NOT execute project source, tests, builds or scripts.
- Detailed CLI command names and transport contracts MUST be defined by CLI implementation requirements, not frozen as part of this data schema.

## Data Integrity

- Rule index JSON MUST be validated against its registered schema before resolution.
- Cross-file verification MUST additionally validate key uniqueness, IDs, origin records, resource paths, version correspondence and hashes.
- All active manifest bindings MUST resolve within the project's own index or be diagnosed as incomplete.
- Standard and architecture origin substitutability MUST be checked against authoritative applicable mandatory/protected requirements.
- Local and custom paths MUST resolve to their own rule set's metadata and registered version.
- Rule resource validation MUST use the META canonical hash contract and MUST NOT normalize stored bytes silently.
- Integrity hashes MUST NOT be represented as authentication or proof of authorship.
- Repairs MUST NOT overwrite expected hashes, change required status or substitute versions without authorization.
- Rule index updates MUST prevent partial writes and preserve recoverability across changes to bindings and local resources.
- Conflicting concurrent changes MUST be detected before overwriting project metadata.
- Failure diagnostics MUST identify the affected project, rule key, version, source and reason when available.
- Validation MUST distinguish syntactic schema success from successfully resolved and verified resources.
- A project MUST NOT be reported as compliant when an applicable rule is unresolved or conflicting.

## Procedures

### Connect a Rule

Prerequisites: authorized project selection, known rule key and compatible exact version.

1. Determine its intended binding context and applicable requirement status.
2. Resolve and verify the corresponding global or project-owned resources.
3. Register the exact key, ID, version, source and hash; include local path and origin where applicable.
4. Update the authorized project or document binding.
5. Verify the resulting resolution and detect conflicts.

Result: a selected, verified rule binding or an explicit unresolved status.

### Retrieve Applicable Rules

Prerequisites: identified owning project and intended file or operation.

1. Determine applicable mandatory and explicit local bindings.
2. Resolve each key against the owning index.
3. Verify registered resources and actual version hashes.
4. Evaluate the applicable context and include/exclude masks.
5. Retrieve required rule text and resources; diagnose missing or conflicting requirements.

Result: a deterministic collection of applicable verified rules and any blockers.

### Create a Local Variation

Prerequisites: explicit approval and an eligible original standard or architecture rule.

1. Verify the original rule identity, version, hash and eligibility.
2. Create an independent local ID and key with its own META package.
3. Implement the authorized variation without altering the global original.
4. Establish its version hash and original provenance.
5. Register the local revision, update applicable bindings and check conflicts.

Result: a versioned local derivative with clear provenance and an authorized binding.

### Update a Rule Selection

Prerequisites: a verified target revision and authorization to update project selection.

1. Verify its identity, exact version, resource integrity and available schema contracts.
2. Inspect differences, applicable bindings and any required migration.
3. Obtain any additional authorization required by the effects.
4. Update the index and affected bindings consistently.
5. Validate the resulting resources and report unresolved compatibility requirements.

Result: a verified selected revision or a recoverable failure without silent fallback.

### Detach a Rule

Prerequisites: an identified optional binding and authorization.

1. Verify that the binding is not mandatory in the affected context.
2. Remove only the selected binding.
3. Check all remaining contexts in the owning project before removing its index entry.
4. Preserve shared Library resources and other projects' selections.
5. Verify the remaining required and optional bindings.

Result: a consistent project configuration without unnecessary global resource deletion.

## Validation Criteria

| Requirement                                                    | Verification condition                                                                |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| [JSON Contracts][json-contracts]                               | Index and source-specific metadata satisfy the schema and field contract.             |
| [Principles][principles]                                       | Rule ownership, availability, binding and independent project scope are established.  |
| [Global Library][global-library]                               | Shared installed resources resolve without workspace copies or implicit upgrades.     |
| [Project Rule Storage][project-rule-storage]                   | Local and custom resources, paths and indexes follow ownership boundaries.            |
| [Rule Identity and Namespaces][rule-identity-and-namespaces]   | Keys, IDs, origin and version identity are unambiguous.                               |
| [Bindings and Contexts][bindings-and-contexts]                 | Applicable local project and document bindings resolve without inheritance.           |
| [Applicability][applicability]                                 | Context, anchors and include/exclude matching preserve required scope.                |
| [Resolution][resolution]                                       | Exact resource identity, version, provenance and META version hash are verified.      |
| [Required Rules and Protection][required-rules-and-protection] | Mandatory selection, protected modification and conflict policies are respected.      |
| [Local Rule Derivation][local-rule-derivation]                 | Eligible origins remain intact while selected derivatives maintain distinct identity. |
| [Custom Rules][custom-rules]                                   | Registered independent custom packages and bindings respect mandatory rules.          |
| [Versioning and Updates][versioning-and-updates]               | Version pinning, authorized changes and retention preserve working selections.        |
| [Developer and Agent Access][developer-and-agent-access]       | Lookup and verification remain separate from authorized mutations.                    |
| [Data Integrity][data-integrity]                               | Schema validation and cross-file verification status are reported accurately.         |

<!-- LINKS -->

[schemas-index-schema-1-json]: ./schemas/index.schema-1.json
[templates-index-use-tmp-md]: ./templates/index-use.tmp.md
[templates-index-tmp-1-json]: ./templates/index.tmp-1.json
[examples-index-exm-1-json]: ./examples/index.exm-1.json
[examples-library-only-index-exm-1-json]: ./examples/library-only/index.exm-1.json
[examples-local-and-custom-exm-md]: ./examples/local-and-custom.exm.md
[examples-resolution-exm-md]: ./examples/resolution.exm.md
[examples-update-exm-md]: ./examples/update.exm.md
[terminology]: #terminology
[json-contracts]: #json-contracts
[rulesindexjson]: #_rulesindexjson
[index-fields]: #index-fields
[rule-entry]: #rule-entry
[origin]: #origin
[principles]: #principles
[global-library]: #global-library
[installation-and-ownership]: #installation-and-ownership
[version-availability]: #version-availability
[project-rule-storage]: #project-rule-storage
[local-and-custom-package-locations]: #local-and-custom-package-locations
[rule-identity-and-namespaces]: #rule-identity-and-namespaces
[bindings-and-contexts]: #bindings-and-contexts
[project-bindings]: #project-bindings
[document-and-product-documentation-bindings]: #document-and-product-documentation-bindings
[applicability]: #applicability
[context-and-path-anchors]: #context-and-path-anchors
[glob-matching]: #glob-matching
[resolution]: #resolution
[resolving-an-original-library-rule]: #resolving-an-original-library-rule
[resolving-local-and-custom-rules]: #resolving-local-and-custom-rules
[retrieving-rule-resources]: #retrieving-rule-resources
[required-rules-and-protection]: #required-rules-and-protection
[required-bindings]: #required-bindings
[protected-resources]: #protected-resources
[conflict-handling]: #conflict-handling
[local-rule-derivation]: #local-rule-derivation
[custom-rules]: #custom-rules
[versioning-and-updates]: #versioning-and-updates
[version-pinning]: #version-pinning
[library-updates]: #library-updates
[removal-and-retention]: #removal-and-retention
[developer-and-agent-access]: #developer-and-agent-access
[data-integrity]: #data-integrity
[procedures]: #procedures
[connect-a-rule]: #connect-a-rule
[retrieve-applicable-rules]: #retrieve-applicable-rules
[create-a-local-variation]: #create-a-local-variation
[update-a-rule-selection]: #update-a-rule-selection
[detach-a-rule]: #detach-a-rule
[validation-criteria]: #validation-criteria
