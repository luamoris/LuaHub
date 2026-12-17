---
version: "1.0.0"
language: en
---

# React Web Architecture

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [Project Architecture][project-architecture]
   - [Root Structure][root-structure]
   - [Source Structure][source-structure]
   - [App][app]
   - [Assets][assets]
   - [Components][components]
   - [Content][content]
   - [Modules][modules]
   - [Shared][shared]
   - [Store][store]
   - [Views][views]
   - [Architectural Dependencies][architectural-dependencies]
- [Routing][routing]
- [Execution Boundaries][execution-boundaries]
- [Data and State Boundaries][data-and-state-boundaries]
- [Metadata and Localization][metadata-and-localization]
- [Configuration and Environment][configuration-and-environment]
- [Commands and Scripts][commands-and-scripts]
- [Build and Deployment][build-and-deployment]
- [Testing and Verification][testing-and-verification]
- [Security and Performance][security-and-performance]
- [Implementation Stability][implementation-stability]
- [Procedures][procedures]
   - [Create a Web Application][create-a-web-application]
   - [Create or Modify a View][create-or-modify-a-view]
   - [Create a Module][create-a-module]
   - [Prepare Deployment][prepare-deployment]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                    | Definition                                                                   |
| ----------------------- | ---------------------------------------------------------------------------- |
| Application Entry Point | The source entry responsible for initializing the browser application.       |
| Application Shell       | The persistent composition of layouts, navigation and providers.             |
| Route                   | A mapping between a URL and application behavior or presentation.            |
| View                    | The primary visual implementation of a page or independent screen.           |
| SPA                     | A single-page application that manages navigation within a browser document. |
| CSR                     | Client-side rendering of the application interface.                          |
| Public Resource         | A file intentionally available to browser consumers without source imports.  |
| Content                 | Declarative application data.                                                |
| Module                  | An independent program entity implementing application or supporting logic.  |
| Deployment Artifact     | Generated output prepared for the selected hosting environment.              |

## Principles

| Principle                      | Requirement                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Separation of Responsibilities | Initialization, routing, presentation, application logic and data MUST preserve defined boundaries.    |
| Single Source of Truth         | Routes, shared contracts, content and configuration MUST have authoritative sources.                   |
| Minimal Structure              | Directories and abstractions MUST correspond to actual responsibilities.                               |
| Browser Boundary               | Browser-executable code MUST contain only data and operations permitted for public clients.            |
| Native First                   | Supported browser, React and build-tool mechanisms MUST take precedence over unjustified alternatives. |
| Reusability                    | Independent entities MUST be reused when their responsibilities correspond.                            |
| Deployment Compatibility       | Routes and resources MUST operate under the selected hosting configuration.                            |
| Maintainability                | Changes MUST preserve established responsibility boundaries.                                           |

## Compatibility

- This architecture MUST apply to React web applications without Next.js or another full-stack React framework prescribing an incompatible structure.
- Client-side rendering and static hosting MUST constitute the baseline; alternative rendering models require an established architecture and compatible tooling.
- JavaScript and TypeScript MUST follow the same architectural responsibilities. TypeScript examples MUST be adapted to JavaScript when selected.
- React, React DOM, the build tool, package manager and any router MUST use mutually compatible supported versions.
- Vite MUST be the baseline build-tool example, not a mandatory dependency. Other tools MUST preserve equivalent responsibilities and follow their own technical contracts.
- A router, state library or data retrieval library MUST NOT be introduced when native or existing mechanisms are sufficient.
- Framework-specific conventions MUST NOT be copied into an ordinary React application without an implementation supporting them.
- Existing projects MUST NOT be migrated to different tooling without authorization.

| Reference               | Documentation                     |
| ----------------------- | --------------------------------- |
| React application setup | [React from scratch][react-start] |
| React browser root      | [createRoot][react-root]          |
| Hydration               | [hydrateRoot][react-hydrate]      |
| Build tool              | [Vite build][vite-build]          |
| Static hosting          | [Vite deployment][vite-deploy]    |
| Static assets           | [Vite assets][vite-assets]        |
| Environment             | [Vite environment][vite-env]      |

## Resources

| Resource | File                                     |
| -------- | ---------------------------------------- |
| Template | [COMMANDS.tmp.md][resource-1]            |
| Template | [SCRIPTS.tmp.md][resource-2]             |
| Example  | [architecture.exm.txt][resource-3]       |
| Example  | [index.exm.html][resource-4]             |
| Example  | [main.exm.tsx][resource-5]               |
| Example  | [app.exm.tsx][resource-6]                |
| Example  | [routes.exm.tsx][resource-7]             |
| Example  | [view.exm.tsx][resource-8]               |
| Example  | [view.exm.css][resource-9]               |
| Example  | [not-found.exm.tsx][resource-10]         |
| Example  | [not-found.exm.css][resource-15]         |
| Example  | [vite.exm.ts][resource-11]               |
| Example  | [COMMANDS.exm.md][resource-12]           |
| Example  | [SCRIPTS.exm.md][resource-13]            |
| Example  | [static-deployment.exm.txt][resource-14] |

Templates MUST be completed according to actual project contracts. Examples MUST be adapted to the selected language, dependencies and paths. Source examples illustrate architectural relationships, not a complete runnable application.

## Project Architecture

### Root Structure

```text
project/
├── commands/
├── config/
├── public/
├── scripts/
├── src/
├── tests/
├── index.html
├── package.json
├── vite.config.ts
└── ...
```

| Entry               | Required          | Responsibility                                                   |
| ------------------- | ----------------- | ---------------------------------------------------------------- |
| `src/`              | Yes               | Authored application source and internal resources.              |
| `tests/`            | Yes               | Authored tests and test resources.                               |
| `public/`           | No                | Resources intentionally exposed directly.                        |
| `commands/`         | No                | Additional public developer entry points.                        |
| `scripts/`          | No                | Internal automation.                                             |
| `config/`           | No                | Development and deployment configuration not required elsewhere. |
| `index.html`        | For Vite baseline | HTML document entry.                                             |
| `package.json`      | Yes               | Package dependencies and public command interface.               |
| Lockfile            | Yes               | Resolved dependency versions for the selected package manager.   |
| Build configuration | When needed       | Tool-specific configuration.                                     |

- Optional areas MUST exist only when their corresponding contents exist.
- Tool-required files MUST retain their prescribed names and locations.
- One package manager and its corresponding lockfile MUST be authoritative for each package boundary.
- Generated output and dependencies MUST remain separate from authored files.
- Approved user requirements and technical constraints MUST take precedence over baseline locations.
- Additional directories MUST have defined responsibilities.
- Public command wrappers MUST NOT duplicate sufficient package scripts.

### Source Structure

```text
src/
├── app/
├── assets/
│   ├── fonts/
│   ├── icons/
│   ├── images/
│   └── styles/
├── components/
├── content/
├── modules/
├── shared/
│   ├── config/
│   ├── constants/
│   ├── hooks/
│   ├── lib/
│   └── types/
├── store/
├── views/
└── main.tsx
```

| Directory     | Responsibility                                            |
| ------------- | --------------------------------------------------------- |
| `app/`        | Root composition, routing and application infrastructure. |
| `assets/`     | Internal static resources and stylesheets.                |
| `components/` | Independent reusable visual components.                   |
| `content/`    | Declarative application content.                          |
| `modules/`    | Application operations and supporting logic.              |
| `shared/`     | Shared program entities.                                  |
| `store/`      | Shared state and its management.                          |
| `views/`      | Independent pages and screens.                            |

- Directories MUST follow their responsibilities and MUST be created only when corresponding entities exist.
- The entry point MUST follow the selected build tool and language; `main.tsx` and `main.jsx` are baseline examples.
- Additional nesting MUST reflect actual semantic subdivisions.
- A separate server product MUST NOT be placed in the browser source tree merely to share a repository.

### App

The `app/` directory MUST own initialization infrastructure and application composition.

```text
app/
├── App.tsx
├── routing/
│   └── Routes.tsx
├── layouts/
│   └── MainLayout/
│       ├── MainLayout.tsx
│       └── MainLayoutStyle.css
└── providers/
```

- The browser entry MUST initialize the React root and include the global style entry point or delegate this responsibility to one authoritative application entry.
- The root component MUST compose necessary layouts, providers and routing.
- Route definitions MUST map navigation to independent Views when pages have independent responsibilities.
- Routing and root provider composition MUST have authoritative locations.
- Local providers and layouts MUST remain with their corresponding owners when they are not application infrastructure.
- Single-screen applications MUST NOT receive a router or route directory solely for structural compliance.
- Complete page implementations and independent application operations MUST NOT accumulate in root composition.

### Assets

The `assets/` directory MUST contain internal static resources and stylesheets.

| Directory | Responsibility                         |
| --------- | -------------------------------------- |
| `fonts/`  | Font resources.                        |
| `icons/`  | Icons and related graphical resources. |
| `images/` | Image resources.                       |
| `styles/` | Global CSS system.                     |

- Additional asset categories MUST be created when corresponding resources exist.
- Resources MUST be grouped according to their semantic purposes.
- Public resources MUST reside in `public/` when direct public access is intended.
- Resources processed through imports and builds MUST follow the established source architecture.
- Global styles MUST remain separate from individual component styles.
- Identical resources MUST NOT be duplicated between directories without an established need.

- Global CSS MUST use one authoritative entry stylesheet, such as `assets/styles/_style.css`, included through the application entry point.
- Local CSS MUST be scoped by established class naming, regardless of stylesheet import location.
- Global style imports MUST NOT be treated as isolated component styles.

### Components

The `components/` directory MUST contain independent visual components.

A primary component directory MUST contain its named implementation and, for an independent styled visual component, its `ComponentStyle.css` stylesheet. Internal subcomponents MUST use separate named files when independently meaningful. Local types MUST stay with their owner; independent shared component types MUST use a local type file.

- Each primary component MUST have its own directory according to their local responsibility.
- Components MUST be grouped into semantic categories when grouping improves organization.
- Category names MUST be meaningful and consistent.
- Category nesting MUST correspond to actual component organization.
- Flat organization MUST be preserved when additional categorization provides no established benefit.
- Internal subcomponents MUST remain within their owning component directory and share its stylesheet.
- Components belonging exclusively to a particular page MUST reside within its corresponding View.
- Independent reusable components MUST have independent implementation locations.
- A universal mandatory component classification MUST NOT be imposed on every project.

### Content

The `content/` directory MUST contain declarative application data.

| Possible Area   | Contents                               |
| --------------- | -------------------------------------- |
| `pages/`        | Page content.                          |
| `blog/`         | Articles and associated information.   |
| `docs/`         | Documents and associated data.         |
| `changelog/`    | Product change history.                |
| `portfolio/`    | Project and portfolio information.     |
| `site/`         | Shared website presentation data.      |
| `social/`       | Social network information.            |
| `translations/` | Translations of corresponding content. |

- Content categories MUST correspond to actual application requirements.
- Simple independent data sets MUST reside in individual files without unjustified nesting.
- Complex content MUST be divided into related files and directories according to its structure.
- Nested categories MUST be used when content has a corresponding semantic hierarchy.
- Translations MUST maintain an established relationship with their corresponding content.
- Index files MUST be used when registration, navigation or associated resource descriptions are necessary.
- JSON, Markdown and other formats MUST be selected according to content purpose and supported processing mechanisms.
- Content processing operations MUST reside outside declarative data.
- Data structures MUST comply with established application contracts.
- A single mandatory content structure, index format or translation organization MUST NOT be imposed on every project.
- Executable code MUST NOT replace sufficient declarative representations without an established need.

### Modules

The `modules/` directory MUST contain independent application modules.

```text
modules/
├── MainContent/
│   └── MainContentModule.ts
└── Documents/
    ├── DocumentsModule.ts
    ├── DocumentsParser.ts
    └── DocumentsValidator.ts
```

- Each independent module MUST have its own directory.
- The primary module file MUST use a corresponding name with the `Module` suffix when it represents a functional program entity.
- Additional files MUST be created when independent internal responsibilities exist.
- Modules MUST have defined public interfaces.
- Internal implementations MUST remain within their corresponding module responsibilities.
- Modules MUST perform application operations independently of specific visual presentation.
- Shared types, configuration and constants MUST comply with [Shared][shared].
- Local types, configuration and constants MUST remain within their corresponding modules unless they have shared responsibilities.
- Module facades MUST be used only when they provide a cohesive interface for related operations.
- Additional files MUST NOT be created solely to formally separate small implementations.

### Shared

The `shared/` directory MUST contain program entities with shared responsibilities.

| Directory    | Responsibility                             |
| ------------ | ------------------------------------------ |
| `config/`    | Shared configuration.                      |
| `constants/` | Shared constant parameters.                |
| `hooks/`     | Reusable React hooks.                      |
| `lib/`       | Shared supporting libraries and functions. |
| `types/`     | Shared types and interfaces.               |

- Shared entities MUST have defined purposes and usage boundaries.
- Entities MUST reside in `shared/` when intended for use by multiple independent application areas.
- Shared types and contracts MUST have one authoritative definition.
- Additional categories MUST be created when independent shared responsibilities exist.
- Categories MUST support further semantic grouping when necessary.
- Types, hooks and supporting operations specific to one entity MUST remain within their corresponding implementation areas.
- `shared/` MUST NOT serve as a storage location for entities with undefined responsibilities.

### Store

The `store/` directory MUST contain shared application state mechanisms.

- State MUST be grouped according to semantic responsibility.
- Stores, contexts, providers, reducers and associated operations MUST reside according to their actual responsibilities.
- Root provider composition MUST comply with [App][app].
- Reusable public access mechanisms MUST reside according to their responsibilities.
- Local component state MUST remain within its corresponding components.
- Shared state mechanisms MUST have explicit owners, update contracts and environment boundaries.
- A specific state management library MUST NOT be imposed without project requirements.
- Global state MUST NOT be introduced solely to centralize all application data.
- Shared browser state MUST NOT be assumed to provide isolation or authorization for server requests.
- Browser state MUST remain separate from server-owned data; remote data MUST be transferred only according to established API contracts.

### Views

The `views/` directory MUST contain implementations of pages and independent application screens.

```text
views/
├── home/
│   ├── HomeView.tsx
│   └── HomeViewStyle.css
└── portfolio/
    ├── PortfolioView.tsx
    ├── PortfolioViewStyle.css
    └── fwm/
        ├── FwmView.tsx
        ├── FwmViewStyle.css
        ├── FwmIntroduction.tsx
        ├── FwmFeatures.tsx
        └── FwmDownload.tsx
```

- Each independent page MUST have a defined directory.
- Primary page components MUST use corresponding names with the `View` suffix.
- Independent subdivisions and child pages MUST reside within nested directories of their corresponding areas when semantically related.
- View directories MUST support both a primary category page and nested independent pages.
- Complex pages MUST be divided into independent sections when separation improves organization and maintainability.
- Internal sections and components MUST reside within their corresponding page directories.
- Internal sections MUST use the shared stylesheet of their corresponding View.
- Independent reusable components MUST comply with [Components][components].
- Data retrieval and processing MUST have defined responsibilities outside visual implementation when such logic is independent.
- Page content MUST use declarative resources when appropriate to project requirements.
- Routing MUST remain separate from independent page implementations.
- The `views/` structure MUST NOT be restricted to a single nesting level.
- Pages MUST NOT be divided into sections solely to reduce line counts.

### Architectural Dependencies

Architectural dependencies MUST preserve defined responsibility boundaries.

| Area          | Dependency Responsibility                                                     |
| ------------- | ----------------------------------------------------------------------------- |
| `app/`        | Composition and integration of necessary application areas.                   |
| `views/`      | Usage of components, data, state, modules and shared entities.                |
| `components/` | Usage of necessary components, modules, resources, state and shared entities. |
| `store/`      | State management through necessary program contracts and operations.          |
| `modules/`    | Usage of data, program dependencies and shared entities.                      |
| `shared/`     | Usage of independent shared entities and external dependencies.               |
| `content/`    | Declarative data and relationships between corresponding resources.           |
| `assets/`     | Static and stylesheet dependencies.                                           |

- Dependency direction MUST correspond to actual responsibility boundaries.
- Shared entities MUST NOT depend on specific pages or application-specific visual components.
- Application modules MUST NOT depend on specific visual presentation.
- Reusable components MUST NOT depend on specific page implementations.
- Views MUST NOT import route entry files or internal application composition code.
- External consumers MUST use defined public interfaces of independent entities.
- Internal component and module files MUST NOT become implicit public interfaces.
- Unjustified circular dependencies MUST NOT be introduced.
- All import relationships MUST preserve [Execution Boundaries][execution-boundaries].
- Intermediate export files MUST NOT be introduced solely to formally establish architectural boundaries.
- Mandatory import permission matrices MUST NOT be introduced without a corresponding need.

## Routing

- Routing MUST be selected according to actual navigation requirements. A single-screen application MUST NOT require a routing library.
- URL definitions MUST have one authoritative source, normally within `app/routing/` when a router is required.
- Route adapters MUST delegate independent visual implementations to `views/` and MUST NOT duplicate their content.
- Nested routes and layouts MUST correspond to actual navigation and shared presentation requirements.
- Dynamic route parameters and search parameters MUST be treated as external input and validated before dependent operations.
- URL state MUST be used for shareable or restorable navigation state when required; unrelated local state MUST NOT be copied into URLs.
- Navigation MUST preserve browser history, back and forward behavior, meaningful links and direct URL access according to the selected routing model.
- Browser-history routing MUST have a host fallback for application routes. Missing assets and API endpoints MUST retain their correct failure behavior.
- Hash routing MUST be used only when its URL and hosting trade-offs satisfy requirements.
- Unknown application routes MUST have an established not-found presentation. A client-side not-found screen MUST NOT be described as an HTTP 404 response unless the host actually returns that status.
- Route transitions MUST account for document title, focus, scroll restoration, loading and errors when applicable.
- Client-side route guards MUST NOT replace server authorization.
- React Router or an equivalent router MUST be used according to the installed version and selected routing mode; no particular routing library is mandatory.

## Execution Boundaries

- The browser application MUST use `createRoot` for a new client-rendered root and `hydrateRoot` only when compatible pre-rendered React markup exists.
- Browser-only APIs MUST be accessed in environments where they are available.
- Build-time Node.js scripts and configuration MUST remain outside browser-executable dependency graphs.
- Backend operations MUST use established API or service boundaries when server capabilities are required.
- Browser applications MUST NOT access database credentials, private signing keys, server-only filesystem APIs or privileged operations directly.
- Client-visible data, including build-time embedded data, MUST be treated as public to the receiving user.
- Server Components, Server Functions and framework-specific file directives MUST NOT be assumed available in a plain client-side React build.
- Custom SSR or prerendering MUST define distinct entry points, execution boundaries, data serialization and hydration requirements before adoption.

## Data and State Boundaries

- Local content MUST be imported or retrieved according to its declared availability and build contract.
- Remote data access MUST have a defined owner, request contract, validation and error behavior.
- Reusable API access and independent transformations MUST reside in corresponding modules or shared entities rather than duplicated page implementations.
- Request cancellation, stale responses, cache lifetime and invalidation MUST be defined where they affect correctness.
- Browser storage MUST have defined keys, format, lifecycle, migration and failure behavior when persistent data is required.
- Local storage, IndexedDB and in-memory state MUST NOT be treated as trusted authorization or secret storage mechanisms.
- Offline behavior, service workers and persistent caches MUST be introduced only when required; update and invalidation behavior MUST be defined before deployment.
- An external store or query cache MUST NOT duplicate existing authoritative state without an established synchronization contract.

## Metadata and Localization

- The document shell MUST define language, character encoding, viewport, title and applicable baseline metadata.
- Public pages MUST have appropriate titles, descriptions, canonical URLs and social metadata according to their indexing requirements.
- Dynamic metadata MUST have a defined owner and update mechanism. Client-side metadata MUST NOT be assumed visible to every crawler or link-preview service.
- Projects requiring reliably crawlable independent HTML pages MUST assess prerendering, static generation or another appropriate architecture.
- Sitemap and robots resources MUST match actual public URLs and indexing policy when required.
- Localized content MUST have authoritative locale identifiers, fallback behavior and a defined URL strategy when localized routes exist.
- Document language and direction MUST correspond to the displayed locale.
- Canonical and alternate-language URLs MUST correspond to real accessible page variants.
- Private routes MUST NOT rely on robots directives for access protection.

## Configuration and Environment

- Root tool configuration MUST retain required filenames and locations.
- Shared application configuration MUST remain separate from build, host and developer-machine configuration.
- Path aliases MUST resolve consistently in the compiler, bundler and test environment when used.
- Environment-dependent public values MUST have defined defaults or explicit missing-value handling.
- Vite client environment variables, including those exposed through `VITE_` by default, MUST contain only public values.
- Build-time substitutions MUST NOT be treated as runtime configuration changes after deployment.
- Runtime public configuration, when required, MUST have a defined loading and validation contract.
- Local environment files containing private values MUST NOT be committed or copied into public or deployment artifacts.
- Public example environment files MUST contain placeholders rather than actual private credentials.
- Development proxy settings MUST NOT be treated as production proxy configuration or a security boundary.

## Commands and Scripts

- `package.json` scripts MUST be the primary public command interface for the selected package manager.
- Public commands MUST define their purpose, inputs, outputs, failure behavior and side effects.
- `dev` and `build` MUST represent development execution and production artifact preparation respectively when applicable.
- Additional commands such as `preview`, `test`, `check`, `clean` and `release` MUST be introduced according to actual project needs.
- `commands/` MUST contain only additional public entry points when package scripts are insufficient; `COMMANDS.md` MUST describe the established public command interface when this directory is used. Without that directory, command documentation MUST have a defined location.
- `scripts/` MUST contain internal automation and supporting programs, organized by responsibility when necessary.
- `scripts/SCRIPTS.md` MUST describe existing internal tools, their invocation, inputs, outputs, dependencies, consumers and side effects.
- Commands MUST propagate errors and MUST NOT silently perform unrelated operations.
- Development, build and test commands MUST NOT publish artifacts or change product versions unless explicitly defined and authorized.
- Tests, builds, linters and analysis tools MUST NOT be executed without explicit authorization.

## Build and Deployment

```text
project/
├── dist/
├── build/
│   ├── reports/
│   ├── logs/
│   └── tmp/
└── release/
```

- The selected build tool MUST own its generated output location; `dist/` is the Vite baseline.
- Additional generated reports, logs and temporary results MUST have defined locations. Optional `build/` and `release/` areas MUST NOT be created without actual use.
- Build outputs, dependency directories and tool caches MUST NOT be mixed with authored source files.
- Production artifacts MUST be generated using the selected production configuration and intended dependency versions.
- Public base paths, router base paths and resource URLs MUST match the deployment location, including subdirectory hosting when supported.
- The static host MUST serve the generated artifact directory rather than the project root.
- SPA fallback rules MUST preserve asset and endpoint failure semantics and MUST NOT expose private files.
- HTML and hashed static assets MUST have cache policies appropriate to updates and rollback; immutable caching MUST be limited to immutable resource identities.
- Source maps MUST have an intentional distribution policy. Private source maps MUST NOT be exposed by default.
- Development servers and local preview commands MUST NOT be treated as production hosting solutions.
- Cleanup MUST operate only on established generated areas, preserve active operations and MUST NOT remove source, configuration or retained releases.
- Completed deployment artifacts MUST have a defined version or identity and verification status when retained.
- Publishing and rollback MUST be separately authorized operations; failed preparation MUST NOT overwrite the last working deployment candidate.
- Version changes MUST follow the established product release contract rather than a mandatory desktop versioning model.

## Testing and Verification

```text
tests/
├── unit/
├── integration/
├── e2e/
├── accessibility/
├── tooling/
└── fixtures/
```

- Test categories MUST correspond to actual verification responsibilities and MUST NOT be created empty.
- Unit tests MUST verify independent program contracts; integration tests MUST verify application boundaries and composition.
- End-to-end tests MUST cover direct route loading, refresh, navigation, unknown routes and relevant failure states when routing exists.
- Tests MUST account for deployed base paths, resource resolution, public configuration and API behavior where applicable.
- Accessibility verification MUST account for actual navigation, keyboard interaction, focus and dynamic states.
- Production output MUST be verified on a representative target host when authorized.
- Test resources MUST remain independent of production data and credentials.
- Test outputs MUST reside in defined generated locations.
- Tests, builds and analysis tools MUST NOT be executed without explicit authorization.
- Unexecuted checks MUST NOT be reported as successful.

## Security and Performance

- Public assets, imported content and browser bundles MUST be reviewed for unintended private data exposure.
- External data and URLs MUST be validated for their usage context; untrusted HTML MUST NOT be rendered as executable markup without appropriate sanitization.
- Protected server operations MUST validate authorization and inputs independently of browser checks.
- Cross-origin requests, credentials and cookies MUST comply with the actual API security contract.
- Third-party scripts and resources MUST have defined trust, loading and privacy requirements.
- Hosting security headers and content security policies MUST correspond to actual application capabilities and threat models.
- Dependencies and bundle splitting MUST correspond to actual application requirements; routes MUST be loaded lazily when justified by measured or established loading requirements.
- Images, fonts and other assets MUST have appropriate sizes, loading behavior and caching policies.
- Accessibility and correctness MUST NOT be sacrificed for performance.
- Performance improvements MUST NOT be claimed without supporting measurements.

## Implementation Stability

- Changes MUST remain within the approved scope and preserve unaffected behavior.
- Architectural relocation MUST update imports, aliases, routes, configurations, tests and affected documentation.
- Public URLs, content identities and API contracts MUST remain stable unless changes are approved.
- Changes to hosting, base paths, cache policies and public configuration MUST account for all affected environments.
- Generated files MUST NOT be edited to implement permanent source changes.
- Existing projects MUST NOT be migrated solely to satisfy this architecture without authorization.

## Procedures

### Create a Web Application

Prerequisite: product requirements, target browsers, deployment environment and implementation authorization are defined.

1. Select the language, compatible React version, package manager and build tool.
2. Establish the applicable root and source organization according to [Project Architecture][project-architecture].
3. Define entry point, root composition, Views and routing when needed.
4. Determine data ownership, browser boundaries and public configuration.
5. Establish command, build and hosting contracts.
6. Prepare necessary verification resources.
7. Verify applicable [Validation Criteria][validation-criteria] within established permissions.

Result: an organized React application with explicit browser, source and deployment responsibilities.

### Create or Modify a View

Prerequisite: page purpose, content, navigation requirements, task scope and authorization are defined.

1. Examine existing routes, Views, components and content.
2. Determine the View location and necessary local sections.
3. Define data, state and dependency ownership.
4. Implement the View and its local stylesheet; integrate the route when needed.
5. Update affected metadata, navigation and localization.
6. Prepare necessary behavior, navigation and accessibility checks.
7. Verify applicable [Validation Criteria][validation-criteria] within established permissions.

Result: a View integrated without mixing independent architectural responsibilities.

### Create a Module

Prerequisite: module purpose, input and output contracts, task scope and authorization are defined.

1. Examine existing modules and shared entities.
2. Determine the owning location according to [Modules][modules].
3. Define dependencies, types and public contracts.
4. Implement operations independently of specific visual presentation.
5. Prepare necessary contract and error checks.
6. Verify applicable [Validation Criteria][validation-criteria] within established permissions.

Result: an independent module with a defined public interface.

### Prepare Deployment

Prerequisite: target host, base path, configuration, intended artifact identity and execution authorization are defined.

1. Examine hosting capabilities, route handling and public resource requirements.
2. Resolve production configuration and verify public data boundaries.
3. Prepare the production output through established commands when authorized.
4. Verify artifact composition, direct route handling, resource URLs and relevant security controls.
5. Record completed and outstanding checks and preserve the previous working artifact when required.
6. Publish only through a separately authorized operation.

Result: a deployment candidate with explicit verification status and hosting requirements.

## Validation Criteria

| Criterion                     | Condition                                                                                                |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| Principles                    | Applicable requirements in [Principles][principles] are satisfied.                                       |
| Compatibility                 | Applicable requirements in [Compatibility][compatibility] are satisfied.                                 |
| Project Architecture          | Applicable requirements in [Project Architecture][project-architecture] are satisfied.                   |
| Root Structure                | Applicable requirements in [Root Structure][root-structure] are satisfied.                               |
| Source Structure              | Applicable requirements in [Source Structure][source-structure] are satisfied.                           |
| App                           | Applicable requirements in [App][app] are satisfied.                                                     |
| Assets                        | Applicable requirements in [Assets][assets] are satisfied.                                               |
| Components                    | Applicable requirements in [Components][components] are satisfied.                                       |
| Content                       | Applicable requirements in [Content][content] are satisfied.                                             |
| Modules                       | Applicable requirements in [Modules][modules] are satisfied.                                             |
| Shared                        | Applicable requirements in [Shared][shared] are satisfied.                                               |
| Store                         | Applicable requirements in [Store][store] are satisfied.                                                 |
| Views                         | Applicable requirements in [Views][views] are satisfied.                                                 |
| Architectural Dependencies    | Applicable requirements in [Architectural Dependencies][architectural-dependencies] are satisfied.       |
| Routing                       | Applicable requirements in [Routing][routing] are satisfied.                                             |
| Execution Boundaries          | Applicable requirements in [Execution Boundaries][execution-boundaries] are satisfied.                   |
| Data and State Boundaries     | Applicable requirements in [Data and State Boundaries][data-and-state-boundaries] are satisfied.         |
| Metadata and Localization     | Applicable requirements in [Metadata and Localization][metadata-and-localization] are satisfied.         |
| Configuration and Environment | Applicable requirements in [Configuration and Environment][configuration-and-environment] are satisfied. |
| Commands and Scripts          | Applicable requirements in [Commands and Scripts][commands-and-scripts] are satisfied.                   |
| Build and Deployment          | Applicable requirements in [Build and Deployment][build-and-deployment] are satisfied.                   |
| Testing and Verification      | Applicable requirements in [Testing and Verification][testing-and-verification] are satisfied.           |
| Security and Performance      | Applicable requirements in [Security and Performance][security-and-performance] are satisfied.           |
| Implementation Stability      | Applicable requirements in [Implementation Stability][implementation-stability] are satisfied.           |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Verification execution MUST comply with established permissions.
- Unexecuted checks MUST NOT be reported as successful.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[project-architecture]: #project-architecture
[root-structure]: #root-structure
[source-structure]: #source-structure
[app]: #app
[assets]: #assets
[components]: #components
[content]: #content
[modules]: #modules
[shared]: #shared
[store]: #store
[views]: #views
[architectural-dependencies]: #architectural-dependencies
[routing]: #routing
[execution-boundaries]: #execution-boundaries
[data-and-state-boundaries]: #data-and-state-boundaries
[metadata-and-localization]: #metadata-and-localization
[configuration-and-environment]: #configuration-and-environment
[commands-and-scripts]: #commands-and-scripts
[build-and-deployment]: #build-and-deployment
[testing-and-verification]: #testing-and-verification
[security-and-performance]: #security-and-performance
[implementation-stability]: #implementation-stability
[procedures]: #procedures
[create-a-web-application]: #create-a-web-application
[create-or-modify-a-view]: #create-or-modify-a-view
[create-a-module]: #create-a-module
[prepare-deployment]: #prepare-deployment
[validation-criteria]: #validation-criteria
[resource-1]: ./templates/COMMANDS.tmp.md
[resource-2]: ./templates/SCRIPTS.tmp.md
[resource-3]: ./examples/architecture.exm.txt
[resource-4]: ./examples/index.exm.html
[resource-5]: ./examples/main.exm.tsx
[resource-6]: ./examples/app.exm.tsx
[resource-7]: ./examples/routes.exm.tsx
[resource-8]: ./examples/view.exm.tsx
[resource-9]: ./examples/view.exm.css
[resource-10]: ./examples/not-found.exm.tsx
[resource-11]: ./examples/vite.exm.ts
[resource-12]: ./examples/COMMANDS.exm.md
[resource-13]: ./examples/SCRIPTS.exm.md
[resource-14]: ./examples/static-deployment.exm.txt
[resource-15]: ./examples/not-found.exm.css
[react-start]: https://react.dev/learn/build-a-react-app-from-scratch
[react-root]: https://react.dev/reference/react-dom/client/createRoot
[react-hydrate]: https://react.dev/reference/react-dom/client/hydrateRoot
[vite-build]: https://vite.dev/guide/build
[vite-deploy]: https://vite.dev/guide/static-deploy
[vite-assets]: https://vite.dev/guide/assets
[vite-env]: https://vite.dev/guide/env-and-mode
