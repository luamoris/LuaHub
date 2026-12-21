---
version: "1.0.0"
language: en
---

# LuaHub Application Description

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Placement and Registration][placement-and-registration]
   - [File Location][file-location]
   - [Document Binding][document-binding]
- [Document Structure][document-structure]
   - [Required Content][required-content]
   - [Additional Content][additional-content]
- [Project Types][project-types]
   - [Single Projects][single-projects]
   - [Multi Projects][multi-projects]
- [Functional Description][functional-description]
   - [Capability Content][capability-content]
   - [Implementation and Verification State][implementation-and-verification-state]
- [Information Ownership][information-ownership]
- [Maintenance][maintenance]
   - [Initialization and Templates][initialization-and-templates]
   - [Update Conditions][update-conditions]
   - [Authorization][authorization]
- [Validation][validation]
- [Example and Template Resources][example-and-template-resources]
- [Procedures][procedures]
   - [Initialize APP.md][initialize-appmd]
   - [Update APP.md][update-appmd]
- [Validation Criteria][validation-criteria]

## Terminology

| Term       | Definition                                                                                                        |
| ---------- | ----------------------------------------------------------------------------------------------------------------- |
| `APP.md`     | Internal description of the current purpose, implemented functionality and observable behavior of a project node. |
| Capability | A meaningful operation, outcome or behavior exposed by the product or its integration boundary.                   |
| Single     | A project node owning one implementation, as defined by `system.project`.                                           |
| Multi      | A project node grouping registered child projects, as defined by `system.project`.                                  |
| Limitation | A known boundary of the current implementation that affects its use or integration.                               |

## Principles

- `APP.md` MUST explain what the project is, what it currently provides and how its significant behavior works.
- `APP.md` MUST describe the actual implementation rather than the intended product, an implementation plan or a history of changes.
- The document MUST be understandable to a human and an agent without first reading all source files.
- Statements MUST be accurate within the known implementation scope and MUST NOT imply verification that did not occur.
- Content MUST follow the concise documentation policy, `standard.kiss.luahub` and `standard.markdown.luahub`.
- The amount of detail MUST reflect the complexity of the product and the significance of its behavior.
- The document MUST remain technology-independent; implementation-specific requirements belong to the selected architecture and standards.
- `APP.md` MUST NOT serve as an alternative project manifest, source inventory, task tracker, test report or public product manual.

## Placement and Registration

### File Location

```text
workspace/
├── AGENTS.md
└── agents/
    ├── luahub.json
    ├── APP.md
    └── projects/
        └── child/
            ├── luahub.json
            └── APP.md
```

- Each single or multi project node MUST have its own `APP.md` beside its luahub.json.
- The root document MUST be agents/APP.md.
- Nested documents MUST use the corresponding registered project metadata directory regardless of the location of their source implementation.
- The filename MUST be `APP.md` with the specified case.
- A source README or public documentation page MUST NOT replace the required internal APP.md.
- `APP.md` MUST NOT introduce a separate directory, index or JSON Schema.

### Document Binding

- The owning `luahub.json` MUST register `APP.md` in its document catalog with the actual manifest-relative file path, a display name, a concise description, applicable rule bindings and a permission.
- The required bindings MUST include `system.app`, `standard.markdown.luahub` and `standard.kiss.luahub`.
- Additional applicable selected rules MUST be respected according to `system.rules`.
- The document MUST use the exact resolved rule revisions rather than assume the newest available revisions.
- The registration MUST NOT specify an invented JSON Schema for the Markdown document.
- The document MUST use the owning node's resolved internal documentation language under `system.project`, including the permitted ancestor language fallback.
- The protected status of the Library rule MUST NOT be interpreted as the write permission of the project document.

## Document Structure

### Required Content

| Content        | Responsibility                                                                               |
| -------------- | -------------------------------------------------------------------------------------------- |
| Document title | Identifies the project by its configured name.                                               |
| Overview       | Explains its purpose, intended users or consumers when relevant, and the problem addressed.  |
| Functionality  | Describes current capabilities and their observable behavior.                                |
| Projects       | Identifies the current registered child projects and their responsibilities in a multi node. |

- A document MUST contain exactly one level-one heading reflecting the configured project name. The title alone does not replace the overview.
- Overview and Functionality MUST be present in both project types; the introductory description MUST provide the overview without a duplicate Overview section.
- Projects MUST be present in a multi node; it MUST NOT be required for a single node.
- The Projects section MUST describe actual registered direct children rather than proposed projects.
- Heading labels MUST be intelligible in the resolved internal documentation language; English resource headings are the default labels for English documents.
- Section labels and ordering MUST preserve the required content roles while adapting to the project rather than forcing an irrelevant universal outline.
- A newly created node with confirmed absence of implementation MUST explicitly state that no functionality is implemented yet.
- When the existence or behavior of an implementation has not been established, the document MUST state the known gap without claiming that the implementation is absent.
- A newly created multi node without registered children MUST state that fact in its Projects section.
- Required sections MUST NOT be left empty or filled with fabricated capabilities.

### Additional Content

| Section       | Responsibility                                                       |
| ------------- | -------------------------------------------------------------------- |
| Workflows     | Significant end-to-end usage or processing scenarios.                |
| Interface     | Interaction methods, user-facing surfaces or integration interfaces. |
| Data          | Meaningful persistence, processing, ownership or lifecycle behavior. |
| Configuration | Settings and defaults that materially affect the product.            |
| Integrations  | Interaction with external systems or other products.                 |
| Security      | Actually implemented access, isolation or other protection behavior. |
| Limitations   | Known constraints that affect use or integration.                    |

- Additional sections MUST be included when they convey relevant information not already documented in another section.
- Project-specific headings, including Pages, Commands, Public API or Gameplay, MUST be used when they describe an actual capability more clearly.
- Related capabilities MUST be grouped by functional responsibility rather than by source file or class.
- Headings MUST form a logical hierarchy without arbitrary numbering, decorative subdivisions or unused sections.
- Tables MUST be used where comparison or structured associations are clearer than prose.
- Lists MUST be used for distinct items rather than artificially splitting continuous explanations.
- General Markdown formatting, document metadata, introductory description, contents and reference links MUST follow `standard.markdown.luahub`. This contract MUST define semantic content without replacing those requirements.
- The document MUST NOT duplicate its YAML revision metadata in separate body sections or maintain a task-by-task change history.

## Project Types

### Single Projects

- A single `APP.md` MUST describe the behavior owned by the node's actual implementation.
- The content MUST be suitable for the selected project kind, including applications, web sites, services, libraries, user interface libraries, command-line tools and other supported implementations.
- For libraries, the summary MUST identify supported consumer operations and relevant integration constraints without reproducing complete API reference material.
- For command-line tools, the summary MUST identify the main command groups and observable behavior without copying the complete command reference.
- For services, the summary MUST identify the actual service capabilities, relevant access boundaries and data behavior without reproducing the entire API contract.
- For user-facing applications, the summary MUST identify the main interactions and significant behavior without reproducing every visual style declaration or internal control.
- The chosen architecture MUST NOT impose unrelated `APP.md` sections merely because a technology is present.

### Multi Projects

- A multi `APP.md` MUST describe the purpose of the combined system or product.
- Direct child responsibilities MUST be consistent with the registered child manifests and their current `APP.md` documents.
- The description MUST distinguish existing child projects from their implemented capabilities.
- Integrated capabilities MUST be described only when the corresponding participating implementations and integration exist.
- The document MUST describe significant boundaries, shared behavior and interactions between child projects when they are established.
- It MUST NOT claim an implementation or source tree owned by the multi grouping node.
- Detailed child functionality MUST remain in the corresponding child APP.md.
- Recursive groups MUST be summarized at their own boundary; the parent MUST NOT repeat every descendant's functionality.
- A change in one child MUST require a parent update only when the parent's aggregate description, registered child list or interaction contract is materially affected.

## Functional Description

### Capability Content

- Each described capability MUST identify its meaningful outcome and behavior in terms relevant to the user, client or consumer.
- Inputs, triggers, results, side effects, prerequisites, default behavior and failure conditions MUST be recorded when they materially affect understanding or use.
- Significant conditional behavior, relevant access boundaries and meaningful differences between supported modes MUST be explained.
- Important user-visible feature constraints, supported formats, operation limits and fallback behavior MUST be recorded when established.
- Internal mechanisms MUST be summarized only when they explain a consequential product behavior or constraint.
- The document MUST NOT duplicate public API signatures, complete command option tables, implementation listings, CSS declarations, dependency version lists or file trees.
- The description MUST NOT use promotional claims, speculative performance figures, unsupported security guarantees or unsupported compatibility promises.
- Examples of usage MUST remain brief and relevant; complete tutorials belong to the applicable product documentation.

### Implementation and Verification State

- Current implementation statements MUST be grounded in relevant available evidence, such as source, configuration, registered product contracts or observed behavior.
- Planned, proposed or requested capabilities MUST NOT be presented as implemented.
- Partially implemented capabilities MUST identify the actual available portion and consequential missing behavior.
- Implemented but unverified behavior MUST NOT be presented as tested, accepted or certified.
- Material unknowns affecting the description MUST be marked as unknown or awaiting verification rather than guessed.
- A documented implementation fact MUST NOT imply that the corresponding deployment, visual acceptance or release has occurred.
- Where environments, editions or configurations produce materially different behavior, the description MUST state the applicable conditions.
- The document MUST NOT introduce a separate capability status registry, percentage metric, test-history log or duplicated task status tracking.
- Known limitations MUST be stated neutrally and updated after the corresponding implementation change is established.

## Information Ownership

| Information                                              | Authoritative location                                |
| -------------------------------------------------------- | ----------------------------------------------------- |
| Project identity, settings and document navigation       | `luahub.json`                                           |
| Current product behavior                                 | `APP.md`                                                |
| Intended requirements and future functionality           | `SPEC.md` when registered                               |
| Physical and logical file organization                   | `STRUCTURE.json` where applicable                       |
| Software entities, interfaces and dependencies           | _registry/regist/ where applicable                    |
| Task and sprint state, work reports                      | `_tasks/` and its owning records                        |
| Test definitions and execution results                   | `_tests/` and its owning records                        |
| Developer command or script contracts                    | Registered developer command and script documentation |
| Published product documentation and translation versions | Managed product documentation and its registry        |
| Legal, license, cookie and release records               | Their owning system documents and registries          |

- `APP.md` MUST summarize only the information necessary to understand current product behavior.
- Related authoritative resources MUST be referenced when additional detail is needed rather than copied in full.
- Document links MUST use the applicable Markdown conventions and resolve to actual intended targets.
- The description MUST NOT invent paths for future subsystem records or depend on an unavailable optional document.
- Where source manifests, configuration and implementation define precise technical details, `APP.md` MUST NOT become a second independently maintained copy.
- Confidential values, credentials, personal information and private environment details MUST NOT be embedded merely to explain functionality.
- A meaningful behavior with security or privacy implications MUST be accurately summarized without exposing secrets or unnecessary sensitive information.

## Maintenance

### Initialization and Templates

- `APP.md` MUST be created during authorized project initialization using the template appropriate to the actual node type.
- Template selection MUST depend on single or multi, not on the project language, framework or position in the tree.
- The supplied templates MUST be treated as starting outlines, not completed documentation.
- The templates contain PROJECT_NAME, CURRENT_PURPOSE, CURRENT_FUNCTIONALITY and DOCUMENT_LANGUAGE placeholders; the multi template also contains REGISTERED_CHILDREN. Document dates, revision metadata, contents and link definitions MUST be completed and maintained according to `standard.markdown.luahub`. These named placeholders represent text replacement, not executable expressions.
- The project name and descriptions MUST be populated from actual project information.
- Template placeholders MUST be removed from the initialized document.
- A template MUST NOT assert implementation facts or generate a populated child list without evidence.
- Optional sections MUST be added or omitted according to actual content requirements.
- Template rendering MUST respect the resolved project documentation language.
- Initialization or adoption MUST NOT overwrite existing user documentation without the applicable authorization and reconciliation.

### Update Conditions

- The agent MUST review the affected `APP.md` when an authorized task changes observable capability, behavior, workflow, configuration defaults, integration, or a material limitation.
- A newly registered or removed child project MUST be reflected in the affected multi APP.md.
- Pure refactoring, formatting, internal renaming and file movement MUST NOT cause unnecessary `APP.md` edits when product behavior and relevant references are unchanged.
- The agent MUST update only affected sections and preserve correct unaffected content.
- Obsolete functional statements MUST be corrected or removed rather than appended to indefinitely.
- The agent MUST NOT add a changelog entry for each task or duplicate a report in APP.md.
- If a change cannot be verified sufficiently to describe it accurately, the agent MUST preserve established facts and report the remaining documentation uncertainty.
- The agent MUST NOT perform speculative edits merely to make the document appear complete.

### Authorization

- Updates MUST follow `system.workflow` and the document permission declared in the owning manifest.
- automatic permission MUST be limited to the already authorized task.
- approval permission MUST require the applicable separate authorization before writing.
- readonly permission MUST prohibit agent writes, including indirect writes through generators.
- A necessary update blocked by permission or missing evidence MUST be reported as outstanding, not silently treated as completed.
- Existing user changes MUST be preserved; conflicting descriptions MUST be reconciled using evidence and applicable authorization.
- Validation MUST NOT implicitly rewrite the document or modify the applicable rule revisions.

## Validation

- Validation MUST establish that `APP.md` exists at the required location and is correctly registered for the owning node.
- Validation MUST check mandatory rule bindings, resolved internal language, required content, heading hierarchy and the applicable Markdown conventions.
- Multi validation MUST check the described child list against actual registration.
- Content review MUST compare material functionality claims with the relevant available evidence and distinguish confirmed facts from unresolved claims.
- Review MUST check that scope, current behavior and limitations are consistent without duplicating source inventories, plans, reports and detailed subsystem records.
- Placeholders, unsupported claims, obsolete statements, broken references and unnecessary repetition MUST be reported.
- Structural validation MUST NOT be represented as proof that all described functionality works.
- Document validation MUST NOT execute source code, scripts, builds or runtime tests without the applicable authorization.
- Unavailable validation evidence MUST be reported as an unresolved check rather than a successful result.

## Example and Template Resources

The templates describe the minimum initialized outline for each project type. The examples describe fictional current implementations, not claims about existing LuaHub products or evidence of executed tests. They demonstrate different project-specific headings and levels of functional detail.

| Resource | File                                                     |
| -------- | -------------------------------------------------------- |
| Template | [templates/MULTI.tmp.md][templates-multi-tmp-md]         |
| Template | [templates/SINGLE.tmp.md][templates-single-tmp-md]       |
| Example  | [examples/cli.exm.md][examples-cli-exm-md]               |
| Example  | [examples/desktop.exm.md][examples-desktop-exm-md]       |
| Example  | [examples/library.exm.md][examples-library-exm-md]       |
| Example  | [examples/multi.exm.md][examples-multi-exm-md]           |
| Example  | [examples/server.exm.md][examples-server-exm-md]         |
| Example  | [examples/ui-library.exm.md][examples-ui-library-exm-md] |
| Example  | [examples/web.exm.md][examples-web-exm-md]               |

## Procedures

### Initialize APP.md

Prerequisites: authorized project setup, actual node type, project identity, resolved documentation language and applicable rule resources.

1. Select the corresponding single or multi template.
2. Establish the known project purpose and current implementation state.
3. Populate the required sections; for multi, resolve current registered children.
4. Remove all placeholders and irrelevant sections.
5. Register and write `APP.md` within the authorized setup, then validate its content and registration.

Result: a concise, accurate document for the current project node.

### Update APP.md

Prerequisites: an authorized task affecting the node, access to the relevant implementation evidence and appropriate document permission.

1. Determine whether the change materially affects documented behavior or node composition.
2. Locate the affected claims and obtain relevant evidence.
3. Correct the affected sections, including meaningful limitations and verification uncertainty.
4. Evaluate whether the parent multi document also requires an update.
5. Validate the changed content and report any pending documentation work.

Result: a current description without an unrelated rewrite or duplicated development history.

## Validation Criteria

| Requirement                                              | Verification condition                                                                     |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [Principles][principles]                                 | The document is a concise and accurate description of current behavior.                    |
| [Placement and Registration][placement-and-registration] | The file location, catalog entry and required bindings match the owning project.           |
| [Document Structure][document-structure]                 | Required content is present; heading structure and optional sections are meaningful.       |
| [Project Types][project-types]                           | Single and multi content reflects the actual node scope and registered children.           |
| [Functional Description][functional-description]         | Material claims, limitations and verification qualifiers correspond to available evidence. |
| [Information Ownership][information-ownership]           | Information stays within its responsibilities and references resolve where used.           |
| [Maintenance][maintenance]                               | Updates reflect actual changes, preserve user work and respect document permissions.       |
| [Validation][validation]                                 | Structural checks and semantic review report actual findings and unresolved evidence.      |

<!-- LINKS -->

[templates-multi-tmp-md]: ./templates/MULTI.tmp.md
[templates-single-tmp-md]: ./templates/SINGLE.tmp.md
[examples-cli-exm-md]: ./examples/cli.exm.md
[examples-desktop-exm-md]: ./examples/desktop.exm.md
[examples-library-exm-md]: ./examples/library.exm.md
[examples-multi-exm-md]: ./examples/multi.exm.md
[examples-server-exm-md]: ./examples/server.exm.md
[examples-ui-library-exm-md]: ./examples/ui-library.exm.md
[examples-web-exm-md]: ./examples/web.exm.md
[terminology]: #terminology
[principles]: #principles
[placement-and-registration]: #placement-and-registration
[file-location]: #file-location
[document-binding]: #document-binding
[document-structure]: #document-structure
[required-content]: #required-content
[additional-content]: #additional-content
[project-types]: #project-types
[single-projects]: #single-projects
[multi-projects]: #multi-projects
[functional-description]: #functional-description
[capability-content]: #capability-content
[implementation-and-verification-state]: #implementation-and-verification-state
[information-ownership]: #information-ownership
[maintenance]: #maintenance
[initialization-and-templates]: #initialization-and-templates
[update-conditions]: #update-conditions
[authorization]: #authorization
[validation]: #validation
[example-and-template-resources]: #example-and-template-resources
[procedures]: #procedures
[initialize-appmd]: #initialize-appmd
[update-appmd]: #update-appmd
[validation-criteria]: #validation-criteria
