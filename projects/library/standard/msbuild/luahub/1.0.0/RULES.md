---
version: "1.0.0"
language: en
---

# MSBuild

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [File Organization][file-organization]
   - [File Responsibilities][file-responsibilities]
   - [XML Organization][xml-organization]
- [Evaluation and Imports][evaluation-and-imports]
   - [Evaluation Order][evaluation-order]
   - [Shared Imports][shared-imports]
   - [Properties][properties]
   - [Items and Metadata][items-and-metadata]
- [Project Systems][project-systems]
   - [Native C++][native-c]
   - [SDK-Style .NET][sdk-style-net]
- [Build Configuration][build-configuration]
   - [Dimensions][dimensions]
   - [Toolchains and Dependencies][toolchains-and-dependencies]
- [Targets and Tasks][targets-and-tasks]
   - [Target Organization][target-organization]
   - [Task Organization][task-organization]
   - [Design-Time and Parallel Execution][design-time-and-parallel-execution]
- [Artifact Organization][artifact-organization]
- [Incremental Builds][incremental-builds]
- [Invocation and Diagnostics][invocation-and-diagnostics]
   - [Execution Permissions][execution-permissions]
   - [Diagnostics][diagnostics]
- [Security][security]
- [Documentation and Stability][documentation-and-stability]
- [Testing and Verification][testing-and-verification]
- [Procedures][procedures]
   - [Create a Project Definition][create-a-project-definition]
   - [Create a Custom Target][create-a-custom-target]
   - [Modify Build Configuration][modify-build-configuration]
- [Validation Criteria][validation-criteria]

## Terminology

| Term              | Definition                                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- |
| MSBuild           | Build engine evaluating projects and executing build targets.                                                             |
| Project           | An MSBuild document defining build inputs, configuration and operations.                                                  |
| SDK               | A project SDK providing implicit or explicit build imports and conventions.                                               |
| Toolset           | The build tools and supporting configuration used by a project.                                                           |
| Property          | A named scalar value in the evaluated build context.                                                                      |
| Item              | A member of a named collection, optionally carrying metadata.                                                             |
| Metadata          | A named value associated with an item.                                                                                    |
| Import            | Inclusion of another MSBuild project document into evaluation.                                                            |
| Target            | A named group of build operations with defined scheduling relationships.                                                  |
| Task              | An executable build operation invoked by a target.                                                                        |
| Evaluation        | Interpretation of project documents, imports, properties and items before target execution.                               |
| Execution         | Scheduling targets and invoking tasks using the evaluated project state.                                                  |
| Global Property   | A property supplied externally to a project, normally protected against project-level reassignment.                       |
| Build Profile     | A product-defined selection of build behavior distinct from compiler configuration and target platform.                   |
| Inner Build       | A project evaluation for a particular target framework or other dimension in a multi-targeted build.                      |
| Design-Time Build | A build operation used by development tooling to obtain project information without producing a normal application build. |
| Incremental Build | A build that avoids operations whose outputs remain valid for their inputs.                                               |
| Binary Log        | An MSBuild diagnostic record containing detailed build events and potentially sensitive project information.              |

## Principles

| Principle              | Requirement                                                                                                     |
| ---------------------- | --------------------------------------------------------------------------------------------------------------- |
| Native First           | Built-in MSBuild tasks, imports and extension points MUST take precedence over unjustified custom alternatives. |
| Explicit Configuration | Build dimensions and supported combinations MUST comply with [Build Configuration][build-configuration].        |
| Single Source of Truth | Shared settings MUST have one authoritative definition.                                                         |
| Predictable Evaluation | Properties, items and imports MUST comply with [Evaluation and Imports][evaluation-and-imports].                |
| Target Integrity       | Build operations MUST comply with [Targets and Tasks][targets-and-tasks].                                       |
| Isolation              | Outputs and intermediate state MUST comply with [Artifact Organization][artifact-organization].                 |
| Incrementality         | Incremental operations MUST comply with [Incremental Builds][incremental-builds].                               |
| Reproducibility        | Build inputs and dependencies MUST comply with [Toolchains and Dependencies][toolchains-and-dependencies].      |
| Compatibility          | Project documents MUST preserve the contracts of their toolchains and project systems.                          |
| Safety                 | Build operations MUST comply with [Security][security] and [Execution Permissions][execution-permissions].      |
| Minimalism             | Additional property sheets, targets, tasks and scripts MUST have established responsibilities.                  |
| Maintainability        | Changes MUST preserve unaffected build contracts and support localized modification.                            |

## Compatibility

- The selected MSBuild host, project system, SDK, compiler and associated tools MUST support the required project capabilities.
- Native C++ projects MUST use a host and installed C++ toolset supporting their Visual C++ imports and tasks.
- SDK-style .NET projects MUST use a compatible .NET SDK or supported Visual Studio MSBuild installation.
- `dotnet msbuild` MUST NOT be assumed to support every project supported by desktop `MSBuild.exe`.
- Supported project types, host operating systems, toolset versions and target platforms MUST be defined by the project.
- New configuration MUST use supported mechanisms rather than undocumented IDE behavior.
- Toolchain upgrades and migrations between legacy and SDK-style formats MUST require authorization.
- Project-wide source directory structure, release version policy and product packaging requirements MUST follow the established project architecture rather than being prescribed by this standard.

| Reference      | Documentation                                |
| -------------- | -------------------------------------------- |
| MSBuild        | [Build process][msbuild-process]             |
| MSBuild XML    | [Project file schema][msbuild-schema]        |
| Imports        | [Directory customization][msbuild-directory] |
| Native C++     | [VCXPROJ structure][msbuild-cpp]             |
| Targets        | [Target organization][msbuild-targets]       |
| Incrementality | [Incremental builds][msbuild-incremental]    |
| Commands       | [Command-line reference][msbuild-cli]        |
| Diagnostics    | [Build logs][msbuild-logs]                   |

## Resources

| Resource | File                                                     |
| -------- | -------------------------------------------------------- |
| Template | [project.tmp.csproj][sdk-template]                       |
| Template | [settings.tmp.props][props-template]                     |
| Template | [operations.tmp.targets][targets-template]               |
| Example  | [Directory.Build.exm.props][directory-props-example]     |
| Example  | [Directory.Build.exm.targets][directory-targets-example] |
| Example  | [native.exm.vcxproj][native-example]                     |
| Example  | [native.exm.props][native-props-example]                 |
| Example  | [managed.exm.csproj][managed-example]                    |
| Example  | [generate.exm.targets][generate-example]                 |
| Example  | [profiles.exm.props][profiles-example]                   |
| Example  | [invocation.exm.txt][invocation-example]                 |

- Templates MUST be completed with actual project values before use.
- Examples illustrate individual build contracts and MUST be adapted to actual file locations, supported toolchains and source inputs.
- Example resource filenames MUST NOT be treated as operational filenames; automatic discovery files MUST receive their prescribed names when installed in a project.

## File Organization

### File Responsibilities

| File                               | Responsibility                                                                   |
| ---------------------------------- | -------------------------------------------------------------------------------- |
| `*.csproj`, `*.fsproj`, `*.vbproj` | Managed project definitions.                                                     |
| `*.vcxproj`                        | Native Visual C++ project definition.                                            |
| `*.proj`                           | Independent MSBuild orchestration or custom project.                             |
| `*.props`                          | Reusable evaluation-time configuration and defaults.                             |
| `*.targets`                        | Reusable execution operations and associated configuration.                      |
| `Directory.Build.props`            | Automatically imported directory-level defaults in supporting project systems.   |
| `Directory.Build.targets`          | Automatically imported directory-level extensions in supporting project systems. |
| `Directory.Packages.props`         | Central NuGet package versions when central package management is enabled.       |
| `*.vcxproj.filters`                | Visual Studio virtual source organization.                                       |
| `*.sln`, `*.slnx`                  | Solution composition and configuration mappings in supporting tools.             |
| `*.user`                           | Machine- or user-specific settings.                                              |

- File placement MUST follow the project architecture and discovery contracts of the selected project system.
- Shared configuration MUST reside in reusable property sheets when multiple independent projects require the same settings.
- Shared execution operations MUST reside in target files when multiple consumers require the same operations.
- Project-specific overrides MUST remain with their corresponding project.
- Solution membership and project references MUST have distinct responsibilities; solution membership MUST NOT replace necessary build dependencies.
- Generated project imports, restore files and IDE caches MUST remain separate from authored build definitions.
- User-specific paths and preferences MUST NOT become mandatory shared build inputs.
- Empty property sheets, targets and orchestration projects MUST NOT be introduced solely to imitate a directory structure.

### XML Organization

- Authored XML build documents MUST use UTF-8 without BOM, LF and one final newline unless an external tool requires another representation.
- Indentation MUST use three spaces per nesting level and no formatting tabs.
- Attributes MUST use double quotes; empty elements MUST use compact self-closing syntax.
- Elements with zero through five simple attributes MUST retain a single-line opening tag; elements with six or more attributes MUST place each attribute on its own line.
- Complex expressions MUST retain readable formatting without changing evaluated values.
- Independent semantic groups MUST be separated by one blank line; homogeneous items MUST remain compact.
- Complex containers MUST preserve one blank line at their beginning and end when whitespace is insignificant.
- Authored independent project, property and target files MUST contain a concise XML comment passport identifying role, name and purpose, after the XML declaration when present.
- Passport comments MUST use the established project comment language and MUST NOT contain secrets or change history.
- Reserved element names, task parameters and attribute casing MUST follow the MSBuild contract.
- Custom property, item, metadata and target names MUST use descriptive PascalCase and a project-specific prefix when needed to prevent collisions.
- XML escaping MUST preserve the distinction between XML syntax and MSBuild escaping.
- Significant text, conditions, item ordering and import ordering MUST NOT be changed by formatting.
- Generated files and IDE-maintained structures MUST NOT be reformatted solely for stylistic compliance.

## Evaluation and Imports

### Evaluation Order

- Evaluation MUST be distinguished from target execution when determining property availability and item contents.
- Import order MUST account for property reassignment, conditional evaluation, item evaluation and target definition replacement.
- Properties MUST be defined before the evaluation-time expressions consuming them require their values.
- Evaluation-time properties MUST NOT rely on values created only by a target that has not executed.
- Execution-time item and property changes MUST remain within their intended project instance and target dependencies.
- Imported build definitions MUST remain stable throughout the corresponding invocation.
- Targets MUST NOT modify imported project files expecting the current evaluation to reload them.
- Evaluation MUST NOT perform unjustified filesystem mutations or network operations through property functions or custom mechanisms.

### Shared Imports

- Directory-level defaults MUST be placed at an import position where the consuming project system reads them before use.
- `Directory.Build.props` MUST contain early defaults and configuration available at its actual import point.
- `Directory.Build.targets` MUST contain later extensions and settings that are valid at its actual import point.
- Nested directory-level files MUST account for the nearest-file discovery behavior; parent imports MUST be explicit when inheritance is required.
- Directory discovery MUST account for filesystem case sensitivity and project location, not the current shell directory or solution location.
- Required imports MUST fail clearly when unavailable; optional imports MUST use explicit existence conditions when absence is supported.
- Imported paths MUST use the correct origin, including `MSBuildThisFileDirectory` for resources relative to an imported file.
- SDK-style implicit imports MUST NOT be duplicated through additional explicit imports.
- Import cycles, accidental duplicate imports and unintended replacement of shared definitions MUST NOT be introduced.

### Properties

- Properties MUST have defined meanings, valid values, defaults and override behavior.
- Defaults MUST use conditions when an externally supplied or earlier value must be preserved.
- Global property behavior MUST be accounted for when passing configuration to referenced projects.
- `TreatAsLocalProperty` and equivalent override mechanisms MUST be used only with a documented need.
- Boolean conditions MUST use explicit comparisons when empty or invalid values affect correctness.
- Custom property functions MUST use supported deterministic operations where reproducibility is required.
- Environment-derived properties MUST be treated as external inputs rather than trusted configuration.
- Reserved properties MUST NOT be reassigned.
- Secrets MUST NOT be stored in ordinary project properties or passed through command-line properties without an established secure mechanism.

### Items and Metadata

- Items MUST represent actual collections of source files, resources, references or other build inputs.
- `Include`, `Exclude`, `Remove` and `Update` MUST be used according to their distinct semantics and evaluation order.
- `Exclude` MUST NOT be treated as removal of items already included by other declarations.
- Metadata MUST have defined consumers and meanings.
- Inherited item definitions MUST be preserved when extending existing lists; replacement MUST be intentional.
- Item transforms and batching MUST preserve correct item-to-output relationships.
- Globs MUST exclude generated outputs and other unintended files.
- Paths containing MSBuild-special characters MUST be escaped through supported mechanisms where necessary.
- Duplicate compilation items MUST NOT be introduced by combining explicit includes with SDK defaults unintentionally.
- Visual C++ source item lists MUST preserve IDE compatibility; unsupported wildcard source declarations MUST NOT replace explicit project items.

## Project Systems

### Native C++

- Visual C++ project documents MUST preserve the prescribed MSBuild namespace and IDE-compatible top-level group ordering.
- Project configuration items MUST identify supported configuration and platform pairs.
- The `Globals` group, `Microsoft.Cpp.Default.props`, configuration groups, `Microsoft.Cpp.props`, extension settings, property sheets, user macros, project properties, item definitions, source items and `Microsoft.Cpp.targets` MUST retain their required relative order when applicable.
- Extension targets MUST follow the appropriate native import contract.
- `ConfigurationType`, `PlatformToolset` and target Windows SDK selection MUST correspond to actual installed capabilities.
- Compiler, linker and resource compiler settings MUST reside in the applicable item definitions or item metadata.
- Additional include directories, preprocessor definitions and linker inputs MUST preserve inherited metadata when extending it.
- Source lists MUST represent actual authored and generated compilation units without duplicate entries.
- Precompiled headers MUST have matching creation and consumption settings when enabled.
- Runtime library, exception handling, character set and ABI-affecting settings MUST remain compatible across linked targets.
- Native project references MUST express actual build and linkage requirements.
- `.vcxproj.filters` entries MUST correspond to project items when IDE organization is maintained.
- C++ project imports MUST NOT be rearranged solely to match general XML styling.

### SDK-Style .NET

- SDK selection and target framework declarations MUST correspond to the actual product requirements.
- SDK-style projects MUST preserve implicit imports and default items unless a defined requirement changes them.
- `TargetFramework` or `TargetFrameworks` MUST express the actual supported framework set.
- Runtime identifiers MUST be specified when runtime-specific outputs or deployment contracts require them.
- Framework-dependent, self-contained and other publish modes MUST have explicit project or invocation contracts.
- Multi-targeted operations MUST account for outer and inner builds and MUST avoid duplicate generation or publishing.
- `PackageReference` and `ProjectReference` MUST express actual dependencies.
- Central package management MUST use one authoritative package version location when enabled.
- Generated restore imports and `project.assets.json` MUST NOT be authored manually.
- SDK default compilation items MUST NOT be duplicated by explicit wildcard declarations.
- Test projects MUST remain distinguishable from production projects and their dependencies MUST NOT enter production distribution unintentionally.

## Build Configuration

### Dimensions

| Dimension          | Responsibility                                                                         |
| ------------------ | -------------------------------------------------------------------------------------- |
| Configuration      | Compiler and build behavior, such as Debug or Release.                                 |
| Platform           | Target project platform or architecture.                                               |
| Profile            | Product-specific behavior, such as development, private testing or store distribution. |
| Target Framework   | Managed target framework when applicable.                                              |
| Runtime Identifier | Managed runtime-specific deployment selection when applicable.                         |
| Toolchain          | Compiler or SDK identity when it affects compatibility and artifact isolation.         |

- Supported dimensions and combinations MUST be documented and validated before expensive or destructive operations.
- Custom product profiles MUST remain distinct from compiler configuration when they represent independent concerns.
- Profile selection MUST have one authoritative property and associated configuration source.
- Unknown profile values MUST NOT silently fall back to production or another incompatible configuration.
- Solution configuration mappings MUST correspond to actual project configuration and platform values.
- `AnyCPU`, `Any CPU`, `Win32`, `x86`, `x64` and other names MUST be interpreted according to their actual project-system contracts rather than mechanically substituted.
- Conditional settings MUST preserve correct behavior for every supported combination.
- Production, private test and development features MUST be selected through explicit configuration boundaries.
- Production isolation MUST account for compiled code, references, resources, generated files and packaging inputs rather than compiler defines alone.

### Toolchains and Dependencies

- Required SDKs, compilers, workloads and external tools MUST be declared with compatible versions or documented selection constraints.
- Dependency restore MUST use approved package sources and established version policies.
- Lock files MUST be used when required by the project's reproducibility contract and supported by its dependency mechanism.
- Restore and build MUST use compatible configuration properties and dependency graphs.
- Restore MUST precede operations requiring restored dependencies unless valid restore outputs already exist.
- A combined restore and build invocation MUST use a supported restore mechanism that reevaluates the build when necessary.
- Project references MUST be preferred over hardcoded paths to outputs of related source projects when the corresponding build relationship exists.
- Tool discovery MUST verify actual availability and compatibility rather than assuming a fixed machine-specific installation path.
- Downloads and installations MUST NOT occur implicitly without an established and authorized dependency acquisition contract.
- Uncontrolled floating versions MUST NOT be used where reproducible builds are required.

## Targets and Tasks

### Target Organization

- Each custom target MUST have one cohesive build responsibility and a descriptive unique name.
- Dependencies MUST use `DependsOnTargets` or supported extension points when execution order is required.
- `BeforeTargets` and `AfterTargets` MUST be used only with established target names and lifecycle expectations.
- Target declaration order MUST NOT be treated as an execution order guarantee.
- Standard targets MUST be extended rather than replaced unless replacement is required and supported.
- Target conditions MUST account for actual project capabilities, build dimensions and invocation context.
- Operations required by multiple targets MUST use a shared target or task contract rather than duplicated commands.
- Target scheduling MUST account for each target normally executing once per project instance.
- Dependencies on targets in referenced projects MUST use supported build graph mechanisms.
- `CallTarget` MUST NOT be used as a substitute for ordinary dependencies without accounting for its execution scope.

### Task Organization

- Built-in tasks MUST be used when they satisfy the operation contract.
- Task parameters MUST correspond to actual input types and permitted values.
- Task outputs MUST be captured through appropriate `Output` declarations when downstream operations consume them.
- Custom tasks MUST have defined inputs, outputs, failure behavior, host compatibility and resource ownership.
- `UsingTask` declarations MUST resolve trusted task implementations with compatible runtime and architecture.
- `Exec` MUST be limited to operations requiring external tools or scripts when native tasks are insufficient.
- External command arguments MUST be quoted and validated according to the actual shell and executable contracts.
- External process working directories MUST be explicit when relative paths are significant.
- Nonzero process exit codes MUST propagate failure unless the operation explicitly defines another interpretation.
- `ContinueOnError` MUST NOT conceal failures of required operations.
- `IgnoreExitCode` MUST NOT be enabled without explicit handling of the resulting exit status.

### Design-Time and Parallel Execution

- Custom targets MUST distinguish normal builds, design-time builds and other tool-driven invocations when their side effects differ.
- Generators required for IDE evaluation MUST have a supported design-time integration contract.
- Packaging, signing, installation and destructive operations MUST NOT execute during design-time builds.
- Parallel builds MUST isolate writes by project and relevant build dimensions.
- Shared generators and resources MUST have one responsible producer or an explicit synchronization mechanism.
- Multiple project instances MUST NOT write conflicting data to common intermediate files.
- Parallelism MUST account for tool resource use and dependent target ordering.
- Global serialization MUST NOT replace safe independent build outputs without necessity.

## Artifact Organization

- Authored source, generated source, intermediate files, binaries, packages and diagnostics MUST have defined locations.
- Output locations MUST follow the established project architecture and selected project-system properties.
- Native `OutDir` and `IntDir` MUST be configured consistently with compiler, linker and packaging expectations.
- Managed `BaseIntermediateOutputPath` and related restore paths MUST be established early enough for the project SDK and NuGet to consume them consistently.
- Managed output paths MUST preserve required target framework and runtime identifier isolation.
- Every concurrently built project MUST have distinct intermediate output paths.
- Shared final output locations MUST NOT cause collisions between unrelated projects or configurations.
- Paths MUST account for all build dimensions that change artifact compatibility or content.
- Generated source MUST have a defined producer and MUST be available before dependent compilation tasks.
- Generated source and intermediate outputs MUST NOT be committed or modified manually unless explicitly designated as authored inputs by a documented contract.
- Custom generation areas outside native SDK defaults MUST be excluded from default source globs where applicable.
- Cleanup MUST use known owned paths and MUST preserve authored files, release artifacts and other protected data.
- `Clean` integration MUST account for custom generated files and stale outputs.
- Files MUST NOT be deleted solely because their paths contain a directory name convention such as `build` or `obj`.

## Incremental Builds

- Custom incremental targets MUST declare accurate `Inputs` and `Outputs` when timestamp-based execution is sufficient for their contracts.
- Input sets MUST account for source data, generator implementations, relevant configuration and other files affecting output content.
- Output paths MUST identify actual produced files rather than unrelated markers.
- One-to-one transforms MUST preserve corresponding input and output identities when partial incremental execution is used.
- Changes to input membership, removed files and configuration values MUST have explicit invalidation mechanisms when timestamps alone cannot detect them.
- Incremental targets MUST preserve downstream property and item availability when execution is skipped, including output inference where supported.
- Generated outputs MUST NOT be considered valid solely because a stamp file exists.
- Failed or interrupted generation MUST NOT leave outputs that appear valid for subsequent builds.
- Tasks MUST avoid rewriting unchanged outputs when that behavior causes unnecessary dependent builds and can be avoided safely.
- IDE fast up-to-date checks MUST account for custom build inputs and outputs when the selected project system uses them.
- Clean and incremental builds MUST produce equivalent required artifacts for identical effective inputs.
- Unconditional rebuilds MUST NOT replace correct incremental dependency tracking without a documented reason.

## Invocation and Diagnostics

### Execution Permissions

- Build, restore, test, analysis, publish, signing, installation and cleanup operations MUST comply with explicit task authorization.
- Commands MUST identify the intended solution or project, targets, configuration, platform and other required build dimensions.
- Invocations MUST propagate the actual build exit status to their caller.
- Development wrappers MUST preserve argument boundaries and MUST NOT silently select a different profile or project.
- Build commands MUST NOT implicitly publish, install, sign or modify product versions unless those actions belong to their approved contract.
- Preprocessing, property inspection and diagnostic evaluation MUST account for the fact that evaluating an untrusted project can invoke build-time mechanisms.
- A failed build MUST NOT be reported as successful because a previous artifact remains available.

### Diagnostics

- Build failures MUST preserve necessary error context, including affected project, target, tool and configuration when available.
- Warnings MUST be addressed or documented according to the project's diagnostic policy.
- Binary logs MUST be used when detailed build investigation requires them and storage and privacy constraints permit them.
- Logs MUST have defined locations and retention limits.
- Diagnostic investigation MUST distinguish evaluation failures, restore failures, task failures, compiler errors and packaging failures.
- Preprocessed project output MUST NOT be treated as proof of the final execution-time property and item state.
- Binary logs and expanded project files MUST be treated as potentially confidential because they can expose paths, imports, environment values and command arguments.
- Sensitive logs MUST NOT be shared without review and authorization.

## Security

- MSBuild project files, imported targets, packages and custom tasks MUST be treated as executable build inputs.
- Untrusted build definitions MUST NOT be evaluated or executed with access to sensitive credentials or privileged resources without an established isolation mechanism.
- Dependencies and tool executables MUST originate from approved sources and preserve required integrity checks.
- Build properties and external inputs used in filesystem paths or command arguments MUST be validated according to their actual usage contexts.
- Build processes MUST operate with the minimum necessary privileges.
- Signing keys, tokens and credentials MUST remain outside authored project files and public build outputs.
- Signing and distribution MUST use explicitly authorized mechanisms and verify the actual artifact and identity involved.
- Destructive operations MUST verify resolved path containment and account for symlinks, junctions and unexpected path aliases.
- Production artifacts MUST exclude private test capabilities, credentials and diagnostic material not authorized for distribution.
- Remote execution, arbitrary downloads and privilege changes MUST NOT be concealed in ordinary build targets.

## Documentation and Stability

- Build documentation MUST identify supported toolchains, project targets, required dependencies, configuration dimensions, commands and output locations.
- Custom properties, targets, task contracts and non-obvious import order dependencies MUST have concise documentation near their definitions or in the authoritative build documentation.
- Changes MUST preserve unaffected project configurations, dependency relationships and public command contracts.
- Build definitions MUST NOT be reorganized solely for stylistic consistency when doing so changes evaluation semantics or IDE behavior.
- Shared property and target changes MUST account for every affected consumer.
- Generated files MUST NOT be edited instead of their authoritative generator or configuration.
- Versioning, signing, packaging and publication policies MUST remain with their established owners.
- Documentation MUST be updated when corresponding build behavior changes.

## Testing and Verification

- Verification resources MUST cover affected build dimensions, project references, custom targets and artifact contracts.
- Incremental generation MUST receive checks for unchanged inputs, modified inputs, removed inputs and missing outputs where applicable.
- Parallel build checks MUST account for shared resources and output collisions when concurrency is supported.
- Design-time integration MUST be checked when custom targets affect IDE behavior.
- Production isolation MUST be verified against actual artifact contents when the project defines separate private and production profiles.
- Clean operations MUST receive boundary and preservation checks when their behavior changes.
- Restore and build verification MUST account for the selected SDK, toolset and package configuration.
- Test preparation MUST remain within the approved task scope; execution MUST comply with [Execution Permissions][execution-permissions].
- Unexecuted checks MUST NOT be reported as successful.
- Successful XML parsing MUST NOT be presented as proof of successful MSBuild evaluation, compilation or deployment.

## Procedures

### Create a Project Definition

Prerequisite: the project purpose, supported toolchain, build dimensions, architecture and implementation authorization are defined.

1. Examine existing solution membership, shared imports and project-system conventions.
2. Select the compatible project format according to [Project Systems][project-systems].
3. Establish configuration and dependency contracts according to [Build Configuration][build-configuration].
4. Define source inputs, references and artifact locations according to [Artifact Organization][artifact-organization].
5. Integrate required build operations according to [Targets and Tasks][targets-and-tasks].
6. Update build documentation and prepare verification resources.
7. Apply [Validation Criteria][validation-criteria] within established execution permissions.

Result: a project definition with explicit dependencies, compatible imports, supported configurations and isolated outputs.

### Create a Custom Target

Prerequisite: the operation purpose, inputs, outputs, consumers, execution context and implementation authorization are defined.

1. Examine existing targets and built-in tasks for a sufficient implementation.
2. Select the extension point and required target dependencies.
3. Define conditions, task parameters, outputs and failure propagation according to [Targets and Tasks][targets-and-tasks].
4. Establish incremental behavior and cleanup according to [Incremental Builds][incremental-builds] and [Artifact Organization][artifact-organization].
5. Assess design-time, parallel and security implications.
6. Update documentation and prepare necessary verification resources.
7. Apply [Validation Criteria][validation-criteria] within established execution permissions.

Result: a build operation with predictable scheduling, explicit inputs and outputs, and defined failure behavior.

### Modify Build Configuration

Prerequisite: the existing configuration, affected consumers, requested changes and modification authorization are defined.

1. Identify authoritative properties, import positions and supported dimension combinations.
2. Assess effects on project references, restore, ABI compatibility and artifact paths.
3. Apply the smallest necessary changes while preserving unaffected configurations.
4. Update affected target conditions, documentation and verification resources.
5. Apply [Validation Criteria][validation-criteria] within established execution permissions.

Result: an updated build configuration preserving unaffected contracts and compatible output isolation.

## Validation Criteria

| Criterion       | Condition                                                                                       |
| --------------- | ----------------------------------------------------------------------------------------------- |
| Compatibility   | Host, SDK and project system satisfy [Compatibility][compatibility].                            |
| Organization    | Authored files satisfy [File Organization][file-organization].                                  |
| Evaluation      | Property, item and import behavior satisfies [Evaluation and Imports][evaluation-and-imports].  |
| Project Systems | Project-specific contracts satisfy [Project Systems][project-systems].                          |
| Configuration   | Supported build dimensions and dependencies satisfy [Build Configuration][build-configuration]. |
| Targets         | Scheduling, tasks and execution boundaries satisfy [Targets and Tasks][targets-and-tasks].      |
| Outputs         | Artifact locations and cleanup satisfy [Artifact Organization][artifact-organization].          |
| Incrementality  | Input and output contracts satisfy [Incremental Builds][incremental-builds].                    |
| Invocation      | Commands and diagnostics satisfy [Invocation and Diagnostics][invocation-and-diagnostics].      |
| Security        | Build inputs and execution satisfy [Security][security].                                        |
| Stability       | Changes and documentation satisfy [Documentation and Stability][documentation-and-stability].   |
| Verification    | Prepared and executed checks satisfy [Testing and Verification][testing-and-verification].      |

- Applicable mandatory requirement failures MUST be reported as validation errors.
- Incomplete or unexecuted verification MUST be reported explicitly.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[file-organization]: #file-organization
[file-responsibilities]: #file-responsibilities
[xml-organization]: #xml-organization
[evaluation-and-imports]: #evaluation-and-imports
[evaluation-order]: #evaluation-order
[shared-imports]: #shared-imports
[properties]: #properties
[items-and-metadata]: #items-and-metadata
[project-systems]: #project-systems
[native-c]: #native-c
[sdk-style-net]: #sdk-style-net
[build-configuration]: #build-configuration
[dimensions]: #dimensions
[toolchains-and-dependencies]: #toolchains-and-dependencies
[targets-and-tasks]: #targets-and-tasks
[target-organization]: #target-organization
[task-organization]: #task-organization
[design-time-and-parallel-execution]: #design-time-and-parallel-execution
[artifact-organization]: #artifact-organization
[incremental-builds]: #incremental-builds
[invocation-and-diagnostics]: #invocation-and-diagnostics
[execution-permissions]: #execution-permissions
[diagnostics]: #diagnostics
[security]: #security
[documentation-and-stability]: #documentation-and-stability
[testing-and-verification]: #testing-and-verification
[procedures]: #procedures
[create-a-project-definition]: #create-a-project-definition
[create-a-custom-target]: #create-a-custom-target
[modify-build-configuration]: #modify-build-configuration
[validation-criteria]: #validation-criteria
[sdk-template]: ./templates/project.tmp.csproj
[props-template]: ./templates/settings.tmp.props
[targets-template]: ./templates/operations.tmp.targets
[directory-props-example]: ./examples/Directory.Build.exm.props
[directory-targets-example]: ./examples/Directory.Build.exm.targets
[native-example]: ./examples/native.exm.vcxproj
[native-props-example]: ./examples/native.exm.props
[managed-example]: ./examples/managed.exm.csproj
[generate-example]: ./examples/generate.exm.targets
[profiles-example]: ./examples/profiles.exm.props
[invocation-example]: ./examples/invocation.exm.txt
[msbuild-process]: https://learn.microsoft.com/en-us/visualstudio/msbuild/build-process-overview
[msbuild-schema]: https://learn.microsoft.com/en-us/visualstudio/msbuild/msbuild-project-file-schema-reference
[msbuild-directory]: https://learn.microsoft.com/en-us/visualstudio/msbuild/customize-by-directory
[msbuild-cpp]: https://learn.microsoft.com/en-us/cpp/build/reference/vcxproj-file-structure
[msbuild-targets]: https://learn.microsoft.com/en-us/visualstudio/msbuild/msbuild-targets
[msbuild-incremental]: https://learn.microsoft.com/en-us/visualstudio/msbuild/incremental-builds
[msbuild-cli]: https://learn.microsoft.com/en-us/visualstudio/msbuild/msbuild-command-line-reference
[msbuild-logs]: https://learn.microsoft.com/en-us/visualstudio/msbuild/obtaining-build-logs-with-msbuild
