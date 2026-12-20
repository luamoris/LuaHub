---
version: "1.0.0"
language: en
---

# Node.js CLI Architecture

## Table of Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility and References][compatibility-and-references]
- [Project Structure][project-structure]
- [Dependency Direction][dependency-direction]
- [Entry Point and Invocation Lifecycle][entry-point-and-invocation-lifecycle]
- [Command Organization][command-organization]
   - [Functional Categories][functional-categories]
   - [Command Contracts][command-contracts]
- [Services and Modules][services-and-modules]
   - [Services][services]
   - [Modules][modules]
- [Shared Source][shared-source]
- [Terminal Layer][terminal-layer]
- [Command Syntax and Discoverability][command-syntax-and-discoverability]
   - [Command Grammar][command-grammar]
   - [Aliases][aliases]
   - [Required Capabilities][required-capabilities]
- [Input and Configuration][input-and-configuration]
- [Interactive and Noninteractive Execution][interactive-and-noninteractive-execution]
- [Dry Run and Change Planning][dry-run-and-change-planning]
- [Human Output and Operation Progress][human-output-and-operation-progress]
   - [KISS Presentation][kiss-presentation]
   - [Statuses][statuses]
- [Streams and Machine-Readable Output][streams-and-machine-readable-output]
   - [Standard Streams][standard-streams]
   - [JSON Contract][json-contract]
- [Diagnostics and Process Outcomes][diagnostics-and-process-outcomes]
   - [Error Information][error-information]
   - [Exit Codes][exit-codes]
- [Cancellation and Long-Running Operations][cancellation-and-long-running-operations]
- [Filesystem and Cross-Platform Operation][filesystem-and-cross-platform-operation]
- [Resources][resources]
- [Security and State Integrity][security-and-state-integrity]
- [Optional Libraries][optional-libraries]
- [Tests][tests]
- [Developer Commands and Scripts][developer-commands-and-scripts]
- [Build and Distribution][build-and-distribution]
   - [Build Outputs][build-outputs]
   - [npm Package][npm-package]
   - [Packaging and Publication][packaging-and-publication]
- [Documentation and Compatibility][documentation-and-compatibility]
- [Example and Template Resources][example-and-template-resources]
- [Procedures][procedures]
   - [Introduce a CLI Project][introduce-a-cli-project]
   - [Add a Public Command][add-a-public-command]
   - [Prepare an npm Release][prepare-an-npm-release]
- [Validation Criteria][validation-criteria]

## Terminology

| Term              | Definition                                                                                                      |
| ----------------- | --------------------------------------------------------------------------------------------------------------- |
| CLI               | An application controlled through a command-line interface.                                                     |
| Entry Point       | Executable module that assembles the CLI, runs one invocation and establishes its process outcome.              |
| Command           | Named user-facing operation with an explicit argument, option and result contract.                              |
| Subcommand        | Command belonging to a parent command group.                                                                    |
| Argument          | Positional input to a command.                                                                                  |
| Option            | Named input to a command, normally introduced by a short or long flag.                                          |
| Alias             | Alternative spelling of an existing executable, command or option.                                              |
| Command Handler   | Adapter that translates parsed CLI inputs into an application operation and its result into a terminal outcome. |
| Service           | Owner of an application operation or coordinated workflow.                                                      |
| Module            | Independently identifiable functional capability.                                                               |
| Terminal Layer    | Code responsible for interaction, prompts, output, formatting and operation presentation.                       |
| Invocation        | One execution of the CLI with selected arguments, options and execution context.                                |
| Execution Context | Invocation-specific input, output, cancellation, working directory and configuration boundaries.                |
| Dry Run           | Preview of an operation without applying its proposed changes or other unapproved side effects.                 |
| Exit Code         | Process result reported to the calling environment.                                                             |
| TTY               | Interactive terminal interface associated with an input or output stream.                                       |
| Resource          | Authored non-source input required by the application, such as a template, schema or asset.                     |
| Distribution      | Runtime files and package metadata prepared for installation and execution.                                     |
| Developer Command | Project maintenance operation, distinct from the installed application's public commands.                       |

## Principles

- CLI projects MUST use Command-Based Layered Architecture with explicit command, application and terminal responsibilities.
- The model MUST support both JavaScript and TypeScript without prescribing a particular application domain.
- All application commands MUST belong to functional categories from the beginning of development.
- The architecture MUST support growth through category subdivision and independent functional modules without requiring speculative empty directories.
- Application logic MUST remain independent of the command parser and terminal presentation.
- Human and machine consumers MUST be able to understand operation results, failures and relevant planned changes.
- Every public operation MUST have an identifiable contract and an authorized side-effect boundary.
- The application MUST be prepared for npm distribution without requiring an installer or separate release format.
- Dependencies and abstractions MUST address actual needs rather than implement a framework for its own sake.
- Existing code standards MUST govern source-language style; this architecture MUST NOT duplicate their syntax rules.

## Compatibility and References

| Reference                                 | Responsibility                                                       |
| ----------------------------------------- | -------------------------------------------------------------------- |
| [Command Line Interface Guidelines][clig] | Established CLI interaction and output recommendations.              |
| [Node.js process API][node-process]       | Arguments, streams, termination, signals and process behavior.       |
| [Node.js util API][node-util]             | Built-in argument parsing and utilities.                             |
| [Node.js path API][node-path]             | Platform-aware path handling.                                        |
| [Node.js filesystem API][node-fs]         | File operations and resource handling.                               |
| [npm package manifest][npm-package]       | Package metadata, executable registration and distribution contents. |
| [`npm pack`][npm-pack]                      | Local package artifacts and package inspection.                      |
| [`npm publish`][npm-publish]                | Registry publication.                                                |
| [`npm exec`][npm-exec]                      | Execution of package-provided commands.                              |

- JavaScript, TypeScript, Node.js, testing, security and documentation standards MUST govern their respective responsibilities.
- Official runtime, package manager, compiler and selected CLI library behavior MUST take precedence over incompatible local conventions.
- The package MUST declare its supported Node.js versions and maintain compatibility with the actual supported runtime interfaces.
- ESM or CommonJS MUST be selected consistently according to the Node.js standard and package contract.
- TypeScript distribution MUST execute on the declared Node.js runtime without requiring a development compiler on the consumer machine.
- JavaScript projects MUST NOT require a compiler or bundler when their authored source is directly executable.
- Windows, Linux and macOS compatibility MUST be considered from the beginning; restrictions required by the actual workload MUST be explicit.
- A feature working in one shell, operating system or terminal emulator MUST NOT be assumed portable without verification.
- Third-party CLI parsers, prompt libraries and test frameworks MUST remain replaceable implementation choices, not architecture prerequisites.

## Project Structure

The following model identifies canonical locations. Optional categories and lower-level folders are created only where their corresponding content exists.

```text
project/
├── src/
│   ├── commands/
│   │   └── <category>/
│   ├── services/
│   ├── modules/
│   ├── terminal/
│   ├── shared/
│   │   ├── types/
│   │   ├── constants/
│   │   ├── configs/
│   │   ├── utils/
│   │   ├── libs/
│   │   └── errors/
│   └── main.ts
├── resources/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── commands/
│   └── COMMANDS.md
├── scripts/
│   └── SCRIPTS.md
├── build/
│   ├── dist/
│   └── packages/
├── release/
├── package.json
├── package-lock.json
├── tsconfig.json
├── README.md
├── LICENSE
└── .gitignore
```

| Location                   | Responsibility                                                    |
| -------------------------- | ----------------------------------------------------------------- |
| `src/`                       | Authored source code.                                             |
| `src/main.ts` or `src/main.js` | Default executable entry for TypeScript or JavaScript.            |
| `src/commands/`              | Public application command groups, registration and handlers.     |
| `src/services/`              | Application operations and coordination.                          |
| `src/modules/`               | Functional modules with identifiable responsibility.              |
| `src/terminal/`              | Terminal interface, output and human interaction.                 |
| `src/shared/`                | Reusable cross-category implementation resources.                 |
| `resources/`                 | Authored application-owned static resources.                      |
| `tests/`                     | Verification organized by test responsibility.                    |
| `commands/`                  | Public developer-facing project operations and documentation.     |
| `scripts/`                   | Supporting implementation tools and scripts.                      |
| `build/dist/`                | Generated executable distribution files when a build is needed.   |
| `build/packages/`            | Generated npm package archives.                                   |
| `release/`                   | Additional non-npm release artifacts when independently required. |

- Application source MUST reside in `src/` and application command handlers MUST reside under categorized `src/commands/`.
- The entry point, package manifest, applicable lockfile and relevant developer documentation MUST have identifiable locations.
- The tree MUST NOT require empty services, modules, terminal subdivisions, shared categories, resources, test categories or generated output directories.
- Tests and the public developer command interface MUST be provided; supporting scripts MUST be added where actual operations require them. Arbitrary empty files MUST NOT be generated to satisfy the tree.
- The architecture MUST accommodate additional directories and files with established responsibilities.
- Required official tooling structures MUST be respected, with meaningful deviations documented.
- File naming, imports and source organization within each layer MUST follow the applicable language standard.
- Generated content MUST remain separate from authored sources and authoritative resources.
- The root `commands/` directory MUST NOT be confused with installed CLI commands under `src/commands/`.

## Dependency Direction

- The entry point MUST assemble the parser, command handlers, terminal and application dependencies.
- Command handlers MUST depend on application contracts, not implementations of unrelated commands.
- Services MUST coordinate application operations without parsing process arguments, displaying prompts or formatting terminal output.
- Modules MUST expose functionality without depending on the caller's command names, aliases or terminal settings.
- Terminal components MUST consume results, diagnostics and progress information through explicit interfaces.
- Lower-level functionality MUST NOT import command handlers or the entry point.
- Shared code MUST remain free of dependencies on higher-level command, service or terminal details unless an explicit shared interface requires otherwise.
- Circular dependencies MUST be avoided through ownership and interface correction, not hidden through dynamic imports.
- Direct calls and ordinary functions MUST remain acceptable; dependency injection containers, event buses and a separate domain library MUST NOT be compulsory.
- When a GUI, API or another CLI needs the same application functionality, the reusable boundary MUST remain independent of CLI-specific interaction.
- Separating a reusable package MUST follow its actual distribution and ownership requirements rather than be created speculatively.

## Entry Point and Invocation Lifecycle

- Executable entry modules MUST use a valid Node.js shebang where required by npm executable registration.
- The executable MUST initialize its dependencies and register commands once per invocation.
- Importing a reusable command, service or module MUST NOT automatically start the CLI, prompt the user or modify application state.
- Invocation input MUST be obtained from the caller and parsed before the application operation starts.
- Invocation configuration, working directory and relevant streams MUST have identifiable ownership.
- The parser MUST return or propagate invalid-usage and help outcomes without accidentally invoking application operations.
- The entry point MUST establish the final result and process exit code.
- Asynchronous completion MUST be awaited before returning a successful process outcome.
- Abrupt process termination MUST NOT discard required output or interrupt owned cleanup unnecessarily.
- Expected application errors MUST NOT become unhandled promise rejections.
- Explicit signal and cancellation handlers MUST release owned resources and preserve actual operation outcomes.
- The lifecycle MUST terminate naturally when an invocation finishes unless the selected workload explicitly requires a continuing process.

## Command Organization

### Functional Categories

- Every authored application command MUST be assigned to an established functional category under `src/commands/`.
- Commands MUST NOT be placed as uncategorized handler files directly in `src/commands/`.
- Root-level registration or shared command infrastructure files MUST NOT be confused with operation handlers.
- Small projects MUST still use meaningful categories rather than flatten their operations into one directory.
- A category MUST group operations that have a recognizable functional relationship.
- Nested subcategories MUST be introduced when a command group gains distinct responsibilities.
- Category nesting MUST NOT be artificially limited or expanded independently of the public interface and implementation ownership.
- Command registration MUST expose a predictable relationship between public command paths and their handlers.
- Multiple handlers MUST NOT implement the same operation solely to support different spellings.
- Help and version behavior provided by the parser MUST NOT require duplicate custom handler files.
- Cross-category operations MUST be composed through application services or modules rather than by executing another command handler.

### Command Contracts

- Each command MUST define its canonical path, description, accepted arguments, options and intended result.
- Each command MUST identify whether it reads, changes or removes application state, performs external operations or starts a long-running process.
- Contracts MUST identify required inputs, defaults, constraints and relevant failure or cancellation conditions.
- Input conversion MUST occur at the boundary and pass typed or validated values to the application layer.
- Command handlers MUST translate parsed input into an application operation and present its outcome.
- Complex workflows MUST be implemented by the responsible service rather than duplicated inside handlers.
- Command-specific exceptions MUST NOT bypass the shared diagnostic and exit-code contract.
- New operations MUST preserve the architecture's command grouping and invocation behavior.

## Services and Modules

### Services

- Services MUST own application decisions, operation coordination, validation of domain conditions and relevant changes to state.
- Service interfaces MUST accept explicit application inputs rather than raw process arguments or parser objects.
- Services MUST return or propagate meaningful application results and diagnostics.
- Services MUST NOT use console output, terminal colors or interactive prompts as their application contract.
- An operation requiring human confirmation MUST separate the confirmation boundary from its authorized execution.
- A service MUST expose the information needed to implement preview, cancellation and progress where applicable.
- Shared operations involving multiple functional areas MUST have one identifiable owner.
- Consistency, retries, rollback and partial effects MUST follow the actual operation requirements.
- Services MUST NOT be introduced as empty pass-through wrappers when a command can use an existing independent module directly.

### Modules

- Modules MUST own coherent reusable functionality, not unrelated groups of utilities.
- Each substantive module MUST have an identifiable public interface and ownership boundary.
- Private helpers MUST remain near their owning module unless actual reuse warrants sharing.
- Module files and subdirectories MUST follow applicable language standards.
- External systems, persistent stores and filesystem adapters MUST have explicit contracts where they exist.
- An application with persistent data MUST define its ownership and consistency rules without requiring every CLI to contain a database layer.
- Infrastructure directories, adapters and providers MUST be added only when actual integrations need them.
- Independent functional capabilities MUST remain testable without launching the terminal interface.

## Shared Source

- Shared directories MUST be organized by actual cross-category responsibility.
- Shared types MUST describe reusable contracts; command-local or module-local types MUST remain with their owner when not reused.
- Constants MUST represent genuine named values, not mutable global process state.
- Configuration resources MUST distinguish application defaults from user-provided settings.
- Utilities MUST be focused reusable functions without concealed application workflow ownership.
- Libraries and adapters MUST expose an appropriate interface to their actual consumers.
- Shared error types and diagnostic identifiers MUST provide common semantics without absorbing all domain-specific errors into one file.
- A shared directory MUST NOT become a substitute for clear service or module ownership.
- Additional shared subcategories MUST be introduced when they have real reusable content.

## Terminal Layer

- The terminal layer MUST own user-facing output, interactive prompts, presentation formats and progress rendering.
- It MUST NOT own application business rules or directly implement unrelated persistence operations.
- Terminal helpers MUST accept explicit text, result or progress information rather than inspect internal service state.
- Output, prompts, formatters, progress and theme subdirectories MUST be used only when their size or responsibility warrants a subdivision.
- A compact terminal layer MUST remain acceptable when it already provides the agreed interface.
- The terminal layer MUST support both normal human-readable output and structured machine output.
- Color, width, Unicode support and stream interactivity MUST be considered when formatting output.
- Terminal-specific state MUST remain scoped to the current invocation.
- Rendering MUST NOT alter the meaning of the underlying operation result.

## Command Syntax and Discoverability

### Command Grammar

- The public grammar MUST follow the conventional program, command, optional subcommand, positional arguments and options model.
- Command and subcommand names MUST be stable, descriptive and consistent within the application.
- Commands MUST use predictable lowercase names and readable separators for multi-word names.
- Positional arguments MUST have defined order, requiredness and multiplicity.
- Optional parameters MUST use named flags rather than ambiguous positional conventions.
- Long options MUST use the double-hyphen form; short options, when provided, MUST use a single hyphen.
- Value-bearing flags MUST document the supported separated or equals-sign forms.
- The parser MUST handle the end-of-options marker where positional input requires it.
- Unknown commands, unexpected arguments, unsupported flags and invalid values MUST produce useful usage errors.
- Option inheritance, global-option position, combined short options and repeated flags MUST follow the selected parser's documented contract.
- A CLI MUST NOT silently ignore unsupported options or guess incomplete command names without an explicit contract.
- Shell quoting and application argument parsing MUST remain separate concerns.

### Aliases

- Each executable and operation MUST have a canonical public name.
- Optional executable aliases MUST be registered through the package manifest's `bin` field or a supported equivalent installation mechanism.
- Optional command and subcommand aliases MUST resolve to the same canonical handler as the full name.
- Optional short flags MUST represent the same option and semantics as their long form.
- Aliases MUST be unique within their relevant command or option scope.
- Reserved or inherited option names MUST NOT create ambiguous collisions.
- Aliases MUST be visible in the appropriate help output and documentation.
- Commands and nested categories MUST NOT be required to have aliases.
- Removing or changing a released alias MUST be treated as a public compatibility change.
- Machine-readable results MUST identify the canonical operation rather than change their contracts according to the alias used.

### Required Capabilities

| Option    | Short Form    | Required Behavior                                             |
| --------- | ------------- | ------------------------------------------------------------- |
| `--help`    | `-h`            | Present useful application or command-specific help.          |
| `--version` | `-v`            | Report the application's package version.                     |
| `--json`    | None required | Select a machine-readable result contract.                    |
| `--dry-run` | None required | Preview applicable operations without applying their effects. |

- All CLI applications MUST provide the four listed capabilities.
- Help MUST be available for the application and its command hierarchy.
- Version MUST reflect the authoritative package manifest rather than a duplicated constant.
- JSON output MUST follow the machine-readable output requirements.
- Dry-run MUST follow the preview contract for every mutating or externally consequential operation.
- A command that performs only a read MUST accept dry-run as a documented read-only no-op or report that preview is not applicable without mutation; it MUST NOT perform an undocumented different operation.
- Additional options such as `--verbose`, `--quiet`, `--no-color`, `--no-interactive`, `--yes` and `--force` MUST be added only when their behavior is needed.
- Optional short names MUST NOT conflict with the reserved meanings of required flags.
- Help and version requests MUST NOT execute a mutating operation.
- Unsupported or conflicting option combinations MUST fail clearly.

## Input and Configuration

- Arguments and options MUST be validated for requiredness, types, domains, paths and applicable constraints before use.
- Explicitly supplied zero, false, empty and missing values MUST remain distinguishable.
- Configuration sources and their precedence MUST be documented.
- Command-line overrides MUST have a predictable relationship to environment variables, configuration files and application defaults.
- User settings, project settings, runtime environment and packaged defaults MUST remain separate where they have distinct ownership.
- Configuration discovery MUST respect the user's selected project and working directory.
- A malformed configuration MUST produce a useful diagnostic rather than silently fall back to an unrelated project.
- Default configuration MUST NOT contain real credentials or environment-specific secret values.
- Secrets MUST use approved input mechanisms and MUST NOT be encouraged as ordinary command-line values visible in command history or process information.
- Untrusted configuration, input files and piped data MUST be validated before causing application operations.
- File and schema requirements defined by another rule set MUST remain owned by that rule set.

## Interactive and Noninteractive Execution

- CLI operations MUST support predictable noninteractive execution with sufficient arguments or configuration.
- Prompts MUST only be presented when interaction is appropriate and the required input and output streams support it.
- A noninteractive invocation lacking required input MUST fail with an actionable diagnostic identifying how to supply it.
- JSON mode MUST disable interactive prompts and waiting for terminal-only confirmation.
- Interactive questions MUST state what input is required and the effect of significant choices.
- Defaults and destructive choices MUST be distinguishable.
- Cancellation MUST leave the application in the documented state without claiming success.
- A confirmation flag MUST NOT authorize operations beyond the defined command scope.
- A force option MUST NOT bypass validation, identity or security controls unrelated to its declared behavior.
- Confirmation MUST occur before an authorized consequential operation applies its changes.
- The architecture MUST NOT require a particular prompt library or full-screen terminal interface.

## Dry Run and Change Planning

- Dry-run support MUST be implemented as a real preview contract rather than a cosmetic message.
- A preview MUST identify the affected operations, targets and relevant expected changes before execution.
- A dry-run invocation MUST NOT create, modify or delete target files, persistent data, remote state or other application resources.
- A dry-run invocation MUST NOT perform deployments, publish packages, invoke irreversible external jobs or trigger hidden mutation through subprocesses.
- Reads and validation needed to calculate a preview MUST remain within the authorized scope.
- Preview MUST NOT require production credentials unless an authorized read operation genuinely requires them.
- Where exact outcomes cannot be known without execution, the plan MUST identify the uncertainty instead of inventing a result.
- A preview of a destructive operation MUST clearly distinguish removal from creation and modification.
- An operation and its preview MUST share the relevant planning, validation and target-selection logic.
- Actual execution MUST revalidate conditions that can change after the preview.
- A successful preview MUST NOT be described as a completed mutation or guarantee that later execution will succeed.
- A dry-run result MUST support JSON output and preserve meaningful operation identifiers, intended effects and warnings.
- Unsupported preview behavior MUST fail explicitly before mutation; the flag MUST NOT be silently ignored.
- Tests for write-capable operations MUST verify that preview leaves their targets unchanged.

## Human Output and Operation Progress

### KISS Presentation

- Output MUST be concise, clear, structured and proportional to the actual operation.
- Each significant stage of a multi-step operation MUST be described so a human and an agent can understand its purpose and actual status.
- Trivial single-step commands MUST NOT be expanded into artificial multi-stage narratives.
- Stage descriptions MUST identify actions rather than expose irrelevant internal call sequences.
- An operation MUST NOT report a stage completed before its actual completion.
- A meaningful final result MUST identify success, failure, cancellation or partial completion.
- Result summaries MUST include useful affected targets, counts or next actions when those values are relevant and known.
- Progress MUST NOT be confused with confirmation of correctness.
- Repeated polling, insignificant internal steps and decorative messages MUST NOT overwhelm the primary result.

### Statuses

| Status  | Meaning                                        |
| ------- | ---------------------------------------------- |
| INFO    | Useful operation context or current stage.     |
| SUCCESS | Confirmed successful stage or operation.       |
| WARNING | Nonfatal condition requiring attention.        |
| ERROR   | Failed condition or operation.                 |
| DEBUG   | Additional technical diagnostics when enabled. |

- Status names, symbols and formatting MUST remain consistent across commands.
- A warning MUST NOT be falsely described as a success or fatal error.
- An error MUST NOT be hidden behind a success summary.
- Status meaning MUST remain readable without color or special symbols.
- Interactive indicators, animations and spinners MUST be disabled or replaced with concise line-based output when terminal capabilities do not support them.
- Progress counts or percentages MUST NOT be invented when the total work is unknown.
- Concurrent operations MUST preserve meaningful stage and diagnostic attribution.
- Sensitive input and confidential result data MUST NOT be exposed by verbose or progress output.

## Streams and Machine-Readable Output

### Standard Streams

- Standard input MUST be used only for documented input or interactive requests.
- Standard output MUST carry the command's primary result.
- Standard error MUST carry human-facing diagnostics, progress and auxiliary messaging when separation is needed.
- Diagnostics MUST NOT corrupt data written to `stdout` for pipelines or automation.
- Output behavior MUST account for `stdout` and `stderr` having different terminal capabilities.
- Closed pipes, stream failures and cancellation MUST follow the runtime's supported handling and not be reported as successful delivery.
- Output writes MUST complete or be properly accounted for before process termination.

### JSON Contract

- Every CLI MUST provide a documented JSON mode suitable for scripts and AI agents.
- The normal JSON result MUST be a single valid JSON value written to `stdout` without terminal decorations, extra prose or mixed progress records.
- Supported JSON modes MUST include success, validation failure, runtime failure, cancellation and dry-run outcomes as appropriate to the command.
- Machine-readable failure MUST be accompanied by the applicable nonzero exit code.
- A result contract MUST distinguish operation status, canonical command identity, returned data, warnings and errors where relevant.
- The application MUST document its actual output schema, including any optional fields and command-specific data contracts.
- Generic field names MUST remain consistent within a CLI; this architecture MUST NOT impose a universal domain-data schema.
- Meaningful stage information MUST be available in the JSON result when it helps automation, without interleaving arbitrary text on `stdout`.
- Diagnostic details in JSON MUST remain accurate, actionable and free of confidential information.
- JSON mode MUST suppress interactive prompts, ANSI escapes and terminal-only progress rendering.
- Help and version with JSON mode MUST either produce documented valid JSON or report a documented unsupported combination as a machine-readable usage error.
- Streaming output such as `NDJSON` MUST use an explicitly documented format and MUST NOT silently replace the normal JSON contract.
- Output changes affecting existing automation MUST be treated as public interface compatibility changes.

## Diagnostics and Process Outcomes

### Error Information

- Expected failures MUST use a consistent diagnostic representation appropriate to their category.
- Diagnostics MUST identify the failed operation or stage, failure reason and affected subject when known.
- File paths, property paths, line and column numbers MUST be included when available and relevant.
- A diagnostic MUST identify an actionable resolution when the correct action is known.
- Stable error identifiers MUST be used where automation or support workflows depend on distinguishing failures.
- Error causes MUST be retained for authorized technical diagnosis without exposing them indiscriminately.
- User-facing errors MUST NOT merely print generic exception names when useful context is available.
- Stack traces MUST NOT dominate ordinary output; detailed diagnostic modes MUST preserve confidentiality.
- Unknown causes, unavailable locations and uncertain recovery MUST be stated honestly.
- Multiple independent validation failures MUST be reported together when feasible and safe.
- Errors MUST NOT be swallowed, converted into successful return values or retried without an appropriate policy.

### Exit Codes

| Code | Default Meaning                                                           |
| ---- | ------------------------------------------------------------------------- |
| 0    | Successful operation, help, version or successful preview.                |
| 1    | Application failure, failed validation or another unsuccessful operation. |
| 2    | Invalid command usage or argument/option error.                           |

- Each CLI MUST provide documented process outcomes compatible with its target environment.
- Zero MUST represent successful completion under the applicable command contract.
- Failed execution MUST return a nonzero code rather than rely solely on text or JSON.
- Additional codes MUST have defined meanings when needed.
- Established ecosystem-specific exit conventions MUST be preserved where they take precedence over the fallback table.
- Signal or interruption behavior MUST follow the platform and runtime contract.
- A cancellation, partial failure or failed rollback MUST NOT be represented as unconditional success.
- The JSON result, human-facing summary and process outcome MUST agree.
- The entry point MUST preserve required output and cleanup rather than force immediate exit prematurely.

## Cancellation and Long-Running Operations

- Operations with significant duration MUST define cancellation behavior and bounded cleanup where possible.
- Cancellation MUST reach owned asynchronous work, subprocesses or external operations when supported.
- An interrupted operation MUST identify whether changes were applied, rolled back or remain uncertain.
- External retries MUST respect authorization, timeouts, idempotency and actual failure categories.
- An application MUST NOT silently repeat destructive or externally consequential operations.
- Interactive cancellation, process signals and explicit application cancellation MUST be integrated without duplicating unrelated logic.
- Long-running work MUST provide meaningful state or progress when its execution contract needs it.
- Temporary files, locks, streams and child processes MUST have identifiable lifecycle owners.

## Filesystem and Cross-Platform Operation

- Paths MUST be resolved using the actual invocation, project or installed-resource boundary.
- Current working directory MUST NOT be confused with the installed package location.
- Resource paths MUST be resolvable from the deployed module or explicit installation contract.
- User-provided paths MUST be validated for the operation's permitted access scope.
- Path traversal, symlinks, case sensitivity, drive letters and platform-specific reserved names MUST be considered when relevant.
- Shell commands MUST NOT be assembled from untrusted input through unsafe string concatenation.
- Subprocess arguments MUST retain argument boundaries.
- Destructive operations MUST verify their target and required authorization before execution.
- File generation and updates MUST preserve required encoding, existing data and consistency.
- Temporary outputs MUST be stored and removed under their intended ownership.
- Filesystem errors MUST expose useful location and operation context without exposing unrelated private information.
- Windows, Linux and macOS behavior MUST be verified according to the declared platform support.
- Shell-specific commands and completion scripts MUST NOT be assumed available on every supported platform.

## Resources

- The `resources/` directory MUST contain application-owned static resources when such resources are needed.
- Resource categories can include templates, schemas, locales, assets, data and other meaningful project-specific files or directories.
- A resource category MUST NOT be created solely because it appears in the architecture.
- Resources MUST remain distinct from authored executable source, generated artifacts and user-created mutable data.
- Templates MUST preserve documented placeholders, supported output semantics and safe path handling.
- Application-owned schemas MUST describe the application's actual contracts.
- Authoritative schemas, examples and templates owned by selected external or LuaHub rule sets MUST remain with their owning rule sets rather than be duplicated into `resources/`.
- Bundling externally owned resources, when required for offline distribution, MUST retain their provenance, version, license and synchronization contract; a generated copy MUST NOT become a second source of truth.
- Localized messages MUST preserve their functional meaning and variable placeholders.
- Runtime resources MUST be included in the distributable package when required.
- Resource lookup MUST work after npm installation and when invoked from an unrelated working directory.
- Credentials, personal settings, application caches and mutable user data MUST NOT be stored in packaged resources.
- License and attribution requirements of redistributed resources MUST be preserved.

## Security and State Integrity

- The CLI MUST treat command input, environment values, files, remote responses and plugin inputs as potentially untrusted.
- Public commands MUST enforce applicable authorization and resource boundaries.
- Secret handling MUST follow the security standard, including command history, process environment, logs and output exposure.
- Generated files MUST NOT escape their authorized destination through uncontrolled template names or relative paths.
- Code execution, network effects and installation of dependencies MUST remain within the operation's declared and authorized purpose.
- Privilege elevation MUST NOT be introduced merely to bypass permission failures.
- Confirmation, force and dry-run semantics MUST NOT weaken access-control or input-validation requirements.
- Operations with multiple persistent effects MUST account for partial failure, consistent completion and relevant recovery.
- Concurrent invocations MUST have a defined consistency strategy when they can modify the same state.
- Plugins or dynamic executable extensions MUST be introduced only when needed and MUST have explicit trust and compatibility boundaries.
- Diagnostics, package artifacts and caches MUST NOT inadvertently include confidential environment settings or user data.

## Optional Libraries

| Library                   | Responsibility                                    | Main Project License |
| ------------------------- | ------------------------------------------------- | -------------------- |
| [Commander.js][commander] | Argument, option and subcommand parsing and help. | MIT                  |
| [Inquirer.js][inquirer]   | Interactive prompts and forms.                    | MIT                  |
| [Chalk][chalk]            | Terminal color and style.                         | MIT                  |
| [Ajv][ajv]                | JSON Schema validation.                           | MIT                  |
| [Vitest][vitest]          | Test execution and verification tools.            | MIT                  |

- Listed libraries MUST remain optional suggestions rather than dependencies required by this architecture.
- Projects MUST select libraries only for actual needs and according to user-approved dependency policy.
- Built-in Node.js argument parsing, streams, readline and testing facilities MUST remain acceptable when sufficient.
- A project MUST use the selected library's documented APIs and supported versions.
- Library alternatives MUST preserve the public command and output contracts.
- Runtime dependencies MUST be distinguished from development-only test and build dependencies.
- Actual selected versions, transitive licenses, notices and redistributed bundled material MUST be evaluated under the applicable licensing and security requirements.
- The table identifies the main project license, not a guarantee about all transitive or bundled components.

## Tests

- The applicable testing standard MUST govern test creation, authorized execution and reporting.
- Tests MUST reside under `tests/` and be categorized by their actual unit, integration or end-to-end responsibilities.
- Pure application modules and services MUST support isolated verification without starting a terminal session.
- Unit coverage MUST include meaningful parser-independent operation behavior where independent application decisions require verification.
- Command tests MUST verify canonical command selection, supported aliases, argument validation and relevant options.
- CLI process tests MUST verify `stdout`, `stderr`, exit behavior, help, version and JSON results.
- JSON tests MUST parse actual `stdout` as JSON and check failure as well as success.
- Dry-run tests MUST verify planned effects and unchanged actual state.
- Interactive tests MUST account for noninteractive mode, missing input, cancellation and appropriate confirmation.
- Filesystem tests MUST use isolated temporary targets and prevent accidental writes to user projects.
- Packaged CLI tests MUST verify the actual installed or extracted package and resource resolution from another working directory.
- Supported platform and runtime combinations MUST receive appropriate actual checks.
- Test code and fixtures MUST NOT depend on live credentials or production resources.
- Checks not executed or unavailable MUST be reported accurately.

## Developer Commands and Scripts

- Public developer operations MUST be exposed through the root `commands/` interface when project-specific command files are provided.
- `commands/COMMANDS.md` MUST identify each public developer command, prerequisites, inputs and effects.
- Native npm scripts MUST provide or delegate to the corresponding build, test and package operations consistently.
- Script implementation and supporting tooling MUST reside in `scripts/` when separate implementation files are needed.
- `scripts/SCRIPTS.md` MUST identify the scripts and their responsibilities.
- Scripts MUST be grouped by real categories when their number or purpose warrants it.
- Developer commands MUST work from their intended working-directory contract rather than accidental location assumptions.
- Build, test, pack, publication and cleanup MUST preserve distinct effects and authorization boundaries.
- A normal build or test MUST NOT publish a package, change production data or increment a release version without authorization.
- Cleanup MUST target generated project outputs rather than unrelated user data.
- Scripts MUST NOT duplicate application commands or their business logic.
- Platform-specific wrappers MUST delegate consistently to a shared operation when needed rather than maintaining divergent implementations.

## Build and Distribution

### Build Outputs

- Generated executable JavaScript MUST be placed in `build/dist/` when compilation or bundling is needed.
- Directly executable JavaScript source MUST NOT be copied into an artificial `build/dist/` solely to imitate a TypeScript workflow.
- Source maps, declarations and other generated files MUST be included only when their actual distribution or debugging requirements justify them.
- npm package archives prepared locally MUST reside in `build/packages/`.
- `build/` MUST contain generated or disposable output, not authoritative source, private credentials or durable user data.
- `release/` MUST exist only when independently useful non-npm distributables are produced.
- Generated outputs MUST NOT be duplicated in `release/` without a delivery requirement.
- Build preparation MUST preserve runtime module resolution, required resource paths and executable entry behavior.
- A failed build MUST NOT leave stale output identified as successfully rebuilt.

### npm Package

- The package MUST have a valid `package.json` identifying its name, version and relevant runtime contract.
- The manifest MUST define `bin` entries for the canonical executable and configured executable aliases.
- Every `bin` target MUST exist in the distributable package and have the Node.js executable entry behavior expected by npm.
- The `bin` mapping MUST NOT point to TypeScript source requiring an undeclared compiler or unsupported runtime.
- Required package entry paths and module format MUST match the produced distribution.
- A package `files` allowlist or equivalent verified package inclusion policy MUST identify runtime code and required resources.
- Package archives MUST NOT include tests, confidential configuration, unrelated generated outputs, local caches or earlier package archives unless an explicit distribution contract requires an appropriate non-confidential file.
- Package metadata MUST define appropriate licensing, supported runtime versions and package information.
- A `package-lock.json` MUST be maintained for projects using npm; consumer installation and dependency-lock behavior MUST follow npm's actual distribution contract.
- Runtime dependencies MUST be installable on the supported consumer environment.
- Development-only dependencies MUST NOT be required merely to execute an installed package.
- The canonical executable name, aliases and npm package name MUST be documented separately when they differ.
- The package MUST support its documented global installation and npm execution workflows.
- A reusable programmatic API MUST be exported only when the project maintains that separate interface.

### Packaging and Publication

- A package MUST be prepared from the intended source revision and build output.
- The intended distribution contents MUST be inspected through an appropriate npm packaging check before publication.
- Local archives MUST be installable and verifiable without publication.
- The actual package archive or equivalently verified distribution MUST be the artifact selected for release.
- Public registry name, scope, access, version and tag MUST be explicit and authorized.
- Publication MUST NOT be triggered by an ordinary install, build, dry-run or test operation.
- Package versions MUST follow the project's versioning and public compatibility policy.
- The same published version MUST NOT be treated as mutable source storage.
- A failed package or publication operation MUST NOT be reported as successful delivery.
- Independent standalone executable distribution MUST follow its own verified build, platform and licensing requirements.

## Documentation and Compatibility

- `README.md` MUST describe installation, supported runtime, invocation and essential usage.
- Each command MUST have discoverable help identifying its purpose, input syntax, options and aliases.
- Examples MUST illustrate actual supported behavior rather than invented commands.
- Documentation MUST identify JSON mode, dry-run applicability, exit codes and relevant interactive behavior.
- Consequential operations MUST document their effects, confirmation, preview and recovery expectations.
- Relevant configuration discovery, precedence, resources and credentials MUST be described without publishing sensitive values.
- Shell completion MUST be provided only when supported and useful; generated completion definitions MUST match the actual command contract.
- Command names, flags, aliases, structured output and exit-code behavior MUST be treated as public interfaces.
- Breaking changes MUST be handled by the applicable versioning and release policy.
- Documentation, examples and tests MUST be updated when an authorized change affects a public interface.

## Example and Template Resources

The resources are intentionally generic and independent of application domains. The executable example illustrates built-in Node.js facilities; the TypeScript template is a starting point for the same architecture. Resource filenames use library example/template suffixes; follow their setup instructions when assembling a project.

| Resource | File                                                                                                                 |
| -------- | -------------------------------------------------------------------------------------------------------------------- |
| Example  | [command-contract.exm.md][examples-command-contract-exm-md]                                                          |
| Example  | [javascript/README.exm.md][examples-javascript-readme-exm-md]                                                        |
| Example  | [javascript/commands/COMMANDS.exm.md][examples-javascript-commands-commands-exm-md]                                  |
| Example  | [javascript/package.exm.json][examples-javascript-package-exm-json]                                                  |
| Example  | [javascript/resources/templates/message.exm.txt][examples-javascript-resources-templates-message-exm-txt]            |
| Example  | [javascript/scripts/SCRIPTS.exm.md][examples-javascript-scripts-scripts-exm-md]                                      |
| Example  | [javascript/scripts/pack.exm.mjs][examples-javascript-scripts-pack-exm-mjs]                                          |
| Example  | [javascript/src/commands/file/CreateCommand.exm.mjs][examples-javascript-src-commands-file-createcommand-exm-mjs]    |
| Example  | [javascript/src/main.exm.mjs][examples-javascript-src-main-exm-mjs]                                                  |
| Example  | [javascript/src/services/FileService.exm.mjs][examples-javascript-src-services-fileservice-exm-mjs]                  |
| Example  | [javascript/src/terminal/Output.exm.mjs][examples-javascript-src-terminal-output-exm-mjs]                            |
| Example  | [javascript/tests/e2e/cli.test.exm.mjs][examples-javascript-tests-e2e-cli-test-exm-mjs]                              |
| Example  | [resource-ownership.exm.md][examples-resource-ownership-exm-md]                                                      |
| Template | [command-contract.tmp.md][templates-command-contract-tmp-md]                                                         |
| Template | [typescript/README.tmp.md][templates-typescript-readme-tmp-md]                                                       |
| Template | [typescript/commands/COMMANDS.tmp.md][templates-typescript-commands-commands-tmp-md]                                 |
| Template | [typescript/package.tmp.json][templates-typescript-package-tmp-json]                                                 |
| Template | [typescript/scripts/SCRIPTS.tmp.md][templates-typescript-scripts-scripts-tmp-md]                                     |
| Template | [typescript/scripts/pack.tmp.mjs][templates-typescript-scripts-pack-tmp-mjs]                                         |
| Template | [typescript/src/commands/general/InfoCommand.tmp.mts][templates-typescript-src-commands-general-infocommand-tmp-mts] |
| Template | [typescript/src/main.tmp.mts][templates-typescript-src-main-tmp-mts]                                                 |
| Template | [typescript/src/services/InfoService.tmp.mts][templates-typescript-src-services-infoservice-tmp-mts]                 |
| Template | [typescript/src/terminal/Output.tmp.mts][templates-typescript-src-terminal-output-tmp-mts]                           |
| Template | [typescript/tests/e2e/cli.test.tmp.mjs][templates-typescript-tests-e2e-cli-test-tmp-mjs]                             |
| Template | [typescript/tsconfig.tmp.json][templates-typescript-tsconfig-tmp-json]                                               |
| Example | [javascript/tests/unit/FileService.test.exm.mjs][examples-javascript-tests-unit-fileservice-test-exm-mjs] |

## Procedures

### Introduce a CLI Project

Prerequisites: the application's purpose, platform support, language and expected distribution are established.

1. Establish canonical executable identity and the package manifest.
2. Assign commands to meaningful functional categories.
3. Identify independent application operations, terminal responsibilities and required resources.
4. Implement command parsing, required flags and documented output behavior.
5. Establish tests, developer commands and package preparation.
6. Verify execution on the intended runtime and inspect distribution contents.

Result: a scalable CLI whose public interface and npm package boundary are identifiable.

### Add a Public Command

Prerequisites: an authorized operation and existing command hierarchy are known.

1. Select the owning category and canonical command path.
2. Define input, result, failure, alias and side-effect contracts.
3. Reuse or implement the responsible application operation independently of the terminal.
4. Register the handler, help and relevant required flags.
5. Add preview behavior when the operation can mutate state or perform consequential external work.
6. Add verification and update public documentation.

Result: a discoverable command with coherent human, automated and preview behavior.

### Prepare an npm Release

Prerequisites: an authorized release, selected source version, intended registry and applicable verification requirements.

1. Resolve the package manifest, runtime requirements and required resources.
2. Build the executable distribution when needed and prepare the package archive.
3. Inspect the actual package contents and verify the installed executable, aliases and resources.
4. Record verification outcomes and any checks not executed.
5. Publish the approved artifact only under the authorized package identity, version and access settings.

Result: an identifiable npm distribution with an accurately reported publication outcome.

## Validation Criteria

| Requirement                                                                          | Verification condition                                                                                              |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| [Principles][principles]                                                             | Command-based layers, npm readiness, scalability and side-effect ownership are established.                         |
| [Compatibility and References][compatibility-and-references]                         | Supported JavaScript or TypeScript runtime, tools and platform behavior are identified.                             |
| [Project Structure][project-structure]                                               | Authored source, categorized commands, static resources, developer tools and build outputs have distinct locations. |
| [Dependency Direction][dependency-direction]                                         | Application operations are independent of terminal and command implementations.                                     |
| [Entry Point and Invocation Lifecycle][entry-point-and-invocation-lifecycle]         | Initialization, argument parsing, cleanup and final process outcomes follow the runtime contract.                   |
| [Command Organization][command-organization]                                         | Canonical categorized commands have discoverable contracts and identifiable handlers.                               |
| [Services and Modules][services-and-modules]                                         | Application operations and functional capabilities are independently testable and have clear ownership.             |
| [Shared Source][shared-source]                                                       | Shared artifacts have genuine reuse and preserve domain ownership.                                                  |
| [Terminal Layer][terminal-layer]                                                     | Interaction and rendering are separated from application decisions.                                                 |
| [Command Syntax and Discoverability][command-syntax-and-discoverability]             | Grammar, aliases, help, version, JSON and preview behavior are consistent and discoverable.                         |
| [Input and Configuration][input-and-configuration]                                   | Input validation, configuration precedence and secret boundaries are enforced.                                      |
| [Interactive and Noninteractive Execution][interactive-and-noninteractive-execution] | Prompts, cancellation and authorization remain predictable for humans and automation.                               |
| [Dry Run and Change Planning][dry-run-and-change-planning]                           | Preview accurately identifies intended effects without applying changes.                                            |
| [Human Output and Operation Progress][human-output-and-operation-progress]           | Significant steps, statuses and final results are clear and accurate.                                               |
| [Streams and Machine-Readable Output][streams-and-machine-readable-output]           | Primary output, diagnostics and valid structured results agree with the documented contract.                        |
| [Diagnostics and Process Outcomes][diagnostics-and-process-outcomes]                 | Errors, locations, resolutions and nonzero outcomes reflect observed failures.                                      |
| [Cancellation and Long-Running Operations][cancellation-and-long-running-operations] | Owned work, resources and partial effects have defined handling.                                                    |
| [Filesystem and Cross-Platform Operation][filesystem-and-cross-platform-operation]   | Path, resource, subprocess and platform behavior match authorized boundaries.                                       |
| [Resources][resources]                                                               | Runtime resources are included without duplicating external authoritative rule-set data.                            |
| [Security and State Integrity][security-and-state-integrity]                         | Trust, access, concurrency and persistent changes meet applicable controls.                                         |
| [Optional Libraries][optional-libraries]                                             | Dependency choices and licenses are identified without mandating unnecessary libraries.                             |
| [Tests][tests]                                                                       | Actual command, preview, output and distribution verification is identifiable.                                      |
| [Developer Commands and Scripts][developer-commands-and-scripts]                     | Maintenance interfaces, implementation tools and publication boundaries are documented.                             |
| [Build and Distribution][build-and-distribution]                                     | Executable artifacts and verified npm packages are prepared with correct manifest and inclusion rules.              |
| [Documentation and Compatibility][documentation-and-compatibility]                   | Public contracts, installation, output and changes are documented.                                                  |

<!-- LINKS -->

[examples-command-contract-exm-md]: ./examples/command-contract.exm.md
[examples-javascript-readme-exm-md]: ./examples/javascript/README.exm.md
[examples-javascript-commands-commands-exm-md]: ./examples/javascript/commands/COMMANDS.exm.md
[examples-javascript-package-exm-json]: ./examples/javascript/package.exm.json
[examples-javascript-resources-templates-message-exm-txt]: ./examples/javascript/resources/templates/message.exm.txt
[examples-javascript-scripts-scripts-exm-md]: ./examples/javascript/scripts/SCRIPTS.exm.md
[examples-javascript-scripts-pack-exm-mjs]: ./examples/javascript/scripts/pack.exm.mjs
[examples-javascript-src-commands-file-createcommand-exm-mjs]: ./examples/javascript/src/commands/file/CreateCommand.exm.mjs
[examples-javascript-src-main-exm-mjs]: ./examples/javascript/src/main.exm.mjs
[examples-javascript-src-services-fileservice-exm-mjs]: ./examples/javascript/src/services/FileService.exm.mjs
[examples-javascript-src-terminal-output-exm-mjs]: ./examples/javascript/src/terminal/Output.exm.mjs
[examples-javascript-tests-e2e-cli-test-exm-mjs]: ./examples/javascript/tests/e2e/cli.test.exm.mjs
[examples-resource-ownership-exm-md]: ./examples/resource-ownership.exm.md
[templates-command-contract-tmp-md]: ./templates/command-contract.tmp.md
[templates-typescript-readme-tmp-md]: ./templates/typescript/README.tmp.md
[templates-typescript-commands-commands-tmp-md]: ./templates/typescript/commands/COMMANDS.tmp.md
[templates-typescript-package-tmp-json]: ./templates/typescript/package.tmp.json
[templates-typescript-scripts-scripts-tmp-md]: ./templates/typescript/scripts/SCRIPTS.tmp.md
[templates-typescript-scripts-pack-tmp-mjs]: ./templates/typescript/scripts/pack.tmp.mjs
[templates-typescript-src-commands-general-infocommand-tmp-mts]: ./templates/typescript/src/commands/general/InfoCommand.tmp.mts
[templates-typescript-src-main-tmp-mts]: ./templates/typescript/src/main.tmp.mts
[templates-typescript-src-services-infoservice-tmp-mts]: ./templates/typescript/src/services/InfoService.tmp.mts
[templates-typescript-src-terminal-output-tmp-mts]: ./templates/typescript/src/terminal/Output.tmp.mts
[templates-typescript-tests-e2e-cli-test-tmp-mjs]: ./templates/typescript/tests/e2e/cli.test.tmp.mjs
[templates-typescript-tsconfig-tmp-json]: ./templates/typescript/tsconfig.tmp.json
[terminology]: #terminology
[principles]: #principles
[compatibility-and-references]: #compatibility-and-references
[project-structure]: #project-structure
[dependency-direction]: #dependency-direction
[entry-point-and-invocation-lifecycle]: #entry-point-and-invocation-lifecycle
[command-organization]: #command-organization
[functional-categories]: #functional-categories
[command-contracts]: #command-contracts
[services-and-modules]: #services-and-modules
[services]: #services
[modules]: #modules
[shared-source]: #shared-source
[terminal-layer]: #terminal-layer
[command-syntax-and-discoverability]: #command-syntax-and-discoverability
[command-grammar]: #command-grammar
[aliases]: #aliases
[required-capabilities]: #required-capabilities
[input-and-configuration]: #input-and-configuration
[interactive-and-noninteractive-execution]: #interactive-and-noninteractive-execution
[dry-run-and-change-planning]: #dry-run-and-change-planning
[human-output-and-operation-progress]: #human-output-and-operation-progress
[kiss-presentation]: #kiss-presentation
[statuses]: #statuses
[streams-and-machine-readable-output]: #streams-and-machine-readable-output
[standard-streams]: #standard-streams
[json-contract]: #json-contract
[diagnostics-and-process-outcomes]: #diagnostics-and-process-outcomes
[error-information]: #error-information
[exit-codes]: #exit-codes
[cancellation-and-long-running-operations]: #cancellation-and-long-running-operations
[filesystem-and-cross-platform-operation]: #filesystem-and-cross-platform-operation
[resources]: #resources
[security-and-state-integrity]: #security-and-state-integrity
[optional-libraries]: #optional-libraries
[tests]: #tests
[developer-commands-and-scripts]: #developer-commands-and-scripts
[build-and-distribution]: #build-and-distribution
[build-outputs]: #build-outputs
[npm-package]: https://docs.npmjs.com/files/package.json/
[packaging-and-publication]: #packaging-and-publication
[documentation-and-compatibility]: #documentation-and-compatibility
[example-and-template-resources]: #example-and-template-resources
[procedures]: #procedures
[introduce-a-cli-project]: #introduce-a-cli-project
[add-a-public-command]: #add-a-public-command
[prepare-an-npm-release]: #prepare-an-npm-release
[validation-criteria]: #validation-criteria
[clig]: https://clig.dev/
[node-process]: https://nodejs.org/api/process.html
[node-util]: https://nodejs.org/api/util.html
[node-path]: https://nodejs.org/api/path.html
[node-fs]: https://nodejs.org/api/fs.html
[npm-pack]: https://docs.npmjs.com/cli/pack/
[npm-publish]: https://docs.npmjs.com/cli/publish/
[npm-exec]: https://docs.npmjs.com/cli/exec/
[commander]: https://github.com/tj/commander.js
[inquirer]: https://github.com/SBoudrias/Inquirer.js
[chalk]: https://github.com/chalk/chalk
[ajv]: https://github.com/ajv-validator/ajv
[vitest]: https://github.com/vitest-dev/vitest

[examples-javascript-tests-unit-fileservice-test-exm-mjs]: ./examples/javascript/tests/unit/FileService.test.exm.mjs
