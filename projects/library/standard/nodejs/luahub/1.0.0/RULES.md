---
version: "1.0.0"
language: en
---

# Node.js

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
   - [Authoritative References][authoritative-references]
   - [Runtime Version Policy][runtime-version-policy]
- [Resources][resources]
- [Source and Execution Organization][source-and-execution-organization]
- [Modules][modules]
   - [Module Format][module-format]
   - [Resolution and Imports][resolution-and-imports]
   - [Interoperability][interoperability]
   - [TypeScript Execution][typescript-execution]
- [Packages][packages]
   - [Manifest Contract][manifest-contract]
   - [Dependencies][dependencies]
   - [Lockfiles and Installation][lockfiles-and-installation]
   - [Workspaces][workspaces]
- [Developer Scripts][developer-scripts]
- [Configuration and Environment][configuration-and-environment]
   - [Configuration Sources][configuration-sources]
   - [Secrets and Logging][secrets-and-logging]
- [Process Lifecycle][process-lifecycle]
   - [Startup][startup]
   - [Exit and Signals][exit-and-signals]
   - [Graceful Shutdown][graceful-shutdown]
- [Command-Line Interfaces][command-line-interfaces]
- [Event Loop and Asynchronous Work][event-loop-and-asynchronous-work]
   - [Event Loop][event-loop]
   - [Asynchronous API Contracts][asynchronous-api-contracts]
- [Cancellation and Timeouts][cancellation-and-timeouts]
- [Timers and Scheduling][timers-and-scheduling]
- [Errors and Diagnostics][errors-and-diagnostics]
- [Events and Async Context][events-and-async-context]
- [Filesystem and Paths][filesystem-and-paths]
   - [Paths and Access][paths-and-access]
   - [Reads and Writes][reads-and-writes]
   - [Directories and Watchers][directories-and-watchers]
- [Buffers and Encoding][buffers-and-encoding]
- [Streams][streams]
   - [Ownership and Composition][ownership-and-composition]
   - [Backpressure and Limits][backpressure-and-limits]
- [Child Processes][child-processes]
- [Workers and Parallel Execution][workers-and-parallel-execution]
- [Networking][networking]
   - [HTTP Clients][http-clients]
   - [HTTP Servers][http-servers]
   - [Sockets, DNS and TLS][sockets-dns-and-tls]
- [Security][security]
   - [Execution Trust][execution-trust]
   - [Dependency and Supply Chain][dependency-and-supply-chain]
   - [Cryptography][cryptography]
- [Native Addons][native-addons]
- [Performance and Resource Management][performance-and-resource-management]
- [Packaging and Distribution][packaging-and-distribution]
- [Testing][testing]
   - [Runtime Verification][runtime-verification]
   - [Isolation and System Verification][isolation-and-system-verification]
- [Implementation Stability][implementation-stability]
- [Procedures][procedures]
   - [Introduce a Node.js Runtime Capability][introduce-a-nodejs-runtime-capability]
   - [Prepare a Package Change][prepare-a-package-change]
   - [Prepare Resource Lifecycle][prepare-resource-lifecycle]
   - [Investigate Runtime Performance][investigate-runtime-performance]
   - [Upgrade Node.js][upgrade-nodejs]
- [Validation Criteria][validation-criteria]

## Terminology

| Term              | Definition                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------ |
| Node.js           | JavaScript runtime providing ECMAScript execution and platform APIs outside the browser.                     |
| Runtime           | Executing Node.js version and its associated runtime capabilities.                                           |
| LTS               | Long-term support release line governed by the Node.js release policy.                                       |
| ESM               | ECMAScript module format.                                                                                    |
| CommonJS          | Node.js module format using `require` and `module.exports`.                                                      |
| Package           | Source or distribution unit with a `package.json` contract.                                                    |
| Package Scope     | Directory hierarchy governed by its applicable `package.json`.                                                 |
| Entry Point       | Supported module or executable through which a consumer starts or imports functionality.                     |
| Lockfile          | Package-manager-generated dependency resolution record.                                                      |
| Workspace         | Package-manager-defined group of local packages.                                                             |
| Event Loop        | Mechanism scheduling JavaScript callbacks and coordinating asynchronous operations within a Node.js isolate. |
| Thread Pool       | Runtime-managed pool used by selected native asynchronous operations.                                        |
| Worker            | JavaScript execution context in a separate worker thread.                                                    |
| Child Process     | Separately created operating-system process.                                                                 |
| IPC               | Interprocess communication channel.                                                                          |
| Handle            | Owned runtime or operating-system resource associated with ongoing work.                                     |
| `Buffer`            | Node.js byte-oriented `Uint8Array` subclass.                                                                   |
| Stream            | Incremental readable, writable or transformative data interface.                                             |
| Backpressure      | Coordination allowing a producer to respect downstream consumption capacity.                                 |
| `AbortSignal`       | Supported cancellation notification passed across asynchronous boundaries.                                   |
| `EventEmitter`      | Node.js event subscription and synchronous dispatch interface.                                               |
| Async Context     | State associated with an asynchronous execution chain.                                                       |
| Native Addon      | Compiled code loaded into Node.js through a supported native module interface.                               |
| Node-API          | Versioned native interface designed to support ABI compatibility across Node.js releases.                    |
| REPL              | Interactive read-evaluate-print execution environment.                                                       |
| Graceful Shutdown | Controlled termination that stops new work and settles or cancels owned resources within a defined limit.    |
| Permission Model  | Optional Node.js runtime restrictions on selected capabilities, not a sandbox for malicious code.            |

## Principles

| Principle            | Requirement                                                                                                        |
| -------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Official Behavior    | Official documentation for the selected Node.js release MUST govern runtime behavior and API contracts.            |
| Language Separation  | JavaScript and TypeScript language requirements MUST remain authoritative for their respective source conventions. |
| Native First         | Supported built-in APIs MUST take precedence over unjustified dependencies where they satisfy the contract.        |
| Explicit Runtime     | Module format, supported versions and execution prerequisites MUST be identifiable.                                |
| Resource Ownership   | Open handles, streams, processes, workers and subscriptions MUST have identifiable owners.                         |
| Responsive Execution | Work MUST respect the latency and capacity requirements of the event loop and worker resources.                    |
| Bounded Work         | External input, concurrency, retries and accumulated state MUST respect justified limits.                          |
| Failure Visibility   | Errors, partial effects and process failures MUST NOT be concealed.                                                |
| Security             | Runtime capabilities, dependency execution and system access MUST remain within authorized boundaries.             |
| Simplicity           | Additional packages, runtime processes, abstractions and tooling MUST have an established need.                    |
| Verification         | Tests and claims MUST reflect the actual runtime and delivery boundary.                                            |

## Compatibility

### Authoritative References

| Reference                                          | Responsibility                                    |
| -------------------------------------------------- | ------------------------------------------------- |
| [Node.js versioned API reference][node-api]        | Runtime and built-in API behavior.                |
| [Node.js release policy][node-releases]            | Supported releases and LTS lifecycle.             |
| [Node.js asynchronous work guide][node-event-loop] | Event-loop and native thread-pool considerations. |
| [Node.js security best practices][node-security]   | Runtime and application-facing security concerns. |
| [npm CLI documentation][npm-cli]                   | npm-specific package management and commands.     |
| [npm package manifest][npm-package]                | Package metadata supported by npm.                |

- This standard MUST govern Node.js runtime usage for JavaScript and TypeScript regardless of project size or application type.
- The applicable JavaScript or TypeScript standard MUST govern language syntax, typing, formatting, file headers and source organization conventions.
- Node.js module specifiers, runtime flags, built-in API contracts and package resolution MUST follow official Node.js documentation.
- The applicable architecture MUST govern repository layout, public developer commands, service boundaries and deployable artifacts.
- Security, testing and documentation standards MUST govern cross-cutting requirements; this standard defines Node.js-specific obligations.
- This standard MUST NOT `require` Express, Fastify, NestJS or any other application framework.
- Framework-specific APIs, HTTP routing architectures and domain responsibility patterns MUST NOT be defined by this runtime standard.
- Browser, Deno, Bun and other runtime behavior MUST NOT be inferred from Node.js compatibility claims.
- The versioned Node.js 24 and npm 11 references in this rule set provide stable documentation baselines, not mandatory project version pins.
- Each actual project MUST use the documentation and behavior of its selected runtime and package-manager versions.
- Experimental or unstable features MUST NOT be assumed equivalent to stable production interfaces.
- Official API behavior and required ecosystem conventions MUST take precedence over incompatible local conventions.

### Runtime Version Policy

- Projects MUST identify supported Node.js major versions, minimum feature versions and relevant operating systems.
- New production deployments MUST use a supported LTS line unless an explicitly justified alternative is required.
- Existing unsupported releases MUST have an identified transition or risk-remediation plan.
- Required security and maintenance updates MUST follow the authorized dependency and deployment process.
- Runtime version constraints in package metadata, environment tooling, CI and deployment MUST be consistent with actual supported behavior.
- A `package.json` `engines` constraint MUST NOT be assumed to enforce runtime selection by itself.
- Runtime version pinning MUST be appropriate to the artifact: an application deployment can pin a tested version while a library declares the range it verifies.
- A feature MUST NOT be inferred available solely because it exists in the newest Node.js documentation.
- Runtime upgrades MUST examine changed APIs, defaults, module interoperability, dependency support, native binaries and deployment flags.
- An upgrade MUST NOT silently alter a supported package's public compatibility contract.
- Release-specific flags MUST be checked for support and deprecation before use.

## Resources

| Resource | File                                                                    |
| -------- | ----------------------------------------------------------------------- |
| Example  | [async-context.exm.mjs][examples-async-context-exm-mjs]                 |
| Example  | [cancellation.exm.mjs][examples-cancellation-exm-mjs]                   |
| Example  | [cancellation.test.exm.mjs][examples-cancellation-test-exm-mjs]         |
| Example  | [child-process.exm.mjs][examples-child-process-exm-mjs]                 |
| Example  | [cli.exm.mjs][examples-cli-exm-mjs]                                     |
| Example  | [config.exm.mjs][examples-config-exm-mjs]                               |
| Example  | [config.test.exm.mjs][examples-config-test-exm-mjs]                     |
| Example  | [dependency-boundary.exm.md][examples-dependency-boundary-exm-md]       |
| Example  | [file-handle.exm.mjs][examples-file-handle-exm-mjs]                     |
| Example  | [graceful-shutdown.exm.md][examples-graceful-shutdown-exm-md]           |
| Example  | [http-lifecycle.exm.mjs][examples-http-lifecycle-exm-mjs]               |
| Example  | [module-resource.exm.mjs][examples-module-resource-exm-mjs]             |
| Example  | [modules.exm.md][examples-modules-exm-md]                               |
| Example  | [native-type-stripping.exm.mts][examples-native-type-stripping-exm-mts] |
| Example  | [native-typescript.exm.md][examples-native-typescript-exm-md]           |
| Example  | [package.exm.json][examples-package-exm-json]                           |
| Example  | [permission-boundary.exm.md][examples-permission-boundary-exm-md]       |
| Example  | [release-compatibility.exm.md][examples-release-compatibility-exm-md]   |
| Example  | [resource-ownership.exm.md][examples-resource-ownership-exm-md]         |
| Example  | [stream.exm.mjs][examples-stream-exm-mjs]                               |
| Example  | [worker.exm.mjs][examples-worker-exm-mjs]                               |
| Template | [dependency-change.tmp.md][templates-dependency-change-tmp-md]          |
| Template | [execution.tmp.md][templates-execution-tmp-md]                          |
| Template | [operation.tmp.md][templates-operation-tmp-md]                          |
| Template | [package.tmp.json][templates-package-tmp-json]                          |
| Template | [runtime-upgrade.tmp.md][templates-runtime-upgrade-tmp-md]              |

- Runnable JavaScript examples use Node.js built-in APIs and explicit `.mjs` extensions to avoid requiring package installation or a package-scope setting. The separate `.mts` example demonstrates the native TypeScript execution boundary.
- The examples demonstrate runtime contracts rather than define a universal project architecture.
- The corresponding TypeScript implementation MUST use the actual project's type and execution contracts; no duplicate implementation is required solely for the standard.
- Examples that access the filesystem or `spawn` a process MUST be reviewed and used only within their declared isolated scope.
- Package manifest examples and templates MUST be adapted to real package metadata, supported versions and actual entry points before use.
- Template placeholders MUST NOT reach executable or published artifacts.
- Examples MUST NOT be treated as authorization to install packages, publish artifacts, start production services or perform system changes.
- Worksheets MUST NOT duplicate information already maintained in authoritative project systems.

## Source and Execution Organization

- Authored Node.js code MUST follow the selected JavaScript or TypeScript standard.
- Built-in modules MUST use explicit `node:` specifiers in new source where supported; this distinguishes runtime modules from installed packages.
- Entry points, executable scripts and reusable module interfaces MUST be distinguishable by their responsibility.
- Module imports MUST NOT start listeners, `spawn` processes, read secrets or mutate shared state unexpectedly.
- Long-lived resources MUST be created through an identifiable startup or ownership boundary rather than incidental module evaluation.
- A reusable module MUST NOT call `process.exit` as ordinary error handling.
- Source paths, compiled paths and runtime asset paths MUST remain distinguishable.
- Generated files and installed dependencies MUST NOT be treated as authored source.
- The selected architecture MUST determine directories; a runtime-specific folder hierarchy MUST NOT be imposed on all Node.js projects.
- A single-file utility MUST NOT acquire an unnecessary application framework, configuration hierarchy or dependency graph.
- Tool-specific file conventions MUST be preserved where required by the actual executor.

## Modules

Reference: [Packages][node-packages], [ECMAScript Modules][node-esm] and [CommonJS Modules][node-cjs].

### Module Format

- The module format MUST be explicit at each relevant package boundary.
- New projects without interoperability constraints MUST prefer ESM.
- Existing CommonJS projects MUST NOT be converted solely to impose ESM when their current contract remains appropriate.
- For ordinary `.js` files, `package.json` `type` MUST declare the intended package interpretation where the project controls that manifest.
- `.mjs` and `.cjs` MUST be used where an explicit per-file format distinction is needed.
- Package-scope nesting MUST NOT accidentally reinterpret existing files.
- Syntax detection MUST NOT substitute for an intentional module format contract in authored packages.
- ESM and CommonJS APIs MUST NOT be mixed without a supported interoperability mechanism.
- Changes to module format MUST account for every relevant consumer, test runner, tool and emitted artifact.

### Resolution and Imports

- Relative ESM imports MUST identify actual runtime paths, including required file extensions.
- Resolution MUST NOT rely on CommonJS implicit extension or directory inference when the selected ESM executor does not support it.
- ESM module-relative resources MUST use `import.meta.url` or a supported equivalent suited to the runtime version.
- `process.cwd()` MUST be used only when the working directory is part of the actual resource contract.
- Package `imports` and `exports` mappings MUST refer to supported package targets.
- TypeScript or bundler aliases MUST NOT be assumed to resolve natively in Node.js.
- Dynamic import specifiers MUST be trusted or selected from a controlled mapping.
- Internal runtime module paths and undocumented internals MUST NOT be used as stable public APIs.
- Deep imports into another package MUST NOT bypass its declared public interface without an explicitly supported contract.
- File URLs and operating-system paths MUST be converted through supported URL and path functions where necessary.
- Module caching MUST NOT be used as a substitute for documented initialization and resource lifecycle behavior.
- Circular module dependencies MUST be avoided where they create ambiguous initialization or partially constructed interfaces.
- Different query strings, symlink settings or resolution paths MUST NOT be assumed to identify the same ESM instance.

### Interoperability

- CommonJS consuming ESM MUST use supported dynamic import or version-compatible synchronous `require` behavior only when the actual module graph satisfies its restrictions.
- ESM consuming CommonJS MUST account for the difference between default import behavior and inferred named exports.
- Named exports inferred from CommonJS source MUST NOT be assumed reliable for all module structures.
- `createRequire` MUST be limited to genuine `require` interoperability needs.
- Top-level `await` MUST be considered for module initialization and synchronous consumer compatibility.
- Conditional `exports` MUST distinguish `import` and `require` targets only when different artifacts are required.
- Dual-format packages MUST account for separate module instances and duplicated singleton state.
- JSON module import syntax and import attributes MUST match the target release.
- Compatibility MUST be verified through actual entry points rather than internal files alone.

### TypeScript Execution

Reference: [Node.js TypeScript Support][node-typescript].

- A TypeScript project MUST distinguish source execution, transpiled JavaScript execution and declaration consumption.
- Native type stripping MUST be used only with supported Node.js versions and compatible erasable syntax.
- Native Node.js TypeScript execution MUST NOT be reported as type checking.
- The chosen type-checking command MUST remain independent of successful runtime execution where type verification is required.
- `tsconfig.json` compiler transformations and path mappings MUST NOT be assumed to affect native type stripping.
- Type-only imports MUST be marked using supported TypeScript syntax where native stripping requires it.
- Source import extensions MUST correspond to the chosen execution and emission contract.
- Non-erasable syntax, decorators, JSX and runtime transformations MUST use a supported toolchain when native execution does not implement the required behavior.
- A package MUST NOT publish raw TypeScript assuming all Node.js consumers can execute it directly.
- TypeScript support MUST NOT `require` an additional runtime loader where compiled or natively supported execution meets the contract.
- Source maps MUST correspond to the actual emitted code when used for diagnostics.

## Packages

### Manifest Contract

Reference: [npm package.json][npm-package] and [Node.js Packages][node-packages].

- `package.json` MUST follow the applicable package manager's recognized metadata and JSON contract.
- The manifest MUST contain only fields needed by its toolchain and actual package responsibilities.
- A private nonpublishable package MUST explicitly prevent accidental npm publication when npm is used.
- Public package name, version and license metadata MUST match the actual distribution contract.
- Package `type`, `engines`, `main`, `exports`, `imports` and `bin` fields MUST correspond to actual runtime artifacts where used.
- Package-manager version metadata MUST be used only according to the actual selected tooling's support.
- Runtime entry points MUST NOT reference unavailable development-only files.
- A package MUST NOT expose arbitrary internal modules through `exports` merely to avoid designing a stable interface.
- Adding or changing `exports` MUST account for previously supported consumer subpaths.
- Conditional export ordering and `default` conditions MUST be reviewed for actual consumers.
- Package metadata MUST NOT duplicate the authoritative project's version policy with independently maintained conflicting values.

### Dependencies

- Each direct dependency MUST have an actual runtime, build, verification or integration responsibility.
- Supported built-in APIs MUST be considered before introducing a package that duplicates them.
- Third-party dependencies MUST NOT be replaced with complex custom implementations when the established dependency is required and suitable.
- Runtime-required packages MUST be available in the deployed artifact.
- Development-only dependencies MUST NOT be required merely to import a published runtime package.
- Peer dependencies MUST describe actual compatibility with a host package.
- Optional dependencies MUST have defined behavior when unavailable.
- Package aliases, overrides and resolution substitutions MUST have a documented need and compatible dependency semantics.
- Transitive dependencies MUST NOT be relied upon as undeclared direct imports.
- Version ranges MUST reflect verified compatibility requirements, not arbitrary widening.
- Dependencies with native bindings MUST follow [Native Addons][native-addons].
- Dependency selection and updates MUST account for license, trust, maintenance and security requirements.

### Lockfiles and Installation

Reference: [npm ci][npm-ci] and [npm lockfiles][npm-lock].

- Each installable project or workspace root MUST have one authoritative dependency resolution mechanism.
- The selected package manager's lockfile MUST be committed for reproducible project installations where the tool supports it.
- Incompatible lockfiles MUST NOT be maintained for the same installation boundary without an explicit multi-manager requirement.
- A lockfile MUST be generated and updated by the selected package manager.
- Automated edits MUST NOT fabricate integrity values, resolved versions or dependency graph state.
- CI and reproducible npm project installation MUST use `npm ci` when an appropriate committed lockfile exists.
- Manifest and lockfile inconsistencies MUST be investigated rather than silently bypassed.
- Dependency tree-affecting flags and package-manager configuration used to create the lockfile MUST be compatible with subsequent installations.
- Node.js, package-manager version, platform and optional dependency handling MUST be considered when reproducibility matters.
- Generated `node_modules` directories MUST NOT be committed or copied between incompatible targets as an installation substitute.
- Library consumers MUST NOT be assumed to inherit the author's package-`lock.json` resolution.
- Installing dependencies MUST NOT occur without the applicable execution authorization.

### Workspaces

- Workspaces MUST be introduced only when multiple related packages `require` coordinated installation or development.
- Every participating package MUST have a defined package name, ownership and public contract.
- Workspace dependencies MUST be declared explicitly; hoisting MUST NOT conceal undeclared imports.
- Shared root configuration MUST NOT prevent independently supported packages from being installed or published correctly.
- Workspace scripts MUST target the intended package or set of packages.
- Build order MUST reflect actual interpackage artifact dependencies.
- Internal package references MUST follow supported workspace and package-manager semantics.
- Package extraction, packing or publication MUST verify that local-only workspace references are resolved appropriately.
- A single-package project MUST NOT `require` a workspace solely for architectural symmetry.

## Developer Scripts

Reference: [npm scripts][npm-scripts].

- Package scripts MUST expose only meaningful supported project operations.
- Script names and effect boundaries MUST follow the project's developer-command contract.
- Start, development, build, test and publication operations MUST distinguish their actual responsibilities.
- A start command MUST NOT implicitly bump a version, publish a package or perform a production migration unless that operation is explicitly part of the authorized contract.
- Long or platform-sensitive command sequences MUST use an appropriate owned script when shell chaining obscures behavior.
- Script execution MUST account for platform shell syntax, working directory and environment inheritance.
- Runtime executables MUST use the project's resolved tool versions rather than an uncontrolled global installation when local versioning is required.
- Lifecycle scripts MUST have a justified responsibility and explicit side effects.
- Installation hooks MUST NOT perform unexpected network access, secret collection or system modification.
- `npm run` and npm `exec` behavior MUST be distinguished from direct node execution.
- One-time tools that resolve or download executable packages MUST be explicitly authorized before invocation.
- A local command MUST preserve meaningful exit status from its owned operations.
- The selected architecture MUST govern whether public command wrappers, package scripts or both are appropriate.

## Configuration and Environment

Reference: [Environment Variables][node-env] and [Process][node-process].

### Configuration Sources

- Configuration MUST have an identifiable source and precedence order.
- Runtime configuration MUST be separated from hard-coded domain logic where values vary by environment.
- `process.env` values MUST be validated and converted at the configuration boundary.
- String representations of booleans, integers, ranges and lists MUST NOT be interpreted through accidental truthiness or implicit conversion.
- Required configuration MUST fail clearly before dependent resources begin work.
- Defaults MUST be legitimate domain or deployment defaults rather than hidden recovery from invalid input.
- Configuration objects MUST NOT be mutated unpredictably across unrelated operations.
- Configuration MUST NOT be loaded from an uncontrolled working directory when a trusted location is required.
- Node.js native env-file support MUST follow the selected version's documented behavior and precedence.
- A third-party configuration loader MUST NOT be required solely for functionality supported adequately by the runtime.
- Version-dependent runtime options and `NODE_OPTIONS` MUST be controlled by the actual executor.

### Secrets and Logging

- Secrets MUST be supplied through the approved environment or secret-management mechanism.
- Real `.env` files, private registry tokens, private keys, secret-bearing certificate containers and credentials MUST NOT be committed or included in package artifacts.
- Public certificates and trust anchors MAY be committed or included in package artifacts when required by the approved trust configuration and free of private keys or other secret material.
- An example environment file MUST contain placeholders or safe synthetic values only.
- Secret values MUST NOT be printed by configuration validation or diagnostic output.
- Environment inheritance to workers and subprocesses MUST be restricted where unrelated secrets would cross a trust boundary.
- Sensitive settings MUST NOT be exposed through public URLs, client bundles, command-line arguments or readable files without an approved security contract.
- Environment and configuration snapshots MUST be handled as potentially sensitive.

## Process Lifecycle

### Startup

- The executable entry point MUST own startup sequencing and initial resource acquisition.
- Configuration and required prerequisites MUST be validated before externally visible readiness.
- Partial startup failure MUST release already acquired resources where feasible.
- Startup MUST NOT rely on arbitrary delay to establish resource readiness.
- A background service MUST distinguish process existence from readiness to accept work.
- The process manager or deployment mechanism MUST receive meaningful startup failure status.
- Preload modules and startup flags MUST be reviewed as part of the executable trust boundary.
- A reusable import MUST NOT register process-wide shutdown handlers unless explicitly part of its documented interface.

### Exit and Signals

Reference: [Process][node-process].

- A command-line entry point MUST report failure using an appropriate nonzero exit status.
- `process.exitCode` and natural completion MUST be preferred when outstanding output and cleanup must finish.
- `process.exit` MUST NOT interrupt pending owned work as ordinary success handling.
- Exit handlers MUST NOT rely on asynchronous work that cannot complete during the `exit` event.
- `beforeExit` MUST NOT be treated as a general shutdown hook for signals or fatal failures.
- `SIGINT` and `SIGTERM` handling MUST match the supported operating systems and deployment mechanism.
- Signal registration MUST account for its effect on Node.js default termination behavior.
- A process MUST NOT claim graceful termination for uncatchable signals or external forced termination.
- Restart policy MUST be owned by an appropriate external service manager when reliability requires restart after fatal failure.

### Graceful Shutdown

- Long-lived applications MUST have a defined shutdown owner and idempotent shutdown sequence.
- Shutdown MUST stop accepting new owned work before releasing resources needed by active work.
- Pending work MUST be drained, canceled or recorded according to the operation contract.
- HTTP servers, database clients, timers, workers and streams MUST be closed according to their respective APIs.
- Shutdown MUST have a bounded deadline where indefinite waiting would prevent termination.
- Forced cleanup after a deadline MUST account for incomplete operations and meaningful failure status.
- Concurrent termination requests MUST NOT initiate conflicting cleanup sequences.
- Shutdown MUST NOT depend on receiving a final signal when the process can terminate unexpectedly.
- Cross-process work requiring durable recovery MUST NOT exist only in process memory.

## Command-Line Interfaces

Reference: [Utility APIs][node-util].

- A CLI entry point MUST distinguish executable name, script path and arguments according to the actual launcher.
- Argument parsing MUST define required options, defaults, positionals and unknown-option handling.
- Native `util.parseArgs` MUST be considered for simple supported argument contracts.
- Complex CLI frameworks MUST NOT be required merely to process a few standard options.
- External arguments MUST be validated before filesystem, network or process effects.
- A CLI writing machine-readable output MUST reserve `stdout` for the expected output contract; diagnostics MUST use a suitable separate channel.
- Help output MUST explain the actual supported interface and MUST NOT start the underlying operation.
- Invalid arguments MUST produce a meaningful failure status.
- Interactive input MUST account for noninteractive execution and closed input streams.
- Terminal-specific output and color MUST respect the actual output destination and project conventions.
- CLI secrets MUST NOT be required on command lines when a safer supported input mechanism is available.
- Cancellation and exit handling MUST follow [Process Lifecycle][process-lifecycle].
- CLI directory organization and public command architecture MUST remain in the selected architecture.

## Event Loop and Asynchronous Work

Reference: [Asynchronous Work Guide][node-event-loop].

### Event Loop

- Request-handling and other latency-sensitive JavaScript MUST avoid long synchronous operations.
- Asynchronous syntax MUST NOT be assumed to make CPU-intensive work nonblocking.
- Large parsing, serialization, sorting, compression and regular-expression work MUST be evaluated for input-dependent execution cost.
- Synchronous filesystem and process APIs MUST be limited to contexts where their blocking effect satisfies the actual execution contract.
- Short one-time initialization and offline tools MUST NOT be forced into unnecessary concurrency solely because asynchronous APIs exist.
- Recursive microtask or `process.nextTick` scheduling MUST NOT starve other required work.
- Timer callbacks, promise callbacks and I/O scheduling MUST NOT be coordinated using an undocumented ordering assumption.
- Event-loop internals MUST NOT be used as a substitute for explicit synchronization.
- The native worker pool MUST be distinguished from explicitly created JavaScript worker threads.
- Thread-pool size MUST NOT be increased arbitrarily to conceal excessive concurrency.
- Work using the native thread pool MUST account for resource contention between filesystem, `crypto` and other supported operations.

### Asynchronous API Contracts

- New promise-based APIs MUST use supported native promise interfaces where appropriate.
- Callback-based APIs MUST follow their documented argument and completion contract.
- An error-first callback MUST NOT report success after an error.
- `util.promisify` and `util.callbackify` MUST be used only with compatible function contracts.
- Method context MUST be retained where adapting a callback-based instance method requires it.
- Promises representing owned work MUST be awaited, returned or intentionally supervised.
- Fire-and-forget work MUST have explicit error handling, capacity limits and lifecycle ownership.
- `Promise.all` MUST NOT be used as an unbounded scheduler for arbitrary input collections.
- `Promise` rejection MUST NOT be assumed to cancel sibling operations.
- Concurrency limits MUST reflect external service capacity, memory and ordering requirements.
- Retries MUST be bounded and restricted to failures for which repetition is meaningful.
- Application-wide concurrency control MUST NOT be confused with serialization of competing operations across worker threads or processes.

## Cancellation and Timeouts

- Operations supporting `AbortSignal` MUST accept or propagate cancellation when required by their owning contract.
- An `AbortController` MUST be owned by the operation or lifecycle responsible for cancellation.
- An already-aborted signal MUST be handled before starting unnecessary side effects.
- Cancellation listeners MUST be removed or scoped to the operation lifetime.
- `AbortSignal.timeout` and `AbortSignal.any` MUST be used only where supported and appropriate to composed deadlines.
- A timeout notification MUST NOT be treated as proof the underlying operation stopped.
- Partial effects after aborted filesystem, network or process work MUST be handled according to the corresponding operation contract.
- A `Promise.race` timeout MUST NOT leave uncanceled expensive work without an owner.
- Connection, response, overall operation and idle timeouts MUST be distinguished when the protocol requires separate guarantees.
- Retry deadlines MUST account for the total operation budget.
- Cancellation-related errors MUST be distinguishable from ordinary failures when callers `require` different behavior.

## Timers and Scheduling

- Timers MUST be owned and cleared when their purpose ends.
- `setTimeout` and `setInterval` MUST NOT be treated as exact wall-clock scheduling guarantees.
- `setInterval` MUST NOT accumulate overlapping asynchronous work without an explicit concurrency policy.
- Periodic work requiring nonoverlap MUST schedule the next iteration after completion or use equivalent coordination.
- `setImmediate`, `process.nextTick` and `queueMicrotask` MUST be selected according to their documented scheduling behavior rather than assumed equivalence.
- `ref` and `unref` MUST be used only when the intended process-lifetime effect is understood.
- Long-running schedules MUST account for process restart and time changes when persistence matters.
- Performance duration measurement MUST use a monotonic time source where wall-clock adjustment would invalidate results.
- Artificial sleep MUST NOT substitute for observable readiness or completion.

## Errors and Diagnostics

- Errors MUST be handled at the boundary capable of recovering, reporting or propagating them.
- Node.js system error codes MUST be used for stable classification where documented rather than matching message text.
- Error cause and relevant safe context MUST be retained when translating errors across boundaries.
- Unhandled promise rejections MUST NOT be ignored or converted into routine successful process state.
- `uncaughtException` MUST NOT be used to continue normal application execution after an unknown fatal failure.
- If fatal exception observation is needed, monitoring MUST preserve the intended failure behavior.
- Synchronous cleanup in a fatal-error handler MUST remain limited to safe operations appropriate to imminent termination.
- Error callbacks, stream failures and `EventEmitter` `error` events MUST each follow their actual propagation contract.
- Warning suppression MUST NOT conceal unresolved deprecations, leaks or unsafe runtime behavior.
- Logs MUST distinguish informational, recoverable and fatal outcomes.
- `stdout` and `stderr` MUST preserve the command or application output contract.
- Sensitive request data, tokens, file contents and environment variables MUST NOT be included in logs without a specific authorized need.
- Error descriptions MUST NOT falsely report cancellation, rollback or a successful retry when its outcome is uncertain.

## Events and Async Context

Reference: [Events][node-events] and [Async Context][node-async-context].

- `EventEmitter` event names, payloads and ordering assumptions MUST be part of the relevant interface contract.
- `EventEmitter` listeners MUST account for synchronous dispatch and reentrant behavior.
- Asynchronous listener failures MUST have an explicit rejection handling policy.
- An emitter capable of producing `error` events MUST have meaningful error ownership or intended process-failure behavior.
- `once` listeners MUST be used where only one event is required.
- Listeners MUST be removed when their lifecycle ends.
- Cancellation and timeout handling MUST account for events that could occur before observation begins.
- Increasing the maximum listener count MUST NOT conceal an unintended listener leak.
- `AsyncLocalStorage` MUST be used only where asynchronous contextual state is an actual requirement.
- Request or task context MUST be scoped to its own execution boundary.
- Async context MUST NOT be treated as authorization proof or as shared durable state.
- Context propagation through callbacks, workers and subprocesses MUST be verified at actual boundaries.
- Low-level async_hooks instrumentation MUST NOT be introduced when simpler supported mechanisms satisfy the diagnostic requirement.

## Filesystem and Paths

Reference: [File System][node-fs] and [Path][node-path].

### Paths and Access

- Filesystem access MUST use the actual path semantics of the supported operating systems.
- `path.join` and `path.resolve` MUST be used according to their distinct semantics rather than manual separator concatenation.
- Module-relative files MUST follow [Resolution and Imports][resolution-and-imports].
- User-provided paths MUST be validated against the authorized resource boundary.
- A lexical path prefix check MUST NOT be treated as complete protection against traversal or symlink changes.
- Canonicalization, symlink behavior and race conditions MUST be considered when enforcing a filesystem boundary.
- Access to arbitrary filesystem paths MUST NOT be granted merely because an input is syntactically valid.
- File extension and MIME declarations MUST NOT substitute for content validation where it is required.
- Filesystem permissions MUST follow least privilege and the applicable operating-system security contract.
- Case sensitivity, Unicode normalization, reserved names and path limits MUST be considered where portability requires them.

### Reads and Writes

- `fs/promises` or compatible asynchronous APIs MUST be preferred in latency-sensitive execution.
- Whole-file reads MUST be limited to inputs of acceptable size.
- Large or externally controlled data MUST use bounded reading or streaming where necessary.
- `FileHandle` instances MUST be closed by their owner, including failure paths.
- A separate existence or access check MUST NOT be relied on as a race-free guarantee for a subsequent file operation.
- Exclusive creation or supported open flags MUST be used where replacement of an existing file is prohibited.
- Concurrent writes to the same file MUST be serialized or coordinated according to its persistent state contract.
- `writeFile` completion MUST NOT be treated as proof of crash-safe atomic replacement.
- Partial, canceled and failed writes MUST have explicit cleanup or recovery where data integrity requires it.
- Replacement writes MUST consider same-filesystem rename behavior, permissions, concurrent readers and required durability.
- Synchronization of file and directory state MUST follow the actual platform where crash durability is required.
- Temporary files MUST have collision-resistant names, suitable permissions and controlled cleanup.

### Directories and Watchers

- Recursive removal MUST be restricted to the exact authorized ownership boundary.
- Temporary directories MUST be created using supported unique-directory mechanisms when independent operation ownership is required.
- Directory enumeration MUST account for symbolic links, changed entries and actual recursion limits.
- A recursive directory operation MUST NOT cross unintended mounts, symlinks or unrelated project roots where scope matters.
- `fs.watch` and related mechanisms MUST NOT be assumed to provide identical or lossless notifications on every filesystem and platform.
- Watchers MUST close when their owner no longer requires them.
- A watcher-driven workflow MUST account for event coalescing, replacement and missed events when correctness requires reconciliation.
- File copies MUST preserve or intentionally adapt required metadata and permissions.

## Buffers and Encoding

Reference: [Buffer][node-buffer].

- `Buffer` MUST be used for binary data where the relevant API expects byte-oriented representation.
- Character count MUST NOT substitute for byte length in binary protocols, limits or Content-Length calculations.
- Encoding MUST be explicit where text crosses filesystem, network or binary boundaries.
- `Buffer.alloc` MUST be preferred when initialized contents are required.
- `Buffer.allocUnsafe` and `allocUnsafeSlow` MUST NOT expose uninitialized bytes; every relevant byte MUST be written before external use.
- `Buffer` views and subarrays MUST account for shared underlying memory and mutation.
- `Buffer` allocation, concatenation and decoding MUST honor input-size and memory limits.
- Multibyte text split across chunks MUST use appropriate incremental decoding.
- Binary integer conversion MUST specify required endianness and range checks.
- Invalid encodings and malformed external data MUST have a defined handling policy.
- Base64 and hexadecimal conversion MUST NOT be treated as encryption or input validation by themselves.
- `ArrayBuffer` transfer or sharing with workers MUST account for actual ownership, detached buffers and pooled storage.
- Large binary payloads MUST NOT be repeatedly copied without a justified interface requirement.

## Streams

Reference: [Streams][node-stream].

### Ownership and Composition

- `Readable`, `Writable`, `Duplex` and `Transform` interfaces MUST be selected according to the required direction of data.
- Stream producers and consumers MUST follow their documented `end`, `finish`, `close`, `destroy` and `error` semantics.
- `pipeline` or its supported promise interface MUST be preferred for ordinary owned stream chains where automatic error propagation and teardown fit the contract.
- A `pipeline` MUST NOT destroy resources owned by unrelated operations without an explicit ownership agreement.
- Stream success MUST be based on the completed operation, not solely on an intermediate data event.
- Aborted or failed destinations MUST have defined handling of partially written data.
- Async iterators MUST account for their stream cancellation and destruction behavior.
- Web Streams and Node.js streams MUST use supported conversion interfaces when their contracts differ.
- Streams MUST NOT be reused after failure unless their documented lifecycle explicitly permits it.

### Backpressure and Limits

- `Writable.write` return values MUST be observed when manually supplying chunks.
- Producers MUST wait for appropriate drain or use supported pipe/`pipeline` flow control when the destination signals backpressure.
- High-water marks MUST be treated as buffering thresholds rather than universal hard memory limits.
- `Transform` streams MUST account for amplification and bounded output where input can expand substantially.
- Object-mode streams MUST enforce relevant object size independently of object count.
- Accumulating stream chunks in memory MUST be bounded when input size is not inherently limited.
- Stream error and cancellation paths MUST settle pending work and release owned handles.
- Compression and decompression streams MUST account for resource limits and decompression amplification.
- Performance tuning MUST use actual throughput, memory and consumer behavior rather than arbitrary buffer increases.

## Child Processes

Reference: [Child Process][node-child-process].

- `spawn` MUST be preferred for streamed subprocess I/O when shell parsing is not required.
- `execFile` or `spawn` with separate arguments MUST be used for executable invocation where appropriate.
- `exec` and shell-enabled execution MUST be reserved for operations that genuinely `require` shell interpretation.
- Untrusted input MUST NOT be interpolated into shell commands.
- Executable selection MUST be controlled; `PATH` resolution MUST NOT introduce an untrusted executable at a privileged boundary.
- Arguments MUST be validated against the actual executable's semantics, including option interpretation.
- Working directory, environment, standard I/O and required inherited handles MUST be explicit where they affect the operation.
- Child output MUST be consumed, redirected or intentionally ignored so pipe pressure cannot block required work.
- Buffered subprocess output MUST have a meaningful `maxBuffer` or equivalent capacity limit.
- Spawn errors, exit codes, terminating signals and stream closure MUST be distinguished.
- A subprocess success result MUST NOT be inferred merely from successful creation.
- Cancellation and termination MUST account for child lifetime and possible descendant processes.
- A killed process MUST NOT be assumed to have reverted its external side effects.
- Synchronous child-process APIs MUST follow the blocking requirements in [Event Loop][event-loop].
- Detached processes MUST have an explicit ownership and supervision policy.
- IPC channels MUST validate message shape and close when no longer needed.

## Workers and Parallel Execution

Reference: [Worker Threads][node-workers].

- `worker_threads` MUST be used only when separate JavaScript execution contexts address an actual computation or isolation-of-work requirement.
- Workers MUST NOT be introduced for ordinary asynchronous I/O solely to increase apparent concurrency.
- Worker initialization and scheduling overhead MUST be considered before creating a worker for a small operation.
- Repeated CPU-intensive tasks MUST use a bounded worker strategy appropriate to workload and available resources.
- Worker failures and unexpected exits MUST be observed by their owner.
- Worker messages MUST have a defined protocol and validated data.
- Structured cloning and transfer behavior MUST be considered for supported values.
- Transfer lists MUST NOT invalidate buffers still required by their sender.
- `SharedArrayBuffer` and `Atomics` MUST be used only with an explicit concurrency and ownership contract.
- Message size, queued task count and worker memory MUST respect workload limits.
- Workers MUST be terminated or naturally closed when no longer needed.
- Worker `resourceLimits` MUST NOT be treated as complete process memory or security isolation.
- Worker threads MUST NOT be treated as a sandbox for hostile code.
- Multi-process clustering MUST be introduced only when independent process ownership or scale requires it.
- In-memory state MUST NOT be assumed shared across workers or processes.
- Process or thread selection MUST consider failure isolation, IPC cost and actual deployment constraints.

## Networking

### HTTP Clients

Reference: [HTTP][node-http] and [Global APIs][node-globals].

- Native `fetch` or appropriate supported HTTP clients MUST be selected according to actual protocol and interface requirements.
- Request method, URL, headers, body encoding and response handling MUST match the remote contract.
- A completed `fetch` MUST NOT be treated as application success without checking the required HTTP status.
- Remote response bodies MUST be consumed, canceled or otherwise released according to the client API when no longer needed.
- Remote content length and content type MUST NOT be trusted as sole data validation.
- Response buffering MUST be bounded when remote size is not controlled.
- Redirect behavior MUST be assessed when credentials or resource authorization depend on the target origin.
- External request deadlines MUST follow [Cancellation and Timeouts][cancellation-and-timeouts].
- Retry policies MUST account for method semantics, partial transmission and duplicate side effects.
- Connection reuse, agents or dispatchers MUST have lifecycle ownership where custom instances are introduced.
- Outbound URLs influenced by untrusted input MUST respect the applicable server-side request authorization boundary, including DNS and redirects.
- TLS verification MUST NOT be disabled to bypass certificate failures.

### HTTP Servers

- Native HTTP server APIs MUST follow their supported request and response stream contracts.
- Server creation, listening and closure MUST have an identifiable owner.
- Listening readiness MUST be based on the actual successful listen operation.
- Bind host, port and network exposure MUST reflect the deployment's authorized scope.
- Requests MUST have bounded header, body and processing resource requirements where input is external.
- Request and header timeouts, keep-alive and connection limits MUST be selected according to the actual protocol and deployment.
- Incoming request cancellation and socket closure MUST be handled when owned work can be canceled.
- A response MUST NOT be sent twice or mutated after incompatible header or body completion.
- Request body parsing MUST account for encoding, content type, size and invalid data.
- Header values and status codes MUST follow protocol and runtime validation.
- Error responses MUST NOT expose stack traces or private configuration to unauthorized clients.
- Reverse-proxy trust MUST follow the actual deployment boundary; forwarded headers MUST NOT be trusted indiscriminately.
- Proxy and server HTTP parsing settings MUST NOT intentionally weaken documented parser protections.
- Graceful server closure MUST distinguish idle, active and upgraded connections.
- Application routes, authentication frameworks and service layering MUST remain in their corresponding architectural standards.

### Sockets, DNS and TLS

- `net`, `tls`, `dgram` and DNS APIs MUST be selected according to their actual protocol contract.
- Socket read and write operations MUST account for framing, buffering and partial message delivery.
- TCP chunks MUST NOT be interpreted as complete application messages without framing.
- Socket timeouts MUST have a defined cancellation or closure action.
- Connection errors, shutdown and half-close behavior MUST follow the supported socket lifecycle.
- DNS lookup and protocol-level resolution APIs MUST NOT be treated as interchangeable where behavior differs.
- TLS clients MUST verify the remote identity using the approved trust configuration.
- TLS servers MUST protect private keys and use supported protocol configuration.
- Certificate rotation and expiration MUST be accounted for where Node.js owns the TLS endpoint.
- HTTP/2, WebSocket and UDP usage MUST verify support, resource limits and protocol-specific shutdown behavior.
- Networking standard coverage MUST NOT `require` a server for non-networked scripts or libraries.

## Security

Reference: [Node.js Security Best Practices][node-security] and [Permissions][node-permissions].

### Execution Trust

- Node.js code, loaded packages, native addons and startup loaders MUST be treated as executable components with process capabilities.
- Untrusted input MUST NOT be evaluated through `eval`, `Function`, dynamic source compilation or equivalent execution mechanisms.
- `node:vm` MUST NOT be treated as a security boundary for hostile code.
- Native addons and worker threads MUST NOT be represented as restricting untrusted code by themselves.
- Runtime permissions MUST be limited through the actual operating-system and deployment boundary.
- The optional Node.js permission model MUST NOT be described as a complete sandbox or substitute for process isolation.
- Permission flags and exceptions MUST be reviewed against the selected version and actual required capabilities.
- Debugging and inspector interfaces MUST NOT be exposed to untrusted networks.
- Privileged runtime execution MUST NOT be chosen merely to avoid correcting resource permissions.
- Environment variables, inherited descriptors and subprocess capabilities MUST be considered part of the execution boundary.

### Dependency and Supply Chain

- Registry sources and package scopes MUST identify the intended package publisher.
- Dependency installation MUST account for lifecycle script execution and native build hooks.
- Dependency integrity and provenance features MUST be used according to the package manager and actual threat model.
- `npm audit` or equivalent vulnerability reports MUST be evaluated for affected version, usage and available remediation.
- A clean automated vulnerability report MUST NOT be interpreted as proof of package trustworthiness.
- Forced dependency updates MUST NOT be applied without reviewing compatibility and resulting lockfile changes.
- Registry credentials MUST be limited to their intended scope and stored through approved configuration.
- The package publication process MUST verify package contents, metadata and authorized destination before upload.
- Sensitive files, local configuration, test credentials and unnecessary deployment state MUST NOT be included in distributed packages.
- Reusable packages MUST NOT introduce installation-time side effects without a justified contract.

### Cryptography

Reference: [Crypto][node-crypto].

- Native `crypto` or another approved mechanism MUST implement required cryptographic operations.
- Custom cryptographic algorithms, password hashing schemes and random generators MUST NOT be invented for ordinary product requirements.
- Security-sensitive randomness MUST use a supported cryptographically secure source.
- `Math.random` MUST NOT generate authentication tokens, secrets or cryptographic nonces.
- Password storage MUST follow the applicable current security standard and approved password-hashing mechanism.
- Keys, algorithm choices, parameters and nonce requirements MUST follow the approved cryptographic design.
- Encryption MUST NOT substitute for authentication where integrity is required.
- `timingSafeEqual` MUST be used only with compatible inputs and MUST NOT be assumed to make surrounding code timing-safe.
- CPU-intensive cryptographic operations MUST account for event-loop or thread-pool capacity.
- Secrets in JavaScript memory MUST NOT be described as guaranteed erasable solely because a `Buffer` is overwritten.
- Implementation changes MUST NOT weaken verification or cryptographic requirements to work around an API error.

## Native Addons

Reference: [Node-API][node-napi].

- A native addon MUST have an actual required capability or justified performance benefit.
- Node-API MUST be considered before interfaces tied directly to internal V8 or Node.js ABI details.
- The supported addon ABI or Node-API version MUST be compatible with the target runtime.
- Native dependency artifacts MUST account for operating system, CPU architecture and relevant platform libraries.
- Addon build and loading behavior MUST follow the selected toolchain and deployment contract.
- Node-API compatibility MUST NOT be treated as universal compatibility of external native libraries or binary formats.
- Native resources MUST have defined ownership, cleanup and exception translation.
- Native calls MUST respect event-loop and thread-safety requirements.
- Native code MUST NOT access JavaScript objects across threads outside supported mechanisms.
- Addon failures MUST be considered capable of affecting the entire process.
- Runtime upgrades MUST verify actual native dependency availability and behavior.
- Native source files MUST follow their corresponding language standards.

## Performance and Resource Management

Reference: [Performance Hooks][node-performance] and [Diagnostics][node-diagnostics].

- Performance changes MUST be based on an identified workload and relevant measurement.
- Runtime latency, event-loop delay, throughput, memory and external I/O MUST be distinguished where they affect objectives.
- `monitorEventLoopDelay` and `eventLoopUtilization` MUST be interpreted in the context of actual measurement windows.
- Heap usage MUST NOT be treated as complete process memory; external allocations, ArrayBuffers and RSS MUST be considered when relevant.
- Memory growth MUST be investigated for retained references, unbounded collections, listeners, timers, open handles and native allocations.
- Heap-size flags MUST NOT substitute for investigating a memory leak.
- Profiling and heap snapshots MUST account for runtime overhead, service disruption and sensitive retained values.
- CPU profiles MUST use representative workloads and supported runtime tooling.
- Cache entries MUST have a justified memory limit and appropriate invalidation behavior.
- Resource limits MUST account for concurrent requests, subprocesses and worker threads.
- Global event listeners and instrumentations MUST NOT accumulate per request.
- Unbounded queues and repeated retries MUST NOT be introduced to compensate for an overloaded downstream service.
- Debug flags and forced garbage collection MUST NOT be used as default production tuning without a justified need.
- A successful small local run MUST NOT establish production capacity claims.
- Measurement MUST distinguish actual results from estimated or anticipated improvements.

## Packaging and Distribution

Reference: [npm pack][npm-pack].

- Node.js applications and packages MUST identify their actual runtime entry points and required distribution files.
- Compiled artifacts MUST remain consistent with the corresponding source and build configuration.
- Distribution MUST include required assets, runtime dependencies and applicable license material.
- Package `files` rules, ignore mechanisms and generated distribution directories MUST be checked using actual package contents where applicable.
- `npm pack` dry-run or equivalent inspection MUST be performed only within the authorized verification workflow.
- Packed packages MUST NOT reference source files or development artifacts absent from the archive.
- Public exports, type declarations and executable entry points MUST be verified from an installed or extracted package when required.
- Executable package bin targets MUST have an appropriate executable contract and supported shebang where required.
- A package's published compatibility MUST reflect the runtime and platform versions actually supported.
- Package build, archive, signing and publication MUST remain distinct operations where their authorization differs.
- Publishing MUST NOT be performed as an incidental consequence of an ordinary test or development command.
- Runtime packages and lockfile-based application deployments MUST NOT be conflated.
- Single executable applications and bundling MUST be treated as optional target-specific delivery methods requiring their own compatibility checks.

## Testing

Reference: [Node.js Test Runner][node-test] and [Assert][node-assert].

### Runtime Verification

- Verification MUST follow the general testing standard.
- `node:test` and `node:assert` MUST be considered where supported built-in tooling meets the verification requirements.
- Established third-party test frameworks MUST NOT be replaced without an actual verification or maintenance requirement.
- Tests MUST identify the version and module format under which they execute.
- Runtime execution success MUST NOT substitute for TypeScript checking where applicable.
- Tests of filesystem, timers, streams, processes and workers MUST verify actual resource cleanup and failure outcomes.
- Tests expecting errors MUST observe the relevant promise rejection, error event or process status.
- Event-driven tests MUST synchronize with meaningful readiness rather than arbitrary sleep.
- Test concurrency MUST account for shared ports, environment variables, module caches and mutable filesystem state.
- Test doubles MUST NOT be described as verification of operating-system or protocol behavior not actually exercised.
- Coverage MUST follow the actual supported tooling and meaningful verification obligations.

### Isolation and System Verification

- Temporary test resources MUST be uniquely owned and removed when no longer required.
- Network tests MUST use authorized isolated endpoints; loopback and dynamically assigned ports MUST be preferred where appropriate.
- Tests MUST NOT make uncontrolled calls to external services or alter installed applications.
- Child process tests MUST consume output and observe exit or termination.
- Tests involving workers and asynchronous handles MUST settle the owned work even when assertions fail.
- Process-exit and signal tests MUST use an isolated process when mutating the test runner itself would invalidate results.
- Platform-dependent behavior MUST be checked on the actual supported platform when required.
- Installation and package tests MUST verify actual manifest, lockfile and distribution behavior where those contracts are relevant.
- Prepared tests MUST be distinguished from executed tests and observed results.
- Test, build and installation execution MUST remain within authorized scope.

## Implementation Stability

- Agents MUST inspect the actual package manifest, runtime version, module format and installed toolchain before changing Node.js behavior.
- Existing supported APIs and execution environments MUST be preserved unless an actual change requires modification.
- Unrelated formatting and language-standard changes MUST NOT be introduced as part of a runtime fix.
- Resource cleanup MUST NOT be removed to hide exit hangs or unreliable tests.
- Certificate verification, permission restrictions and input limits MUST NOT be disabled merely to bypass failures.
- Unsupported internal APIs MUST NOT be introduced as convenient shortcuts.
- Additional dependencies, workers, native addons or frameworks MUST have an established need.
- Real services, credentials and installed system resources MUST NOT be modified without applicable authorization.
- Agents MUST distinguish documentation review, source inspection, static checking and actual execution evidence.
- The project MUST NOT claim runtime versions or platforms were verified when they were not.

## Procedures

### Introduce a Node.js Runtime Capability

**Prerequisites:** The required behavior, selected Node.js version and relevant language and architecture rules are known.

1. Establish target support and API stability using [Compatibility][compatibility].
2. Choose the simplest suitable built-in or justified external mechanism.
3. Define inputs, failures, resource ownership and runtime boundaries using the relevant requirements.
4. Identify security and compatibility implications.
5. Prepare applicable checks using [Testing][testing].

**Result:** A reviewed capability implementation with identifiable runtime and verification requirements.

### Prepare a Package Change

**Prerequisites:** Actual package ownership, current manifest, dependency boundary and consumer contract are known.

1. Inspect module format, exports and runtime paths using [Modules][modules].
2. Review dependency and metadata changes using [Packages][packages].
3. Determine whether lockfile or distribution changes are required.
4. Verify actual consumer-facing entry points and package contents as required by [Packaging and Distribution][packaging-and-distribution].
5. Identify authorization and actual verification evidence.

**Result:** A package change preserving required dependency and consumer contracts.

### Prepare Resource Lifecycle

**Prerequisites:** The operation and acquired runtime resources are identifiable.

1. Establish the startup and ownership boundary using [Process Lifecycle][process-lifecycle].
2. Define normal completion, failure and cancellation behavior using [Cancellation and Timeouts][cancellation-and-timeouts].
3. Select the corresponding filesystem, stream, networking, subprocess or worker cleanup requirements.
4. Define shutdown coordination and any required deadline.
5. Prepare lifecycle verification using [Testing][testing].

**Result:** Resources have explicit ownership and meaningful completion and cleanup behavior.

### Investigate Runtime Performance

**Prerequisites:** A workload, relevant environment and measurable symptom are identified.

1. Determine the actual latency, throughput or resource concern.
2. Inspect event-loop and worker behavior using [Event Loop and Asynchronous Work][event-loop-and-asynchronous-work].
3. Collect appropriate evidence using [Performance and Resource Management][performance-and-resource-management].
4. Identify the smallest justified correction preserving expected behavior.
5. Distinguish observed measurements from remaining hypotheses.

**Result:** An evidence-based change or documented investigation without unsupported improvement claims.

### Upgrade Node.js

**Prerequisites:** Current runtime, target runtime, dependency set and deployment contract are identifiable.

1. Review release policy, changed APIs and supported versions using [Runtime Version Policy][runtime-version-policy].
2. Inspect affected modules, TypeScript execution and native dependencies.
3. Update the intended runtime-selection and dependency metadata consistently.
4. Prepare tests for compatibility, actual startup, resource cleanup and distribution.
5. Record unresolved verification and deployment rollback requirements.

**Result:** A reviewed runtime upgrade with an identified compatibility and verification boundary.

## Validation Criteria

| Requirement                                                                | Verification condition                                                                               |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| [Principles][principles]                                                   | Runtime mechanisms, ownership and complexity satisfy actual requirements.                            |
| [Compatibility][compatibility]                                             | Supported runtime and tooling versions, stability and responsibility boundaries are identifiable.    |
| [Source and Execution Organization][source-and-execution-organization]     | Execution entry points, authored code and owned resources are distinguishable.                       |
| [Modules][modules]                                                         | Module format, runtime resolution, TypeScript execution and supported interoperability are explicit. |
| [Packages][packages]                                                       | Manifest, dependencies, lockfiles and workspace boundaries agree with actual consumers.              |
| [Developer Scripts][developer-scripts]                                     | Commands preserve meaningful operation and authorization boundaries.                                 |
| [Configuration and Environment][configuration-and-environment]             | Required configuration is validated and sensitive inputs remain protected.                           |
| [Process Lifecycle][process-lifecycle]                                     | Startup, failure status, signals and bounded shutdown preserve the intended lifecycle.               |
| [Command-Line Interfaces][command-line-interfaces]                         | Argument, output, failure and interactive behavior match the public CLI contract.                    |
| [Event Loop and Asynchronous Work][event-loop-and-asynchronous-work]       | Latency-sensitive work and concurrency remain bounded and observable.                                |
| [Cancellation and Timeouts][cancellation-and-timeouts]                     | Cancellation reaches owned operations and partial effects have a defined outcome.                    |
| [Timers and Scheduling][timers-and-scheduling]                             | Scheduled work has explicit lifetime, coordination and timing semantics.                             |
| [Errors and Diagnostics][errors-and-diagnostics]                           | Failures are classified and reported without hiding invalid process state.                           |
| [Events and Async Context][events-and-async-context]                       | Subscriptions, asynchronous context and error ownership match actual lifetimes.                      |
| [Filesystem and Paths][filesystem-and-paths]                               | File access is authorized and operations preserve required resource and integrity guarantees.        |
| [Buffers and Encoding][buffers-and-encoding]                               | Binary and text representations, allocation and ownership satisfy the actual interface.              |
| [Streams][streams]                                                         | Flow control, completion, failure and teardown preserve required data and resource behavior.         |
| [Child Processes][child-processes]                                         | Executable, arguments, inherited resources and termination stay within the intended boundary.        |
| [Workers and Parallel Execution][workers-and-parallel-execution]           | Workers have bounded capacity, messaging, ownership and failure handling.                            |
| [Networking][networking]                                                   | Protocol operations, input limits, secure transport and connections match required contracts.        |
| [Security][security]                                                       | Runtime trust, dependencies, permissions and cryptography meet applicable security requirements.     |
| [Native Addons][native-addons]                                             | Required bindings have verified compatibility and lifecycle responsibilities.                        |
| [Performance and Resource Management][performance-and-resource-management] | Performance claims have relevant evidence and preserve correctness.                                  |
| [Packaging and Distribution][packaging-and-distribution]                   | Distribution contents and consumer entry points match the supported package or application contract. |
| [Testing][testing]                                                         | Actual runtime behavior is verified or identified accurately as unverified.                          |
| [Implementation Stability][implementation-stability]                       | Changes preserve relevant existing behavior and authorized execution scope.                          |

<!-- LINKS -->

[examples-async-context-exm-mjs]: ./examples/async-context.exm.mjs
[examples-cancellation-exm-mjs]: ./examples/cancellation.exm.mjs
[examples-cancellation-test-exm-mjs]: ./examples/cancellation.test.exm.mjs
[examples-child-process-exm-mjs]: ./examples/child-process.exm.mjs
[examples-cli-exm-mjs]: ./examples/cli.exm.mjs
[examples-config-exm-mjs]: ./examples/config.exm.mjs
[examples-config-test-exm-mjs]: ./examples/config.test.exm.mjs
[examples-dependency-boundary-exm-md]: ./examples/dependency-boundary.exm.md
[examples-file-handle-exm-mjs]: ./examples/file-handle.exm.mjs
[examples-graceful-shutdown-exm-md]: ./examples/graceful-shutdown.exm.md
[examples-http-lifecycle-exm-mjs]: ./examples/http-lifecycle.exm.mjs
[examples-module-resource-exm-mjs]: ./examples/module-resource.exm.mjs
[examples-modules-exm-md]: ./examples/modules.exm.md
[examples-native-type-stripping-exm-mts]: ./examples/native-type-stripping.exm.mts
[examples-native-typescript-exm-md]: ./examples/native-typescript.exm.md
[examples-package-exm-json]: ./examples/package.exm.json
[examples-permission-boundary-exm-md]: ./examples/permission-boundary.exm.md
[examples-release-compatibility-exm-md]: ./examples/release-compatibility.exm.md
[examples-resource-ownership-exm-md]: ./examples/resource-ownership.exm.md
[examples-stream-exm-mjs]: ./examples/stream.exm.mjs
[examples-worker-exm-mjs]: ./examples/worker.exm.mjs
[templates-dependency-change-tmp-md]: ./templates/dependency-change.tmp.md
[templates-execution-tmp-md]: ./templates/execution.tmp.md
[templates-operation-tmp-md]: ./templates/operation.tmp.md
[templates-package-tmp-json]: ./templates/package.tmp.json
[templates-runtime-upgrade-tmp-md]: ./templates/runtime-upgrade.tmp.md
[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[authoritative-references]: #authoritative-references
[runtime-version-policy]: #runtime-version-policy
[resources]: #resources
[source-and-execution-organization]: #source-and-execution-organization
[modules]: #modules
[module-format]: #module-format
[resolution-and-imports]: #resolution-and-imports
[interoperability]: #interoperability
[typescript-execution]: #typescript-execution
[packages]: #packages
[manifest-contract]: #manifest-contract
[dependencies]: #dependencies
[lockfiles-and-installation]: #lockfiles-and-installation
[workspaces]: #workspaces
[developer-scripts]: #developer-scripts
[configuration-and-environment]: #configuration-and-environment
[configuration-sources]: #configuration-sources
[secrets-and-logging]: #secrets-and-logging
[process-lifecycle]: #process-lifecycle
[startup]: #startup
[exit-and-signals]: #exit-and-signals
[graceful-shutdown]: #graceful-shutdown
[command-line-interfaces]: #command-line-interfaces
[event-loop-and-asynchronous-work]: #event-loop-and-asynchronous-work
[event-loop]: #event-loop
[asynchronous-api-contracts]: #asynchronous-api-contracts
[cancellation-and-timeouts]: #cancellation-and-timeouts
[timers-and-scheduling]: #timers-and-scheduling
[errors-and-diagnostics]: #errors-and-diagnostics
[events-and-async-context]: #events-and-async-context
[filesystem-and-paths]: #filesystem-and-paths
[paths-and-access]: #paths-and-access
[reads-and-writes]: #reads-and-writes
[directories-and-watchers]: #directories-and-watchers
[buffers-and-encoding]: #buffers-and-encoding
[streams]: #streams
[ownership-and-composition]: #ownership-and-composition
[backpressure-and-limits]: #backpressure-and-limits
[child-processes]: #child-processes
[workers-and-parallel-execution]: #workers-and-parallel-execution
[networking]: #networking
[http-clients]: #http-clients
[http-servers]: #http-servers
[sockets-dns-and-tls]: #sockets-dns-and-tls
[security]: #security
[execution-trust]: #execution-trust
[dependency-and-supply-chain]: #dependency-and-supply-chain
[cryptography]: #cryptography
[native-addons]: #native-addons
[performance-and-resource-management]: #performance-and-resource-management
[packaging-and-distribution]: #packaging-and-distribution
[testing]: #testing
[runtime-verification]: #runtime-verification
[isolation-and-system-verification]: #isolation-and-system-verification
[implementation-stability]: #implementation-stability
[procedures]: #procedures
[introduce-a-nodejs-runtime-capability]: #introduce-a-nodejs-runtime-capability
[prepare-a-package-change]: #prepare-a-package-change
[prepare-resource-lifecycle]: #prepare-resource-lifecycle
[investigate-runtime-performance]: #investigate-runtime-performance
[upgrade-nodejs]: #upgrade-nodejs
[validation-criteria]: #validation-criteria
[node-api]: https://nodejs.org/download/release/latest-v24.x/docs/api/index.html
[node-packages]: https://nodejs.org/download/release/latest-v24.x/docs/api/packages.html
[node-esm]: https://nodejs.org/download/release/latest-v24.x/docs/api/esm.html
[node-cjs]: https://nodejs.org/download/release/latest-v24.x/docs/api/modules.html
[node-typescript]: https://nodejs.org/download/release/latest-v24.x/docs/api/typescript.html
[node-env]: https://nodejs.org/download/release/latest-v24.x/docs/api/environment_variables.html
[node-process]: https://nodejs.org/download/release/latest-v24.x/docs/api/process.html
[node-events]: https://nodejs.org/download/release/latest-v24.x/docs/api/events.html
[node-async-context]: https://nodejs.org/download/release/latest-v24.x/docs/api/async_context.html
[node-fs]: https://nodejs.org/download/release/latest-v24.x/docs/api/fs.html
[node-path]: https://nodejs.org/download/release/latest-v24.x/docs/api/path.html
[node-buffer]: https://nodejs.org/download/release/latest-v24.x/docs/api/buffer.html
[node-stream]: https://nodejs.org/download/release/latest-v24.x/docs/api/stream.html
[node-child-process]: https://nodejs.org/download/release/latest-v24.x/docs/api/child_process.html
[node-workers]: https://nodejs.org/download/release/latest-v24.x/docs/api/worker_threads.html
[node-http]: https://nodejs.org/download/release/latest-v24.x/docs/api/http.html
[node-globals]: https://nodejs.org/download/release/latest-v24.x/docs/api/globals.html
[node-permissions]: https://nodejs.org/download/release/latest-v24.x/docs/api/permissions.html
[node-crypto]: https://nodejs.org/download/release/latest-v24.x/docs/api/crypto.html
[node-napi]: https://nodejs.org/download/release/latest-v24.x/docs/api/n-api.html
[node-performance]: https://nodejs.org/download/release/latest-v24.x/docs/api/perf_hooks.html
[node-test]: https://nodejs.org/download/release/latest-v24.x/docs/api/test.html
[node-assert]: https://nodejs.org/download/release/latest-v24.x/docs/api/assert.html
[node-util]: https://nodejs.org/download/release/latest-v24.x/docs/api/util.html
[node-releases]: https://nodejs.org/en/about/previous-releases
[node-event-loop]: https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop
[node-security]: https://nodejs.org/learn/getting-started/security-best-practices
[node-diagnostics]: https://nodejs.org/en/learn/diagnostics
[npm-cli]: https://docs.npmjs.com/cli/v11/
[npm-package]: https://docs.npmjs.com/cli/v11/configuring-npm/package-json
[npm-ci]: https://docs.npmjs.com/cli/v11/commands/npm-ci
[npm-lock]: https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json
[npm-scripts]: https://docs.npmjs.com/cli/v11/using-npm/scripts
[npm-pack]: https://docs.npmjs.com/cli/v11/commands/npm-pack
