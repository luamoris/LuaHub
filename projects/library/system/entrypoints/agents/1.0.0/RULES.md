---
version: "1.0.0"
language: en
---

# LuaHub Agent Entrypoints

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Entrypoint Placement][entrypoint-placement]
   - [Single Workspace][single-workspace]
   - [Multi Workspace][multi-workspace]
- [Entrypoint Responsibilities][entrypoint-responsibilities]
   - [Root Entrypoint][root-entrypoint]
   - [Nested Entrypoint][nested-entrypoint]
- [Navigation][navigation]
   - [Manifest Links][manifest-links]
   - [Context Routing][context-routing]
   - [Rule Resolution][rule-resolution]
   - [CLI and Offline Operation][cli-and-offline-operation]
- [Generation][generation]
   - [Template Selection][template-selection]
   - [Template Substitution][template-substitution]
   - [Workflow Composition][workflow-composition]
- [Content Boundaries][content-boundaries]
- [Maintenance and Protection][maintenance-and-protection]
   - [Initialization and Regeneration][initialization-and-regeneration]
   - [User Modifications][user-modifications]
- [Validation][validation]
- [Example and Template Resources][example-and-template-resources]
- [Procedures][procedures]
   - [Generate an Entrypoint][generate-an-entrypoint]
   - [Follow an Entrypoint][follow-an-entrypoint]
   - [Refresh an Entrypoint][refresh-an-entrypoint]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                 | Definition                                                                                                 |
| -------------------- | ---------------------------------------------------------------------------------------------------------- |
| Entrypoint           | `AGENTS.md` providing the agent's initial project instructions and navigation.                               |
| Root Entrypoint      | `AGENTS.md` at the root of a LuaHub workspace.                                                               |
| Nested Entrypoint    | `AGENTS.md` beside the manifest of a non-root project node.                                                  |
| Manifest             | The owning project's `luahub.json` as defined by `system.project`.                                             |
| Workflow Protocol    | The universal agent work sequence and restrictions defined by `system.workflow`.                             |
| Template             | The type-specific starting structure used to generate an entrypoint.                                       |
| Generated Entrypoint | A rendered, usable `AGENTS.md` based on the correct template, node location and applicable workflow version. |

## Principles

- `AGENTS.md` MUST serve as a concise stable entrypoint for an agent, not as the authoritative store of project configuration or every project's rules.
- `system.project` MUST define workspace shape, manifest discovery and project types.
- `system.rules` MUST define the resolution of selected rules, exact versions and available resources.
- `system.workflow` MUST define the mandatory operational protocol, action authorization and completion requirements.
- This rule set MUST define `AGENTS.md` placement, generation, navigation, maintenance and integrity.
- A generated entrypoint MUST remain usable without requiring a running Web UI.
- Entrypoints MUST guide the agent to actual authoritative resources instead of duplicating their contents.
- A parent workflow protocol MUST NOT be confused with inheritance of individual project rule selections.
- Mandatory workflow and system requirements MUST NOT be weakened by an entrypoint, project note or generated summary.
- Entrypoints MUST follow KISS and the applicable Markdown conventions.
- Entrypoints MUST NOT become a second manually maintained source of workflow or rule version metadata.

## Entrypoint Placement

### Single Workspace

```text
workspace/
├── AGENTS.md
├── agents/
│   ├── luahub.json
│   └── ...
└── projects/
    └── project-name/
```

- A root single workspace MUST contain its root `AGENTS.md` at the workspace root.
- The root entrypoint MUST reference agents/luahub.json.
- The implementation location MUST be resolved from the manifest's source field.
- The entrypoint MUST NOT hardcode a duplicate implementation path.
- A single project MUST NOT be described as a container of child LuaHub project nodes.

### Multi Workspace

```text
workspace/
├── AGENTS.md
├── agents/
│   ├── luahub.json
│   └── projects/
│       ├── core/
│       │   ├── AGENTS.md
│       │   └── luahub.json
│       └── platform/
│           ├── AGENTS.md
│           ├── luahub.json
│           └── projects/
│               └── application/
│                   ├── AGENTS.md
│                   └── luahub.json
└── projects/
    ├── core/
    └── platform/
        └── application/
```

- A root multi workspace MUST contain its root `AGENTS.md` at the workspace root.
- Every registered child node MUST contain its own `AGENTS.md` beside its luahub.json.
- Each nested entrypoint MUST reference the root `AGENTS.md` and its own manifest.
- Each registered node's entrypoint MUST reflect its actual single or multi type.
- Root multi routing MUST discover implementation nodes through registered child manifests rather than assume the multi node has implementation code.
- Entry navigation MUST support recursive multi nesting without a fixed depth.
- The agent MUST use manifest routing to locate nested entrypoints rather than depend on automatic detection by a particular agent product.
- LuaHub MUST NOT require duplicated generated `AGENTS.md` files at the corresponding source implementation paths.
- Existing implementation-owned agent configuration MUST NOT be silently overwritten or deleted during LuaHub initialization.

## Entrypoint Responsibilities

### Root Entrypoint

| Section             | Responsibility                                                                |
| ------------------- | ----------------------------------------------------------------------------- |
| Project Entry Point | Identify the workspace root.                                                  |
| Project Manifest    | Identify the authoritative root manifest.                                     |
| Context Resolution  | Route tasks according to the actual project type.                             |
| Rule Resolution     | Identify the rule index and authorized resolution mechanism.                  |
| Workflow            | Present the canonical nine-stage protocol from the selected workflow version. |
| Agent Restrictions  | Preserve critical workflow authorization and integrity constraints.           |
| Completion          | Establish truthful completion and verification reporting.                     |

- A root entrypoint MUST contain all responsibilities above in the stated relative order. General document formatting, YAML metadata, description, contents and links MUST follow `standard.markdown.luahub`.
- Context routing MUST distinguish root single and root multi projects.
- The root entrypoint MUST identify its containing directory as the workspace root.
- The root entrypoint MUST provide a usable workflow protocol rather than merely name nine unexplained stages.
- The workflow section MUST be based on the root project's pinned, verified `system.workflow` revision.
- The summary MUST NOT replace retrieval of the applicable full `system.workflow` or other required rules before governed work.
- Root instructions MUST NOT grant unrestricted permission to edit documents, execute software or change project scope.

### Nested Entrypoint

| Section             | Responsibility                                               |
| ------------------- | ------------------------------------------------------------ |
| Project Entry Point | Reference the actual root entrypoint and universal protocol. |
| Project Manifest    | Reference the local manifest.                                |
| Context Resolution  | Identify the local single or multi scope.                    |
| Rule Resolution     | Route to the local rule index and applicable resources.      |

- A child entrypoint MUST reference the root file before acting on the child project. Its document formatting and metadata MUST follow `standard.markdown.luahub`.
- A child entrypoint MUST use its local manifest to determine its own project context.
- A child entrypoint MUST NOT repeat the complete root workflow or critical restriction block.
- A child entrypoint MUST NOT substitute the parent's rule index or bindings for its own.
- The root universal protocol and the child's applicable mandatory workflow revision MUST remain compatible.
- A conflict between applicable system requirements MUST be diagnosed according to `system.rules` rather than resolved by silently choosing a different version.
- Child entrypoints MUST remain concise and MUST NOT become independent copies of root system instructions.

## Navigation

### Manifest Links

- The root manifest reference MUST be `agents/luahub.json` relative to root AGENTS.md.
- The nested manifest reference MUST be `./luahub.json` relative to its entrypoint.
- A nested root reference MUST be calculated from the nested entrypoint directory to the actual root AGENTS.md.
- Relative entrypoint links MUST use forward slashes and actual filename case.
- A nested root reference can require parent traversal specifically to reach the verified workspace root; it MUST NOT escape that root.
- This navigation exception MUST NOT be applied to document catalog paths, rule resource paths or manifest fields whose contracts prohibit traversal.
- Absolute machine-specific workspace paths MUST NOT be stored in entrypoints.
- Entry navigation MUST verify that resolved physical locations remain inside the selected workspace.
- A move MUST recompute affected navigation paths rather than retain stale parent path assumptions.

### Context Routing

- The agent MUST first identify and read the root entrypoint and required manifest.
- A single project's source MUST be found through the manifest rather than inferred from the entrypoint directory.
- A multi project's direct children MUST be discovered from its projects references.
- The agent MUST traverse relevant registered branches only.
- Each affected project MUST provide its own local manifest, instruction context and rule resolution index.
- Cross-project effects MUST be evaluated when relevant; unrelated project branches MUST NOT be read or modified without a task-specific reason.
- Document and registry access MUST use the manifest catalog and applicable subsystem indexes.
- The entrypoint MUST NOT duplicate all registered children or document paths in static lists.
- Missing or contradictory manifests, invalid node types and broken navigation MUST be reported before affected changes.
- If the task is specifically authorized to repair project navigation, the agent MUST distinguish available evidence from missing context and preserve user data.

### Rule Resolution

- Each entrypoint MUST direct the agent to the owning project's `_rules/index.json` beside its manifest.
- The root agent protocol MUST NOT require copying Library rule text into the workspace or entrypoint.
- The agent MUST resolve key, version and hash through the owning project's rule index and available resource metadata.
- Library rules MUST be retrieved from the configured global Library location.
- Local and custom rules MUST be resolved from the selected project's own registered resources.
- Required and selected optional applicable rules MUST be obeyed.
- The agent MUST retrieve applicable rule text and relevant registered schemas, templates and examples before governed work.
- Rule retrieval MUST NOT be inferred from a technology name alone or from whatever rule version is newest.
- An unresolved applicable rule or a conflict MUST be reported; affected changes MUST NOT proceed while required context is unresolved.
- The entrypoint MUST NOT hardcode the host-specific Library path, installation directory or version cache.

### CLI and Offline Operation

- The generated entrypoint MUST describe the use of installed LuaHub read-only lookup capabilities when available.
- It MUST NOT depend on CLI command names whose contracts have not been established.
- The entrypoint MUST preserve a direct file-based fallback using the manifest, rule index and configured Library resources.
- When the global Library and exact pinned versions are installed, rule access MUST remain possible without the Web UI or network.
- When CLI is unavailable, the agent MUST use discoverable actual local resources rather than invent a command or claim successful lookup.
- If the Library location, required version or resource cannot be found, the agent MUST identify the missing information.
- Read-only rule lookup MUST NOT trigger unauthorized installation, rule upgrades, project commands or external transfer.
- The absence of CLI MUST NOT silently downgrade mandatory validation or permissions.

## Generation

### Template Selection

| Project position and type | Template      | Workflow protocol       |
| ------------------------- | ------------- | ----------------------- |
| Root single               | `SINGLE.tmp.md` | Included                |
| Root multi                | `MULTI.tmp.md`  | Included                |
| Nested single             | `SINGLE.tmp.md` | Omitted; root reference |
| Nested multi              | `MULTI.tmp.md`  | Omitted; root reference |

- Core MUST select the template according to the actual manifest type, independently of node position.
- Root or nested position MUST be determined from the registered workspace tree rather than inferred from project display name.
- A generated document MUST be named AGENTS.md.
- The two canonical source templates MUST NOT duplicate the full universal workflow protocol.
- The template rendering operation MUST be deterministic for the same project type, position, relative paths, document metadata and selected workflow content.
- The technical entrypoint instructions MUST be generated in English independent of the internal documentation language.
- Generated content MUST use UTF-8 without BOM and LF line endings.
- Template placeholders MUST NOT remain in an initialized entrypoint.
- The agent MUST NOT treat an unrendered template as a usable project entrypoint.

### Template Substitution

The approved templates use the following literal named placeholders; they do not represent executable expressions.

| Placeholder        | Replacement                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------ |
| ENTRYPOINT_CONTEXT | Root identification or a nested instruction containing the calculated root entrypoint reference. |
| PROJECT_MANIFEST   | `agents/luahub.json` for root, `./luahub.json` for nested.                                           |
| ROOT_PROTOCOL      | Workflow, Agent Restrictions and Completion sections for root; empty for nested.                 |
| CREATED | Document creation date, preserved on updates. |
| UPDATED | Date of the completed document editing operation. |
| DOCUMENT_REVISION | Positive document revision, initialized and incremented according to Markdown. |
| CONTENTS | Reference-style contents derived from the final rendered headings. |
| LINK_DEFINITIONS | Reference definitions for the final rendered contents. |

- The generator MUST substitute exactly the recognized placeholders indicated in the templates. Document metadata MUST follow `standard.markdown.luahub` and MUST NOT encode the selected rule versions.
- Context and workflow substitution MUST precede deriving the final contents and link definitions; the completed operation MUST populate date and revision values without treating a read-only comparison as an edit.
- Each recognized placeholder MUST appear once in the selected starting template.
- Context and manifest replacements MUST be derived from verified node position.
- A nested root reference MUST be calculated rather than hardcoded to a particular depth.
- A root protocol replacement MUST be produced from the verified selected workflow revision.
- The empty nested protocol replacement MUST NOT leave empty headings or decorative sections.
- Unknown, repeated or unresolved placeholders MUST be treated as generation errors.
- Template expansion MUST NOT evaluate code, shell input or arbitrary document expressions.
- Final output MUST end with a newline and MUST NOT introduce unnecessary trailing blank sections.

### Workflow Composition

- The root protocol MUST include the canonical nine-stage table from `system.workflow`'s Workflow Overview.
- The generated Agent Restrictions section MUST preserve critical authoritative requirements from the resolved workflow rather than invent alternative permissions.
- The restriction summary MUST cover direct authorization, avoiding duplicate confirmation, explicit execution permission, document permissions, unresolved rules, active optional rules, high-impact actions, preservation of existing behavior and edits, necessary test preparation, read-only metadata verification, confidential data and the task boundary.
- The generated Completion section MUST preserve requirements to distinguish implementation, verification and documentation, unexecuted acceptance checks, actual outcomes, limitations and pending work.
- Canonical stage descriptions and selected critical requirement sentences MUST be sourced from the verified workflow revision.
- The generator MUST NOT maintain a separately editable authoritative copy of those workflow requirements within the template.
- If the selected workflow changes the compatible composition structure, generation MUST report the mismatch or use an authorized updated composition contract rather than silently dropping mandatory content.
- The root summary MUST preserve the meanings of the selected requirements without weakening them.
- Full workflow requirements MUST remain accessible through the pinned `system.workflow` rule.
- The generated workflow block MUST NOT be used as evidence that all broader applicable rule resources have been retrieved.

## Content Boundaries

| Information                                    | Authoritative location                       |
| ---------------------------------------------- | -------------------------------------------- |
| Project identity and structure references      | `luahub.json`                                  |
| Selected rule keys                             | Project and document bindings in `luahub.json` |
| Exact versions, resource resolution and hashes | `_rules/index.json` and META metadata          |
| Application purpose and implemented behavior   | `APP.md`                                       |
| Technical requirements                         | `SPEC.md` when selected                        |
| Implementation structure                       | `STRUCTURE.json` where applicable              |
| Modules, components and dependencies           | _registry/regist/                            |
| Tasks, tests, reports and releases             | Their owning SYSTEM records                  |
| Custom requirements                            | Registered custom rules and documents        |
| Operational protocol                           | `system.workflow`                              |

- `AGENTS.md` MUST provide navigation and the essential universal protocol, not duplicate the contents of the records above.
- Entry instructions MUST NOT store rule IDs, pinned version lists, SHA-256 values or full rule contents.
- Entry instructions MUST NOT contain volatile task status, sprint progress, runtime timestamps, build outputs or generated inventory. Required document dates MUST remain in YAML metadata rather than being repeated in the body.
- Actual project details MUST be retrieved from their authoritative location as needed.
- User-specific requirements MUST be maintained as applicable registered custom rules or documents rather than as an unmanaged competing workflow.
- Secrets, credentials, personal data and machine-specific private information MUST NOT be embedded in generated instructions.
- The document MUST NOT include unnecessary boilerplate, promotional text or repeated explanations.
- Existing user-authored instructions outside the generated contract MUST NOT be silently discarded; they MUST be reviewed and moved or reconciled through an authorized migration where needed.

## Maintenance and Protection

### Initialization and Regeneration

- A newly initialized project's entrypoint MUST be created from the appropriate template during the authorized setup.
- A change in the selected compatible workflow revision, entrypoint template or node location MUST trigger evaluation of whether the generated entrypoint needs regeneration.
- A Library update MUST NOT automatically change project-selected versions or rewrite entrypoints.
- Regeneration MUST use the actually selected versions rather than the newest available versions.
- A project move MUST refresh affected relative references according to the authorized structural change.
- A missing entrypoint MUST be reported and restored only through authorized initialization or repair.
- A generation operation MUST NOT overwrite an unrelated file at the expected destination.
- A generated document MUST NOT require a secondary manually maintained workflow file.
- The owning project manifest and rule index MUST retain the authoritative version selection; the entrypoint MUST NOT introduce another lockfile.

### User Modifications

- `AGENTS.md` maintenance MUST respect user authorization and preserve concurrent and existing changes.
- The agent MUST NOT rewrite its governing entrypoint simply to permit a previously unauthorized action.
- A detected user modification or collision MUST be reported and reconciled before replacement.
- If the previous generated revision cannot be established reliably, the tool or agent MUST NOT assume that differing content is safe to overwrite.
- An explicit authorized regeneration MUST identify the affected file and material changes.
- Additional user requirements MUST NOT disable mandatory rule resolution, workflow constraints or document permissions.
- A conflicting user instruction MUST be handled through the applicable rules and workflow rather than silently preserved as a valid replacement.
- Recovery or regeneration MUST preserve a recoverable prior state where needed.
- The protected status of the Library rule and the authorization for editing an actual generated entrypoint MUST remain distinct.
- Entrypoints and project manifests MUST remain structurally discoverable without redundant document catalog self-registration, as defined by `system.project`.

## Validation

- The workspace root entrypoint and each registered nested entrypoint MUST exist at their required locations.
- Validation MUST check the owning project type and root/nested context against the generated file.
- Manifest and root references MUST resolve to the correct expected targets.
- Navigation MUST NOT escape the owning workspace.
- Root entrypoints MUST contain the applicable canonical protocol and critical requirements.
- Nested entrypoints MUST point to the root and their own manifest without reproducing the full workflow block.
- All template placeholders MUST be resolved in the generated file.
- The selected template and workflow revision MUST be resolvable under `system.rules`.
- The agent MUST distinguish a valid rendered file from an unfilled template.
- If exact generation comparison is supported, it MUST compare against the expected selected template, context and workflow, and report differences without repairing them implicitly.
- Validation of entrypoint navigation and text MUST NOT execute project code, scripts, tests, builds or arbitrary document content.
- Missing installed rules, unsupported revisions and unresolved conflicts MUST remain explicit blockers rather than being hidden by a generated summary.
- Core MUST implement future generation and validation mechanisms; this rule set MUST NOT add a separate JSON data contract for AGENTS.md.

## Example and Template Resources

The two templates render four entrypoint variants. Examples are complete illustrative rendered texts using the existing workflow revision; they are not initialized project directories. Test fixtures can place them at these illustrative locations.

| Example              | Placement                                    |
| -------------------- | -------------------------------------------- |
| `root-single.exm.md`   | `workspace/AGENTS.md` for a single root        |
| `root-multi.exm.md`    | `workspace/AGENTS.md` for a multi root         |
| `nested-single.exm.md` | `workspace/agents/projects/core/AGENTS.md`     |
| `nested-multi.exm.md`  | `workspace/agents/projects/platform/AGENTS.md` |

| Resource | File                                                           |
| -------- | -------------------------------------------------------------- |
| Template | [templates/MULTI.tmp.md][templates-multi-tmp-md]               |
| Template | [templates/SINGLE.tmp.md][templates-single-tmp-md]             |
| Example  | [examples/nested-multi.exm.md][examples-nested-multi-exm-md]   |
| Example  | [examples/nested-single.exm.md][examples-nested-single-exm-md] |
| Example  | [examples/root-multi.exm.md][examples-root-multi-exm-md]       |
| Example  | [examples/root-single.exm.md][examples-root-single-exm-md]     |

## Procedures

### Generate an Entrypoint

Prerequisites: authorized project creation or regeneration, verified node manifest and usable pinned rule resources.

1. Determine the node type and root or nested position.
2. Select `SINGLE.tmp.md` or `MULTI.tmp.md` from the resolved rule version.
3. Derive and verify the corresponding manifest and root entrypoint references.
4. Compose the canonical root workflow block when required.
5. Substitute the recognized placeholders and validate the resulting document.
6. Write the authorized destination without silently overwriting user modifications.

Result: a rendered `AGENTS.md` with correct project navigation and applicable universal protocol.

### Follow an Entrypoint

Prerequisites: the agent has identified a LuaHub workspace or registered nested project.

1. Locate and read the workspace root entrypoint.
2. Read its manifest and identify the affected node or branches.
3. Read the local entrypoint and manifest when working in a child.
4. Resolve applicable pinned rules and required contextual documents.
5. Follow the actual workflow and permissions; report unresolved resources.

Result: relevant verified context without scanning unrelated projects or duplicating rule selection.

### Refresh an Entrypoint

Prerequisites: an authorized compatible rule update, node relocation, repair or regeneration.

1. Resolve the old and intended selected template and workflow where available.
2. Calculate expected current and proposed output using the actual project context.
3. Inspect existing file differences and user changes.
4. Obtain required authorization for replacement or reconciliation.
5. Generate and validate the updated navigation and protocol; report unresolved discrepancies.

Result: an updated entrypoint or an explicit conflict report without unapproved data loss.

## Validation Criteria

| Requirement                                                | Verification condition                                                                                   |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| [Principles][principles]                                   | Entrypoint responsibilities and boundaries remain distinct from the authoritative system rules.          |
| [Entrypoint Placement][entrypoint-placement]               | Root and nested entrypoints exist at the correct registered project locations.                           |
| [Entrypoint Responsibilities][entrypoint-responsibilities] | Root protocol and local routing match each actual project type.                                          |
| [Navigation][navigation]                                   | Relative references resolve to the correct workspace, manifest and owning project rules.                 |
| [Generation][generation]                                   | Templates render deterministically with no unresolved placeholders and use the pinned workflow.          |
| [Content Boundaries][content-boundaries]                   | Entrypoints contain concise navigation and essential protocol without duplicating authoritative records. |
| [Maintenance and Protection][maintenance-and-protection]   | Changes are authorized, selected versions are respected and user edits are preserved.                    |
| [Validation][validation]                                   | Structural, navigation and protocol checks report actual findings without executing project content.     |

<!-- LINKS -->

[templates-multi-tmp-md]: ./templates/MULTI.tmp.md
[templates-single-tmp-md]: ./templates/SINGLE.tmp.md
[examples-nested-multi-exm-md]: ./examples/nested-multi.exm.md
[examples-nested-single-exm-md]: ./examples/nested-single.exm.md
[examples-root-multi-exm-md]: ./examples/root-multi.exm.md
[examples-root-single-exm-md]: ./examples/root-single.exm.md
[terminology]: #terminology
[principles]: #principles
[entrypoint-placement]: #entrypoint-placement
[single-workspace]: #single-workspace
[multi-workspace]: #multi-workspace
[entrypoint-responsibilities]: #entrypoint-responsibilities
[root-entrypoint]: #root-entrypoint
[nested-entrypoint]: #nested-entrypoint
[navigation]: #navigation
[manifest-links]: #manifest-links
[context-routing]: #context-routing
[rule-resolution]: #rule-resolution
[cli-and-offline-operation]: #cli-and-offline-operation
[generation]: #generation
[template-selection]: #template-selection
[template-substitution]: #template-substitution
[workflow-composition]: #workflow-composition
[content-boundaries]: #content-boundaries
[maintenance-and-protection]: #maintenance-and-protection
[initialization-and-regeneration]: #initialization-and-regeneration
[user-modifications]: #user-modifications
[validation]: #validation
[example-and-template-resources]: #example-and-template-resources
[procedures]: #procedures
[generate-an-entrypoint]: #generate-an-entrypoint
[follow-an-entrypoint]: #follow-an-entrypoint
[refresh-an-entrypoint]: #refresh-an-entrypoint
[validation-criteria]: #validation-criteria
