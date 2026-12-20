---
version: "1.0.0"
language: en
---

# npm Library Architecture

## Table of Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility and References][compatibility-and-references]
- [Runtime Profiles][runtime-profiles]
   - [Universal Libraries][universal-libraries]
   - [Node.js Libraries][nodejs-libraries]
   - [Browser Libraries][browser-libraries]
- [Project Structure][project-structure]
- [Module Organization][module-organization]
   - [Functional Ownership][functional-ownership]
   - [Dependencies Between Modules][dependencies-between-modules]
- [Shared Source][shared-source]
- [Public API][public-api]
   - [Root Entry Point][root-entry-point]
   - [Public Subpaths][public-subpaths]
   - [Public Behavior][public-behavior]
- [Types and Declarations][types-and-declarations]
- [Module Formats and Resolution][module-formats-and-resolution]
   - [ESM][esm]
   - [CommonJS and Multiple Formats][commonjs-and-multiple-formats]
- [Configuration and State][configuration-and-state]
- [Effects and Lifecycle][effects-and-lifecycle]
   - [Import Behavior][import-behavior]
   - [Consumer-Controlled Execution][consumer-controlled-execution]
- [Input Output and Errors][input-output-and-errors]
- [Resources][resources]
- [Dependencies and Compatibility][dependencies-and-compatibility]
   - [Dependency Classification][dependency-classification]
   - [Dependency Integrity][dependency-integrity]
- [Tree Shaking and Performance][tree-shaking-and-performance]
- [Optional Build Tools][optional-build-tools]
- [Testing][testing]
   - [Test Organization][test-organization]
   - [Functional and Compatibility Tests][functional-and-compatibility-tests]
   - [Package Tests][package-tests]
- [Developer Commands and Scripts][developer-commands-and-scripts]
- [Build and Distribution][build-and-distribution]
   - [Build Outputs][build-outputs]
   - [Package Manifest][package-manifest]
   - [Package Contents][package-contents]
- [Versioning and Publication][versioning-and-publication]
   - [Semantic Versioning][semantic-versioning]
   - [Publication][publication]
- [Documentation Boundary][documentation-boundary]
- [Example and Template Resources][example-and-template-resources]
- [Procedures][procedures]
   - [Introduce a Library][introduce-a-library]
   - [Change a Public API][change-a-public-api]
   - [Prepare an npm Package][prepare-an-npm-package]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                    | Definition                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Library                 | Reusable application-independent functionality distributed for consumption by other code.                          |
| Package                 | An npm-installable unit with a manifest and distribution contents.                                                 |
| Module                  | An identifiable functional capability and its owned implementation artifacts.                                      |
| Public API              | The documented exports, accepted inputs, returned values, errors and behavioral guarantees available to consumers. |
| Entry Point             | A supported module through which consumers access the public API.                                                  |
| Subpath Export          | An explicitly registered public entry point beyond the package root.                                               |
| Internal Implementation | Source code and resources not included in the documented public API contract.                                      |
| Runtime Profile         | The declared execution environment of a library: Universal, Node.js or Browser.                                    |
| Declaration File        | TypeScript description of the interface implemented by JavaScript code.                                            |
| Side Effect             | Observable work beyond producing a value, including behavior performed when a module is imported.                  |
| Tree Shaking            | Elimination of unused code by a compatible build tool.                                                             |
| Resource                | Application-owned static input required by library functionality.                                                  |
| Distribution            | Runtime code, declarations, resources and metadata prepared for installation.                                      |
| Package Artifact        | An npm package archive containing the actual files selected for distribution.                                      |
| Consumer                | Application, library or tool importing the package through its public interface.                                   |
| Developer Command       | Project maintenance operation, distinct from the library's public API.                                             |

## Principles

- Libraries MUST use Module-Based Architecture with identifiable functional modules and an explicit public API.
- JavaScript and TypeScript MUST be supported without imposing a particular application domain or runtime profile.
- The library MUST be callable through documented interfaces independently of its consumer's application architecture.
- Internal implementations MUST be replaceable without requiring consumers to follow internal file organization changes.
- Functional modules MUST have identifiable ownership and clear dependency boundaries.
- Public API, types, runtime behavior and published artifacts MUST agree.
- Importing a conventional library MUST NOT initiate an unrelated application or perform unexpected observable effects.
- Runtime dependencies, build tooling and abstractions MUST address actual requirements.
- Resources and external contracts MUST have a single authoritative owner.
- npm distribution MUST be designed from the beginning, including actual package verification.
- Existing language, runtime, security, testing and documentation standards MUST govern their respective responsibilities.

## Compatibility and References

| Reference                                          | Responsibility                                                             |
| -------------------------------------------------- | -------------------------------------------------------------------------- |
| [npm package manifest][npm-package]                | Package metadata, distribution files, dependency and runtime declarations. |
| [Node.js packages][node-packages]                  | Module formats, package exports, imports and conditional resolution.       |
| [TypeScript declaration publishing][ts-publishing] | Published declaration files and type resolution.                           |
| [TypeScript module reference][ts-modules]          | Module and package resolution behavior.                                    |
| [`npm pack`][npm-pack]                               | Local package artifacts and package inspection.                            |
| [`npm publish`][npm-publish]                         | Registry publication.                                                      |
| [Semantic Versioning 2.0.0][semver]                | Public API compatibility and release versions.                             |
| [Webpack tree shaking guidance][tree-shaking]      | Static analysis and side-effect metadata in compatible bundlers.           |

- JavaScript and TypeScript standards MUST govern language syntax, formatting, declarations and source naming.
- The Node.js standard MUST govern Node.js-specific runtime APIs and package behavior when used.
- Official runtime, compiler, bundler and package-manager requirements MUST take precedence over incompatible conventions.
- React component libraries and other UI frameworks MUST follow their applicable architecture; npm packaging principles remain reusable.
- This architecture MUST NOT prescribe server controllers, CLI commands, views, application stores or front-end development mechanisms.
- Projects MUST identify supported runtime versions and consumption formats.
- Support claims MUST reflect actual public entry points and supported environments rather than merely the language or package registry.
- New unconstrained packages MUST prefer ESM; existing compatible formats MUST be preserved where required.
- CommonJS support MUST be implemented only when justified by actual consumers.
- More application-specific structures MUST be introduced only when needed by the library.

## Runtime Profiles

| Profile   | Scope                                                                                |
| --------- | ------------------------------------------------------------------------------------ |
| Universal | Public functionality working in both declared Node.js and browser environments.      |
| Node.js   | Public functionality requiring Node.js or its supported system APIs.                 |
| Browser   | Public functionality requiring browser APIs or a declared browser build environment. |

- Each library MUST establish its supported profile and public compatibility contract.
- The three profiles MUST use the same base architecture; separate packages MUST NOT be required merely to select a profile.
- JavaScript and TypeScript MUST remain valid implementation choices for every profile.
- npm distribution MUST NOT be confused with exclusively Node.js runtime execution.
- A library supporting additional runtimes MUST explicitly identify and verify them rather than assume compatibility.
- A package with platform-specific subpaths MUST document support independently for those public entry points.
- The root entry point MUST accurately represent the declared primary profile.
- Platform restrictions MUST remain visible in types, dependencies, packaging and documentation.

### Universal Libraries

- The universal public entry point and its transitive runtime imports MUST NOT require Node.js-only APIs or browser-only globals.
- Universal functionality MUST NOT depend on the presence of a DOM, server filesystem, process environment or native addon.
- Pure functions and transferable data contracts MUST be preferred where they satisfy actual requirements.
- Optional environment-specific operations MUST be isolated from the universal import graph.
- Runtime capability checks MUST occur before using optional platform features.
- Unsupported or missing capabilities MUST produce documented behavior; automatic polyfills or global modifications MUST NOT be added without an established need.
- Both Node.js and browser consumption MUST be verified according to the supported compatibility contract.

### Node.js Libraries

- Node.js-only facilities MUST be used through supported runtime APIs.
- The package MUST declare its applicable Node.js version range.
- Filesystem, network, process and operating-system dependencies MUST be explicit where relevant.
- Native dependencies MUST identify compatible platforms, architectures and installation requirements.
- Node.js-only functionality MUST NOT be presented as browser-compatible.
- Resources, paths, lifecycle and system effects MUST follow the Node.js and security standards.
- Operating-system restrictions MUST be documented and tested on the corresponding target when required.

### Browser Libraries

- Browser-only functionality MUST use documented browser APIs and the declared execution context.
- DOM, Web API, worker, storage and rendering requirements MUST be identified where relevant.
- A browser library MUST NOT assume that npm consumers can execute Node.js-only runtime dependencies.
- Optional browser API access MUST be evaluated for the supported secure context, capability and permissions requirements.
- Browser globals MUST NOT be accessed during import where consumer environments such as server-side rendering are declared supported.
- Browser packages MUST define whether consumption requires a bundler, import map or another supported module resolution mechanism.
- Browser-specific assets and runtime resource delivery MUST follow the supported consumption model.
- Compatibility MUST be verified in actual supported browser environments rather than inferred from Node.js execution alone.

## Project Structure

The following model establishes canonical responsibilities and locations. Optional directories and generated outputs exist only when their actual content requires them.

```text
project/
├── src/
│   ├── modules/
│   ├── shared/
│   │   ├── types/
│   │   ├── constants/
│   │   ├── configs/
│   │   ├── utils/
│   │   ├── libs/
│   │   └── errors/
│   └── index.ts
├── resources/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── package/
├── commands/
│   └── COMMANDS.md
├── scripts/
│   └── SCRIPTS.md
├── build/
│   ├── dist/
│   └── packages/
├── package.json
├── package-lock.json
├── tsconfig.json
├── README.md
├── LICENSE
└── .gitignore
```

| Location                     | Responsibility                                                                 |
| ---------------------------- | ------------------------------------------------------------------------------ |
| `src/`                         | Authored implementation and public interfaces.                                 |
| `src/index.ts` or `src/index.js` | Primary public API entry point.                                                |
| `src/modules/`                 | Functional modules and owned internal implementation.                          |
| `src/shared/`                  | Reusable implementation resources and cross-module contracts.                  |
| `resources/`                   | Library-owned static resources.                                                |
| `tests/`                       | Verification organized by test responsibility.                                 |
| `commands/`                    | Public developer-facing operations and their documentation.                    |
| `scripts/`                     | Supporting implementation tools and scripts.                                   |
| `build/dist/`                  | Generated runtime distribution files when compilation or bundling is required. |
| `build/packages/`              | Locally generated npm package archives.                                        |

- Source code MUST reside under `src/` and functional modules MUST have identifiable ownership under `src/modules/`.
- JavaScript projects MUST use appropriate JavaScript source extensions and MUST NOT require `tsconfig.json` merely to satisfy the tree.
- TypeScript projects MUST use appropriate compiler configuration.
- Optional shared categories, resources and test subdivisions MUST be created only for actual content.
- Public developer commands and tests MUST be provided; supporting scripts MUST be introduced where required.
- `docs/` MUST NOT be mandated by this architecture; its use follows the project's documentation rules and configuration.
- A project-level `examples/` directory MUST NOT be required by this architecture.
- A `platform/` directory or mandatory node/browser folder hierarchy MUST NOT be introduced merely because different runtime profiles exist.
- Additional files and directories MUST remain possible when their actual responsibilities justify them.
- Generated output MUST remain distinct from authored sources and authoritative inputs.
- Build output and packaging directories MUST NOT contain unrelated temporary data.
- The repository MUST NOT be reorganized solely to introduce unnecessary empty architecture categories.

## Module Organization

### Functional Ownership

- Every substantive functional capability MUST have an identifiable owning module.
- Modules MUST group related implementation files rather than split responsibilities across arbitrary technical directories.
- Module naming and file naming MUST follow applicable source-language standards.
- Each module MUST expose only the interface needed by its consumers.
- Module-local helper functions, types, constants and tests MUST retain their ownership, with tests located in the applicable test structure.
- A multi-file module MUST keep its private collaborating files near the owning module.
- Small modules MUST NOT be split into extra classes or files without a real reason.
- Larger modules MUST support decomposition without changing their public contracts.
- Modules MUST NOT be categorized by their size or arbitrary sequence number.
- Functionally related modules MUST be grouped into categories when their number or domain structure warrants it.
- Lower-level modules MUST NOT depend on unrelated higher-level consumers.
- Platform-dependent capabilities MUST be placed with their functional owner or clearly named functional grouping, not a compulsory platform directory.

### Dependencies Between Modules

- Dependencies MUST express real functional requirements and preserve identifiable ownership.
- Circular module dependencies MUST be resolved through explicit responsibility boundaries.
- Modules MUST NOT import the package's public root merely to reach each other's internal implementation when this creates cycles or initialization dependencies.
- Cross-module use MUST depend on a supported module-level interface rather than incidental private helpers.
- Shared behavior MUST be moved to an appropriate owning module or shared resource only when actual reuse justifies it.
- Multiple functions MUST NOT independently maintain the same authoritative validation or transformation rules.
- Composition of capabilities MUST identify the owner coordinating the operation.
- Service, adapter, repository or plugin abstractions MUST be introduced only where the actual library requires them.
- Ordinary functional libraries MUST NOT be required to include an application service layer.

## Shared Source

- Shared directories MUST be organized by real cross-module responsibility.
- Shared types MUST represent reusable contracts rather than duplicate module-local types.
- Constants MUST identify established immutable or otherwise explicitly managed values.
- Configuration defaults MUST be distinguished from mutable consumer configuration.
- Utilities MUST be focused reusable implementation helpers rather than unowned domain workflows.
- Library adapters MUST expose the selected external contract without forcing unrelated callers to depend on its internal details.
- Shared errors MUST represent meaningful common failure categories.
- Additional shared subcategories MUST be created only when they have real reusable content.
- Shared code MUST NOT become a dumping ground for functionality with an identifiable module owner.

## Public API

### Root Entry Point

- The library MUST provide a deliberate root entry point, normally `src/index.ts` or `src/index.js`.
- The root entry point MUST expose the agreed public functions, classes, constants and types.
- The public interface MUST define the supported input, output, error and behavior contract of each export.
- Explicit named exports MUST be preferred for new public APIs where they provide clear selective consumption.
- Default exports MUST remain supported where a documented public API or applicable convention calls for them.
- Internal source conventions MUST NOT be confused with npm public export conventions.
- Entry-point modules MUST primarily assemble the public interface; unrelated business operations MUST remain in their owning modules.
- Export-all barrels MUST NOT expose private implementation accidentally.
- Type-only exports MUST be distinguished from runtime values where the language requires it.
- Importing public entry points MUST preserve the defined initialization and side-effect contract.
- Internal directory layout MUST NOT become public solely because source files happen to be included in the package.

### Public Subpaths

- Additional entry points MUST be introduced only for actual consumer requirements.
- Public subpaths MUST use predictable names and a documented purpose.
- The package `exports` declaration MUST define supported root and subpath entry points for the selected module resolution contract.
- Package export targets MUST refer to actual distributed files.
- Public subpaths MUST NOT expose all implementation paths by unrestricted wildcard merely to avoid deciding the API.
- Consumers MUST be directed to supported package imports rather than private deep imports.
- Public subpaths MUST preserve correct runtime-specific implementation and type resolution.
- An internal file MUST NOT be considered confidential solely because it is absent from package `exports`.
- A package `exports` restriction MUST NOT be represented as a security boundary against local file access.
- Removing or changing an existing public export path MUST be treated as a compatibility change.

### Public Behavior

- Public APIs MUST define accepted values, optional parameters, return values and meaningful defaults.
- Synchronous and asynchronous APIs MUST reflect actual operation behavior.
- Observable input mutation, output ownership and reference-sharing semantics MUST be documented where relevant.
- API contracts MUST identify any external effects, resource ownership, callbacks or lifecycle requirements.
- Changing success, failure, cancellation or partial-result semantics MUST be considered a compatibility change.
- Public APIs MUST NOT expose arbitrary internal runtime state merely for convenience.
- Domain-specific errors and diagnostics MUST have documented behavior without forcing every library to implement a custom error hierarchy.
- Existing supported APIs MUST remain available according to the package's compatibility policy.
- Public internal-looking names, aliases and compatibility adapters MUST be deliberate, not accidental.

## Types and Declarations

- Every library MUST provide useful, accurate TypeScript-compatible declarations for its public JavaScript or TypeScript API.
- TypeScript packages MUST generate or otherwise maintain declarations from their authoritative source contracts.
- JavaScript packages MUST use JSDoc-based declaration generation, maintained declaration files or another verified type-publication mechanism.
- Declaration files MUST represent the actual installed runtime exports.
- Public declaration types MUST NOT reference unavailable private files or development-only packages.
- External types required by consumers MUST be resolvable through compatible declared dependencies.
- Public type names and type entry points MUST be intentionally exposed.
- Local implementation types MUST remain private unless a documented public contract relies on them.
- Type declarations MUST distinguish optional, nullable, readonly and asynchronous semantics where applicable.
- Runtime validation MUST NOT be replaced by type declarations at untrusted boundaries.
- Type-only exports MUST NOT introduce runtime imports merely to describe a type.
- Declaration targets MUST use extension and module-format combinations compatible with the supported TypeScript resolution modes.
- Root types metadata and export-specific types conditions MUST be consistent with actual distributed declarations.
- Multiple supported entry points MUST each provide correct declaration resolution.
- Public type changes that invalidate supported consumer code MUST be treated as potential breaking changes.
- Consumer compilation MUST be verified for supported TypeScript usage before claiming type compatibility.

## Module Formats and Resolution

### ESM

- New unconstrained libraries MUST prefer ESM output.
- The package MUST declare the correct module type or file extension for its chosen format.
- Runtime imports MUST follow actual module resolution rules, including required relative-file extensions.
- Compiler, bundler and package metadata MUST agree on the target module format.
- ESM packages MUST NOT rely on CommonJS globals without a supported compatibility mechanism.
- Consumer-oriented documentation MUST identify the supported import form.
- A package MUST NOT add a runtime transpiler requirement merely to execute distributed JavaScript.
- Published code MUST be compatible with the selected runtime target and documented language-feature support.

### CommonJS and Multiple Formats

- CommonJS MUST be provided only when a real consumption requirement warrants it.
- The chosen CommonJS entry MUST execute through the declared supported `require` contract.
- Dual-format output MUST NOT be assumed necessary for every npm package.
- Conditional exports MUST use supported conditions and their correct matching order.
- `import` and `require` targets MUST expose compatible intended functionality unless differences are explicitly documented.
- Format-specific declarations MUST agree with the corresponding runtime format.
- Multiple entry formats MUST account for duplicate module instances, shared state and identity-sensitive classes.
- A dual-format design MUST NOT duplicate independently mutable state where consumers expect one shared instance.
- Unverified fallback targets MUST NOT be advertised as supported formats.
- Legacy `main`, `module` or `browser` fields MUST be included only when needed by a documented consumer toolchain and MUST agree with the supported exports contract.

## Configuration and State

- Libraries MUST accept consumer-specific configuration through explicit contracts.
- Default values MUST be deterministic unless the library's documented operation requires external or environment-dependent values.
- A library MUST NOT automatically load an unrelated application's configuration merely because it was imported.
- Configuration merging MUST distinguish explicit empty, false, zero, null and missing values.
- Mutable options MUST NOT be shared globally across independent consumers without a documented state model.
- Independent instances MUST remain isolated where caller-specific state is required.
- Singletons, registries and caches MUST have a defined ownership, lifecycle and invalidation strategy when used.
- Global mutable state MUST NOT become the default solution for passing configuration.
- Configuration validation MUST occur before dependent operations apply effects.
- A library MUST NOT silently alter caller-provided configuration objects without documented semantics.
- Environment-variable access MUST be part of an explicit runtime-aware configuration contract.

## Effects and Lifecycle

### Import Behavior

- Importing a library MUST NOT start an unrelated application, launch a process or perform an undisclosed network request.
- Importing a library MUST NOT create files, modify persistent state, send telemetry or alter global objects without an explicit documented import-time contract.
- Conventional public entry points MUST remain free of unexpected import-time effects.
- Expensive initialization MUST be deferred until requested where this preserves correctness and required performance.
- Optional registration, polyfills or other side-effect imports MUST be clearly distinguishable from ordinary functional exports.
- Automatic installation, configuration discovery and credential access MUST NOT occur from ordinary library imports without an established explicit contract.
- The library MUST NOT modify the consumer's console, process handlers, module loader or global configuration for its own convenience.
- Repeated module imports and initialization MUST preserve documented behavior.

### Consumer-Controlled Execution

- System effects MUST occur only through the documented operation or lifecycle interface.
- A library MUST return values or propagate its documented failures rather than terminate the consumer process.
- Interactive prompts, terminal presentation and unrelated user-interface behavior MUST NOT be imposed on ordinary library consumers.
- Logging MUST remain opt-in or follow a documented consumer-controlled mechanism when needed.
- Applications MUST be able to control required startup, shutdown and cancellation boundaries.
- Owned subscriptions, handles, caches, timers, streams and workers MUST have defined cleanup responsibilities.
- A library MUST NOT leave unexpected background work active after its documented operation completes.
- Retries and timeouts MUST reflect the actual operation and MUST NOT create uncontrolled effects.
- Errors MUST NOT be silently swallowed to simulate successful work.

## Input Output and Errors

- Public entry points MUST validate inputs according to their real trust boundary and domain contract.
- Invalid input MUST produce documented and predictable behavior.
- Output MUST preserve the types, shape, ordering and meaning promised by the public API.
- Error handling MUST distinguish expected domain failures from unexpected implementation failures where relevant.
- Error objects, codes and results MUST remain stable where the public contract promises stability.
- Error messages MUST provide useful context without exposing confidential input or environment values.
- A library MUST NOT require consumers to parse an incidental human-readable message to identify an established machine failure category.
- Cancellation and timeout semantics MUST be explicit for applicable asynchronous operations.
- APIs involving streams or asynchronous iteration MUST preserve applicable lifetime, backpressure and error semantics.
- Operations with persistent or external effects MUST document partial success and recovery expectations.
- Failure handling MUST NOT introduce arbitrary fallback behavior that violates the caller's requested operation.
- General validation and error semantics MUST remain governed by the applicable code, runtime and security standards.

## Resources

- `resources/` MUST contain only actual library-owned static resource inputs.
- Resource categories can include schemas, templates, localization, assets, static data and other meaningful project-specific content.
- Resource categories MUST NOT be created when unused.
- Authoritative resources owned by other rule sets or packages MUST remain with their actual owner.
- Derived packaged copies required for distribution MUST preserve provenance, identity and licensing and MUST NOT become independent authoritative sources.
- Required resources MUST be included in actual npm distribution contents.
- Resource lookup MUST resolve correctly in the supported consumer environment, independently of incidental working directories.
- Browser resources MUST follow the supported bundler, URL, import or asset-delivery contract.
- Node.js resource access MUST use appropriate installed-module or explicit consumer paths.
- Resources MUST remain distinct from executable source, generated outputs and mutable user data.
- Sensitive configuration, private credentials, caches and user documents MUST NOT be included as ordinary distribution resources.
- Licensing and attribution requirements of redistributed resources MUST be preserved.
- Runtime assets MUST NOT be silently omitted by bundling or package inclusion rules.

## Dependencies and Compatibility

### Dependency Classification

- Runtime dependencies MUST be declared as dependencies when the installed library requires them.
- Development-only tools MUST be declared under the appropriate development dependency classification.
- Consumer-provided host libraries MUST use peer dependencies when shared host compatibility genuinely requires them.
- Optional dependencies MUST have documented fallback or unsupported-feature behavior where absence affects the contract.
- A package MUST NOT classify a required runtime dependency as development-only to reduce its manifest size.
- Dependency declarations MUST express verified compatibility rather than arbitrary ranges.
- A library MUST avoid unnecessary dependency duplication, especially for identity-sensitive shared runtimes.
- Built-in or local functionality MUST remain acceptable when it meets the requirements more simply.
- Third-party libraries MUST NOT be introduced solely because they appear in an architecture example.

### Dependency Integrity

- The npm lockfile MUST be maintained for reproducible project development where npm is used.
- A development lockfile MUST NOT be represented as fixing every transitive version installed by downstream consumers.
- Required licenses and notices MUST be reviewed for actual selected and bundled dependencies.
- Runtime dependency compatibility MUST match supported Node.js, browser and framework profiles.
- Build tools and transitive dependencies MUST follow applicable security and update requirements.
- Dependency and runtime upgrades MUST be checked for changed public behavior.
- Native builds, optional downloads or install-time scripts MUST have a justified and documented requirement.
- A normal install MUST NOT perform undisclosed privileged operations, network actions beyond the supported package installation contract or arbitrary consumer-project modifications.
- Packaging MUST preserve any legally required notices for bundled dependency code.

## Tree Shaking and Performance

- Libraries MUST be designed to support elimination of unused functionality where the consumer toolchain and runtime format make it applicable.
- Explicit static exports and side-effect-aware module boundaries MUST be preferred for tree-shakeable ESM APIs.
- Unused modules MUST NOT be initialized simply because the root entry point is imported.
- Shared import aggregation MUST NOT unnecessarily pull platform-specific or optional heavy functionality into the universal root.
- A library MUST NOT assume that exporting a function automatically guarantees its removal from every consumer bundle.
- `sideEffects` metadata MUST truthfully describe the distributed files when supported by the consumer tooling.
- A package MUST NOT declare `sideEffects: false` when modules require observable import-time work.
- Necessary side-effect files MUST be preserved and explicitly described when relevant to bundler behavior.
- Tree-shaking claims MUST be verified against a representative compatible consumer build.
- Minification, bundling and splitting MUST preserve public behavior and required side effects.
- Performance-sensitive APIs MUST identify actual workload requirements rather than arbitrary universal benchmarks.
- Performance optimizations MUST preserve correctness, portability and maintainability.
- Lazy loading, caching and precomputation MUST be added only to meet established needs.
- Browser bundle-size claims MUST identify the tested build, imported API, environment and measurement conditions.
- Source maps and development diagnostics MUST remain compatible with the intended distribution and confidentiality requirements.

## Optional Build Tools

| Tool                              | Responsibility                                         |
| --------------------------------- | ------------------------------------------------------ |
| [TypeScript Compiler][typescript] | Compilation and declaration generation.                |
| [Rollup][rollup]                  | Library bundling and output generation.                |
| [Vite library mode][vite-library] | Library build workflow using Vite.                     |
| [esbuild][esbuild]                | JavaScript and TypeScript transformation and bundling. |
| [tsup][tsup]                      | Optional existing TypeScript package build workflow.   |

- This architecture MUST NOT mandate an additional bundler.
- A JavaScript package MUST remain directly distributable when no transformation is required.
- A TypeScript package MUST produce compatible executable distribution code and declarations using an appropriate supported toolchain.
- Tool selection MUST consider supported versions, maintenance status, compatibility, license and actual project requirements.
- The compiler or bundler MUST NOT conceal unresolved dependencies, unsupported platform APIs or absent assets.
- Declaration generation MUST be verified separately when the chosen bundler handles only JavaScript output.
- Output format and external dependency treatment MUST match the consumer contract.
- Tool configurations MUST remain source-controlled and understandable rather than introduce unnecessary pipeline abstraction.

## Testing

### Test Organization

- Applicable testing standards MUST govern test preparation, authorization and execution.
- Tests MUST reside under `tests/` and be categorized by actual responsibility.
- `unit/` MUST contain relevant isolated functional and module verification when unit tests exist.
- `integration/` MUST contain relevant cross-module and dependency-boundary verification when needed.
- `package/` MUST contain verification of the distributable package interface.
- Empty test categories MUST NOT be introduced solely to mirror the project tree.
- Modules, state and operations MUST be independently testable at their appropriate boundaries.
- Test fixtures MUST be owned and generated or stored according to their purpose.
- Tests MUST NOT rely on production data, live credentials or unauthorized external effects.

### Functional and Compatibility Tests

- Public APIs MUST be tested against representative success, invalid input and boundary conditions.
- Observable mutation, reference identity, lifecycle and failure contracts MUST receive relevant tests.
- Cross-module integration MUST verify behavior that cannot be established by isolated tests alone.
- Async operations MUST verify meaningful cancellation, errors and cleanup where applicable.
- Runtime profiles MUST be tested in their declared target environments.
- Browser compatibility MUST NOT be inferred exclusively from Node.js execution.
- Universal packages MUST verify that public functionality works in both declared environments.
- Multiple published formats and public subpaths MUST receive consumer-oriented verification where supported.
- Public type compatibility MUST include actual compilation of representative consumer imports where TypeScript support is claimed.
- Tree-shaking and size assertions MUST use appropriate reproducible consumer build evidence when claimed.
- Tests MUST NOT hide actual compatibility failures by importing only internal source files.

### Package Tests

- Tests MUST verify the actual assembled npm package rather than only the development repository.
- The package archive MUST be inspected for expected runtime entry points, type declarations, metadata and resources.
- The archive MUST be checked for unintended confidential files, tests, build caches and unrelated development material.
- Package import verification MUST use the installed package name and declared public subpaths.
- A consumer test MUST execute from a location independent of the source tree.
- Supported module formats MUST be checked through their documented import or require interface.
- Packaged resource lookup MUST be verified when runtime functionality depends on resources.
- Public exports MUST NOT accidentally depend on files omitted from the package.
- Local installation and verification MUST NOT publish to a registry.
- Unavailable compiler, browser, bundler or platform checks MUST be reported accurately.

## Developer Commands and Scripts

- Public developer operations MUST be provided through the root `commands/` interface and documented in `commands/COMMANDS.md`.
- Native npm scripts MUST provide or delegate to the corresponding build, test and package operations.
- Supporting implementation scripts MUST reside under `scripts/` when distinct script files are needed.
- `scripts/SCRIPTS.md` MUST describe existing script responsibilities and usage.
- Commands and scripts MUST use functional categories as their growth requires.
- Build, test, pack, publication and cleanup MUST preserve distinct effects and authorization requirements.
- Tests and ordinary builds MUST NOT publish packages or increment release versions implicitly.
- Packaging MUST NOT automatically deploy software or update a remote registry.
- Cleanup MUST operate on identified generated project outputs rather than unrelated files or consumer data.
- Scripts MUST be executable according to their documented working-directory and platform contract.
- Developer tools MUST NOT be introduced into the public runtime distribution without a real requirement.

## Build and Distribution

### Build Outputs

- Generated executable code MUST be placed in `build/dist/` when compilation or bundling is required.
- Directly distributable JavaScript MUST NOT be copied into an artificial `build/dist/` merely to imitate a TypeScript workflow.
- Generated declarations MUST reside in the selected distribution structure and correspond to the runtime entry points.
- Generated package archives MUST be stored under `build/packages/`.
- `build/` MUST separate generated outputs from authoritative source and resources.
- Build outputs MUST NOT contain application user state, credentials or manually maintained source copies.
- A separately needed `release/` directory MUST NOT duplicate ordinary npm archives without a distribution requirement.
- A failed build MUST NOT leave stale artifacts presented as the newly verified package.
- Build-time output, resource copy operations and declaration generation MUST preserve the actual consumer path contract.
- Required output formats MUST be generated only for declared consumers and supported runtimes.

### Package Manifest

- `package.json` MUST define the package identity, version and appropriate licensing and distribution metadata.
- Name, scope, version and description MUST reflect the actual package.
- The manifest MUST define an explicit public `exports` contract for new unconstrained packages.
- Export targets and declaration paths MUST refer to files actually included in the package.
- The module type MUST agree with file interpretation in the intended consumers.
- Supported Node.js requirements MUST be declared when applicable.
- The package MUST declare runtime, development, peer and optional dependencies according to their actual responsibilities.
- The `files` allowlist or equivalent verified inclusion policy MUST identify distributed runtime code, types and required resources.
- A package MUST NOT include a `bin` field solely because npm supports executable packages.
- Private development packages MUST remain protected against accidental public publication when applicable.
- Package identity and metadata MUST NOT advertise unsupported runtime compatibility, functionality or licensing.
- Metadata such as `repository`, `bugs`, `homepage` and `keywords` MUST be provided when accurate and useful.
- The manifest MUST remain the authoritative package version rather than duplicate it in unrelated runtime constants.

### Package Contents

- Distribution MUST include every runtime file imported by supported public entry points.
- Required declaration files and declaration dependencies MUST be included or otherwise resolvable.
- Required runtime resources MUST be included using the actual supported consumption mechanism.
- Applicable license, copyright and third-party notices MUST remain available.
- Source files MUST be included only when they are the actual runtime implementation or an explicitly supported distribution resource.
- Tests, development configuration, temporary outputs and unrelated project files MUST NOT be distributed without an established consumer requirement.
- Earlier package archives MUST NOT be recursively included in a new package.
- Secrets, private settings and local user data MUST NOT be included.
- Package contents MUST be inspected after actual packaging rather than inferred solely from `files` patterns.
- Distribution metadata MUST remain compatible with the actual npm registry and supported consumer tooling.

## Versioning and Publication

### Semantic Versioning

| Change                                            | Version component |
| ------------------------------------------------- | ----------------- |
| Backward-compatible bug correction                | Patch             |
| Backward-compatible public functionality addition | Minor             |
| Incompatible change to the stable public API      | Major             |

- Public library versions MUST follow Semantic Versioning 2.0.0.
- The public API MUST be explicitly defined before classifying compatibility changes.
- Version classification MUST consider all documented entry points, type contracts, supported runtime versions and public behavior.
- Removing an export, changing required input, narrowing supported targets or changing documented behavior incompatibly MUST be evaluated as an incompatible public change.
- Internal reorganizations MUST NOT require a major version solely because private source files moved.
- Corrective changes MUST account for the difference between fixing behavior within the public contract and changing an established external contract.
- Deprecating public functionality MUST be communicated in accordance with Semantic Versioning and project policy.
- Pre-release and initial-development versions MUST follow the corresponding SemVer rules rather than imply stable compatibility.
- Once released, a package version MUST remain associated with its published contents.
- Package version and release records MUST identify the actual distributed artifact.

### Publication

- Publication MUST use the authorized package identity, target registry, access configuration and distribution tag.
- The intended version and package contents MUST be established before registry publication.
- Local packaging MUST create an inspectable archive without publishing it.
- Verification MUST apply to the actual artifact selected for distribution or an equivalently verified distribution.
- Registry publication, credentials and access MUST follow the applicable security and release procedures.
- A package MUST NOT be published by ordinary tests, builds or consumer installation.
- Release dependencies and generated outputs MUST reflect the intended source revision.
- Failed verification or publication MUST NOT be reported as successful release.
- Additional standalone distributions MUST be justified separately and follow their actual runtime and delivery requirements.

## Documentation Boundary

- The applicable documentation and project rules MUST govern documentation structure, locations and required documents.
- This architecture MUST NOT mandate a `docs/` directory or duplicate documentation-management requirements.
- The public API MUST be accurately documented through the configured project documentation and package-facing usage information.
- `README.md` MUST identify the package purpose, installation and relevant supported consumption contract.
- Public entry paths, supported formats, runtimes, important resource requirements and operation effects MUST remain discoverable.
- Examples of public usage MUST reflect supported behavior when included in the configured documentation.
- A separate project `examples/` directory MUST NOT be required solely to satisfy this architecture.
- Public API changes MUST update affected documentation and compatibility information.
- Source-level public declarations and documentation MUST NOT maintain conflicting descriptions of the same contract.

## Example and Template Resources

The following rule-set resources explain and demonstrate architecture mechanisms. They belong to the rule set, not to a mandatory `examples/` directory in projects adopting this architecture. The JavaScript example uses a small universal functional module; the TypeScript template is a reusable starting point. Use the accompanying assembly instructions to remove example/template filename markers.

| Resource | File                                                                                                              |
| -------- | ----------------------------------------------------------------------------------------------------------------- |
| Example  | [javascript/README.exm.md][examples-javascript-readme-exm-md]                                                     |
| Example  | [javascript/commands/COMMANDS.exm.md][examples-javascript-commands-commands-exm-md]                               |
| Example  | [javascript/package.exm.json][examples-javascript-package-exm-json]                                               |
| Example  | [javascript/scripts/SCRIPTS.exm.md][examples-javascript-scripts-scripts-exm-md]                                   |
| Example  | [javascript/scripts/pack.exm.mjs][examples-javascript-scripts-pack-exm-mjs]                                       |
| Example  | [javascript/src/index.d.exm.ts][examples-javascript-src-index-d-exm-ts]                                           |
| Example  | [javascript/src/index.exm.js][examples-javascript-src-index-exm-js]                                               |
| Example  | [javascript/src/modules/Statistics/Summary.d.exm.ts][examples-javascript-src-modules-statistics-summary-d-exm-ts] |
| Example  | [javascript/src/modules/Statistics/Summary.exm.js][examples-javascript-src-modules-statistics-summary-exm-js]     |
| Example  | [javascript/tests/package/consumer.exm.ts][examples-javascript-tests-package-consumer-exm-ts]                     |
| Example  | [javascript/tests/package/consumer.test.exm.mjs][examples-javascript-tests-package-consumer-test-exm-mjs]         |
| Example  | [javascript/tests/unit/summary.test.exm.js][examples-javascript-tests-unit-summary-test-exm-js]                   |
| Example  | [public-exports.exm.md][examples-public-exports-exm-md]                                                           |
| Example  | [resource-ownership.exm.md][examples-resource-ownership-exm-md]                                                   |
| Example  | [runtime-profiles.exm.md][examples-runtime-profiles-exm-md]                                                       |
| Example  | [tree-shaking.exm.md][examples-tree-shaking-exm-md]                                                               |
| Template | [package-contract.tmp.md][templates-package-contract-tmp-md]                                                      |
| Template | [typescript/README.tmp.md][templates-typescript-readme-tmp-md]                                                    |
| Template | [typescript/commands/COMMANDS.tmp.md][templates-typescript-commands-commands-tmp-md]                              |
| Template | [typescript/package.tmp.json][templates-typescript-package-tmp-json]                                              |
| Template | [typescript/scripts/SCRIPTS.tmp.md][templates-typescript-scripts-scripts-tmp-md]                                  |
| Template | [typescript/scripts/pack.tmp.mjs][templates-typescript-scripts-pack-tmp-mjs]                                      |
| Template | [typescript/src/index.tmp.ts][templates-typescript-src-index-tmp-ts]                                              |
| Template | [typescript/src/modules/Text/Normalize.tmp.ts][templates-typescript-src-modules-text-normalize-tmp-ts]            |
| Template | [typescript/tests/package/consumer.test.tmp.mjs][templates-typescript-tests-package-consumer-test-tmp-mjs]        |
| Template | [typescript/tests/package/consumer.tmp.ts][templates-typescript-tests-package-consumer-tmp-ts]                    |
| Template | [typescript/tests/unit/normalize.test.tmp.mjs][templates-typescript-tests-unit-normalize-test-tmp-mjs]            |
| Template | [typescript/tsconfig.tmp.json][templates-typescript-tsconfig-tmp-json]                                            |

## Procedures

### Introduce a Library

Prerequisites: the package's intended purpose, supported consumers, runtime profile and language are known.

1. Establish package identity and supported execution contract.
2. Identify functional modules and shared responsibilities.
3. Define the root public API and any genuinely required subpaths.
4. Implement runtime behavior, declarations, resource handling and dependency boundaries.
5. Establish developer commands, verification and distribution preparation.
6. Verify public consumption in the declared environments and inspect the actual package.

Result: a maintainable library with explicit exports, types and npm distribution requirements.

### Change a Public API

Prerequisites: the current package interface and requested change are known.

1. Identify affected public exports, types, behavior and supported consumers.
2. Classify compatibility impact against the current public contract.
3. Implement the authorized change in the owning modules.
4. Update exports, declarations, relevant tests and configured documentation.
5. Verify the affected consumer paths and supported runtime contracts.
6. Apply the corresponding release version according to the authorized versioning policy.

Result: an intentional public-interface change with identifiable compatibility impact.

### Prepare an npm Package

Prerequisites: the intended source revision, package identity, release version and verification requirements are established.

1. Prepare the required runtime code, declarations and static resources.
2. Create and inspect the local package archive.
3. Verify installed public exports, types, runtime behavior and resource access.
4. Record actual verification outcomes and unexecuted checks.
5. Publish the approved artifact only when separately authorized.

Result: a verified local package or an accurately reported authorized publication outcome.

## Validation Criteria

| Requirement                                                      | Verification condition                                                                                                            |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| [Principles][principles]                                         | Functional ownership, explicit public API and npm distribution responsibilities are identifiable.                                 |
| [Compatibility and References][compatibility-and-references]     | Supported runtime, module format and tooling contracts are explicit.                                                              |
| [Runtime Profiles][runtime-profiles]                             | Universal, Node.js or Browser compatibility matches the actual public import graph and declared environment.                      |
| [Project Structure][project-structure]                           | Source, modules, shared code, resources, tests, developer tools and package artifacts maintain distinct responsibilities.         |
| [Module Organization][module-organization]                       | Functional modules have coherent ownership and controlled dependencies.                                                           |
| [Shared Source][shared-source]                                   | Shared artifacts reflect actual reusable responsibilities.                                                                        |
| [Public API][public-api]                                         | Root and documented subpaths define intentional, supported exports and behavior.                                                  |
| [Types and Declarations][types-and-declarations]                 | Published declarations accurately describe and resolve the public API.                                                            |
| [Module Formats and Resolution][module-formats-and-resolution]   | Distributed module and type targets match supported import behavior.                                                              |
| [Configuration and State][configuration-and-state]               | Consumer configuration and state ownership remain explicit and isolated where required.                                           |
| [Effects and Lifecycle][effects-and-lifecycle]                   | Imports, effects and lifecycle follow documented consumer-controlled behavior.                                                    |
| [Input Output and Errors][input-output-and-errors]               | Input, output, failure and cancellation contracts are predictable and safe.                                                       |
| [Resources][resources]                                           | Library-owned and externally owned resources retain correct provenance and distribution access.                                   |
| [Dependencies and Compatibility][dependencies-and-compatibility] | Runtime and development dependencies, licensing and availability match actual consumer requirements.                              |
| [Tree Shaking and Performance][tree-shaking-and-performance]     | Optimization metadata and claims preserve real behavior and are appropriately verified.                                           |
| [Optional Build Tools][optional-build-tools]                     | Tooling satisfies actual build requirements without compulsory unnecessary dependencies.                                          |
| [Testing][testing]                                               | Functional, runtime, type and installed-package verification status is accurately established.                                    |
| [Developer Commands and Scripts][developer-commands-and-scripts] | Maintenance interfaces and implementation scripts preserve distinct effects and authorization.                                    |
| [Build and Distribution][build-and-distribution]                 | Distribution files, manifest, exports, declarations and package contents agree.                                                   |
| [Versioning and Publication][versioning-and-publication]         | Public compatibility, immutable releases and registry authorization are preserved.                                                |
| [Documentation Boundary][documentation-boundary]                 | Configured documentation and package-facing usage reflect actual public contracts without mandatory docs or examples directories. |

<!-- LINKS -->

[examples-javascript-readme-exm-md]: ./examples/javascript/README.exm.md
[examples-javascript-commands-commands-exm-md]: ./examples/javascript/commands/COMMANDS.exm.md
[examples-javascript-package-exm-json]: ./examples/javascript/package.exm.json
[examples-javascript-scripts-scripts-exm-md]: ./examples/javascript/scripts/SCRIPTS.exm.md
[examples-javascript-scripts-pack-exm-mjs]: ./examples/javascript/scripts/pack.exm.mjs
[examples-javascript-src-index-d-exm-ts]: ./examples/javascript/src/index.d.exm.ts
[examples-javascript-src-index-exm-js]: ./examples/javascript/src/index.exm.js
[examples-javascript-src-modules-statistics-summary-d-exm-ts]: ./examples/javascript/src/modules/Statistics/Summary.d.exm.ts
[examples-javascript-src-modules-statistics-summary-exm-js]: ./examples/javascript/src/modules/Statistics/Summary.exm.js
[examples-javascript-tests-package-consumer-exm-ts]: ./examples/javascript/tests/package/consumer.exm.ts
[examples-javascript-tests-package-consumer-test-exm-mjs]: ./examples/javascript/tests/package/consumer.test.exm.mjs
[examples-javascript-tests-unit-summary-test-exm-js]: ./examples/javascript/tests/unit/summary.test.exm.js
[examples-public-exports-exm-md]: ./examples/public-exports.exm.md
[examples-resource-ownership-exm-md]: ./examples/resource-ownership.exm.md
[examples-runtime-profiles-exm-md]: ./examples/runtime-profiles.exm.md
[examples-tree-shaking-exm-md]: ./examples/tree-shaking.exm.md
[templates-package-contract-tmp-md]: ./templates/package-contract.tmp.md
[templates-typescript-readme-tmp-md]: ./templates/typescript/README.tmp.md
[templates-typescript-commands-commands-tmp-md]: ./templates/typescript/commands/COMMANDS.tmp.md
[templates-typescript-package-tmp-json]: ./templates/typescript/package.tmp.json
[templates-typescript-scripts-scripts-tmp-md]: ./templates/typescript/scripts/SCRIPTS.tmp.md
[templates-typescript-scripts-pack-tmp-mjs]: ./templates/typescript/scripts/pack.tmp.mjs
[templates-typescript-src-index-tmp-ts]: ./templates/typescript/src/index.tmp.ts
[templates-typescript-src-modules-text-normalize-tmp-ts]: ./templates/typescript/src/modules/Text/Normalize.tmp.ts
[templates-typescript-tests-package-consumer-test-tmp-mjs]: ./templates/typescript/tests/package/consumer.test.tmp.mjs
[templates-typescript-tests-package-consumer-tmp-ts]: ./templates/typescript/tests/package/consumer.tmp.ts
[templates-typescript-tests-unit-normalize-test-tmp-mjs]: ./templates/typescript/tests/unit/normalize.test.tmp.mjs
[templates-typescript-tsconfig-tmp-json]: ./templates/typescript/tsconfig.tmp.json
[terminology]: #terminology
[principles]: #principles
[compatibility-and-references]: #compatibility-and-references
[runtime-profiles]: #runtime-profiles
[universal-libraries]: #universal-libraries
[nodejs-libraries]: #nodejs-libraries
[browser-libraries]: #browser-libraries
[project-structure]: #project-structure
[module-organization]: #module-organization
[functional-ownership]: #functional-ownership
[dependencies-between-modules]: #dependencies-between-modules
[shared-source]: #shared-source
[public-api]: #public-api
[root-entry-point]: #root-entry-point
[public-subpaths]: #public-subpaths
[public-behavior]: #public-behavior
[types-and-declarations]: #types-and-declarations
[module-formats-and-resolution]: #module-formats-and-resolution
[esm]: #esm
[commonjs-and-multiple-formats]: #commonjs-and-multiple-formats
[configuration-and-state]: #configuration-and-state
[effects-and-lifecycle]: #effects-and-lifecycle
[import-behavior]: #import-behavior
[consumer-controlled-execution]: #consumer-controlled-execution
[input-output-and-errors]: #input-output-and-errors
[resources]: #resources
[dependencies-and-compatibility]: #dependencies-and-compatibility
[dependency-classification]: #dependency-classification
[dependency-integrity]: #dependency-integrity
[tree-shaking-and-performance]: #tree-shaking-and-performance
[optional-build-tools]: #optional-build-tools
[testing]: #testing
[test-organization]: #test-organization
[functional-and-compatibility-tests]: #functional-and-compatibility-tests
[package-tests]: #package-tests
[developer-commands-and-scripts]: #developer-commands-and-scripts
[build-and-distribution]: #build-and-distribution
[build-outputs]: #build-outputs
[package-manifest]: #package-manifest
[package-contents]: #package-contents
[versioning-and-publication]: #versioning-and-publication
[semantic-versioning]: #semantic-versioning
[publication]: #publication
[documentation-boundary]: #documentation-boundary
[example-and-template-resources]: #example-and-template-resources
[procedures]: #procedures
[introduce-a-library]: #introduce-a-library
[change-a-public-api]: #change-a-public-api
[prepare-an-npm-package]: #prepare-an-npm-package
[validation-criteria]: #validation-criteria
[npm-package]: https://docs.npmjs.com/files/package.json/
[node-packages]: https://nodejs.org/api/packages.html
[ts-publishing]: https://www.typescriptlang.org/docs/handbook/declaration-files/publishing.html
[ts-modules]: https://www.typescriptlang.org/docs/handbook/modules/reference.html
[npm-pack]: https://docs.npmjs.com/cli/pack/
[npm-publish]: https://docs.npmjs.com/cli/publish/
[semver]: https://semver.org/spec/v2.0.0.html
[tree-shaking]: https://webpack.js.org/guides/tree-shaking/
[typescript]: https://www.typescriptlang.org/docs/
[rollup]: https://rollupjs.org/
[vite-library]: https://vite.dev/guide/build.html#library-mode
[esbuild]: https://esbuild.github.io/
[tsup]: https://github.com/egoist/tsup
