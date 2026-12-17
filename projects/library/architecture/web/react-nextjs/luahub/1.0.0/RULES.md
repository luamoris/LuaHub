---
version: "1.0.0"
language: en
---

# React + Next.js Web Architecture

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
- [Server Operations][server-operations]
- [Rendering and Caching][rendering-and-caching]
- [Metadata and Localization][metadata-and-localization]
- [Configuration and Environment][configuration-and-environment]
- [Commands and Scripts][commands-and-scripts]
- [Build and Deployment][build-and-deployment]
- [Testing and Verification][testing-and-verification]
- [Security and Performance][security-and-performance]
- [Implementation Stability][implementation-stability]
- [Procedures][procedures]
   - [Create a Web Application][create-a-web-application]
   - [Create or Modify a Route][create-or-modify-a-route]
   - [Prepare Deployment][prepare-deployment]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                   | Definition                                                                                               |
| ---------------------- | -------------------------------------------------------------------------------------------------------- |
| App Router             | The Next.js routing system based on the `app/` directory.                                                |
| Route Segment          | A filesystem-defined part of the routing hierarchy.                                                      |
| View                   | The primary visual implementation of a page or independent screen.                                       |
| Server Component       | A React component evaluated in a supported server rendering environment, including build-time rendering. |
| Client Component       | A component within the client module graph, capable of browser interactivity.                            |
| Server Function        | A server-side callable function exposed through the supported React and Next.js mechanism.               |
| Route Handler          | An HTTP endpoint implemented through the App Router file conventions.                                    |
| Static Export          | Deployment as generated static files without a Next.js request-time server.                              |
| Request-time Rendering | Rendering that requires a supported runtime for an incoming request.                                     |
| Shared Cache           | Cached data or output reusable across requests according to a defined scope.                             |
| Content                | Declarative application data.                                                                            |
| Module                 | An independent program entity implementing application or supporting logic.                              |

## Principles

| Principle                      | Requirement                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Separation of Responsibilities | Routing, visual implementation, application logic, data and resources MUST have defined boundaries.    |
| Framework Conventions          | Framework-owned files MUST follow their supported conventions.                                         |
| Server First                   | Client boundaries MUST be introduced only where browser execution or client capabilities are required. |
| Single Source of Truth         | Routes, content, shared contracts and configuration MUST have authoritative sources.                   |
| Minimal Structure              | Directories and abstractions MUST correspond to actual responsibilities.                               |
| Security by Boundary           | Private data and privileged operations MUST remain in authorized execution environments.               |
| Explicit Rendering             | Rendering and cache behavior MUST match data freshness and deployment requirements.                    |
| Reusability                    | Independent shared entities MUST be reused without unnecessary coupling.                               |
| Maintainability                | Changes MUST preserve established responsibility boundaries.                                           |
| Deployment Compatibility       | Every enabled capability MUST be supported by the selected deployment environment.                     |

## Compatibility

- New applications MUST use the App Router and a supported, maintained Next.js release with compatible React, Node.js and package manager versions.
- JavaScript and TypeScript MUST follow the same architectural responsibilities. Examples using TypeScript MUST be adapted to JavaScript when selected by the project.
- Framework conventions MUST be verified against the installed version, including route parameters, request APIs, cache configuration and special file exports.
- Pages Router projects MUST NOT be migrated without authorization. This architecture does not define a Pages Router baseline.
- Experimental features MUST NOT be enabled without an established need and compatibility assessment.
- Build tooling, routing, styling and state libraries MUST NOT duplicate sufficient native mechanisms without justification.

| Reference            | Documentation                                           |
| -------------------- | ------------------------------------------------------- |
| App Router           | [Next.js App Router][next-app]                          |
| Source Directory     | [Source Directory][next-src]                            |
| Routing              | [Layouts and Pages][next-routes]                        |
| Rendering            | [Server and Client Components][next-render]             |
| Data Security        | [Data Security][next-security]                          |
| Cache Components     | [Cache Components][next-cache]                          |
| Previous Cache Model | [Caching without Cache Components][next-previous-cache] |
| Static Export        | [Static Export][next-export]                            |
| Deployment           | [Deployment][next-deploy]                               |
| Environment          | [Environment Variables][next-env]                       |
| Metadata             | [Metadata][next-meta]                                   |
| Internationalization | [Internationalization][next-i18n]                       |
| Proxy                | [Proxy][next-proxy]                                     |
| Route Handlers       | [Route Handlers][next-handler]                          |

## Resources

| Resource | File                                    |
| -------- | --------------------------------------- |
| Template | [COMMANDS.tmp.md][resource-1]           |
| Template | [SCRIPTS.tmp.md][resource-2]            |
| Example  | [architecture.exm.txt][resource-3]      |
| Example  | [static-export.exm.txt][resource-4]     |
| Example  | [server-deployment.exm.txt][resource-5] |
| Example  | [route.exm.tsx][resource-6]             |
| Example  | [view.exm.tsx][resource-7]              |
| Example  | [view.exm.css][resource-8]              |
| Example  | [client-component.exm.tsx][resource-9]  |
| Example  | [layout.exm.tsx][resource-10]           |
| Example  | [route-handler.exm.ts][resource-11]     |
| Example  | [next-static.exm.mjs][resource-12]      |
| Example  | [next-standalone.exm.mjs][resource-13]  |
| Example  | [COMMANDS.exm.md][resource-14]          |
| Example  | [SCRIPTS.exm.md][resource-15]           |

Templates MUST be completed for actual project contracts. Examples MUST be adapted to the installed framework version and project paths. Example source files are illustrative excerpts, not a complete runnable application.

## Project Architecture

The project MUST organize authored files, dependencies and generated output according to the responsibilities below.

### Root Structure

```text
project/
├── public/
├── scripts/
├── src/
├── tests/
├── commands/
├── config/
├── package.json
├── next.config.mjs
└── ...
```

| Entry                 | Required    | Responsibility                                                                    |
| --------------------- | ----------- | --------------------------------------------------------------------------------- |
| `src/`                | Yes         | Application source and internal resources.                                        |
| `tests/`              | Yes         | Authored tests and test resources.                                                |
| `public/`             | No          | Files intentionally accessible without source imports.                            |
| `scripts/`            | No          | Internal automation.                                                              |
| `commands/`           | No          | Additional public developer entry points.                                         |
| `config/`             | No          | Shared development and deployment configuration not required at another location. |
| `package.json`        | Yes         | Dependency and public package command contract.                                   |
| Lockfile              | Yes         | Resolved dependency versions of the selected package manager.                     |
| Next.js configuration | When needed | Framework configuration in a supported root-level file.                           |

- Optional directories MUST be created only when their corresponding contents exist.
- Framework-required configuration, environment files and lockfiles MUST remain at their required locations.
- One package manager and its corresponding lockfile MUST be authoritative for each package boundary.
- Generated output and dependencies MUST remain separate from authored sources.
- Technical environment constraints and approved user requirements MUST take precedence over the baseline.
- Root-level `app/` MUST NOT coexist with `src/app/` as an alternative active router.
- Additional command wrappers MUST NOT duplicate sufficient package scripts.

### Source Structure

Baseline organization of `src/`:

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
├── server/
├── shared/
│   ├── config/
│   ├── constants/
│   ├── hooks/
│   ├── lib/
│   └── types/
├── store/
└── views/
```

| Directory     | Responsibility                                                   |
| ------------- | ---------------------------------------------------------------- |
| `app/`        | Application initialization, root composition and infrastructure. |
| `assets/`     | Internal static resources and stylesheets.                       |
| `components/` | Independent interface components.                                |
| `content/`    | Declarative application content.                                 |
| `modules/`    | Application modules.                                             |
| `server/`     | Server-only application operations and protected data access.    |
| `shared/`     | Shared program entities.                                         |
| `store/`      | Shared state and its management mechanisms.                      |
| `views/`      | Implementations of pages and independent screens.                |

- Directories MUST be used according to their responsibilities.
- Each directory and its subdivisions MUST be created when corresponding entities exist.
- Additional architectural areas MUST have defined responsibilities.
- Directory nesting MUST correspond to the actual semantic organization of the project.
- Structure MUST account for user requirements, application size and environment characteristics.
- Identical internal structures MUST NOT be imposed on all projects regardless of their purposes.
- Additional nesting levels MUST NOT be introduced solely for formal architectural compliance.

### App

The `src/app/` directory MUST own the App Router hierarchy, root composition and framework integration.

- Routes MUST delegate independent visual implementations to [Views][views].
- Root layouts MUST compose the document shell, global styles and required providers.
- Framework-specific filenames, exports and segment configuration MUST follow [Routing][routing].
- Route adapters MUST own parameter resolution, metadata, rendering policy and navigation outcomes where applicable.
- Global provider composition MUST remain server-compatible by using client boundaries where necessary.
- Independent application logic and complete page implementations MUST NOT accumulate in route adapters.
- A route group or private folder MUST NOT substitute for an authorization boundary.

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


- Global CSS MUST use one authoritative entry stylesheet, such as `assets/styles/_style.css`, imported by the root layout.
- Local CSS MUST be scoped by established class naming, regardless of stylesheet import location.
- Global style imports MUST NOT be treated as isolated component styles.

### Components

The `components/` directory MUST contain independent visual components.

A primary component directory MUST contain its named implementation and, for an independent styled visual component, its `ComponentStyle.css` stylesheet. Internal subcomponents MUST use separate named files when independently meaningful. Local types MUST stay with their owner; independent shared component types MUST use a local type file.

- Each primary component MUST have its own directory according to the component organization defined in this section.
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
- Request-specific state MUST NOT be stored in a mutable process-wide singleton.
- Browser providers MUST use client boundaries; server data MUST remain with its server owner unless transfer is necessary.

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
- All import relationships MUST also comply with [Execution Boundaries][execution-boundaries].
- Intermediate export files MUST NOT be introduced solely to formally establish architectural boundaries.
- Mandatory import permission matrices MUST NOT be introduced without a corresponding need.

## Routing

| Convention     | Responsibility                                                    |
| -------------- | ----------------------------------------------------------------- |
| `page`         | Public page entry for a route segment.                            |
| `layout`       | Shared layout for a route subtree.                                |
| `template`     | Layout-like wrapper with framework-defined remount behavior.      |
| `loading`      | Segment loading fallback.                                         |
| `error`        | Segment error boundary; client component.                         |
| `global-error` | Root-level error fallback including document shell when required. |
| `not-found`    | Not-found presentation.                                           |
| `route`        | HTTP endpoint.                                                    |
| `default`      | Fallback for applicable parallel route slots.                     |
| `[param]`      | Dynamic segment.                                                  |
| `[...param]`   | Catch-all segment.                                                |
| `[[...param]]` | Optional catch-all segment.                                       |
| `(group)`      | Organizational route group without a URL segment.                 |
| `_folder`      | Private folder excluded from routing.                             |
| `@slot`        | Parallel route slot.                                              |

- Special files MUST use extensions and exports supported by the installed version. File names in this table omit extensions.
- A root layout MUST provide required `html` and `body` elements. Multiple root layouts MUST be used only when distinct shells are required.
- Page and layout default exports MUST satisfy framework contracts; application naming rules MUST NOT replace framework names.
- Route parameters and query parameters MUST be resolved according to their version-specific asynchronous or synchronous contracts and validated before use.
- URL structure MUST remain independent of internal component organization. Route groups MUST NOT introduce conflicting public paths.
- A page and a route handler MUST NOT occupy the same route segment.
- Missing resources MUST use the supported not-found mechanism and appropriate response behavior.
- Redirects MUST use trusted destinations and appropriate framework mechanisms.
- Internal links and navigation MUST use supported Next.js mechanisms when their behavior is required; external links MUST retain native semantics.
- Parallel and intercepted routes MUST have defined direct-load, refresh, back-navigation and fallback behavior when used.
- Route-local fallbacks MUST cover actual loading and failure states without duplicating unrelated page implementations.
- Layouts MUST NOT be treated as per-request authorization checks or reliable sources of changing query parameters.
- Framework route filenames MUST NOT be renamed to conform to ordinary application component naming.

## Execution Boundaries

- Server-rendered page and layout entry points MUST remain Server Components unless their actual requirements establish a client boundary.
- `"use client"` MUST appear in client entry modules requiring a boundary before imports. It MUST NOT be added indiscriminately to route trees.
- Client module dependencies MUST be safe for browser delivery; server-only imports MUST be excluded from that graph.
- Server-only modules containing private data access, secrets or privileged operations MUST use an appropriate enforceable import boundary such as `server-only`.
- Server Components MUST compose interactive Client Components through supported serializable data and component slots.
- Client Components MUST NOT directly import server-only implementation modules. Server Functions and composition through server-rendered children MUST use supported mechanisms.
- Browser globals and browser storage MUST be accessed only in valid client execution phases; client components can also participate in server prerendering.
- Initial hydration MUST preserve compatible output, including locale, time-dependent values and user preferences.
- Request-specific state MUST remain isolated between requests and users.
- Rendering boundaries MUST NOT be treated as authorization boundaries.
- Shared modules MUST declare their execution constraints when they are not environment-neutral.

## Server Operations

The optional `src/server/` area MUST own Next.js server-specific operations when these responsibilities exist.

| Possible area | Responsibility                                           |
| ------------- | -------------------------------------------------------- |
| `data/`       | Authorized data access and external service integration. |
| `auth/`       | Authentication, session and authorization contracts.     |
| `actions/`    | Server Functions exposed to supported callers.           |
| `services/`   | Independent server-side application operations.          |

- Categories MUST be created only for existing responsibilities. Server-only implementation within a feature module MUST preserve the same execution boundary.
- Route Handlers MUST remain thin HTTP adapters delegating independent operations to their owners.
- Server Functions MUST validate incoming arguments and enforce authorization for every protected operation, including direct requests.
- `"use server"` MUST be used only according to Server Function semantics, not as a general server-only module marker.
- Server-rendered code MUST access its data source directly through authorized operations when a self-directed HTTP request adds no functional value.
- Request bodies, headers, cookies, route parameters and remote responses MUST be treated as untrusted input.
- HTTP endpoints MUST define method, input, status, response, error and authorization contracts.
- Mutations MUST define duplicate-submission, consistency and invalidation behavior when applicable.
- Webhook endpoints MUST verify their origin or signature according to the external contract before processing.
- Privileged operations MUST NOT rely on hidden UI, route groups, layout checks or proxy checks alone.

## Rendering and Caching

| Mode                   | Responsibility                                                       |
| ---------------------- | -------------------------------------------------------------------- |
| Static prerendering    | Produce reusable route output before requests where supported.       |
| Request-time rendering | Resolve request-dependent output at runtime.                         |
| Client rendering       | Resolve browser-dependent interaction or data where needed.          |
| Streaming              | Deliver independently available portions of supported server output. |

- Rendering policy MUST follow freshness, privacy, SEO and deployment requirements for each route or independent data area.
- Static generation MUST NOT depend on unavailable request context.
- Dynamic paths for static exports MUST enumerate their supported parameters during the build.
- Each persistent cache MUST define scope, keys, freshness, invalidation and behavior on errors.
- Request memoization, persistent data caching, rendered output caching and client navigation caching MUST be distinguished.
- Cache behavior MUST account for the selected Next.js version and whether Cache Components are enabled.
- With Cache Components, `use cache`, cache lifetime, tagging and Suspense boundaries MUST follow the enabled model; incompatible legacy segment options MUST NOT be combined with it.
- Without Cache Components, explicit fetch and segment cache options MUST follow the supported previous model.
- Cache configuration MUST NOT assume that every `fetch` is persistently cached by default.
- Private or personalized output MUST NOT be reused across unauthorized users. Shared caches and CDN rules MUST account for authentication and request variation.
- Mutations MUST invalidate affected cached data or route output according to the selected cache model.
- Streaming boundaries MUST correspond to actual independent loading responsibilities.
- A rendering or cache mechanism MUST NOT be introduced solely because it is available.

## Metadata and Localization

- Public pages MUST have appropriate titles, descriptions and indexing policy when search visibility is required.
- Next.js metadata exports, metadata file conventions and dynamic metadata generation MUST remain in supported server route files.
- Site origin, canonical URLs, language alternatives, sitemap and robots policy MUST have authoritative sources.
- Canonical URLs and language alternatives MUST correspond to actual deployed routes.
- Social preview resources MUST correspond to actual public assets.
- Localized routes MUST use defined locale identifiers and validate unsupported locales.
- Locale-specific root layouts MUST set the document language and direction as required.
- Translation files and content relationships MUST comply with [Content][content].
- Static exports MUST generate every required locale and dynamic route combination.
- Locale selection, redirects and fallbacks MUST account for deployment capabilities.
- Metadata and translated content MUST NOT expose private data or invent unsupported URLs.
- Robots directives MUST NOT be used as access control.

## Configuration and Environment

- The root Next.js configuration MUST define only required framework settings in a supported format.
- `package.json` and the lockfile MUST define reproducible dependency installation.
- TypeScript or JavaScript path aliases MUST be resolved consistently by the framework and test tooling.
- Framework-generated files and caches MUST NOT be manually maintained as authored configuration.
- Environment variable names, purpose, required status, public exposure and build-time or runtime evaluation MUST be documented when used.
- Secrets MUST reside in protected server environments or secret stores and MUST NOT be committed or included in client bundles.
- `NEXT_PUBLIC_` values and values exposed through framework configuration MUST be treated as public; inlined values MUST be set for the intended build.
- Local environment files MUST remain at the framework-required root, even when sources reside in `src/`.
- An environment example file MUST contain only non-secret examples or placeholders when required.
- Development and production environments MUST have separate credentials and endpoints when isolation is required.
- Unsupported configuration flags MUST NOT be copied from other framework versions.
- `proxy` or legacy `middleware` files MUST use the installed version's convention and location, beside `src/app/` when `src/` is used. They MUST remain optional and MUST NOT become the sole authorization mechanism.

## Commands and Scripts

- `package.json` scripts MUST provide the primary public command interface for routine Node.js operations.
- Public command names MUST be consistent with their purpose: `dev` for development, `build` for production output, `start` for a supported production server, `test` for tests and `clean` for cleanup when implemented.
- Additional `commands/` entry points MUST be used only when package scripts are insufficient, such as cross-tool orchestration.
- `COMMANDS.md` MUST document public command contracts when project-specific command behavior requires documentation; it MUST reside in `commands/` when that area exists, otherwise at the project root.
- Internal automation MUST reside in `scripts/` and MUST be documented in `scripts/SCRIPTS.md` when independent tools exist.
- Commands MUST delegate shared implementation to one authoritative script or tool.
- Documentation MUST define purpose, invocation, prerequisites, parameters, outputs, side effects, version effects and failures as applicable.
- Scripts MUST resolve paths predictably, propagate failures and avoid undocumented destructive operations.
- Build commands MUST NOT implicitly publish, install, migrate production data or increment versions unless the approved command contract explicitly requires it.
- Test and analysis execution MUST comply with established permissions.

## Build and Deployment

| Area            | Responsibility                                                |
| --------------- | ------------------------------------------------------------- |
| `.next/`        | Default framework build and development artifacts.            |
| `out/`          | Default static export output when configured.                 |
| `node_modules/` | Installed dependencies.                                       |
| `build/`        | Additional project-generated artifacts, if needed.            |
| `release/`      | Prepared distribution artifacts, if the project retains them. |

- Framework output locations MUST follow supported configuration; the architecture MUST NOT force native outputs into an incompatible generic directory.
- Generated caches, bundles, test results and temporary files MUST remain separate from authored files.
- Development and production operations MUST NOT overwrite incompatible artifacts during concurrent execution.
- Clean operations MUST target defined generated areas and preserve authored resources, secrets and active operations.
- Production artifacts MUST be prepared from the declared dependencies and configuration.
- Deployment MUST use one explicitly selected mode according to project requirements.

| Mode             | Deployment contract                                                       |
| ---------------- | ------------------------------------------------------------------------- |
| Static Export    | Generated static files hosted without a Next.js request-time server.      |
| Node.js Server   | Production build executed through the supported Next.js server.           |
| Standalone       | Traced server output plus required static files and runtime dependencies. |
| Managed Platform | Provider-supported build and runtime capabilities.                        |

- Static export MUST use the supported export configuration and MUST NOT require request-time Server Functions, Proxy, ISR or other unsupported runtime features.
- Static export image handling, redirects, headers, trailing slashes and route lookup MUST be compatible with the target static host.
- Server deployment MUST define environment variables, runtime compatibility, startup and shutdown, health behavior and access boundaries.
- Standalone output MUST include or separately serve required `public/` and framework static assets according to the deployment contract.
- Reverse proxies and CDNs MUST preserve necessary request information, streaming and cache isolation.
- Multiple runtime instances MUST coordinate applicable cache invalidation, deployment identity and shared state when required.
- A release MUST contain only the intended distribution artifacts; private source, credentials and diagnostic material MUST NOT be exposed by deployment.
- Deployment and publication MUST remain explicit operations. Successful compilation MUST NOT be presented as proof of successful deployment.

## Testing and Verification

```text
tests/
├── unit/
├── integration/
├── e2e/
├── accessibility/
├── deployment/
└── fixtures/
```

- Test categories MUST correspond to actual verification responsibilities and MUST NOT be created empty.
- Unit tests MUST verify independent program contracts. Integration tests MUST verify route, data and application boundaries where applicable.
- End-to-end tests MUST verify actual navigation, direct route loading, hydration, interactive behavior and relevant failure states.
- Server-rendered behavior MUST be verified through tooling supporting the actual rendering environment.
- Protected operations MUST receive authorization and input validation checks independent of their visual interfaces.
- Cache-sensitive changes MUST receive freshness, invalidation and cross-user isolation checks where applicable.
- Localized routes MUST receive locale, fallback and link verification where applicable.
- Static exports MUST be verified against a representative static host; runtime deployments MUST be verified against the selected server environment.
- Test outputs MUST reside in defined generated areas, not among authored tests.
- Tests MUST NOT use real production credentials or modify production data without explicit authorization.
- Tests, builds and analysis tools MUST NOT be executed without established permission.
- Unexecuted checks MUST NOT be reported as successful.

## Security and Performance

- Private resources MUST NOT be placed in `public/` or serialized client properties.
- Data transferred to clients MUST be limited to fields required by the receiving contract.
- Server-side URL retrieval and file lookup MUST validate destinations and paths against the intended access boundary.
- Remote images, embedded content and third-party scripts MUST have defined trust and loading requirements.
- Authentication cookies, cross-origin requests and mutation endpoints MUST have appropriate security controls for their actual threat model.
- Client-side validation MUST NOT replace server validation and authorization.
- Server and client dependencies MUST be minimized according to actual requirements.
- Image, font and script loading MUST use supported mechanisms appropriate to the deployment mode.
- Independent data operations MUST avoid unnecessary sequential waiting and duplicated requests when correctness permits.
- Client bundle size, loading behavior and caching MUST be evaluated against actual performance requirements.
- Accessible semantics, keyboard behavior, focus and visual contrast MUST be preserved across route transitions and loading states.
- Security checks MUST NOT be removed for performance. Performance improvements MUST NOT be claimed without supporting measurements.

## Implementation Stability

- Changes MUST remain within the approved scope and preserve unaffected behavior.
- Architectural relocations MUST update imports, aliases, routes, configuration, tests and affected documentation.
- Public URLs, content identities and external API contracts MUST remain stable unless their changes are approved.
- Changes to rendering, caching or deployment MUST account for all affected environments and data boundaries.
- Framework upgrades MUST be explicit and MUST account for changed conventions and dependency compatibility.
- Generated framework files MUST NOT be edited to implement permanent changes.
- Existing project architecture MUST NOT be migrated solely to satisfy this standard without authorization.

## Procedures

The following operations MUST remain within established task scope and execution permissions.

### Create a Web Application

Prerequisite: product requirements, target environments, supported dependencies, deployment mode and implementation authorization are defined.

1. Select the framework version, language and package manager according to [Compatibility][compatibility].
2. Establish the applicable [Root Structure][root-structure] and [Source Structure][source-structure].
3. Define routes, root composition and independent views.
4. Determine execution boundaries, data ownership, rendering and cache policies.
5. Establish configuration, commands and deployment contracts.
6. Prepare the required verification resources.
7. Verify applicable [Validation Criteria][validation-criteria] within established permissions.

Result: an organized application with explicit route, environment and deployment responsibilities.

### Create or Modify a Route

Prerequisite: the route purpose, public URL, input contracts, rendering requirements and authorization are defined.

1. Examine existing routes, views, modules and content.
2. Determine the route adapter and corresponding View location.
3. Define validated parameters, data ownership and server or client boundaries.
4. Implement the necessary route, visual composition, metadata and applicable fallbacks.
5. Update cache, localization and deployment contracts where affected.
6. Prepare necessary navigation, rendering, security and behavior checks.
7. Verify applicable [Validation Criteria][validation-criteria] within established permissions.

Result: a route integrated with the application without mixing independent architectural responsibilities.

### Prepare Deployment

Prerequisite: the target environment, deployment mode, intended version, configuration and execution authorization are defined.

1. Examine deployment capabilities and affected application features.
2. Resolve required public and private configuration for the target environment.
3. Prepare the production artifacts through the established command contract when authorized.
4. Verify artifact composition, deployment compatibility and necessary security boundaries.
5. Prepare required verification and release documentation.
6. Publish only through a separately authorized operation.

Result: a verified deployment candidate or an explicit record of checks that remain unexecuted.

## Validation Criteria

| Criterion                     | Condition                                                                                                |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| Compatibility                 | Applicable requirements in [Compatibility][compatibility] are satisfied.                                 |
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
| Server Operations             | Applicable requirements in [Server Operations][server-operations] are satisfied.                         |
| Rendering and Caching         | Applicable requirements in [Rendering and Caching][rendering-and-caching] are satisfied.                 |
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
[server-operations]: #server-operations
[rendering-and-caching]: #rendering-and-caching
[metadata-and-localization]: #metadata-and-localization
[configuration-and-environment]: #configuration-and-environment
[commands-and-scripts]: #commands-and-scripts
[build-and-deployment]: #build-and-deployment
[testing-and-verification]: #testing-and-verification
[security-and-performance]: #security-and-performance
[implementation-stability]: #implementation-stability
[procedures]: #procedures
[create-a-web-application]: #create-a-web-application
[create-or-modify-a-route]: #create-or-modify-a-route
[prepare-deployment]: #prepare-deployment
[validation-criteria]: #validation-criteria
[resource-1]: ./templates/COMMANDS.tmp.md
[resource-2]: ./templates/SCRIPTS.tmp.md
[resource-3]: ./examples/architecture.exm.txt
[resource-4]: ./examples/static-export.exm.txt
[resource-5]: ./examples/server-deployment.exm.txt
[resource-6]: ./examples/route.exm.tsx
[resource-7]: ./examples/view.exm.tsx
[resource-8]: ./examples/view.exm.css
[resource-9]: ./examples/client-component.exm.tsx
[resource-10]: ./examples/layout.exm.tsx
[resource-11]: ./examples/route-handler.exm.ts
[resource-12]: ./examples/next-static.exm.mjs
[resource-13]: ./examples/next-standalone.exm.mjs
[resource-14]: ./examples/COMMANDS.exm.md
[resource-15]: ./examples/SCRIPTS.exm.md
[next-app]: https://nextjs.org/docs/app
[next-src]: https://nextjs.org/docs/app/api-reference/file-conventions/src-folder
[next-routes]: https://nextjs.org/docs/app/getting-started/layouts-and-pages
[next-render]: https://nextjs.org/docs/app/getting-started/server-and-client-components
[next-security]: https://nextjs.org/docs/app/guides/data-security
[next-cache]: https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents
[next-previous-cache]: https://nextjs.org/docs/app/guides/caching-without-cache-components
[next-export]: https://nextjs.org/docs/app/guides/static-exports
[next-deploy]: https://nextjs.org/docs/app/getting-started/deploying
[next-env]: https://nextjs.org/docs/app/guides/environment-variables
[next-meta]: https://nextjs.org/docs/app/getting-started/metadata-and-og-images
[next-i18n]: https://nextjs.org/docs/app/guides/internationalization
[next-proxy]: https://nextjs.org/docs/app/api-reference/file-conventions/proxy
[next-handler]: https://nextjs.org/docs/app/getting-started/route-handlers
