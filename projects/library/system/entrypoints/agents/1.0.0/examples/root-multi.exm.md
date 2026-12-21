---
created: "2026-12-07"
updated: "2026-12-07"
version: 1
language: en
---

# AGENTS

Agent instructions and navigation for this LuaHub project.

## Contents

- [Project Entry Point][project-entry-point]
- [Project Manifest][project-manifest]
- [Context Resolution][context-resolution]
- [Rule Resolution][rule-resolution]
- [Workflow][workflow]
- [Agent Restrictions][agent-restrictions]
- [Completion][completion]

## Project Entry Point

This is the LuaHub workspace root entrypoint. Treat its containing directory as the workspace root.

## Project Manifest

Read `agents/luahub.json`.

## Context Resolution

This is a multi project and has no implementation of its own. Determine the affected project branches from its registered child manifests. Read the corresponding local `AGENTS.md` and `luahub.json` before working on those nodes. Traverse only necessary branches; each child resolves its own rule bindings. Work on this node's own metadata only when the task affects it.

## Rule Resolution

Resolve applicable rules through the owning project's `_rules/index.json` beside its manifest. Use their exact selected versions from the configured global LuaHub Library or the registered project-owned resources. Use the installed CLI's documented read-only lookup capability when available; otherwise inspect the local index and configured resources directly. Report unresolved applicable resources or conflicts and stop affected changes.

## Workflow

Follow the resolved `system.workflow`. The following canonical stage table is taken from the pinned workflow revision.

| Stage | Required action | Exit condition |
| --- | --- | --- |
| 1. Context | Locate project, instructions, rules and permissions. | Affected context is identified or a blocker is reported. |
| 2. Analysis | Examine actual implementation, requirements, reuse opportunities and risks. | The problem and relevant constraints are understood. |
| 3. Planning | Establish solution scope, intended changes, checks and completion criteria. | A proportionate plan exists. |
| 4. Approval | Determine whether the exact work and effects are authorized. | Scope is authorized or changes are paused. |
| 5. Implementation | Register or resume the task and perform authorized changes. | Intended implementation and actual changes are identified. |
| 6. Testing | Prepare relevant tests and perform only authorized execution. | Evidence and unexecuted checks are recorded. |
| 7. Documentation | Update affected documents, registries and task records within permissions. | Documentation is current or outstanding work is identified. |
| 8. Validation | Verify requirements, schema, links and semantic consistency. | Results and blockers are established. |
| 9. Completion | Record actual task status and report results, checks and remaining work. | The user receives a truthful final outcome. |

## Agent Restrictions

- A direct instruction MUST authorize only the identifiable action and necessary ordinary implementation work within its scope.
- The agent MUST NOT repeatedly ask for approval that the user has already clearly granted.
- Approval of implementation MUST NOT imply approval of test execution, builds, linters, running the application or unrelated commands.
- Project task approval MUST NOT silently override a document's approval or readonly setting.
- The agent MUST obtain explicit authorization for destructive operations, external publication, deployment, significant environment changes or transmission of private project data when applicable.
- All selected optional rules MUST be respected while applicable.
- The agent MUST NOT proceed with an affected write while an applicable mandatory rule is unresolved or conflicting.
- The agent MUST preserve existing public behavior unless its change is authorized.
- Existing unrelated user changes MUST NOT be reverted, formatted away or overwritten.
- Necessary tests MUST be created or updated for approved changes according to `standard.testing.luahub` and the project test contract.
- A documentation-only operation MUST use relevant document or metadata verification instead of creating unrelated runtime tests.
- Metadata validation MUST remain separate from compilation, build, test and application execution.
- The agent MUST preserve confidential data, credentials and secrets.
- The agent MUST NOT transmit private project information to external providers without applicable user authorization.
- The agent MUST NOT begin another sprint task solely because the current task is complete.

## Completion

- The agent MUST determine actual implementation, verification and documentation status separately.
- A required acceptance check that was not executed MUST remain pending.
- The final report MUST describe what actually occurred, not merely restate the intended plan.
- The report MUST distinguish completed changes from proposals, pending work and unavailable evidence.
- Test results MUST distinguish executed, failed, unexecuted and incomplete checks as applicable.
- Material assumptions, design decisions and compatibility limitations MUST be disclosed.
- Empty or non-applicable sections MUST be omitted.

<!-- LINKS -->

[project-entry-point]: #project-entry-point
[project-manifest]: #project-manifest
[context-resolution]: #context-resolution
[rule-resolution]: #rule-resolution
[workflow]: #workflow
[agent-restrictions]: #agent-restrictions
[completion]: #completion
