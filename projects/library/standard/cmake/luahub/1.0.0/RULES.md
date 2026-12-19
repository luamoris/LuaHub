---
version: "1.0.0"
language: en
---

# CMake

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [File Organization][file-organization]
- [Formatting and Naming][formatting-and-naming]
- [Language and Evaluation][language-and-evaluation]
- [Targets and Usage Requirements][targets-and-usage-requirements]
- [Configuration and Presets][configuration-and-presets]
- [Toolchains and Cross Compilation][toolchains-and-cross-compilation]
- [External Dependencies][external-dependencies]
- [Generated Files and Incremental Builds][generated-files-and-incremental-builds]
- [Artifacts and Cleanup][artifacts-and-cleanup]
- [Installation and Package Exports][installation-and-package-exports]
- [Packaging and Deployment][packaging-and-deployment]
- [Testing and CTest][testing-and-ctest]
- [Diagnostics and Security][diagnostics-and-security]
- [Documentation and Stability][documentation-and-stability]
- [Procedures][procedures]
   - [Create a Target][create-a-target]
   - [Create a Generation Operation][create-a-generation-operation]
   - [Modify Build Configuration][modify-build-configuration]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                 | Definition                                                                       |
| -------------------- | -------------------------------------------------------------------------------- |
| Source Tree          | Authored input directory of a CMake project.                                     |
| Binary Tree          | Directory containing generated build-system files and artifacts.                 |
| Configure            | Evaluation of project definitions and discovery of build requirements.           |
| Generate             | Creation of the selected native build system.                                    |
| Target               | Logical build entity with properties and dependency relationships.               |
| Usage Requirements   | Requirements propagated to consumers of a target.                                |
| Generator            | Backend producing a native build system.                                         |
| Toolchain            | Compiler, target environment and associated tools.                               |
| Cache                | Persistent configuration values within a binary tree.                            |
| Preset               | Named configuration of a CMake operation.                                        |
| Build Profile        | Product-defined selection of capabilities independent of compiler configuration. |
| Generator Expression | Expression evaluated in a supported generation or build context.                 |
| Imported Target      | Target representing an externally provided artifact or usage contract.           |
| Export               | Representation of targets for consumption by other projects.                     |
| Byproduct            | Additional output of a build operation.                                          |
| CTest                | Tool for registering and executing tests.                                        |
| CPack                | Tool for producing distribution packages.                                        |

## Principles

| Principle              | Requirement                                                                                    |
| ---------------------- | ---------------------------------------------------------------------------------------------- |
| Target First           | Build requirements MUST belong to their responsible targets.                                   |
| Native First           | Native CMake mechanisms MUST take precedence over unjustified wrappers.                        |
| Single Source of Truth | Build settings MUST have one authoritative definition.                                         |
| Explicit Dependencies  | Build relationships MUST reflect actual inputs and outputs.                                    |
| Isolation              | Incompatible build environments MUST have separate binary trees.                               |
| Reproducibility        | Inputs, tools and dependency revisions MUST be identifiable.                                   |
| Portability            | Platform assumptions MUST remain within their necessary boundaries.                            |
| Consumer Integrity     | Public usage requirements MUST preserve consumer contracts.                                    |
| Minimalism             | Build layers and generated files MUST have established purposes.                               |
| Predictability         | Configuration, compilation, testing, installation and publication MUST remain distinguishable. |

## Compatibility

- The root `cmake_minimum_required()` MUST precede `project()` and identify a minimum version supporting all unconditional features and selected policy behavior.
- Optional features MUST be guarded by their actual availability or documented environment requirements.
- Policy ranges MUST reflect verified compatibility; policies MUST NOT be suppressed globally to conceal obsolete behavior.
- Generator, compiler, SDK, target architecture and dependency requirements MUST be documented.
- The standard MUST NOT impose a specific compiler, generator, package manager or product directory structure.
- Existing toolchain and minimum-version changes MUST remain within authorized scope.
- CMake script mode, project mode and CTest-only projects MUST be distinguished.
- Commands MUST NOT assume that CMake compiles binaries built by an independent build system.

| Reference    | Documentation                            |
| ------------ | ---------------------------------------- |
| Language     | [CMake Language][cmake-language]         |
| Build system | [CMake Buildsystem][cmake-buildsystem]   |
| Presets      | [CMake Presets][cmake-presets]           |
| Toolchains   | [CMake Toolchains][cmake-toolchains]     |
| Dependencies | [Using Dependencies][cmake-dependencies] |
| Generation   | [Custom Commands][cmake-custom-command]  |
| Packages     | [CMake Packages][cmake-packages]         |
| Installation | [Install][cmake-install]                 |
| Testing      | [CTest][cmake-ctest]                     |
| Packaging    | [CPack][cmake-cpack]                     |

## Resources

| Resource | File                                                                |
| -------- | ------------------------------------------------------------------- |
| Template | [project.tmp.cmake][templates-project-tmp-cmake]                    |
| Template | [presets.tmp.json][templates-presets-tmp-json]                      |
| Template | [module.tmp.cmake][templates-module-tmp-cmake]                      |
| Example  | [target.exm.cmake][examples-target-exm-cmake]                       |
| Example  | [presets.exm.json][examples-presets-exm-json]                       |
| Example  | [multi-config.exm.json][examples-multi-config-exm-json]             |
| Example  | [toolchain.exm.cmake][examples-toolchain-exm-cmake]                 |
| Example  | [dependency.exm.cmake][examples-dependency-exm-cmake]               |
| Example  | [generation.exm.cmake][examples-generation-exm-cmake]               |
| Example  | [install.exm.cmake][examples-install-exm-cmake]                     |
| Example  | [package-config.exm.cmake.in][examples-package-config-exm-cmake-in] |
| Example  | [ctest.exm.cmake][examples-ctest-exm-cmake]                         |
| Example  | [ctest-external.exm.cmake][examples-ctest-external-exm-cmake]       |
| Example  | [cpack.exm.cmake][examples-cpack-exm-cmake]                         |

Templates MUST be adapted to actual project contracts. Examples illustrate isolated mechanisms and MUST NOT be treated as a complete buildable project. The example baseline is CMake 3.25; the project minimum MUST reflect its own requirements. Resource filenames MUST be replaced with native filenames where required.

## File Organization

| File                    | Responsibility                                                  |
| ----------------------- | --------------------------------------------------------------- |
| `CMakeLists.txt`        | Build definitions for a project or participating directory.     |
| `*.cmake`               | Reusable configuration, toolchains, package helpers or scripts. |
| `CMakePresets.json`     | Shared named configurations.                                    |
| `CMakeUserPresets.json` | Developer-local configurations.                                 |
| `*Config.cmake.in`      | Input template for an installed package configuration.          |
| `CMakeCache.txt`        | Generated persistent build configuration.                       |

- Root definitions MUST establish project identity, required languages, options and composition of participating build areas.
- Subordinate `CMakeLists.txt` files MUST own corresponding target definitions when separation improves responsibility boundaries.
- Reusable `.cmake` files MUST have a defined purpose and explicit input contracts.
- Local helper modules and toolchains MUST reside in established configuration areas, for example `cmake/` or `config/cmake/`.
- Source and binary trees MUST remain separate. In-source configuration MUST NOT be used for new projects.
- Generated files MUST NOT be maintained as authored configuration.
- Additional directories, helper modules and root-level scripts MUST NOT be created solely for formal compliance.
- IDE-generated project files MUST NOT become a second authoritative build definition.

## Formatting and Naming

| Parameter                          | Requirement                                                          |
| ---------------------------------- | -------------------------------------------------------------------- |
| Encoding                           | UTF-8 without BOM.                                                   |
| Line Endings                       | LF.                                                                  |
| Indentation                        | Three spaces per nesting level.                                      |
| Commands                           | lowercase names.                                                     |
| Keywords                           | Native uppercase spelling where applicable.                          |
| Local Variables                    | camelCase, unless a native contract requires another name.           |
| Shared Options and Cache Variables | UPPER_SNAKE_CASE with a project prefix where needed.                 |
| Functions                          | lowercase snake_case with a project prefix when publicly reusable.   |
| Targets                            | Stable meaningful names; namespaced aliases for consumer interfaces. |
| Presets                            | lowercase kebab-case.                                                |

- Short commands MUST remain compact when readable.
- Multi-line commands MUST place independent argument groups on separate lines, with closing parentheses aligned to the command indentation.
- Nested control blocks MUST use consistent indentation and meaningful blank lines.
- Independent target definitions and major configuration areas MUST be visually separated.
- Non-empty function bodies MUST use one blank line at their beginning and end.
- Related short operations MUST remain grouped; empty blocks MUST NOT contain decorative spacing.
- Quoted strings MUST use double quotes or bracket arguments when required by literal semantics.
- Comments MUST explain non-obvious constraints, public helper arguments and significant side effects.
- Independent authored `.cmake` files and substantial `CMakeLists.txt` files MUST begin with a concise comment identifying purpose and responsibility; license notices MUST retain required placement.
- Native variables, target properties, package names and externally defined identifiers MUST retain their prescribed spelling.
- Formatting MUST preserve argument boundaries, list semantics and generator expressions.
- Generated and third-party files MUST NOT be reformatted solely for compliance.

## Language and Evaluation

- Configuration-time operations, generation-time expressions and build-time commands MUST execute in their corresponding phases.
- Variable lookup MUST account for directory, function, block and cache scopes.
- Local variables MUST have the minimum necessary scope.
- Functions MUST take precedence over macros when independent scope is required.
- Macros MUST account for caller-scope modification and textual argument substitution.
- `PARENT_SCOPE`, global properties and cache writes MUST be limited to established contracts.
- `include()` MUST be used for shared definitions; `add_subdirectory()` MUST be used for participating build directories when their semantics are required.
- Reusable includes MUST avoid unintended repeated effects; `include_guard()` MUST be used when single evaluation is required and supported.
- Conditional expressions MUST account for CMake truth values, variable dereferencing and policy semantics.
- String comparison and numeric comparison MUST use corresponding operators.
- Paths and scalar values containing spaces or semicolons MUST be passed with appropriate quoting.
- Lists MUST be expanded intentionally; quoting a list MUST NOT be assumed equivalent to passing its elements separately.
- Generator expressions containing separators or spaces MUST be quoted when necessary to preserve a single argument.
- Generator expressions MUST be used only in contexts that support their evaluation.
- `cmake_parse_arguments()` MUST be used for reusable named-argument interfaces when appropriate; missing and unexpected arguments MUST be handled according to the contract.
- Configuration MUST NOT perform unrelated publication, installation, test execution or destructive maintenance.

## Targets and Usage Requirements

| Mechanism                      | Responsibility                                       |
| ------------------------------ | ---------------------------------------------------- |
| `add_executable()`             | Executable target.                                   |
| `add_library()`                | Library target with explicit or established type.    |
| `target_sources()`             | Source and supported file-set declarations.          |
| `target_include_directories()` | Target include search paths.                         |
| `target_compile_features()`    | Required language capabilities.                      |
| `target_compile_definitions()` | Preprocessor definitions.                            |
| `target_compile_options()`     | Compiler options.                                    |
| `target_link_libraries()`      | Link dependencies and propagated usage requirements. |
| `target_link_options()`        | Linker options.                                      |

| Visibility  | Contract                                                                             |
| ----------- | ------------------------------------------------------------------------------------ |
| `PRIVATE`   | Required by the target itself, not ordinarily part of its public usage requirements. |
| `PUBLIC`    | Required by both target and consumers.                                               |
| `INTERFACE` | Required by consumers, not by compilation of the target itself.                      |

- Executables, libraries and independent build operations MUST have explicit target ownership.
- Target-scoped commands MUST take precedence over directory-global settings when applicable.
- Usage visibility MUST reflect actual header, compilation and linking requirements.
- Static library dependencies MUST account for final-link requirements even when implementation dependencies are PRIVATE.
- Interface libraries MUST represent genuine consumer requirements, not arbitrary collections of unrelated flags.
- Imported targets MUST retain their package-defined usage contracts.
- Aliases MUST represent existing targets without duplicating implementation.
- Library type MUST be explicit when required by ABI, deployment or ownership contracts; `BUILD_SHARED_LIBS` MUST NOT accidentally alter unrelated dependencies.
- Explicit source lists MUST take precedence when practical; globbing MUST account for regeneration and generator support.
- Public header file sets MUST match supported CMake versions and installation requirements.
- Language features and extension policies MUST be established per target or deliberate shared policy.
- Warning, sanitizer and optimization settings MUST remain scoped to appropriate authored targets.
- Compiler-specific options MUST be guarded by actual compiler and language conditions.
- Raw linker flags MUST NOT replace appropriate link-option mechanisms.
- Public options MUST NOT propagate incidental implementation warnings or machine-specific paths.
- Circular target dependencies MUST NOT be introduced without an established supported contract.
- Build order MUST follow real dependencies rather than incidental declaration order.

## Configuration and Presets

- Generator, toolchain, architecture, compiler configuration and product profile MUST be treated as distinct dimensions.
- Single-config generators MUST use an explicit `CMAKE_BUILD_TYPE` where configuration matters.
- Multi-config generators MUST select the configuration at build, test and install time; `CMAKE_BUILD_TYPE` MUST NOT be used to select their active configuration.
- Configuration-dependent target behavior MUST use supported generator expressions or equivalent correct mechanisms.
- Incompatible generators, compilers, architectures, SDKs and product capabilities MUST NOT reuse the same cache and binary tree.
- Project options MUST define their defaults, purpose and supported values.
- Cache variables MUST NOT be overwritten with `FORCE` without an established reason.
- Invalid combinations MUST fail configuration with an actionable diagnostic.
- Shared presets MUST be used when they simplify reproducible operation across supported environments.
- Preset schema versions MUST match the declared minimum CMake version and required features.
- Configure, build and test presets MUST reference compatible configurations and binary directories.
- Preset inheritance MUST remain understandable; hidden base presets MUST have a genuine reuse purpose.
- Developer-local overrides MUST reside in `CMakeUserPresets.json` or another established local mechanism and MUST NOT be committed.
- Shared presets MUST NOT contain secrets or developer-specific absolute paths.
- Product profile names MUST NOT be interpreted as proof of the resulting binary capabilities.
- Dev, Test and Store are possible product profiles, not mandatory CMake configurations.

## Toolchains and Cross Compilation

- Compiler selection and target system settings MUST be established before language initialization where required.
- Toolchain files MUST define only necessary target-environment information and use stable paths relative to their own location when appropriate.
- Compiler changes MUST use a compatible new binary tree instead of modifying a previously configured cache.
- Host tools and target binaries MUST remain distinguishable.
- Cross-compilation MUST define target system, architecture, sysroot and package search behavior when required.
- `CMAKE_FIND_ROOT_PATH_MODE_*` settings MUST correspond to host-tool and target-library requirements.
- Toolchain files MUST account for repeated evaluation in `try_compile()` and similar contexts.
- Compile checks MUST use supported mechanisms with the actual target compiler and relevant flags.
- Execution checks during cross compilation MUST use a supported emulator, supplied result or another established mechanism.
- A target executable MUST NOT be invoked as a host generator without verifying execution compatibility.
- SDK discovery MUST use documented mechanisms rather than hardcoded machine paths when practical.
- Cross compilation MUST NOT be inferred solely from directory names or compiler names.

## External Dependencies

- Dependencies MUST have defined sources, versions or revisions, license requirements and consumers.
- `find_package()` and package-provided imported targets MUST take precedence when they satisfy project requirements.
- Config and Module discovery modes MUST be selected according to actual package contracts.
- Required components and compatible versions MUST be requested explicitly where relevant.
- Optional dependency absence MUST have defined behavior.
- `FetchContent` MUST be used only when configure-time acquisition and integration are intended.
- `ExternalProject` MUST be used when an independently configured build is required and its output integration is established.
- Downloaded archives MUST have trusted integrity information; repository dependencies MUST use immutable reviewed revisions when reproducibility is required.
- Network access, dependency restoration and offline behavior MUST be explicit.
- Dependency updates MUST NOT occur silently during unrelated builds.
- Dependency caches MUST account for toolchain, configuration and source revision compatibility.
- Third-party targets MUST NOT receive project-private compilation options without necessity.
- Package search paths MUST NOT unintentionally select host binaries for target builds.
- Credentials MUST NOT appear in URLs, shared cache entries or generated package configuration files.

## Generated Files and Incremental Builds

- Configuration-derived files MUST use `configure_file()` or another appropriate configuration-time mechanism.
- Generation-dependent content MUST use a supported generation mechanism and account for configuration-specific output paths.
- Build-time generation MUST declare primary `OUTPUT`, relevant `DEPENDS` and additional `BYPRODUCTS` when applicable.
- `add_custom_target()` MUST represent deliberate always-out-of-date operations or aggregation; it MUST NOT replace an output-producing command solely for convenience.
- Generated outputs MUST have one producer within the build graph.
- File dependencies MUST be declared when changes require regeneration; target ordering alone MUST NOT be treated as a file-level freshness dependency.
- Generated sources MUST be connected to their consuming targets through supported dependency mechanisms.
- External generators MUST declare relevant source templates, tools and configuration inputs.
- `DEPFILE` MUST be used only with supported generators and valid dependency-file semantics.
- Commands MUST use `VERBATIM` when applicable and preserve intended argument boundaries.
- Output directories MUST exist before operations requiring them.
- Parallel execution MUST NOT race on shared output paths.
- Configuration-dependent generated outputs MUST be isolated when their contents differ.
- Generators MUST preserve unchanged outputs where appropriate to avoid unnecessary recompilation.
- Failed generation MUST NOT leave incomplete files presented as valid outputs.
- Build events MUST NOT be used as substitutes for properly tracked file generation.
- Generated files MUST NOT overwrite authored source files without an explicitly established generation contract.

## Artifacts and Cleanup

- Binary trees MUST reside in designated output areas selected by the project architecture.
- Runtime, library, archive and generated artifacts MUST have predictable locations appropriate to the generator.
- Output properties MUST account for configuration subdirectories in multi-config generators.
- Output naming MUST avoid collisions between targets and incompatible variants.
- Compiler databases MUST use supported generation mechanisms; `CMAKE_EXPORT_COMPILE_COMMANDS` MUST NOT be assumed available with every generator.
- Build outputs, installation staging and final distribution artifacts MUST remain distinguishable.
- Cleanup MUST operate only on established generated locations and account for active builds and shared caches.
- Clean targets MUST NOT delete authored files, credentials, completed releases or unrelated artifacts.
- Removal of an entire binary tree MUST require a verified destination and established authorization.
- Configuration and build success MUST NOT be inferred solely from the presence of old artifacts.

## Installation and Package Exports

- Installation MUST have defined artifact and destination contracts separate from compilation.
- `GNUInstallDirs` MUST be used when its platform conventions satisfy the package requirements.
- Install destinations MUST be relative to the install prefix unless an explicit external location is required.
- Public include paths MUST distinguish build-tree and install-tree usage where necessary.
- Installed interfaces MUST NOT expose source-tree paths or developer-machine dependency locations.
- Export sets and namespaced imported targets MUST preserve required transitive dependencies.
- Package configuration MUST discover required external dependencies before importing dependent targets.
- `configure_package_config_file()` and `write_basic_package_version_file()` MUST be used when their relocation and compatibility semantics satisfy the contract.
- Version compatibility policies MUST reflect actual API and ABI guarantees.
- Shared libraries MUST account for runtime dependencies, symbol visibility and platform-specific loading behavior.
- Runtime dependency collection MUST NOT include unrelated system files or unlicensed redistributables.
- Build-tree exports and installed exports MUST be treated as distinct consumption contracts.
- Installation MUST NOT implicitly publish packages or modify unrelated system locations.
- Consumers MUST be able to use the documented imported targets without reconstructing private build flags.

## Packaging and Deployment

- CPack MUST be used only when its generators satisfy the distribution contract.
- Package configuration MUST identify actual product version, platform, architecture, content and dependencies.
- Package generation MUST consume the intended configuration and profile artifacts.
- Install components MUST correspond to actual distribution responsibilities.
- Signing and publication MUST remain explicit operations with established credentials and permissions.
- Package staging MUST remain separate from previously accepted distribution artifacts.
- Packaging MUST account for licenses, runtime dependencies and platform requirements.
- Product-specific version increments and final release layouts MUST follow established project contracts rather than being imposed by CMake.
- A generated package MUST NOT be reported as installed, signed or published without corresponding verification.

## Testing and CTest

- Tests MUST have defined registration, inputs, execution environment and expected outcomes.
- `include(CTest)` and `BUILD_TESTING` MUST be used when their standard configuration contract is appropriate.
- `enable_testing()` MUST be established at the appropriate top-level testing scope when CTest registration is required.
- Test executables MUST use ordinary target dependencies when built by CMake.
- `add_test(NAME ... COMMAND ...)` MUST use target references when supported and applicable.
- CTest-only projects MUST explicitly identify externally built executables and their prerequisites.
- Test selection MUST account for configuration, platform and product profile.
- Labels, timeouts, fixtures and resource locks MUST be used when required by test contracts.
- Parallel tests MUST NOT interfere through shared mutable files, ports or external state.
- Cross-compiled tests MUST use an established execution environment.
- Missing tests MUST NOT be reported as successful verification; no-test behavior MUST be handled explicitly.
- Test discovery and execution MUST NOT be conflated with compilation.
- Necessary tests and verification resources MUST be prepared according to task scope.
- Configure operations, dependency acquisition, builds, tests, installation and analysis MUST NOT be executed by agents without explicit authorization.
- Unexecuted checks MUST NOT be reported as successful.

## Diagnostics and Security

- Configuration failures MUST identify missing requirements or invalid combinations without exposing secrets.
- Diagnostics MUST distinguish configure, generate, build, link, test and installation failures.
- `message(FATAL_ERROR)` MUST be used when continuing would produce an invalid configuration.
- Warnings MUST NOT be globally suppressed to conceal identified problems.
- Trace output, cache files, compiler databases and logs MUST be treated as potentially sensitive.
- External CMake files, package configurations and generators MUST be treated as executable code and acquired from trusted sources.
- `execute_process()` MUST be reserved for necessary configuration-time operations; result codes, timeouts and working directories MUST be handled when applicable.
- External command arguments MUST NOT be assembled into untrusted shell strings.
- Download integrity and TLS verification MUST NOT be disabled to bypass acquisition errors.
- Paths derived from external values MUST be validated before writes, deletion or execution.
- Private credentials MUST NOT be embedded in generated binaries, package metadata or committed presets.
- Privileged operations MUST NOT occur during ordinary configuration or compilation without an established explicit contract.
- Diagnostic claims MUST be grounded in actual output from the corresponding configuration.

## Documentation and Stability

- Supported commands, prerequisites, build dimensions and expected outputs MUST be documented at their established project locations.
- Public options and reusable helper functions MUST document their inputs, defaults, results and significant side effects.
- Documentation MUST distinguish actual supported configurations from proposed ones.
- Build changes MUST remain within authorized task scope.
- Unaffected target behavior, public usage requirements and supported environments MUST be preserved.
- Changes to dependencies, generated files, installation contracts or output locations MUST account for existing consumers.
- Generated resources MUST NOT be manually modified as substitutes for their authoritative inputs.
- Unrelated configuration files MUST NOT be reformatted or reorganized without authorization.
- Verification results MUST identify the actual environment and checks performed.

## Procedures

### Create a Target

Prerequisite: target purpose, source inputs, required environment and implementation authorization are defined.

1. Examine existing target definitions and reusable usage requirements.
2. Select the appropriate target type and established definition location.
3. Declare sources, language requirements and direct dependencies.
4. Determine public and private usage requirements according to [Targets and Usage Requirements][targets-and-usage-requirements].
5. Integrate the target into applicable configurations and installation contracts.
6. Prepare required verification resources.
7. Verify applicable [Validation Criteria][validation-criteria] within established permissions.

Result: a target with explicit responsibilities, inputs, dependencies and consumer contracts.

### Create a Generation Operation

Prerequisite: generator, inputs, output contract and implementation authorization are defined.

1. Determine whether the operation belongs to configuration, generation or build execution.
2. Select the native mechanism according to [Generated Files and Incremental Builds][generated-files-and-incremental-builds].
3. Declare relevant inputs, outputs, byproducts and consuming targets.
4. Establish argument handling, failure behavior and parallel isolation.
5. Prepare verification for initial creation, changed inputs and unchanged inputs.
6. Verify applicable [Validation Criteria][validation-criteria] within established permissions.

Result: a generation operation with tracked dependencies and predictable artifact ownership.

### Modify Build Configuration

Prerequisite: existing configuration, desired change, supported environments and authorization are defined.

1. Identify authoritative configuration and affected targets.
2. Assess generator, toolchain, cache and configuration compatibility.
3. Apply the smallest necessary change and preserve unaffected profiles.
4. Update affected presets, dependencies, artifacts and documentation.
5. Prepare checks for affected build and consumption contracts.
6. Verify applicable [Validation Criteria][validation-criteria] within established permissions.

Result: an updated configuration with identifiable inputs and preserved unaffected contracts.

## Validation Criteria

| Criterion     | Condition                                                                                                        |
| ------------- | ---------------------------------------------------------------------------------------------------------------- |
| Principles    | Applicable [Principles][principles] are satisfied.                                                               |
| Compatibility | [Compatibility][compatibility] requirements are satisfied.                                                       |
| Organization  | Files comply with [File Organization][file-organization].                                                        |
| Formatting    | Authored files comply with [Formatting and Naming][formatting-and-naming].                                       |
| Evaluation    | Scope and phases comply with [Language and Evaluation][language-and-evaluation].                                 |
| Targets       | Usage requirements comply with [Targets and Usage Requirements][targets-and-usage-requirements].                 |
| Presets       | Build dimensions comply with [Configuration and Presets][configuration-and-presets].                             |
| Toolchains    | Host and target environments comply with [Toolchains and Cross Compilation][toolchains-and-cross-compilation].   |
| Dependencies  | Acquisition and usage comply with [External Dependencies][external-dependencies].                                |
| Generation    | Outputs and inputs comply with [Generated Files and Incremental Builds][generated-files-and-incremental-builds]. |
| Artifacts     | Output isolation complies with [Artifacts and Cleanup][artifacts-and-cleanup].                                   |
| Installation  | Consumer contracts comply with [Installation and Package Exports][installation-and-package-exports].             |
| Packaging     | Distribution complies with [Packaging and Deployment][packaging-and-deployment].                                 |
| Tests         | Verification resources comply with [Testing and CTest][testing-and-ctest].                                       |
| Security      | Operations comply with [Diagnostics and Security][diagnostics-and-security].                                     |
| Stability     | Changes comply with [Documentation and Stability][documentation-and-stability].                                  |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Verification MUST remain within authorized execution scope.
- Successful configuration or compilation MUST NOT be presented as proof of complete functional correctness.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[file-organization]: #file-organization
[formatting-and-naming]: #formatting-and-naming
[language-and-evaluation]: #language-and-evaluation
[targets-and-usage-requirements]: #targets-and-usage-requirements
[configuration-and-presets]: #configuration-and-presets
[toolchains-and-cross-compilation]: #toolchains-and-cross-compilation
[external-dependencies]: #external-dependencies
[generated-files-and-incremental-builds]: #generated-files-and-incremental-builds
[artifacts-and-cleanup]: #artifacts-and-cleanup
[installation-and-package-exports]: #installation-and-package-exports
[packaging-and-deployment]: #packaging-and-deployment
[testing-and-ctest]: #testing-and-ctest
[diagnostics-and-security]: #diagnostics-and-security
[documentation-and-stability]: #documentation-and-stability
[procedures]: #procedures
[create-a-target]: #create-a-target
[create-a-generation-operation]: #create-a-generation-operation
[modify-build-configuration]: #modify-build-configuration
[validation-criteria]: #validation-criteria
[templates-project-tmp-cmake]: ./templates/project.tmp.cmake
[templates-presets-tmp-json]: ./templates/presets.tmp.json
[templates-module-tmp-cmake]: ./templates/module.tmp.cmake
[examples-target-exm-cmake]: ./examples/target.exm.cmake
[examples-presets-exm-json]: ./examples/presets.exm.json
[examples-multi-config-exm-json]: ./examples/multi-config.exm.json
[examples-toolchain-exm-cmake]: ./examples/toolchain.exm.cmake
[examples-dependency-exm-cmake]: ./examples/dependency.exm.cmake
[examples-generation-exm-cmake]: ./examples/generation.exm.cmake
[examples-install-exm-cmake]: ./examples/install.exm.cmake
[examples-package-config-exm-cmake-in]: ./examples/package-config.exm.cmake.in
[examples-ctest-exm-cmake]: ./examples/ctest.exm.cmake
[examples-ctest-external-exm-cmake]: ./examples/ctest-external.exm.cmake
[examples-cpack-exm-cmake]: ./examples/cpack.exm.cmake
[cmake-language]: https://cmake.org/cmake/help/latest/manual/cmake-language.7.html
[cmake-buildsystem]: https://cmake.org/cmake/help/latest/manual/cmake-buildsystem.7.html
[cmake-presets]: https://cmake.org/cmake/help/latest/manual/cmake-presets.7.html
[cmake-toolchains]: https://cmake.org/cmake/help/latest/manual/cmake-toolchains.7.html
[cmake-dependencies]: https://cmake.org/cmake/help/latest/guide/using-dependencies/index.html
[cmake-custom-command]: https://cmake.org/cmake/help/latest/command/add_custom_command.html
[cmake-packages]: https://cmake.org/cmake/help/latest/manual/cmake-packages.7.html
[cmake-install]: https://cmake.org/cmake/help/latest/command/install.html
[cmake-ctest]: https://cmake.org/cmake/help/latest/manual/ctest.1.html
[cmake-cpack]: https://cmake.org/cmake/help/latest/manual/cpack.1.html
