---
version: "1.0.0"
language: en
---

# Desktop Windows Architecture

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Supporting Resources][supporting-resources]
- [Project Architecture][architecture]
   - [Root Structure][root-structure]
   - [Directory Responsibilities][directory-responsibilities]
   - [Architecture Adaptation][architecture-adaptation]
- [Source Organization][source-organization]
   - [Functional Areas][functional-areas]
   - [Program Modules][program-modules]
   - [Entry Points][entry-points]
   - [Shared Entities][shared-entities]
   - [Platform Implementations][platform-implementations]
   - [Architectural Dependencies][dependencies]
- [User Interface][user-interface]
   - [UI Structure][ui-structure]
   - [Components][components]
   - [Views and Windows][views-windows]
   - [Surfaces and Integration][surfaces-integration]
   - [State and Application Logic][state-logic]
- [Theme Architecture][theme]
   - [Theme Organization][theme-organization]
   - [Design Tokens][design-tokens]
   - [Theme Resolution][theme-resolution]
- [Commands][commands]
   - [Command Interface][command-interface]
   - [Command Documentation][command-documentation]
- [Scripts][scripts]
   - [Script Organization][script-organization]
   - [Script Contracts][script-contracts]
   - [Script Documentation][script-documentation]
- [Configuration][configuration]
- [Build Targets][build-targets]
- [Build Profiles][build-profiles]
   - [Profile Responsibilities][profile-responsibilities]
   - [Build Dimensions][build-dimensions]
   - [Profile Isolation][profile-isolation]
- [Build Organization][build-organization]
   - [Build Structure][build-structure]
   - [Profile Structure][profile-structure]
   - [Generated Resources][generated-resources]
   - [Dependencies and Tools][build-dependencies]
   - [Metadata and Diagnostics][metadata-diagnostics]
   - [Temporary Resources][temporary-resources]
- [Build Maintenance][build-maintenance]
   - [Retention][retention]
   - [Cleanup][cleanup]
- [Product Resources][product-resources]
   - [Resource Organization][resource-organization]
   - [Localization][localization]
   - [Third-Party Resources][third-party-resources]
- [Testing][testing]
   - [Test Organization][test-organization]
   - [Test Execution][test-execution]
   - [Test Results][test-results]
- [Packaging][packaging]
   - [Packaging Organization][packaging-organization]
   - [Package Preparation][package-preparation]
   - [Signing and Certificates][signing]
   - [Test Installers][test-installers]
- [Version Management][version-management]
   - [Version Authority][version-authority]
   - [Version Policy][version-policy]
   - [Version Commit][version-commit]
- [Release Organization][release]
   - [Release Structure][release-structure]
   - [Release Artifacts][release-artifacts]
   - [Release Records][release-records]
   - [Distribution and Publication][distribution]
- [Application Data][application-data]
- [Version Control][version-control]
- [Security and Isolation][security]
- [Architecture Stability][architecture-stability]
- [Procedures][procedures]
   - [Create a Desktop Project][create-project]
   - [Add a Program Entity][add-entity]
   - [Add a Development Script][add-script]
   - [Add a Build Target][add-target]
   - [Prepare a Build][prepare-build]
   - [Prepare a Test Package][prepare-test]
   - [Prepare a Release][prepare-release]
   - [Clean Build Resources][clean-build]
   - [Modify Project Architecture][modify-architecture]
- [Validation Criteria][validation]

## Terminology

| Term                   | Definition                                                                                                     |
| ---------------------- | -------------------------------------------------------------------------------------------------------------- |
| Desktop Application    | A software product intended to execute within a desktop operating system environment.                          |
| Project Root           | The authoritative root directory containing a project's implementation and development infrastructure.         |
| Functional Area        | An architectural region containing related program entities with a defined responsibility.                     |
| Program Module         | An independent program entity or collection of related entities with a defined responsibility and interface.   |
| Entry Point            | An implementation responsible for initiating an executable application or process.                             |
| Build Target           | An independently defined compilation, generation or assembly target.                                           |
| Build Profile          | A product-oriented configuration determining the purpose and included capabilities of a build.                 |
| Build Configuration    | A configuration controlling compilation and related technical behavior.                                        |
| Toolchain              | The collection of tools responsible for building a target product.                                             |
| Architecture           | In a build context, the target processor architecture or equivalent execution target.                          |
| Artifact               | A file or collection of files produced by a development, build or distribution operation.                      |
| Generated Resource     | A resource derived from authoritative inputs through an established generation mechanism.                      |
| Staging                | A temporary assembly area containing resources prepared for packaging or distribution.                         |
| Command                | A public entry point for performing a project management operation.                                            |
| Script                 | An internal executable development or automation implementation, regardless of its implementation language.    |
| Product Resource       | An authored resource intended for use by the product or its distribution.                                      |
| View                   | The visual implementation of a page, screen or independent interface area.                                     |
| Window                 | An independent desktop presentation container with its own lifecycle.                                          |
| Component              | A visual entity with a defined and cohesive responsibility.                                                    |
| Surface                | A specialized visual presentation area with an established presentation or interaction contract.               |
| Theme                  | A system providing visual parameters, styles and appearance-related behavior.                                  |
| Design Token           | A named authoritative visual parameter representing a defined design purpose.                                  |
| Package                | An artifact containing a product and the resources required by its distribution format.                        |
| Test Package           | A package prepared for controlled product testing.                                                             |
| Test Installer         | A distribution kit containing the resources and instructions necessary to install or test a product.           |
| Release                | A completed, versioned collection of distribution artifacts.                                                   |
| Release Record         | Persistent information identifying a completed release and its verification results.                           |
| Publication            | The distribution or submission of a completed release through an established distribution channel.             |
| Receipt                | A machine-readable record identifying the contents and relevant properties of an artifact or distribution kit. |
| Version Authority      | The authoritative source of the current committed product version.                                             |
| Transaction            | A coordinated operation preserving established consistency guarantees across its affected resources.           |
| Authoritative Resource | The primary source from which corresponding derived resources are obtained.                                    |

## Principles

| Principle                | Requirement                                                                                                                 |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| Defined Responsibilities | Every architectural area MUST have an identifiable responsibility.                                                          |
| Separation of Concerns   | Product implementation, development infrastructure, configuration, tests and artifacts MUST remain appropriately separated. |
| Functional Organization  | Source organization MUST reflect actual product responsibilities.                                                           |
| Technology Independence  | General architectural requirements MUST remain independent of particular languages, frameworks and build systems.           |
| Single Source of Truth   | Authoritative data and program contracts MUST have one defined source.                                                      |
| Explicit Interfaces      | Independent architectural areas MUST interact through defined contracts.                                                    |
| Minimal Structure        | Architecture MUST contain only the areas required by the product.                                                           |
| Scalability              | Architecture MUST support additional responsibilities without requiring unjustified reorganization.                         |
| Predictability           | Each resource MUST have an established location and lifecycle.                                                              |
| Configuration Isolation  | Product profiles and incompatible build configurations MUST remain isolated.                                                |
| Reproducibility          | Development and build operations MUST preserve the inputs and configuration necessary to reproduce their intended results.  |
| Artifact Integrity       | Completed artifacts MUST correspond to their established source, version and distribution contracts.                        |
| Lifecycle Management     | Temporary, persistent and generated resources MUST have defined retention and cleanup behavior.                             |
| Security by Design       | Credentials, signing keys and privileged operations MUST remain within appropriate security boundaries.                     |
| Native First             | Supported language, framework and operating system mechanisms MUST take precedence over unjustified custom infrastructure.  |
| Maintainability          | Architecture MUST permit localized and predictable modifications.                                                           |
| Consistency              | Equivalent responsibilities MUST use consistent organizational conventions.                                                 |
| Extensibility            | Additional architectural categories MUST correspond to actual requirements.                                                 |

## Supporting Resources

| Resource | File                                             |
| -------- | ------------------------------------------------ |
| Template | [COMMANDS.tmp.md][commands-template]             |
| Template | [SCRIPTS.tmp.md][scripts-template]               |
| Example  | [architecture.exm.txt][architecture-example]     |
| Example  | [windows.exm.txt][windows-example]               |
| Example  | [cross-platform.exm.txt][cross-platform-example] |
| Example  | [COMMANDS.exm.md][commands-example]              |
| Example  | [SCRIPTS.exm.md][scripts-example]                |

- Templates MUST be adapted to actual project responsibilities.
- Examples MUST be treated as illustrative implementations rather than mandatory technology selections.
- Unused illustrative categories MUST be omitted from actual projects.
- Project-specific configuration contracts MUST be defined according to actual implementation requirements.

## Project Architecture

### Root Structure

Full desktop application projects MUST use the following baseline organization unless user requirements or technical environment constraints establish a different structure.

```text
project/
├── build/
├── commands/
├── config/
├── include/
├── packaging/
├── projects/
├── release/
├── resources/
├── scripts/
├── src/
├── tests/
└── ...
```

### Directory Responsibilities

| Directory    | Required | Responsibility                                                  |
| ------------ | -------- | --------------------------------------------------------------- |
| `src/`       | Yes      | Authored product implementation.                                |
| `tests/`     | Yes      | Test implementations and associated test resources.             |
| `build/`     | No       | Generated, intermediate, temporary and build-related artifacts. |
| `commands/`  | No       | Public project management commands.                             |
| `config/`    | No       | Development, build, distribution and version configuration.     |
| `include/`   | No       | Public headers of distributed native libraries.                 |
| `packaging/` | No       | Authored package definitions and installer resources.           |
| `projects/`  | No       | Definitions of independent build targets.                       |
| `release/`   | No       | Completed versioned distribution artifacts.                     |
| `resources/` | No       | Authored product resources.                                     |
| `scripts/`   | No       | Internal development and automation implementations.            |

- Each directory MUST contain resources corresponding to its responsibility.
- Optional directories MUST be created only when corresponding resources or established operations require them.
- Generated directories MUST be created by their responsible operations when possible.
- Configuration files required at specific locations by development tools MUST retain those locations.
- Additional root directories MUST have defined and non-duplicating responsibilities.
- Equivalent root directories MUST NOT be introduced under alternative names without an established need.
- Internal development tools MUST reside in `scripts/` rather than a duplicate root `tools/` directory when using the baseline structure.
- Completed distribution artifacts MUST use `release/` rather than alternative spellings of the same responsibility.

### Architecture Adaptation

- Architecture MUST account for project size, product requirements and supported environments.
- User requirements and mandatory technical constraints MUST take precedence over illustrative directory structures.
- Technologies MUST retain their prescribed file organization where necessary for correct operation.
- Deviations MUST preserve the intended responsibility boundaries.
- Additional nesting MUST correspond to actual semantic organization.
- Simple projects MUST NOT receive infrastructure solely to imitate larger projects.
- Desktop projects MUST NOT be required to use a particular programming language, UI framework, operating system, package format or build system.
- Project structure MUST NOT be determined solely by the organization of generated starter projects when a more suitable structure is supported.
- Existing projects MUST NOT be reorganized without corresponding authorization.

## Source Organization

### Functional Areas

Product implementation MUST reside in `src/` and use functional organization according to actual product responsibilities.

```text
src/
├── application/
├── core/
├── diagnostics/
├── entrypoints/
├── modules/
├── platform/
├── shared/
├── theme/
└── ui/
```

| Possible Area  | Responsibility                                                 |
| -------------- | -------------------------------------------------------------- |
| `application/` | Application initialization, control and subsystem composition. |
| `core/`        | Independent primary product logic.                             |
| `diagnostics/` | Runtime diagnostics, logging and measurements.                 |
| `entrypoints/` | Entry points of multiple executable programs.                  |
| `modules/`     | Independent program modules without separate functional areas. |
| `platform/`    | Platform-specific implementations.                             |
| `shared/`      | Program entities shared by independent areas.                  |
| `theme/`       | Independent visual appearance infrastructure.                  |
| `ui/`          | User interface implementation.                                 |

Additional functional areas include, where applicable:

| Possible Area   | Responsibility                                   |
| --------------- | ------------------------------------------------ |
| `input/`        | Input processing.                                |
| `settings/`     | Product settings and their persistence.          |
| `licensing/`    | Licensing and feature availability.              |
| `localization/` | Language resolution and localization operations. |
| `storage/`      | Data storage and persistence.                    |
| `network/`      | Network communication.                           |
| `audio/`        | Audio operations.                                |
| `graphics/`     | Independent graphics processing.                 |

- Functional areas MUST correspond to actual product subsystems.
- Related entities MUST reside within their corresponding areas.
- Independent subdivisions MUST use meaningful nested categories when necessary.
- Independent functional areas MUST NOT be placed within `modules/` solely to enforce a common directory.
- `core/` and `modules/` MUST NOT serve as storage locations for entities with undefined responsibilities.
- Non-applicable functional areas MUST NOT be created in advance.

### Program Modules

Independent program modules MUST have defined implementation locations and public contracts.

```text
src/
└── settings/
    ├── SettingsStore/
    │   ├── Primary implementation
    │   ├── Public declarations
    │   └── Internal implementation
    └── SettingsValidator/
        └── Primary implementation
```

- Independent multi-file modules MUST have their own directories when this provides clear organization.
- Primary module files MUST use consistent names corresponding to their entities.
- Internal supporting implementations MUST remain within their owning module.
- Shared and local contracts MUST have authoritative definitions.
- Public interfaces MUST expose only necessary program capabilities.
- Language-specific implementation and declaration files MUST follow their applicable technical requirements.
- Single-file entities MUST remain compact when independent directories provide no practical benefit.
- Modules MUST NOT receive empty companion files.
- Internal implementations MUST NOT become externally accessible solely because they reside in separate files.
- A separate build target MUST NOT be created for each ordinary source module without technical necessity.

### Entry Points

| Project Structure    | Entry Point Location                                                      |
| -------------------- | ------------------------------------------------------------------------- |
| Single executable    | Within `src/` or the location required by the technology.                 |
| Multiple executables | Within `src/entrypoints/` or corresponding independent application areas. |

- Each executable product target MUST have a defined entry point.
- Entry points MUST identify their corresponding application responsibilities.
- Entry points MUST delegate independent application operations to their responsible implementations.
- Multiple executable targets MUST have distinguishable entry points and lifecycle contracts.
- Helper processes and privileged application components MUST have explicitly defined responsibilities.
- Entry points MUST NOT contain unrelated implementation logic.
- Test and development-only entry points MUST NOT become part of the production application without an established requirement.

### Shared Entities

```text
src/shared/
├── config/
├── constants/
├── interfaces/
├── lib/
└── types/
```

| Directory     | Responsibility                     |
| ------------- | ---------------------------------- |
| `config/`     | Shared program configuration.      |
| `constants/`  | Shared constant parameters.        |
| `interfaces/` | Shared program contracts.          |
| `lib/`        | Shared supporting implementations. |
| `types/`      | Shared data types.                 |

- Shared entities MUST have multiple applicable consumers or an established independent shared responsibility.
- Shared contracts MUST remain authoritative.
- Local types, constants and supporting operations MUST remain within their owning implementation areas.
- Additional categories MUST correspond to actual shared responsibilities.
- Shared entities MUST NOT depend on specific application consumers without an established architectural requirement.
- Entities MUST NOT be relocated into `shared/` solely because their implementation can theoretically be reused.
- `shared/` MUST NOT become an unrestricted collection of unrelated implementations.

### Platform Implementations

```text
src/platform/
├── windows/
├── linux/
└── macos/
```

- Platform-specific implementations MUST have defined architectural boundaries.
- Platform directories MUST correspond to supported environments.
- Native system operations MUST remain within their responsible platform areas when separation improves portability or maintainability.
- Shared platform contracts MUST expose only the capabilities required by consumers.
- Platform-specific implementation details MUST remain internal to their corresponding responsibilities.
- Platform resource ownership and lifecycle MUST follow the contracts of their corresponding APIs.
- Platform-independent functionality MUST NOT acquire unnecessary platform dependencies.
- Unsupported platform implementations and speculative abstraction layers MUST NOT be created in advance.

### Architectural Dependencies

| Area             | Dependency Responsibility                                                  |
| ---------------- | -------------------------------------------------------------------------- |
| Entry Points     | Initialization of corresponding applications and processes.                |
| Application      | Composition and coordination of product subsystems.                        |
| UI               | Presentation, interaction and consumption of applicable product contracts. |
| Theme            | Provision of visual parameters and appearance mechanisms.                  |
| Functional Areas | Implementation of independent product responsibilities.                    |
| Platform         | Implementation of operating system-specific operations.                    |
| Shared           | Provision of reusable program entities.                                    |

- Dependency direction MUST correspond to actual responsibilities.
- Consumers MUST use established public interfaces.
- Independent product logic MUST remain separate from specific visual presentation when presentation is not part of its responsibility.
- Shared entities MUST remain independent of their specific consumers.
- Platform dependencies MUST remain limited to corresponding responsibilities.
- Independent theme infrastructure MUST NOT depend on particular windows or visual components.
- Dependency relationships MUST account for initialization, shutdown and ownership requirements.
- Unjustified circular dependencies MUST NOT be introduced.
- Additional interfaces and delegation layers MUST NOT be created solely to enforce formal architectural separation.

## User Interface

### UI Structure

Desktop presentation MUST reside within `src/ui/` unless technical requirements establish another location.

```text
src/ui/
├── application/
├── components/
├── integration/
├── layouts/
├── navigation/
├── surfaces/
├── views/
└── windows/
```

| Directory      | Responsibility                                                   |
| -------------- | ---------------------------------------------------------------- |
| `application/` | Initialization and composition of the visual environment.        |
| `components/`  | Reusable visual components.                                      |
| `integration/` | Visual integration with operating system and desktop facilities. |
| `layouts/`     | Shared visual arrangements.                                      |
| `navigation/`  | Navigation and presentation transitions.                         |
| `surfaces/`    | Specialized visual surfaces.                                     |
| `views/`       | Independent pages, screens and interface areas.                  |
| `windows/`     | Independent window implementations.                              |

Additional areas include `state/`, `viewmodels/`, `converters/` and `behaviors/` when corresponding mechanisms exist.

- Visual entities MUST reside according to their responsibilities.
- UI initialization MUST remain distinguishable from overall application initialization.
- Each UI area MUST have an established relationship with its corresponding application responsibilities.
- Framework-specific resources and generated files MUST retain the locations required for correct operation.
- Non-applicable UI categories MUST NOT be created in advance.
- Specific architectural patterns, including MVVM, MUST NOT be imposed without corresponding product requirements.

### Components

- Independent reusable visual components MUST have defined implementation locations.
- Multi-file components MUST use dedicated directories when appropriate to their technology and responsibility.
- Component-specific markup, styling and supporting implementations MUST remain within their corresponding responsibility areas.
- Internal subcomponents MUST remain within their owning components when not independently reusable.
- Components MUST expose defined input, state and interaction contracts.
- Components MUST use shared theme resources according to [Theme Architecture][theme].
- Additional component categories MUST correspond to meaningful visual responsibilities.
- Framework-provided controls MUST take precedence over unjustified custom replacements.
- Components MUST NOT depend on particular application pages unless they belong exclusively to those pages.
- Visual components MUST NOT become unrestricted containers for unrelated application operations.

### Views and Windows

```text
src/ui/
├── views/
│   ├── home/
│   └── settings/
│       ├── appearance/
│       ├── general/
│       └── shortcuts/
└── windows/
    ├── MainWindow/
    └── SettingsWindow/
```

- Independent views MUST have identifiable implementation locations.
- Related child views MUST use semantic nesting when it improves organization.
- View-specific sections and internal components MUST remain within their owning view.
- Reusable components MUST reside independently of individual views.
- Windows MUST have defined creation, activation, ownership and closure responsibilities.
- Window-specific implementations MUST account for their corresponding operating system integration.
- Navigation mechanisms MUST remain distinct from independent page implementations when navigation has a separate responsibility.
- Multi-window applications MUST define the ownership and lifetime of window-specific state.
- Dialogs and temporary presentation areas MUST have defined owners and interaction contracts.
- Window implementations MUST NOT contain unrelated product subsystems solely because those subsystems provide visible behavior.
- Applications without page navigation MUST NOT receive navigation infrastructure solely for architectural compliance.

### Surfaces and Integration

- Specialized surfaces MUST reside within `ui/surfaces/` when their presentation responsibilities differ from ordinary components.
- Desktop integration MUST reside within `ui/integration/` when it provides independent visual interaction with the operating system.
- System tray interfaces, taskbar presentation, overlays and comparable mechanisms MUST have defined lifecycle contracts.
- Pure operating system operations MUST remain within their applicable platform areas.
- Specialized surfaces MUST account for input, focus, display positioning and accessibility requirements.
- Native and framework-specific presentation mechanisms MUST preserve their respective ownership and execution contracts.
- Shared visual parameters MUST have authoritative sources.
- Specialized surfaces MUST NOT duplicate general UI infrastructure without necessity.

### State and Application Logic

- UI state MUST have defined owners and update mechanisms.
- Product state MUST remain within the responsible product subsystem.
- Shared UI state MUST have an authoritative source.
- State associated exclusively with one component or window MUST remain within that responsibility when independent sharing is unnecessary.
- Visual state and persistent application data MUST remain distinguishable.
- View models and controllers MUST have defined responsibilities when used.
- Long-running product operations MUST preserve interface responsiveness.
- Asynchronous updates MUST account for the lifetime and current state of their visual consumers.
- UI state MUST NOT become an independent duplicate of authoritative product data without a defined synchronization contract.
- Global state infrastructure MUST NOT be introduced solely to centralize unrelated values.

## Theme Architecture

### Theme Organization

A shared theme system MUST have an authoritative implementation location when the product requires centralized appearance management.

```text
src/theme/
├── colors/
├── tokens/
├── styles/
├── templates/
└── ...
```

| Area                 | Responsibility                                             |
| -------------------- | ---------------------------------------------------------- |
| `colors/`            | Authoritative color values and theme palettes.             |
| `tokens/`            | Semantic visual parameters.                                |
| `styles/`            | Shared visual styles.                                      |
| `templates/`         | Shared presentation templates.                             |
| Theme entry point    | Integration and resolution of applicable visual resources. |
| Theme implementation | Programmatic theme management when required.               |

- An independent `src/theme/` area MUST be used when appearance infrastructure is shared across multiple visual technologies or independent presentation areas.
- `src/ui/theme/` MUST remain sufficient when the theme belongs exclusively to a single UI responsibility.
- The project MUST define one authoritative theme location.
- Framework-specific resource files MUST follow corresponding technology requirements.
- Local component styling MUST remain with its owning component when not shared.
- Additional theme categories MUST correspond to actual appearance responsibilities.
- Theme infrastructure MUST NOT duplicate local component implementations.
- Empty palettes, styles and template files MUST NOT be created solely to satisfy the illustrative structure.

### Design Tokens

| Group       | Responsibility                                       |
| ----------- | ---------------------------------------------------- |
| Surfaces    | Backgrounds and visual surface parameters.           |
| Text        | Text appearance.                                     |
| Borders     | Borders, outlines and separators.                    |
| Accents     | Accent and emphasis parameters.                      |
| Status      | Error, warning, success and other status parameters. |
| Interaction | Interactive state parameters.                        |
| Typography  | Fonts, text sizes and related parameters.            |
| Spacing     | Shared spacing and layout intervals.                 |
| Geometry    | Corner radii, dimensions and geometric parameters.   |
| Motion      | Animation and transition parameters.                 |

- Shared visual parameters MUST have semantic names.
- Semantic tokens MUST reference authoritative values or have explicitly defined authoritative values.
- Theme-dependent values MUST have defined resolution behavior.
- Visual components MUST consume shared tokens when corresponding tokens exist.
- Shared styles and templates MUST preserve their applicable semantic contracts.
- Theme values MUST remain independent of particular component implementations when shared across the product.
- Duplicate color values MUST NOT become independent sources of the same semantic appearance parameter.
- Individual one-time visual values MUST NOT automatically become global design tokens.

### Theme Resolution

- Supported appearance modes MUST have defined resource contracts.
- System appearance, user-selected appearance and effective appearance MUST be distinguishable when supported.
- Theme resolution MUST have defined fallback behavior.
- Appearance changes MUST preserve the consistency of affected presentation areas.
- System accessibility preferences MUST be respected according to supported platform capabilities.
- High contrast and equivalent accessibility modes MUST preserve readable and usable interfaces.
- Generated theme resources MUST comply with [Generated Resources][generated-resources].
- Shared visual resources MUST account for their actual lifetimes and execution environments.
- Components MUST NOT contain independent copies of shared theme resolution logic.
- Theme generation MUST NOT be introduced when ordinary resource resolution is sufficient.

## Commands

### Command Interface

The `commands/` directory MUST contain public project management entry points.

```text
commands/
├── dev
├── patch
├── build
├── release
├── test
├── clean
└── COMMANDS.md
```

Actual executable extensions depend on the target development environment.

| Command   | Responsibility                                                                                     |
| --------- | -------------------------------------------------------------------------------------------------- |
| `dev`     | Prepare and run the development application when supported.                                        |
| `patch`   | Prepare a versioned test build using a patch version increment when defined by the project policy. |
| `build`   | Prepare the established build artifacts.                                                           |
| `release` | Prepare a completed release kit.                                                                   |
| `test`    | Execute selected verification operations.                                                          |
| `clean`   | Clean explicitly defined build resources.                                                          |

- Public command names MUST correspond to documented operations.
- Commands MUST provide stable entry points for their corresponding workflows.
- Commands MUST delegate independent implementation logic to `scripts/` or established development tools.
- Command execution MUST work independently of the caller's current working directory.
- Project paths MUST resolve relative to the authoritative project root or another explicitly defined location.
- Arguments MUST be forwarded without unintended loss or modification.
- Required parameters and invalid argument combinations MUST be checked before dependent operations.
- Exit status MUST correspond to actual operation results.
- Success MUST be reported only after required operations complete successfully.
- Destructive operations MUST have explicitly defined scopes.
- Commands MUST distinguish building, installing, testing, releasing and publishing when these operations have independent effects.
- Commands MUST NOT duplicate build, versioning, signing or packaging implementations.
- Commands MUST NOT silently perform unrelated operations.
- Unused commands MUST NOT be created solely to satisfy the illustrative command set.

### Command Documentation

The `commands/COMMANDS.md` document MUST describe the public command interface when the `commands/` area exists.

| Information      | Responsibility                                             |
| ---------------- | ---------------------------------------------------------- |
| Name             | Public command identifier.                                 |
| Purpose          | Operation performed by the command.                        |
| Syntax           | Supported invocation format.                               |
| Parameters       | Accepted inputs and their behavior.                        |
| Preconditions    | Requirements before execution.                             |
| Actions          | Significant operations performed.                          |
| Outputs          | Produced artifacts or results.                             |
| Version Changes  | Effect on product version state.                           |
| Side Effects     | Significant changes to project or external state.          |
| Failure Behavior | Observable failure results and relevant recovery behavior. |

- Documentation MUST include applicable information for every public command.
- Documented invocation syntax MUST correspond to actual supported arguments.
- Command documentation MUST be updated when public behavior changes.
- Internal implementation details MUST remain in their corresponding script documentation.
- Unsupported command options MUST NOT be documented as implemented.
- Complete internal script contracts MUST NOT be duplicated in `COMMANDS.md`.

## Scripts

### Script Organization

The `scripts/` directory MUST contain internal development and automation implementations.

```text
scripts/
├── SCRIPTS.md
├── build/
├── versioning/
├── packaging/
├── signing/
├── deployment/
├── generators/
├── diagnostics/
├── maintenance/
└── shared/
```

| Directory      | Responsibility                                          |
| -------------- | ------------------------------------------------------- |
| `build/`       | Build orchestration and related development operations. |
| `versioning/`  | Reading, validating and updating product versions.      |
| `packaging/`   | Package and distribution kit preparation.               |
| `signing/`     | Signing and signature verification operations.          |
| `deployment/`  | Installation and deployment operations.                 |
| `generators/`  | Generation of source files and resources.               |
| `diagnostics/` | Measurements and diagnostic processing.                 |
| `maintenance/` | Cleanup and maintenance operations.                     |
| `shared/`      | Reusable supporting automation implementations.         |

- Scripts MUST be grouped according to their responsibilities rather than exclusively by implementation language.
- Shared command dispatchers MUST reside in `scripts/` when required.
- Independent compiled development tools MUST have defined source and build locations.
- Multi-file development tools MUST use dedicated directories when necessary.
- Tool compilation results MUST reside within established build areas.
- Verification implementations MUST reside within `tests/` when their primary responsibility is checking expected behavior.
- Supporting operations used by both scripts and tests MUST have one authoritative implementation.
- Non-applicable script categories MUST NOT be created in advance.
- Runtime caches and compiled script artifacts MUST NOT accumulate among authored scripts.
- Development scripts MUST NOT be included in distributed product artifacts without an established distribution requirement.

### Script Contracts

Each independent script MUST have a defined operation contract.

| Information      | Responsibility                                           |
| ---------------- | -------------------------------------------------------- |
| Purpose          | Responsibility of the implementation.                    |
| Inputs           | Accepted arguments and required resources.               |
| Outputs          | Produced files, values or other results.                 |
| Dependencies     | Necessary tools, libraries and environment capabilities. |
| Consumers        | Commands or operations using the script.                 |
| Side Effects     | Resources and state modified by the script.              |
| Failure Behavior | Error reporting and failure guarantees.                  |
| Repeatability    | Behavior when invoked repeatedly.                        |

- Script implementations MUST validate necessary inputs before dependent operations.
- Script output locations MUST follow the corresponding architectural responsibilities.
- Temporary outputs MUST comply with [Build Organization][build-organization].
- Operations modifying persistent state MUST preserve applicable consistency guarantees.
- Scripts MUST communicate failures to their callers.
- External tool failures MUST NOT be concealed through successful script exit status.
- Generators MUST comply with [Generated Resources][generated-resources].
- Shared implementations MUST be reused when their contracts correspond.
- Independent operations MUST NOT receive multiple copies solely for use by different commands.
- Scripts MUST NOT modify unrelated resources.
- Unused scripts MUST NOT remain without an established purpose.

### Script Documentation

The `scripts/SCRIPTS.md` document MUST describe the internal development and automation implementations when the `scripts/` area exists.

| Information      | Responsibility                                     |
| ---------------- | -------------------------------------------------- |
| Name             | Script or development tool name.                   |
| Path             | Implementation location.                           |
| Purpose          | Defined responsibility.                            |
| Inputs           | Parameters and input resources.                    |
| Outputs          | Created artifacts or results.                      |
| Dependencies     | Required external and internal capabilities.       |
| Consumers        | Corresponding commands, scripts or build targets.  |
| Execution        | Supported independent invocation, when applicable. |
| Side Effects     | Significant changes to state or resources.         |
| Failure Behavior | Observable failures and applicable guarantees.     |

- Documentation MUST identify every independent development tool and script.
- Related files implementing one tool MUST be documented as one entity when separate entries provide no benefit.
- Script documentation MUST describe actual inputs, outputs and consumers.
- Documentation MUST be updated when corresponding contracts change.
- Public command behavior MUST remain authoritative in `COMMANDS.md`.
- Documentation MUST NOT duplicate complete implementation details or public command documentation.

## Configuration

Project infrastructure configuration MUST reside within `config/` when no technical requirement prescribes another location.

```text
config/
├── version.json
├── build/
├── signing/
└── ...
```

| Area                     | Responsibility                                                                    |
| ------------------------ | --------------------------------------------------------------------------------- |
| `version.json`           | Authoritative product version state when using a dedicated JSON version contract. |
| `build/`                 | Product build profiles and common build parameters.                               |
| `signing/`               | Non-secret signing configuration.                                                 |
| Tool-specific categories | Configuration of corresponding development or build systems.                      |

- Configuration MUST use formats supported by its consumers.
- Each authoritative parameter MUST have one defined source.
- Configuration precedence, defaults and overrides MUST be established.
- Environment-specific and local configuration MUST remain distinguishable from shared configuration.
- Required tool-specific root configuration files MUST retain their prescribed locations.
- Generated configurations MUST reside within corresponding build areas.
- Root infrastructure configuration MUST remain separate from product runtime configuration.
- User application settings MUST comply with [Application Data][application-data].
- Signing configuration MUST comply with [Signing and Certificates][signing].
- Configuration MUST NOT contain secret credentials or private signing keys.
- Configuration MUST NOT duplicate authoritative parameters across unrelated files without a defined derivation mechanism.
- Development configuration MUST NOT become part of the distributed product without an established runtime requirement.

## Build Targets

Independent build target definitions MUST have identifiable locations.

```text
projects/
├── application/
├── libraries/
├── tests/
└── tools/
```

| Directory      | Responsibility                                        |
| -------------- | ----------------------------------------------------- |
| `application/` | Executable product targets.                           |
| `libraries/`   | Independent library targets.                          |
| `tests/`       | Independently built test targets.                     |
| `tools/`       | Independently built development and automation tools. |

- The `projects/` organization MUST be used when the selected build system supports and requires separate target definition files.
- Independent build target categories MUST correspond to actual target responsibilities.
- Build systems using centralized or source-local target definitions MUST preserve their established organization.
- Each target MUST have a defined purpose, input sources, dependencies and output type.
- Targets MUST define their applicable environments and build configurations.
- Production, test and development targets MUST remain distinguishable.
- Target dependencies MUST be explicit.
- Target output locations MUST comply with [Build Organization][build-organization].
- Build tool-specific entry files MUST retain their prescribed locations.
- Target definitions MUST NOT introduce duplicate compilation or generation responsibilities without necessity.
- Ordinary source modules MUST NOT automatically become independent build targets.
- Test and development targets MUST NOT enter production distribution through incidental target inclusion.

## Build Profiles

### Profile Responsibilities

Projects requiring multiple product configurations MUST define explicit build profiles.

| Common Profile | Responsibility                                                                            |
| -------------- | ----------------------------------------------------------------------------------------- |
| Dev            | Development execution and debugging.                                                      |
| Test           | Controlled verification of distributable product behavior.                                |
| Store          | Production distribution through an application store.                                     |
| Production     | Production distribution through an established non-store or general distribution channel. |

- Profiles MUST correspond to actual product distribution and development requirements.
- Profile names and purposes MUST be consistent across relevant configuration and output locations.
- The `Test` profile MUST identify controlled test builds when that profile is required.
- Store and Production profiles MUST represent actual distribution contracts.
- Production profiles MUST exclude private test capabilities unless those capabilities are explicitly part of the distributed product contract.
- Additional profiles MUST have defined responsibilities.
- Separate profiles MUST NOT be created solely to represent compiler optimization settings.
- Profiles MUST NOT duplicate equivalent product configurations without an established reason.

### Build Dimensions

Independent build parameters MUST remain distinguishable.

| Dimension           | Examples                                      |
| ------------------- | --------------------------------------------- |
| Product Profile     | Dev, Test, Store, Production.                 |
| Target Architecture | x64, ARM64, x86.                              |
| Build Configuration | Debug, Release.                               |
| Toolchain           | Compiler and corresponding build environment. |
| Target Platform     | Windows, Linux, macOS.                        |
| Packaging           | Package format or unpackaged distribution.    |
| Signing             | Unsigned, test-signed or production-signed.   |

- Build dimensions MUST be defined according to actual compatibility and configuration requirements.
- Each build MUST identify the dimensions that affect its produced artifacts.
- Product profiles MUST remain distinct from compiler configurations.
- Processor architecture MUST remain distinct from project architecture.
- Signing and packaging parameters MUST correspond to their distribution contracts.
- Dimensions that do not affect project behavior or artifact compatibility MUST NOT receive unnecessary directory levels or configuration mechanisms.

### Profile Isolation

- Incompatible build variants MUST have isolated output areas.
- Generated resources MUST correspond to their selected profile, target and configuration.
- Intermediate artifacts MUST NOT be shared between incompatible configurations.
- Cached resources MUST have established compatibility conditions.
- Profile-specific application identity, test mechanisms and distribution settings MUST remain isolated when required.
- Production artifact preparation MUST verify the actual contents of the resulting product.
- Configuration flags alone MUST NOT be treated as proof of production isolation.
- Test or diagnostic capabilities prohibited by a production contract MUST NOT be present in corresponding production artifacts.
- Profile switching MUST NOT implicitly modify another profile's completed artifacts.

## Build Organization

### Build Structure

All ordinary generated and temporary development artifacts MUST reside within `build/` unless an established technical constraint requires another location.

```text
build/
├── profiles/
├── packages/
├── test/
├── diagnostics/
├── metadata/
├── dependencies/
├── logs/
├── locks/
└── tmp/
```

| Directory       | Responsibility                                   |
| --------------- | ------------------------------------------------ |
| `profiles/`     | Isolated build variants.                         |
| `packages/`     | Intermediate package artifacts.                  |
| `test/`         | Completed versioned test kits.                   |
| `diagnostics/`  | Temporary screenshots, traces and measurements.  |
| `metadata/`     | Build operation and artifact metadata.           |
| `dependencies/` | Downloaded or prepared development dependencies. |
| `logs/`         | Shared operation logs.                           |
| `locks/`        | Coordination resources for active operations.    |
| `tmp/`          | Isolated temporary working resources.            |

- Build artifacts MUST have identifiable owners and responsibilities.
- Files MUST reside within their corresponding build areas.
- Build directories MUST remain distinguishable from authored project resources.
- Operations MUST create necessary build directories when required.
- Tool-specific output directories MUST retain required structures within their established build areas.
- Unclassified operation-specific outputs MUST NOT accumulate directly within the build root.
- Persistent authoring resources MUST NOT use `build/` as their only storage location.
- Completed releases MUST comply with [Release Organization][release].

### Profile Structure

Build variant organization MUST account for all dimensions required to prevent incompatible artifact reuse.

```text
build/profiles/<profile>/<architecture>/<configuration>/
├── bin/
├── obj/
├── generated/
│   ├── src/
│   └── resources/
├── staging/
├── metadata/
└── logs/
```

| Directory              | Responsibility                                     |
| ---------------------- | -------------------------------------------------- |
| `bin/`                 | Final compilation and linked target artifacts.     |
| `obj/`                 | Intermediate compilation and processing artifacts. |
| `generated/src/`       | Generated program source files and declarations.   |
| `generated/resources/` | Generated product resources.                       |
| `staging/`             | Temporary package assembly resources.              |
| `metadata/`            | Metadata belonging to the selected build variant.  |
| `logs/`                | Logs belonging to the selected build variant.      |

- Additional platform or toolchain identification MUST be introduced when required for isolation.
- Build targets MUST have distinguishable output locations when their artifact names or intermediate resources can conflict.
- Test framework-specific working directories MUST remain within their established build or verification areas.
- Compiler databases and related tool resources MUST retain their required names.
- Each derived configuration resource MUST have one authoritative output location for its build variant.
- Build variants MUST NOT overwrite incompatible artifacts.
- Additional directory levels MUST NOT be introduced when the corresponding dimension is constant and does not require identification.

### Generated Resources

- Generated resources MUST have defined authoritative inputs.
- Each generator MUST have a defined output location.
- Generated resources MUST correspond to the applicable build dimensions.
- Generators MUST preserve reproducibility when their intended behavior permits it.
- Generation MUST account for input modifications and required output invalidation.
- Dependent build operations MUST execute after required generation completes.
- Generation failures MUST prevent use of incomplete or invalid generated resources.
- Generated resources MUST remain distinguishable from authored resources.
- Authoritative source inputs MUST NOT be overwritten by ordinary generation.
- Generated source files MUST NOT be maintained through manual edits.
- Stale resources from incompatible profiles MUST NOT be used.
- Multiple generators MUST NOT provide conflicting authoritative outputs.

### Dependencies and Tools

- Downloaded development dependencies MUST have established storage locations.
- Reusable dependency caches MUST reside within `build/dependencies/` or an established external cache.
- Dependency versions and compatibility requirements MUST have authoritative definitions.
- Dependencies MUST originate from established trusted sources.
- Required integrity verification MUST occur before dependent execution or distribution.
- Locally compiled development tools MUST have separate output locations from their authored implementations.
- Dependencies required by the distributed product MUST remain distinguishable from development-only dependencies.
- Downloaded executables and dependency caches MUST NOT accumulate within authored source or script directories without an established technical requirement.
- Development dependencies MUST NOT become part of production packages solely because they are available during builds.

### Metadata and Diagnostics

- Build metadata MUST identify corresponding operations and artifacts.
- Profile-specific metadata MUST reside within the corresponding profile.
- Shared operation metadata MUST reside within established shared metadata areas.
- Diagnostic outputs MUST identify the relevant operation, environment or build variant when required for interpretation.
- Screenshots, traces and performance measurements MUST remain separate from authored product resources.
- Metadata MUST distinguish completed operations from incomplete or failed operations.
- Significant verification results MUST be preserved according to their retention requirements.
- Final release records MUST comply with [Release Records][release-records].
- Diagnostic and metadata resources MUST NOT disclose secret credentials or private signing keys.
- Temporary diagnostic outputs MUST NOT automatically become persistent project documentation.

### Temporary Resources

- Temporary working resources MUST have defined lifecycles.
- Concurrent operations MUST use isolated temporary locations when shared locations can cause conflicts.
- Temporary resource names MUST avoid unintended collisions.
- Operations MUST release temporary resources according to their established cleanup contracts.
- Failed operations MUST preserve only the diagnostic and recovery resources required by their failure policy.
- Active coordination resources MUST remain protected against unrelated cleanup.
- Temporary resources MUST NOT become authoritative product inputs.
- Abandoned temporary resources MUST NOT accumulate without an established retention policy.

## Build Maintenance

### Retention

Every persistent build area MUST have an established retention policy.

| Resource                      | Retention Responsibility                                            |
| ----------------------------- | ------------------------------------------------------------------- |
| Current compilation artifacts | Preserve applicable reusable build results.                         |
| Intermediate artifacts        | Preserve when required for incremental development.                 |
| Generated resources           | Preserve while compatible with their authoritative inputs.          |
| Staging resources             | Preserve only while required by preparation or recovery operations. |
| Temporary resources           | Remove when their lifecycles end.                                   |
| Test kits                     | Preserve established successful and fallback test versions.         |
| Diagnostics                   | Preserve according to defined diagnostic requirements.              |
| Dependencies                  | Preserve according to cache and compatibility policies.             |
| Logs                          | Preserve according to established diagnostic and storage limits.    |
| Release records               | Preserve according to persistent release requirements.              |

- Retention policies MUST distinguish reusable resources from disposable resources.
- Retention MUST account for active operations and required recovery information.
- Incompatible cached resources MUST be invalidated before reuse.
- Accumulated diagnostic data, logs and intermediate artifacts MUST have established storage management mechanisms.
- Completed test kits MUST NOT be removed while required as the last working fallback.
- Completed releases MUST NOT be treated as ordinary disposable build artifacts.
- Retention policies MUST NOT depend on arbitrary manual knowledge of undocumented file locations.

### Cleanup

- Cleanup operations MUST have explicitly defined target areas.
- Cleanup MUST distinguish selected profiles, temporary resources, diagnostics and dependency caches when corresponding independent areas exist.
- Cleanup MUST verify its resolved target locations before destructive operations.
- Cleanup MUST account for symbolic links, junctions and equivalent filesystem redirections.
- Active builds, packaging operations and other protected operations MUST NOT have their required resources removed.
- Active coordination locks MUST NOT be deleted to force unrelated operations to proceed.
- Authored source files, resources, configuration and documentation MUST NOT be removed by ordinary build cleanup.
- Private signing keys and persistent certificate resources MUST NOT be stored exclusively in disposable build areas.
- Release directories and persistent release records MUST NOT be removed by ordinary build cleanup.
- Cleanup failures MUST be reported accurately.
- Removal of completed release kits MUST be an independently defined operation.
- Cleanup MUST NOT traverse beyond its authorized filesystem boundaries.

## Product Resources

### Resource Organization

Authored product resources MUST reside within `resources/` or their established owning implementation areas.

```text
resources/
├── icons/
├── images/
├── fonts/
├── branding/
├── strings/
├── licenses/
└── ...
```

| Directory   | Responsibility                              |
| ----------- | ------------------------------------------- |
| `icons/`    | Product and interface icons.                |
| `images/`   | Product image resources.                    |
| `fonts/`    | Product font resources.                     |
| `branding/` | Product visual identity resources.          |
| `strings/`  | Authoritative localization resources.       |
| `licenses/` | Applicable third-party license information. |

- Resource categories MUST correspond to actual product requirements.
- Resource ownership and authoritative locations MUST be defined.
- Resources specific to one visual component MUST remain with that component when appropriate to the selected technology.
- Shared resources MUST reside within corresponding shared resource areas.
- Generated resource variants MUST comply with [Generated Resources][generated-resources].
- Resource identifiers MUST remain consistent with their consumers.
- Runtime resources MUST remain distinguishable from build-time inputs.
- Marketing materials, diagnostic images and development screenshots MUST NOT be stored as product runtime resources unless their inclusion has an established purpose.
- Identical resources MUST NOT have multiple independent authoritative copies.
- Unused resource categories MUST NOT be created in advance.

### Localization

- Localization resources MUST use defined source locations and naming conventions.
- Language identifiers MUST follow the contracts required by the selected localization technology.
- Source-language data and corresponding translations MUST have identifiable relationships.
- Localized resources MUST preserve required keys, parameters and structural contracts.
- Fallback behavior MUST be defined for missing or unsupported languages.
- Generated localization indexes and compiled language resources MUST reside within applicable build areas.
- Runtime language resolution MUST use established product contracts.
- Localization resources MUST account for the presentation and formatting requirements of supported languages.
- Independent copies of equivalent translations MUST NOT be maintained without a defined authoritative source and synchronization mechanism.
- Generated language resources MUST NOT be manually maintained as separate authoritative translations.

### Third-Party Resources

- Third-party resources MUST have identifiable origins and applicable license information.
- Required copyright notices and license contents MUST be preserved.
- Original license files MUST retain their required contents and representation.
- Modified third-party resources MUST preserve applicable attribution and modification requirements.
- Distribution preparation MUST account for the licenses of resources actually included in the product.
- Third-party resources MUST remain distinguishable from authored product assets when necessary for license compliance.
- License records MUST NOT claim coverage of dependencies that have not been verified.
- Generated license collections MUST NOT replace necessary authoritative license records.

## Testing

### Test Organization

Test implementations MUST reside within `tests/`.

```text
tests/
├── unit/
├── integration/
├── ui/
├── installed/
├── tooling/
├── packaging/
├── performance/
├── fixtures/
└── shared/
```

| Directory      | Responsibility                                                 |
| -------------- | -------------------------------------------------------------- |
| `unit/`        | Verification of independent program contracts.                 |
| `integration/` | Verification of interactions between program entities.         |
| `ui/`          | Verification of interface behavior and presentation contracts. |
| `installed/`   | Verification of installed product behavior.                    |
| `tooling/`     | Verification of commands, scripts and generation mechanisms.   |
| `packaging/`   | Verification of package contents, integrity and isolation.     |
| `performance/` | Verification and measurement of performance contracts.         |
| `fixtures/`    | Authored test input resources.                                 |
| `shared/`      | Reusable test support implementations.                         |

- Tests MUST be classified according to their primary verification responsibility.
- Small test collections MUST remain flat when additional categories provide no practical benefit.
- Categorized test collections MUST use additional nesting only when required by their organization.
- Test data and supporting implementations MUST have defined responsibilities.
- Tests MUST remain independent of uncontrolled personal or production data.
- Installed product tests MUST remain distinguishable from tests of uninstalled source builds.
- Verification scripts MUST reside within their applicable test areas rather than being classified exclusively by implementation language.
- Development operations used by tests MUST remain within their corresponding implementation areas.
- Test support resources MUST NOT become part of distributed product artifacts without an established requirement.
- Independent test files MUST NOT receive dedicated directories solely for formal consistency.

### Test Execution

- Tests MUST have defined prerequisites, target environments and expected results.
- Test execution MUST identify the applicable build or installed product.
- Tests MUST account for supported build profiles and configuration differences.
- Tests modifying external system state MUST have defined modification and restoration contracts.
- Installed application tests MUST identify the applicable product version and package identity.
- Tests MUST NOT silently substitute a different build for the intended verification target.
- Verification operations MUST preserve unrelated user and system resources.
- Execution of tests, builds and analysis tools MUST comply with established permissions.
- Preparing test implementations MUST remain distinguishable from executing them.
- Unexecuted tests MUST NOT be reported as passed.

### Test Results

- Generated test outputs MUST reside within corresponding build or verification areas.
- Test results MUST identify the tested target and applicable configuration.
- Failed, skipped, blocked and unexecuted tests MUST remain distinguishable.
- Significant diagnostics MUST remain available according to retention requirements.
- Test fixtures MUST remain separate from generated test outputs.
- Reference screenshots and expected output resources MUST have authoritative source locations when required by the tests.
- Temporary screenshots MUST NOT overwrite authoritative reference images without authorization.
- Release acceptance evidence MUST be preserved according to applicable release requirements.
- Successful compilation MUST NOT be presented as complete functional verification.
- Successful source-level tests MUST NOT automatically be presented as verification of installed product behavior.

## Packaging

### Packaging Organization

Authored distribution definitions MUST reside within `packaging/` when applicable.

```text
packaging/
├── manifests/
├── certificates/
├── installers/
└── <package-format>/
```

| Directory                 | Responsibility                                                      |
| ------------------------- | ------------------------------------------------------------------- |
| `manifests/`              | Authored application and executable manifest definitions.           |
| `certificates/`           | Public certificates required by established distribution contracts. |
| `installers/`             | Authored installer definitions and distribution kit templates.      |
| Package format categories | Format-specific package definitions and configuration.              |

- Package format categories MUST correspond to supported distribution formats.
- Packaging inputs MUST remain distinguishable from generated package artifacts.
- Packaging configuration MUST preserve authoritative product identity and version contracts.
- Authored installer resources MUST have defined distribution purposes.
- Packaging operations MUST reside within their corresponding scripts or build definitions.
- Public certificate resources MUST comply with [Signing and Certificates][signing].
- Generated manifests, compiled package indexes and assembled packages MUST reside within established build areas.
- Completed distribution artifacts MUST reside within their corresponding release or test kit locations.
- Packaging MUST NOT impose a specific package format on all desktop applications.
- Ordinary build configuration MUST NOT be placed within packaging areas when its responsibility is independent of packaging.

### Package Preparation

- Package contents MUST correspond to the selected product profile and distribution contract.
- Required package inputs MUST originate from compatible completed build operations.
- Package assembly MUST use defined staging locations.
- Staging resources MUST be isolated from unrelated package preparation operations.
- Package preparation MUST account for application identity, version, architecture and runtime requirements.
- Required resources, licenses and dependencies MUST be included.
- Unnecessary development and diagnostic artifacts MUST be excluded.
- File mappings MUST preserve required target locations.
- Package preparation MUST verify its actual output contents.
- Package validation MUST account for the requirements of the selected distribution channel.
- Failed or incomplete packages MUST NOT be promoted as completed distribution artifacts.
- Packages MUST NOT contain incompatible outputs from different build profiles.
- Previously signed content MUST NOT be modified without producing and verifying the required replacement signature.

### Signing and Certificates

- Signing MUST follow the requirements of the selected platform and distribution channel.
- Test and production signing purposes MUST remain distinguishable.
- Signing configuration MUST contain only information appropriate for its storage location.
- Private signing keys MUST reside in protected credential storage or another explicitly established secure environment.
- Public certificates MUST have authoritative locations when required for distribution or trust establishment.
- Signing operations MUST identify the intended certificate or signing identity.
- Signing identity MUST correspond to applicable package identity requirements.
- Signed artifacts MUST receive appropriate signature verification before promotion.
- Signing failures MUST prevent successful completion of operations requiring signatures.
- Certificate trust changes MUST require appropriate authorization.
- Test certificate installation MUST remain limited to its intended trust requirements.
- Private signing keys MUST NOT be included in version-controlled project resources, ordinary build caches or distribution kits.
- Private key material and secret credentials MUST NOT appear in logs or receipts.
- Test signing mechanisms MUST NOT replace required production signing.
- A distribution contract MUST NOT assume that every platform or application store requires identical signing behavior.

### Test Installers

Projects distributing controlled test installations MUST define their test installer contents and operation contracts.

```text
test-installer/
├── Install
├── README.txt
├── receipt.json
├── package/
├── certificates/
├── scripts/
└── dependencies/
```

| Area            | Responsibility                                                                     |
| --------------- | ---------------------------------------------------------------------------------- |
| `Install`       | Public installation entry point.                                                   |
| `README.txt`    | Installation and usage instructions when required.                                 |
| `receipt.json`  | Package identity and file information when a machine-readable receipt is required. |
| `package/`      | Applicable test package artifacts.                                                 |
| `certificates/` | Required public certificate resources.                                             |
| `scripts/`      | Internal installation and verification implementations.                            |
| `dependencies/` | Required redistributable runtime dependencies.                                     |

Additional public testing or removal entry points depend on the established distribution contract.

- Test installer kits MUST have defined supported environments.
- Installation entry points MUST work independently of the caller's current working directory.
- Required prerequisites MUST be checked before dependent installation operations.
- Package identity, compatibility and integrity MUST be verified according to the installation contract.
- A bundled copy of an independently distributed test package MUST correspond to the same verified artifact.
- If the kit claims offline installation capability, required installation dependencies MUST be included.
- External dependency retrieval MUST use established trusted sources.
- Test installer documentation MUST describe significant installation requirements and effects.
- Test installers MUST have defined behavior for existing installations and failed operations.
- Optional verification operations MUST accurately report their results.
- Included public certificates MUST correspond to the package's signing requirements.
- Private signing keys MUST NOT be included.
- Test installers MUST NOT require unjustified disabling of operating system security mechanisms.
- Installer implementations MUST NOT silently modify unrelated applications, data or certificate trust.

## Version Management

### Version Authority

- Each versioned product MUST have one authoritative product version source.
- Build and distribution operations MUST use the selected authoritative version or an explicitly established candidate version.
- Version state MUST remain distinguishable from generated artifact metadata.
- Product version state MUST reside in `config/` when a dedicated infrastructure configuration file is used.
- External package formats MUST use an established mapping from the product version to their required version representation.
- Version mapping MUST account for format constraints and supported version ranges.
- Derived version information MUST remain consistent across applicable build targets and resources.
- Version values MUST NOT be independently maintained across scripts, manifests, build definitions and application interfaces without a defined derivation mechanism.
- A completed local release MUST NOT automatically imply external publication.

### Version Policy

Each project MUST define its versioning policy according to product and distribution requirements.

| Operation           | Version Responsibility                                                         |
| ------------------- | ------------------------------------------------------------------------------ |
| Development         | Build or execute using the applicable current or development version.          |
| Test build          | Use an established test version according to project policy.                   |
| Release preparation | Use an explicitly determined release version.                                  |
| Verification        | Preserve version state unless version modification is an explicit operation.   |
| Cleanup             | Preserve authoritative product version state.                                  |
| Publication         | Publish the intended completed version according to the distribution contract. |

- Version increments MUST have defined semantics.
- Automatic version increments MUST correspond to documented command behavior.
- Candidate versions MUST be validated before dependent operations.
- Explicit version selection MUST follow established compatibility and distribution constraints.
- Versioning MUST account for existing completed artifacts and published versions.
- Projects using major, minor and patch components MUST define the behavior of each increment.
- Commands supporting explicit increment or version parameters MUST document their accepted combinations and precedence.
- Version numbers MUST NOT be described as Semantic Versioning unless the actual version policy complies with its semantics.
- Ordinary test execution and cleanup MUST NOT modify product versions implicitly.
- Existing released versions MUST NOT be overwritten solely to resolve version conflicts.

### Version Commit

- Operations changing authoritative version state MUST preserve consistency between version state and the artifacts required by their contracts.
- Concurrent version-changing operations MUST use an established coordination mechanism.
- Candidate versions MUST remain distinguishable from committed versions.
- A candidate version MUST NOT become the committed version before its required artifacts have been successfully prepared and verified.
- Version state modifications MUST use an integrity-preserving persistence mechanism.
- Operations spanning multiple filesystem modifications MUST have defined failure and recovery behavior.
- Interrupted operations MUST be distinguishable from successfully completed operations.
- Recovery MUST account for artifacts promoted before version state was committed and other partial transaction states.
- Failed version-changing operations MUST preserve the previous authoritative version unless an explicitly defined recovery action completes the interrupted transaction.
- Coordination locks MUST be released according to the corresponding operation lifecycle.
- Atomic modification of a single version file MUST NOT be treated as proof of atomicity across an entire multi-resource release operation.
- Version state MUST NOT advance after a failed required build, package or verification operation.

## Release Organization

### Release Structure

Completed release kits MUST reside within `release/` or another explicitly established persistent distribution area.

```text
release/
├── Product_1.0.0/
└── Product_1.1.0/
```

- Release directories MUST identify their corresponding product and version.
- Additional product variants and architectures MUST have distinguishable artifact locations or filenames when necessary.
- Release kits MUST contain only their established completed distribution artifacts.
- Release preparation MUST use separate temporary working areas.
- Release kits MUST NOT serve as intermediate packaging locations.
- Completed test-only kits MUST reside within their established test artifact area when they are not part of a completed release.
- Build logs and temporary diagnostics MUST NOT accumulate inside distribution kits.
- Existing completed release kits MUST NOT be modified implicitly.
- Replacing or rebuilding an existing release version MUST follow an explicitly established policy.

### Release Artifacts

The contents of a release kit MUST be defined by the corresponding product distribution contract.

Possible artifacts include:

| Artifact                     | Responsibility                                                        |
| ---------------------------- | --------------------------------------------------------------------- |
| Production Package           | Product artifact intended for production distribution.                |
| Store Package                | Product artifact intended for submission to an application store.     |
| Test Package                 | Controlled product verification artifact.                             |
| Test Installer               | Independent test installation or verification kit.                    |
| Portable Archive             | Product artifact intended for portable execution.                     |
| Installer                    | Product installation artifact.                                        |
| Supporting Distribution File | Additional resource explicitly required by the distribution contract. |

- Only applicable artifact types MUST be included.
- Every release artifact MUST correspond to its established product, version, platform and profile.
- Artifact naming MUST be consistent and unambiguous.
- Release artifacts MUST satisfy their applicable signing and package requirements.
- Required artifact integrity MUST be verified before release completion.
- Related copies of the same artifact MUST preserve required identity.
- Production and test artifacts MUST remain distinguishable.
- The release contract MUST account for all required distribution files.
- An incomplete artifact set MUST NOT be reported as a completed release.
- A fixed number of release files MUST NOT be imposed on unrelated products.
- Development binaries MUST NOT be promoted as production packages without the corresponding preparation and verification requirements.

### Release Records

- Completed releases MUST have persistent records sufficient to identify their contents and preparation results.
- Release records MUST identify applicable product versions, build dimensions and distribution artifacts.
- Artifact integrity information MUST correspond to actual verified artifacts.
- Required signing and package verification information MUST be preserved.
- Verification results MUST distinguish executed and unexecuted checks.
- Release records MUST have a defined authoritative storage location.
- Release records stored within build infrastructure MUST remain protected against ordinary cleanup or be transferred to their established persistent storage.
- Temporary build metadata MUST remain distinguishable from persistent release records.
- Secret credentials and private signing information MUST NOT be included.
- Verification results MUST NOT be fabricated or copied from unrelated releases.
- Release records MUST NOT depend exclusively on disposable temporary directories.

### Distribution and Publication

- Release preparation and external publication MUST remain distinguishable operations.
- Publication MUST use the intended completed release artifacts.
- Distribution requirements MUST account for the selected platform and channel.
- Product version and package identity MUST correspond to the intended publication.
- Publication results MUST identify their actual state.
- Publishing, uploading or replacing externally distributed artifacts MUST comply with established permissions.
- A successful local build MUST NOT be presented as a completed publication.
- A prepared store submission MUST NOT be presented as an approved or published store release.
- Release commands MUST NOT perform external publication implicitly unless explicitly defined and authorized.

## Application Data

- Runtime application data MUST have established storage locations.
- User settings, caches, logs and persistent product data MUST remain distinguishable according to their responsibilities.
- Runtime storage MUST follow applicable operating system and package environment requirements.
- Per-user and shared system data MUST have appropriate ownership and access boundaries.
- Application configuration defaults MUST remain distinguishable from mutable user settings.
- Runtime data formats MUST have defined compatibility and migration behavior when required.
- Updates MUST preserve user data according to established product contracts.
- Uninstallation and reset operations MUST have defined effects on retained application data.
- Tests MUST use isolated runtime data when ordinary user data is not an explicitly authorized test input.
- Runtime data MUST NOT depend on the presence of the development project directory unless the product is specifically designed for that environment.
- User application data MUST NOT become part of authored project resources through incidental development operations.

## Version Control

- Authored source files, resource definitions, configuration, command implementations, scripts and tests MUST have established version control policies.
- Shared configuration necessary for reproducing project behavior MUST remain available through its authoritative source.
- Generated, intermediate and temporary resources MUST remain excluded from ordinary source tracking unless an established requirement provides otherwise.
- Completed release artifacts MUST use an established distribution or artifact retention policy.
- Local credentials, private signing keys and secret configuration MUST remain excluded from ordinary source tracking.
- Public certificates required by distribution contracts MUST retain an established source and update policy.
- Ignore rules MUST correspond to actual generated and local resource locations.
- Text normalization MUST preserve language, toolchain and resource requirements.
- Binary resources and externally supplied files requiring exact representation MUST preserve their applicable byte contents.
- Generated resources MUST NOT become authoritative solely because they were accidentally added to version control.
- Version control configuration MUST NOT be treated as proof that confidential files were never previously committed.
- Repository creation, history modification and external repository operations MUST comply with established permissions.

## Security and Isolation

- Project architecture MUST define boundaries between ordinary application behavior and privileged operations.
- Privileged executable components MUST have identifiable purposes and interfaces.
- Development and test capabilities MUST remain isolated from production capabilities according to their established contracts.
- Credentials and private keys MUST have protected storage locations.
- External input MUST be validated before dependent filesystem, process and configuration operations.
- Script and command arguments MUST be handled according to their execution environment.
- Package preparation MUST prevent unintended inclusion of development secrets and local configuration.
- Artifact and dependency retrieval MUST use established trusted sources.
- Installation and deployment operations MUST preserve applicable system security requirements.
- Development tools MUST have only the necessary access to affected project and system resources.
- Cleanup and generation mechanisms MUST remain within their authorized output boundaries.
- Diagnostics MUST preserve necessary security and privacy restrictions.
- Production artifacts MUST NOT expose private test mechanisms contrary to their distribution contracts.
- Privilege elevation MUST NOT be introduced solely to avoid correcting resource ownership or access configuration.
- Test convenience MUST NOT justify disabling ordinary product or operating system security requirements.

## Architecture Stability

- Architectural changes MUST remain within the authorized task scope.
- Existing functional behavior MUST be preserved unless modification is explicitly required.
- File and directory relocation MUST account for all applicable consumers.
- Build configuration changes MUST account for target definitions, generated resources and package preparation.
- Script relocation MUST account for invocation paths and documented interfaces.
- Resource relocation MUST account for runtime resolution and distribution mappings.
- Profile modifications MUST account for build isolation and artifact compatibility.
- Versioning changes MUST account for existing versions and release records.
- Architecture documentation MUST be updated when corresponding structures or responsibilities change.
- Commands and script documentation MUST remain consistent with their implementations.
- Migration MUST preserve required persistent data and completed artifacts.
- Unaffected files MUST NOT be relocated solely to imitate an illustrative architecture.
- Existing architecture MUST NOT be expanded with unused directories or speculative mechanisms.
- Language-specific or framework-specific requirements MUST NOT be embedded as universal desktop architecture requirements.

## Procedures

### Create a Desktop Project

Prerequisite: the product purpose, supported environments, selected technologies and implementation requirements are defined.

1. Determine applicable root directories according to [Project Architecture][architecture].
2. Define source functional areas according to [Source Organization][source-organization].
3. Determine presentation and theme responsibilities when the product has a user interface.
4. Define required configuration, build targets and build profiles.
5. Establish necessary commands and internal scripts.
6. Establish resource and test organization.
7. Define packaging, signing and release responsibilities when distribution is required.
8. Create only the directories and files required by the established responsibilities.
9. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: a desktop project with defined architectural responsibilities and applicable development infrastructure.

### Add a Program Entity

Prerequisite: the entity responsibility, requirements, dependencies and implementation authorization are defined.

1. Examine existing functional areas and reusable entities.
2. Determine the appropriate ownership area.
3. Determine whether the implementation requires an independent module or belongs to an existing entity.
4. Define required public contracts and dependencies.
5. Create the necessary implementation and resource files.
6. Update affected target definitions, configuration and verification resources.
7. Verify applicable architectural boundaries.

Result: a program entity located within its corresponding responsibility area without unnecessary architectural duplication.

### Add a Development Script

Prerequisite: the development operation, inputs, outputs, affected resources and implementation authorization are defined.

1. Examine existing commands, scripts and reusable operations.
2. Select the corresponding category according to [Script Organization][script-organization].
3. Define the operation contract according to [Script Contracts][script-contracts].
4. Implement the necessary operation and its error handling.
5. Establish required output locations and lifecycle behavior.
6. Update `SCRIPTS.md`.
7. Update public command interfaces and `COMMANDS.md` when affected.
8. Prepare applicable verification resources.

Result: a documented development tool with defined behavior and established consumers.

### Add a Build Target

Prerequisite: the target purpose, required source entities, output type and target environments are defined.

1. Examine existing targets and corresponding build system requirements.
2. Determine the target responsibility and applicable definition location.
3. Define required sources, dependencies and build dimensions.
4. Establish compatible output locations.
5. Integrate the target into applicable build operations.
6. Determine whether its outputs belong to development, test or production artifacts.
7. Update affected configuration and verification resources.

Result: an independent build target with explicit dependencies, output contracts and applicable profile restrictions.

### Prepare a Build

Prerequisite: the target, product profile, applicable build dimensions, inputs and execution authorization are defined.

1. Resolve the authoritative project configuration.
2. Identify the applicable isolated build area.
3. Validate required dependencies and development tools.
4. Determine required generated resources and their validity.
5. Generate missing or invalid derived resources.
6. Execute the established build operation.
7. Verify required output artifacts.
8. Record the operation result and required diagnostics.
9. Apply the established temporary resource lifecycle.

Result: a verified build artifact set or an explicitly reported failed operation.

### Prepare a Test Package

Prerequisite: the test package contract, target environment, candidate version and execution authorization are defined.

1. Resolve the applicable test profile and package requirements.
2. Prepare the required build according to [Prepare a Build][prepare-build].
3. Assemble the intended package contents in an isolated staging area.
4. Verify package contents and required profile isolation.
5. Apply required test signing.
6. Prepare the test installer when required.
7. Verify the resulting test artifact set.
8. Commit applicable version state according to [Version Commit][version-commit].
9. Preserve required test metadata and apply retention policies.

Result: a completed test kit with verified preparation status, or a failed operation preserving the previous committed state.

### Prepare a Release

Prerequisite: the release contract, target environments, version policy, required verification and execution authorization are defined.

1. Establish coordination for the version-changing operation when applicable.
2. Resolve and validate the candidate release version.
3. Prepare all required build variants.
4. Prepare the required package and distribution artifacts.
5. Apply applicable signing and artifact integrity verification.
6. Execute authorized release verification operations.
7. Determine whether the required release completion criteria are satisfied.
8. Promote the completed artifact set to its designated release location.
9. Commit applicable version state using the established transaction and recovery contract.
10. Preserve the authoritative release record.
11. Release coordination resources and apply temporary resource retention.

Result: a completed versioned release kit with persistent verification records, or an explicitly reported unsuccessful or incomplete operation.

### Clean Build Resources

Prerequisite: the cleanup scope, retention policy and execution authorization are defined.

1. Resolve the actual target build areas.
2. Identify active operations and protected resources.
3. Identify removable resources according to [Retention][retention].
4. Verify that each target remains within its authorized cleanup boundaries.
5. Remove the selected disposable resources.
6. Preserve protected artifacts, persistent metadata and active coordination resources.
7. Report removed resources and any cleanup failures.

Result: the selected build resources are cleaned without modifying unrelated or protected project state.

### Modify Project Architecture

Prerequisite: the existing architecture, required changes, migration scope and authorization are defined.

1. Examine affected source areas, configuration, commands, scripts and build targets.
2. Determine the required responsibility and location changes.
3. Identify affected consumers, generated resources and distribution contracts.
4. Define the necessary migration sequence and preservation requirements.
5. Apply the authorized changes.
6. Update affected configuration, imports, resource mappings and documentation.
7. Prepare applicable verification resources.
8. Verify preservation of unrelated behavior and persistent artifacts within established permissions.

Result: an updated project architecture preserving applicable contracts and the integrity of unaffected resources.

## Validation Criteria

| Criterion           | Condition                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------- |
| Principles          | Applicable [Principles][principles] are satisfied.                                              |
| Root Structure      | Root directories comply with [Project Architecture][architecture].                              |
| Source Organization | Source areas and entities comply with [Source Organization][source-organization].               |
| Dependencies        | Architectural dependencies comply with [Architectural Dependencies][dependencies].              |
| UI Organization     | Presentation areas comply with [User Interface][user-interface].                                |
| Theme               | Appearance infrastructure complies with [Theme Architecture][theme].                            |
| Commands            | Public commands and documentation comply with [Commands][commands].                             |
| Scripts             | Internal development tools comply with [Scripts][scripts].                                      |
| Configuration       | Configuration complies with [Configuration][configuration].                                     |
| Build Targets       | Target organization complies with [Build Targets][build-targets].                               |
| Build Profiles      | Profile definitions and isolation comply with [Build Profiles][build-profiles].                 |
| Build Artifacts     | Output locations comply with [Build Organization][build-organization].                          |
| Generation          | Generated resources comply with [Generated Resources][generated-resources].                     |
| Maintenance         | Retention and cleanup comply with [Build Maintenance][build-maintenance].                       |
| Product Resources   | Authored resources comply with [Product Resources][product-resources].                          |
| Testing             | Test organization and results comply with [Testing][testing].                                   |
| Packaging           | Package infrastructure complies with [Packaging][packaging].                                    |
| Signing             | Certificates and signing operations comply with [Signing and Certificates][signing].            |
| Version Management  | Version authority, policy and persistence comply with [Version Management][version-management]. |
| Release             | Distribution artifacts and records comply with [Release Organization][release].                 |
| Application Data    | Runtime data organization complies with [Application Data][application-data].                   |
| Version Control     | Source and artifact tracking comply with [Version Control][version-control].                    |
| Security            | Architectural boundaries comply with [Security and Isolation][security].                        |
| Stability           | Changes comply with [Architecture Stability][architecture-stability].                           |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Validation MUST account for documented technology requirements and authorized architectural adaptations.
- Optional directories MUST be evaluated according to actual responsibilities rather than their presence in illustrative structures.
- Validation execution MUST comply with established permissions.
- Unexecuted checks MUST NOT be reported as successful.
- Structural compliance MUST NOT be presented as proof of functional correctness, security, package integrity or successful publication.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[supporting-resources]: #supporting-resources
[architecture]: #project-architecture
[root-structure]: #root-structure
[directory-responsibilities]: #directory-responsibilities
[architecture-adaptation]: #architecture-adaptation
[source-organization]: #source-organization
[functional-areas]: #functional-areas
[program-modules]: #program-modules
[entry-points]: #entry-points
[shared-entities]: #shared-entities
[platform-implementations]: #platform-implementations
[dependencies]: #architectural-dependencies
[user-interface]: #user-interface
[ui-structure]: #ui-structure
[components]: #components
[views-windows]: #views-and-windows
[surfaces-integration]: #surfaces-and-integration
[state-logic]: #state-and-application-logic
[theme]: #theme-architecture
[theme-organization]: #theme-organization
[design-tokens]: #design-tokens
[theme-resolution]: #theme-resolution
[commands]: #commands
[command-interface]: #command-interface
[command-documentation]: #command-documentation
[scripts]: #scripts
[script-organization]: #script-organization
[script-contracts]: #script-contracts
[script-documentation]: #script-documentation
[configuration]: #configuration
[build-targets]: #build-targets
[build-profiles]: #build-profiles
[profile-responsibilities]: #profile-responsibilities
[build-dimensions]: #build-dimensions
[profile-isolation]: #profile-isolation
[build-organization]: #build-organization
[build-structure]: #build-structure
[profile-structure]: #profile-structure
[generated-resources]: #generated-resources
[build-dependencies]: #dependencies-and-tools
[metadata-diagnostics]: #metadata-and-diagnostics
[temporary-resources]: #temporary-resources
[build-maintenance]: #build-maintenance
[retention]: #retention
[cleanup]: #cleanup
[product-resources]: #product-resources
[resource-organization]: #resource-organization
[localization]: #localization
[third-party-resources]: #third-party-resources
[testing]: #testing
[test-organization]: #test-organization
[test-execution]: #test-execution
[test-results]: #test-results
[packaging]: #packaging
[packaging-organization]: #packaging-organization
[package-preparation]: #package-preparation
[signing]: #signing-and-certificates
[test-installers]: #test-installers
[version-management]: #version-management
[version-authority]: #version-authority
[version-policy]: #version-policy
[version-commit]: #version-commit
[release]: #release-organization
[release-structure]: #release-structure
[release-artifacts]: #release-artifacts
[release-records]: #release-records
[distribution]: #distribution-and-publication
[application-data]: #application-data
[version-control]: #version-control
[security]: #security-and-isolation
[architecture-stability]: #architecture-stability
[procedures]: #procedures
[create-project]: #create-a-desktop-project
[add-entity]: #add-a-program-entity
[add-script]: #add-a-development-script
[add-target]: #add-a-build-target
[prepare-build]: #prepare-a-build
[prepare-test]: #prepare-a-test-package
[prepare-release]: #prepare-a-release
[clean-build]: #clean-build-resources
[modify-architecture]: #modify-project-architecture
[validation]: #validation-criteria
[commands-template]: ./templates/COMMANDS.tmp.md
[scripts-template]: ./templates/SCRIPTS.tmp.md
[architecture-example]: ./examples/architecture.exm.txt
[windows-example]: ./examples/windows.exm.txt
[cross-platform-example]: ./examples/cross-platform.exm.txt
[commands-example]: ./examples/COMMANDS.exm.md
[scripts-example]: ./examples/SCRIPTS.exm.md
