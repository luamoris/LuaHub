---
version: "1.0.0"
language: en
---

# Node.js Express — Server Architecture

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
   - [Authoritative References][authoritative-references]
   - [Applicability and Scale][applicability-and-scale]
- [Resources][resources]
- [Project Structure][project-structure]
   - [Canonical Directory Model][canonical-directory-model]
   - [Layer Responsibilities][layer-responsibilities]
   - [Category Expansion][category-expansion]
- [Source Naming and Dependencies][source-naming-and-dependencies]
   - [Naming][naming]
   - [Dependency Direction][dependency-direction]
- [Application and Lifecycle][application-and-lifecycle]
   - [Main Entry][main-entry]
   - [Application Assembly][application-assembly]
   - [Startup, Readiness and Shutdown][startup-readiness-and-shutdown]
- [Routes][routes]
   - [Route Registration][route-registration]
   - [HTTP Contracts][http-contracts]
- [Controllers][controllers]
- [Services][services]
   - [Application Operations][application-operations]
   - [Cross-Domain Operations][cross-domain-operations]
- [Models and Repositories][models-and-repositories]
   - [Models][models]
   - [Repositories][repositories]
- [Database][database]
   - [Location and Initialization][location-and-initialization]
   - [Migrations and Seeds][migrations-and-seeds]
   - [Queries and Transactions][queries-and-transactions]
   - [Transaction Boundaries][transaction-boundaries]
- [Middleware][middleware]
   - [Placement and Scope][placement-and-scope]
   - [Middleware Order][middleware-order]
- [Validation and API Contracts][validation-and-api-contracts]
   - [Input Validation][input-validation]
   - [Response Contracts][response-contracts]
- [Errors][errors]
   - [Error Ownership][error-ownership]
   - [Error Handling][error-handling]
- [Authentication and Authorization][authentication-and-authorization]
- [HTTP Security and Network Boundary][http-security-and-network-boundary]
- [Shared][shared]
   - [Shared Categories][shared-categories]
   - [Configuration][configuration]
- [Integrations and Background Work][integrations-and-background-work]
   - [External Integrations][external-integrations]
   - [Jobs][jobs]
- [Resources and Public Data][resources-and-public-data]
- [Testing][testing]
   - [Test Locations][test-locations]
   - [Layer Verification][layer-verification]
   - [Application Isolation][application-isolation]
- [Commands][commands]
- [Scripts][scripts]
- [Build and Generated Outputs][build-and-generated-outputs]
   - [Output Organization][output-organization]
   - [Clean and Reproducible Build][clean-and-reproducible-build]
- [Deployment and Observability][deployment-and-observability]
- [Implementation Stability][implementation-stability]
- [Procedures][procedures]
   - [Create a Server Project][create-a-server-project]
   - [Add an Endpoint or Feature][add-an-endpoint-or-feature]
   - [Add a Cross-Domain Operation][add-a-cross-domain-operation]
   - [Add Database Support][add-database-support]
   - [Extend a Growing Layer][extend-a-growing-layer]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                | Definition                                                                                                        |
| ------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Application         | Configured Express instance and its owned application dependencies.                                               |
| Server              | Network listener and associated Node.js HTTP or HTTPS resources accepting requests.                               |
| Entry Point         | Executable module responsible for starting and stopping the application.                                          |
| Application Factory | Function constructing and configuring an Express application without implicitly listening.                        |
| Layer               | Group of source artifacts sharing a technical responsibility.                                                     |
| Route               | Mapping of an HTTP method and path to applicable middleware and handlers.                                         |
| `Router`              | Express routing collection mounted at an application or router boundary.                                          |
| Middleware          | Function participating in the Express request and response chain.                                                 |
| Controller          | HTTP-facing handler translating validated request input to an application operation and its result to a response. |
| Service             | Owner of an application operation, business rule or coordinated workflow.                                         |
| `Model`               | Representation of persistent or domain data, including an ORM model when applicable.                              |
| Repository          | Optional data-access boundary with an identifiable query and persistence responsibility.                          |
| Schema              | Contract describing the structure and validation of data or requests.                                             |
| Migration           | Ordered change to an existing database or persistent data contract.                                               |
| Seed                | Required initial or synthetic fixture data, according to its declared purpose.                                    |
| Integration         | Boundary responsible for communication with an external system.                                                   |
| Job                 | Independently triggered background, scheduled or queued operation.                                                |
| `Request` Context     | Validated identity, correlation and other request-scoped information.                                             |
| Composition Root    | Location wiring the application and its required dependencies together.                                           |
| Readiness           | Condition indicating an application instance can accept its intended workload.                                    |
| Liveness            | Condition indicating that a process is alive according to its deployment contract.                                |
| Command             | Public developer-facing operation for a project.                                                                  |
| Script              | Executable implementation of a project operation or supporting task.                                              |
| Build Artifact      | Generated output consumed by execution, testing or distribution.                                                  |

## Principles

| Principle            | Requirement                                                                                                                      |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Layered Organization | Source MUST be grouped by technical responsibility before introducing domain subdivisions within each layer.                     |
| Explicit Ownership   | Each route, operation, business rule and persistent fact MUST have an identifiable owner.                                        |
| Native Conventions   | Express and Node.js official behavior MUST govern framework and runtime interfaces.                                              |
| Separation           | HTTP transport, application decisions, persistence and system mechanisms MUST retain distinct responsibilities.                  |
| KISS                 | Additional layers, abstractions, folders and infrastructure MUST have an actual requirement.                                     |
| Dependency Direction | Lower-level operations MUST NOT depend on their HTTP callers.                                                                    |
| Central Composition  | Application assembly and runtime lifecycle MUST have identifiable owners.                                                        |
| Explicit Contracts   | Input, output, authorization and persistent effects MUST be defined at their relevant boundaries.                                |
| Integrity            | Work involving multiple data changes MUST preserve the required consistency contract.                                            |
| Security             | Access and resource use MUST remain within the authorized boundary.                                                              |
| Testability          | Application construction MUST support isolated verification without unintended startup effects.                                  |
| Evolution            | Growth MUST preserve the selected architecture and existing supported interfaces unless an authorized change requires otherwise. |

## Compatibility

### Authoritative References

| Reference                                             | Responsibility                                   |
| ----------------------------------------------------- | ------------------------------------------------ |
| [Express 5 Routing][express-routing]                  | `Router` composition, paths and route handlers.    |
| [Express 5 Middleware][express-middleware]            | Middleware ordering and request lifecycle.       |
| [Express 5 Error Handling][express-errors]            | Synchronous and asynchronous error propagation.  |
| [Express 5 Migration Guide][express-migration]        | Incompatibilities with earlier Express versions. |
| [Express API][express-api]                            | Framework API contracts and settings.            |
| [Express Security Practices][express-security]        | Production-facing Express security requirements. |
| [Express Behind Proxies][express-proxies]             | Proxy trust and forwarded request information.   |
| [Health Checks and Graceful Shutdown][express-health] | Service lifecycle integration.                   |

- This architecture MUST apply to Node.js server applications using Express, whether authored in JavaScript or TypeScript.
- The Node.js, applicable language, security, testing and documentation standards MUST govern their respective responsibilities.
- SQL and selected database standards MUST apply where relational persistence is used.
- Express 5 documentation MUST be used as the reference for new unconstrained implementations; actual project versions MUST be explicitly supported.
- Existing Express versions MUST follow their own documented routing, middleware, error and lifecycle behavior until an authorized migration occurs.
- Official Express, Node.js, ORM, migration tool and package manager requirements MUST take precedence over conflicting layout or execution preferences.
- This architecture MUST NOT prescribe a single database, ORM, schema validation library, test framework, deployment provider or package manager.
- Express-specific APIs MUST NOT be presented as generic requirements for every Node.js server framework.
- Existing project architecture MUST NOT be reorganized into another architecture without an authorized change.
- Project systems MUST govern persistent task, registry, release, documentation and evidence formats; this architecture MUST NOT create competing formats.

### Applicability and Scale

- This architecture MUST use classical technical layers as its baseline rather than require a feature-first `modules` directory.
- Domain categories MUST be introduced inside technical layers when their contents justify grouping.
- A simple Express application MUST NOT acquire empty controllers, service classes, repositories, schemas or background infrastructure merely to match a reference tree.
- The actual responsibilities MUST remain identifiable even when a small operation does not require a separate file for each layer.
- A large application MUST partition growing layers into meaningful domain or responsibility categories without introducing duplicate parallel implementations.
- Migration to feature-first organization, microservices or another architecture MUST be treated as an explicit architectural decision rather than a silent directory convention change.

## Resources

| Resource | File                                                                                                              |
| -------- | ----------------------------------------------------------------------------------------------------------------- |
| Example  | [build-layout.exm.md][examples-build-layout-exm-md]                                                               |
| Example  | [commands.exm.md][examples-commands-exm-md]                                                                       |
| Example  | [cross-domain.exm.md][examples-cross-domain-exm-md]                                                               |
| Example  | [database-layout.exm.md][examples-database-layout-exm-md]                                                         |
| Example  | [middleware-order.exm.md][examples-middleware-order-exm-md]                                                       |
| Example  | [scripts.exm.md][examples-scripts-exm-md]                                                                         |
| Example  | [server/README.exm.md][examples-server-readme-exm-md]                                                             |
| Example  | [server/commands/COMMANDS.exm.md][examples-server-commands-commands-exm-md]                                       |
| Example  | [server/package.exm.json][examples-server-package-exm-json]                                                       |
| Example  | [server/scripts/SCRIPTS.exm.md][examples-server-scripts-scripts-exm-md]                                           |
| Example  | [server/src/App.exm.mjs][examples-server-src-app-exm-mjs]                                                         |
| Example  | [server/src/controllers/ProductsController.exm.mjs][examples-server-src-controllers-productscontroller-exm-mjs]   |
| Example  | [server/src/main.exm.mjs][examples-server-src-main-exm-mjs]                                                       |
| Example  | [server/src/middleware/ErrorHandler.exm.mjs][examples-server-src-middleware-errorhandler-exm-mjs]                 |
| Example  | [server/src/middleware/ValidateUserId.exm.mjs][examples-server-src-middleware-validateuserid-exm-mjs]             |
| Example  | [server/src/repositories/ProductsRepository.exm.mjs][examples-server-src-repositories-productsrepository-exm-mjs] |
| Example  | [server/src/routes/UsersRoutes.exm.mjs][examples-server-src-routes-usersroutes-exm-mjs]                           |
| Example  | [server/src/services/ProductsService.exm.mjs][examples-server-src-services-productsservice-exm-mjs]               |
| Example  | [server/src/shared/configs/ServerConfig.exm.mjs][examples-server-src-shared-configs-serverconfig-exm-mjs]         |
| Example  | [server/tests/integration/Products.test.exm.mjs][examples-server-tests-integration-products-test-exm-mjs]         |
| Example  | [structure.exm.md][examples-structure-exm-md]                                                                     |
| Template | [commands.tmp.md][templates-commands-tmp-md]                                                                      |
| Template | [database.tmp.md][templates-database-tmp-md]                                                                      |
| Template | [feature.tmp.md][templates-feature-tmp-md]                                                                        |
| Template | [lifecycle.tmp.md][templates-lifecycle-tmp-md]                                                                    |
| Template | [scripts.tmp.md][templates-scripts-tmp-md]                                                                        |
| Template | [structure.tmp.md][templates-structure-tmp-md]                                                                    |

- Resources demonstrate the classical layered architecture and its optional extensions.
- JavaScript examples use ESM and Express 5. TypeScript implementations MUST follow their corresponding compiler and runtime contract.
- The connected example uses an in-memory synthetic data source solely to demonstrate layer boundaries. It is not a production database or authentication implementation.
- Resource filenames contain the required example or template suffix. The layout example identifies their corresponding project paths.
- Dependency installation, test execution, listening on network interfaces and real database operations MUST remain within applicable authorization.
- Templates MUST be adapted to actual project needs; unused categories MUST be omitted.
- Resource examples MUST NOT create permanent parallel records where authoritative project systems already maintain the same information.
- No example or template constitutes permission to deploy, modify a database or publish software.

## Project Structure

### Canonical Directory Model

The following tree illustrates supported locations. Entries marked optional exist only when their responsibility is required. TypeScript names illustrate source conventions; JavaScript files use the corresponding extension.

```text
project/
├── src/
│   ├── main.ts
│   ├── App.ts
│   ├── controllers/
│   ├── middleware/
│   ├── models/                  # optional
│   ├── routes/
│   ├── services/                # as needed
│   ├── repositories/            # optional
│   ├── schemas/                 # optional
│   ├── database/                # optional
│   │   ├── InitDb.ts
│   │   ├── Database.ts
│   │   ├── migrations/
│   │   ├── seeds/
│   │   └── queries/
│   ├── integrations/            # optional
│   ├── jobs/                    # optional
│   └── shared/                  # as needed
│       ├── utils/
│       ├── types/
│       ├── configs/
│       ├── constants/
│       ├── libs/
│       └── errors/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── commands/
│   └── COMMANDS.md
├── scripts/
│   └── SCRIPTS.md
├── build/                       # generated as needed
│   ├── dist/
│   ├── test/
│   ├── reports/
│   └── temp/
├── resources/                   # optional
├── public/                      # optional
├── package.json
├── package-lock.json            # npm projects
├── tsconfig.json                # TypeScript projects
├── .env.example                 # when environment input exists
├── .gitignore
└── README.md
```

- Authored application source MUST reside in `src` unless an official tool contract requires another location.
- The executable entry point MUST be identifiable as `main` or an explicitly established equivalent.
- The application composition MUST be independently constructable; `App.ts` or `App.js` is the ordinary assembly file.
- Tests MUST reside in `tests`, organized by actual verification responsibilities.
- Commands and scripts MUST have separate ownership and documentation following [Commands][commands] and [Scripts][scripts].
- The package manifest and selected package manager's lockfile MUST reside at their required package root.
- A TypeScript compiler configuration MUST exist where the selected TypeScript workflow requires it.
- Optional directories MUST be created only when they have real content.
- Additional directories and categories MUST have a clear responsibility and comply with the requested project architecture.
- Generated output MUST NOT be stored alongside authored source unless a tool requires a controlled generated location.
- Public assets, runtime data, dependency packages, caches and temporary artifacts MUST NOT be confused with source.
- A project MUST NOT require `resources` or `public` solely because it is an HTTP server.
- Project metadata and documentation MUST be placed according to applicable LuaHub systems, not duplicated in this tree.

### Layer Responsibilities

| Location         | Responsibility                                                                |
| ---------------- | ----------------------------------------------------------------------------- |
| `src/main`         | Runtime entry, dependency acquisition and controlled listener lifecycle.      |
| `src/App`          | Express configuration, middleware and router composition.                     |
| `src/routes`       | Endpoint path, method, handler and middleware registration.                   |
| `src/controllers`  | Translation between HTTP and application operations.                          |
| `src/middleware`   | Reusable and scoped HTTP-chain mechanisms.                                    |
| `src/services`     | Application business rules and coordinated operations.                        |
| `src/models`       | Data and domain representations or ORM bindings.                              |
| `src/repositories` | Optional explicit persistence API and owned queries.                          |
| `src/schemas`      | Optional endpoint or domain validation contracts.                             |
| `src/database`     | Database connection, lifecycle and database-specific infrastructure.          |
| `src/integrations` | External system adapters and client contracts.                                |
| `src/jobs`         | Background-work triggers and job execution boundaries.                        |
| `src/shared`       | Genuinely reusable non-owning utilities, contracts and supporting mechanisms. |

- A file MUST be placed according to its primary responsibility rather than the HTTP endpoint that happens to use it.
- Features requiring several responsibilities MUST use the relevant technical layers.
- A shared folder MUST NOT become the default placement for unresolved domain ownership.
- A global `src/modules` tree MUST NOT coexist as a competing copy of the technical layers under this architecture.

### Category Expansion

```text
src/
├── routes/
│   ├── users/
│   │   └── UsersRoutes.ts
│   └── products/
│       └── ProductsRoutes.ts
├── controllers/
│   ├── users/
│   │   └── UsersController.ts
│   └── products/
│       └── ProductsController.ts
├── services/
│   ├── users/
│   │   └── UsersService.ts
│   └── products/
│       ├── ProductsService.ts
│       └── ProductSearchService.ts
└── repositories/
    └── products/
        └── ProductsRepository.ts
```

- A small layer MUST remain flat when grouping would add needless navigation.
- A growing layer MUST be grouped into meaningful domain or responsibility categories when its contents become difficult to navigate.
- The same feature category MUST use consistent naming across relevant layers where that improves discoverability.
- Empty matching subdirectories MUST NOT be created in other layers merely to mirror a category.
- Helper files used exclusively by one component MUST remain near their owning component.
- A category MUST NOT be created for each individual source file without a meaningful grouping need.

## Source Naming and Dependencies

### Naming

- Source formatting, identifier conventions, documentation and import grouping MUST follow the applicable JavaScript or TypeScript standard.
- Directory names MUST identify their actual technical or domain responsibility.
- The main executable and application assembly MUST use their established names consistently.
- Named layer artifacts MUST use meaningful names with recognizable responsibility suffixes where appropriate.
- Names such as `UsersRoutes`, `UsersController`, `UsersService` and `ProductsRepository` MUST refer to corresponding actual responsibilities.
- A file named `Model` MUST NOT contain unrelated HTTP routing or service orchestration.
- A file named `Utils` MUST NOT become a collection of unrelated domain workflows.
- A class, facade or index barrel MUST NOT be required merely because a file has a responsibility suffix.
- Project-specific naming conventions MUST remain internally consistent and honor tooling-required names.
- Names MUST NOT duplicate contextual folder names unnecessarily where the resulting path remains clear.

### Dependency Direction

- `main` MUST own executable startup and resource lifetime, with `App` owning Express composition.
- `routes` MUST depend on actual middleware and handlers, not implement independent copies of application logic.
- `controllers` MUST invoke application services or a simple appropriate operation.
- `services` MUST NOT import Express `Request`, `Response` or router objects as their business interface.
- models and persistence implementations MUST NOT import HTTP controllers or routes.
- `repositories` MUST NOT invoke HTTP handlers or own response construction.
- database infrastructure MUST NOT import business controllers or service-specific HTTP behavior.
- `integrations` MUST expose external system capabilities without depending on the callers' HTTP transport.
- `jobs` MUST reuse the appropriate application operation where they share business rules with HTTP requests.
- shared mechanisms MUST NOT depend on feature controllers, routes or application startup.
- Circular dependencies MUST be avoided through ownership correction or explicit dependency composition.
- A new interface or dependency injection framework MUST NOT be introduced when ordinary function parameters or imports satisfy the contract.
- Cross-layer access MUST NOT bypass authorization, business invariants or resource lifetime merely to avoid an extra file.
- Lower-level dependencies MUST NOT import the composition root to retrieve global state.

## Application and Lifecycle

### Main Entry

- `main` MUST own startup of the selected execution environment.
- Runtime configuration MUST be validated before opening dependent resources.
- Required databases and external dependencies MUST be initialized according to their actual readiness contract.
- Initialization order MUST follow dependency requirements.
- A failure during startup MUST close resources already acquired and produce an accurate failure outcome.
- The server MUST listen only after required initialization succeeds.
- Runtime startup MUST NOT be an import side effect of a reusable controller, model, route or service.
- Port, bind host and execution configuration MUST come from authorized project configuration where environment-dependent.
- A successful process creation MUST NOT be treated as proof of successful listening or readiness.
- The actual execution script MUST target `main` or the declared emitted entry point.

### Application Assembly

- `App` MUST construct a configured Express instance without implicitly listening on a port.
- Application creation MUST accept or otherwise obtain dependencies through an explicit composition boundary.
- Configuration of parsers, middleware, routing, application settings and error handlers MUST have one identifiable owner.
- `App` MUST NOT perform migrations, launch background processes or modify unrelated system state as an import effect.
- A test or other authorized consumer MUST be able to construct an isolated app instance without starting production dependencies.
- An app instance MUST NOT share mutable request-specific state between requests.
- Dependencies owned by `main` MUST NOT be destroyed unexpectedly by application construction.
- A simple application MUST NOT require a generalized dependency container if direct composition is sufficient.

### Startup, Readiness and Shutdown

Reference: [Health Checks and Graceful Shutdown][express-health].

- Readiness MUST reflect actual ability to serve the intended workload.
- Liveness MUST be distinct from readiness when the deployment needs both.
- Health responses MUST NOT expose secrets or unnecessary infrastructure details.
- A process receiving a supported termination signal MUST transition into shutdown only once.
- Shutdown MUST stop new work, settle or cancel active work within a justified deadline, and close resources in dependency-safe order.
- A database pool MUST NOT be closed while its required draining request operations still depend on it.
- Owned background jobs and external clients MUST participate in shutdown where applicable.
- HTTP listener, active requests and upgraded connections MUST have appropriate lifecycle ownership.
- Forced shutdown MUST report incomplete effects accurately and honor any recovery obligations.
- Signal behavior and restart supervision MUST follow the Node.js standard and selected platform.
- Production initialization MUST NOT automatically execute destructive migrations as a side effect of starting ordinary API traffic.

## Routes

Reference: [Express Routing][express-routing].

### Route Registration

- Route definitions MUST use the supported Express `Router` or application APIs.
- `Router` ownership MUST follow the corresponding technical-layer category.
- A route MUST define its HTTP method, path, applicable middleware and handler.
- Endpoint contracts MUST have a single authoritative registration path.
- A mounting assembly MUST locate routers under clear prefixes supported by the actual public API.
- Dynamic path parameters MUST have identifiable meanings and validation.
- Nested router parameters MUST use supported `mergeParams` behavior when required.
- Route precedence MUST be deterministic; literal and parameterized paths MUST NOT accidentally shadow required routes.
- Express 5 matching syntax MUST NOT be assumed identical to Express 4 syntax.
- Catch-all routes MUST use syntax supported by the selected Express version.
- Route registration MUST NOT be repeated for every request.
- Unrelated routes MUST NOT be collected into one continuously growing file when category subdivision improves ownership.
- A separate central route assembly file MUST be introduced when multiple routers require meaningful composition, not for a single unnecessary wrapper.

### HTTP Contracts

- Method semantics MUST correspond to the operation's real behavior.
- Public read operations MUST NOT perform unexpected persistent mutations.
- Idempotency MUST follow the actual operation and retry contract rather than a method name alone.
- Resource identity MUST be explicit in endpoint paths or request contracts as appropriate.
- Pagination, filtering and ordering MUST have validated supported input.
- API versioning MUST be introduced only where supported consumer contracts require it.
- Version prefixes MUST NOT be required for every internal or trivial endpoint.
- Route paths MUST NOT reveal internal database table names or file layout unless they are actual public domain names.
- Removed or changed public endpoints MUST follow the project's compatibility and release process.
- Public documentation and route behavior MUST remain consistent.

## Controllers

- Controllers MUST translate request input into application operation arguments.
- Controllers MUST obtain validated input and authorized actor context before performing protected operations.
- A controller MUST NOT trust raw `req.body`, `req.query`, `req.params`, headers or cookies as verified domain values.
- Controllers MUST NOT own complex SQL statements or transaction orchestration that belongs to application services.
- Simple transport-only operations such as a health response MUST NOT require an unnecessary service or model.
- A controller MUST NOT implement an independent business rule already owned by a service.
- Controllers MUST select the response status and representation according to the public endpoint contract.
- Responses MUST NOT expose persistence internals or private model attributes unintentionally.
- `Response` construction MUST account for already sent headers and completed responses.
- A controller MUST NOT call `next` after successfully completing an ordinary terminal response.
- Error paths MUST follow [Error Handling][error-handling].
- A controller MUST await or return work whose completion is necessary for the response.
- HTTP success MUST NOT be sent before the required persistence or external operation result is established.
- The request or response object MUST NOT become a persistent entity or generic dependency passed throughout lower layers.
- Controllers MUST remain small enough to reveal the corresponding operation without requiring redundant delegating wrappers.

## Services

### Application Operations

- Services MUST own actual business rules, application operations and workflow coordination.
- A service MUST expose operations reflecting the domain rather than mirror every controller method mechanically.
- Service inputs MUST express required data, identity and authorization context without exposing Express-specific transport objects.
- All relevant entry paths MUST enforce the same business invariant for a shared operation.
- A service MUST NOT allow another caller to bypass required authorization by omitting the HTTP middleware that normally supplies context.
- An operation MUST NOT become a large generic service merely because multiple controllers call it.
- Service outputs MUST provide the information needed by the caller without returning unrelated internal state.
- Read operations MUST distinguish not-found, empty and unauthorized outcomes when their contracts differ.
- Services MUST rely on actual constraints and appropriate concurrency control instead of assuming sequential requests.
- Services MUST NOT manipulate response headers, status codes, cookies or HTTP sockets.
- Service failure MUST preserve meaningful domain or infrastructure error classification.
- Stateless function-based services MUST be supported; classes and singleton instances MUST NOT be required without need.

### Cross-Domain Operations

- A cross-domain operation MUST have one owner selected according to its primary business responsibility.
- A service obtaining products for a user MUST ordinarily belong to the products service or its dedicated product-search responsibility.
- A route path under users MUST NOT force the operation's business logic into `UsersService` when products own the query and rules.
- An operation that assembles several domain results MUST belong to the owner of the actual composed use case.
- A dedicated profile, checkout or reporting service MUST be introduced when a composed operation has a distinct responsibility.
- A service MUST use another service's supported interface when its operation is required to preserve that service's rules.
- Read models and repositories MUST support direct set-based queries across relevant relations where this preserves authorization, ownership and result semantics.
- Requiring separate service calls for every participating SQL table MUST NOT replace a simpler authorized query or cause unnecessary round trips.
- A cross-domain mutation MUST NOT bypass the owning data or business contract merely because the same database is accessible.
- Transactions spanning multiple participating persistence operations MUST follow [Transaction Boundaries][transaction-boundaries].
- Domain operations MUST NOT move to `shared/utils` or `shared/libs` merely because several services use them.
- Cyclic service dependencies MUST be resolved through clearer operation ownership or a genuine coordinating service, not global mutable objects.

## Models and Repositories

### Models

- `models` MUST contain actual domain or persistence representations where the project needs such files.
- ORM models MUST follow the selected ORM's required definitions, generated types, relationships and directory conventions.
- `Model` shape MUST distinguish domain data, stored representation and externally exposed API data when they differ.
- A model MUST NOT expose sensitive stored fields merely because it can be serialized automatically.
- A TypeScript type alias MUST NOT be wrapped in a model class solely to satisfy a folder convention.
- ORM hooks and generated operations MUST NOT conceal important effects from the owning application operation.
- Generated models MUST be modified through the authoritative schema or generation process.
- A project using direct SQL MUST NOT require an ORM or an empty models directory.

### Repositories

- A repository layer MUST be introduced when persistent access has a distinct reusable responsibility or data source boundary.
- Queries and persistence operations MUST be owned by their relevant repository, model or other explicit access mechanism.
- Where simple ORM models already provide an appropriate data API, a redundant repository forwarding every ORM method MUST NOT be required.
- Repositories MUST implement query, storage and mapping concerns, not HTTP response logic.
- Repositories MUST preserve data ownership and relevant authorization constraints passed through the application boundary.
- SQL parameters MUST be bound through supported driver interfaces.
- Result shapes, cardinality and affected-row expectations MUST match the operation contract.
- Repositories MUST NOT silently start or commit an incompatible transaction when called within an owned transaction.
- Cross-table read queries MUST follow actual data contracts rather than be split solely to mirror source directories.
- In-memory repositories MUST NOT be represented as proof of production database integrity or concurrency.
- A generic base repository MUST NOT be introduced solely to wrap unrelated data access operations.

## Database

### Location and Initialization

- Database infrastructure MUST reside in `src/database` by default when persistent database access is required.
- `InitDb` MUST own the defined initialization or connection preparation operation.
- `Database` MUST own the connection, pool or equivalent managed access resource where a separate lifetime owner is useful.
- Initialization MUST validate required configuration and establish supported connectivity before reporting readiness.
- Connections MUST NOT be opened independently by every model, controller or request without an actual requirement.
- A singleton connection or pool MUST NOT be assumed appropriate for all database technologies.
- Credentials MUST come from the approved configuration boundary.
- Connection and pool limits MUST match the deployed workload and database contract.
- The owner MUST close database resources when the application stops or isolated verification ends.
- Database absence MUST be supported for an application without persistence; empty database scaffolding MUST NOT be required.
- Official database client, ORM and migration tool paths MUST override the default location where required.

### Migrations and Seeds

- Migration files MUST reside in `src/database/migrations` by default when authored migration resources fit the selected tool's location contract.
- Tool-required root directories and generated schema locations MUST be preserved instead of duplicated.
- Initial schema, migration history and generated representations MUST have a defined source of truth.
- Seeds MUST distinguish actual required reference data from temporary test fixtures.
- A migration command MUST identify the intended target and actual applied state.
- Schema changes MUST follow the general SQL or database-specific standard where applicable.
- Migration execution MUST be independently authorized and MUST NOT result from ordinary application import.
- Startup migration automation MUST exist only where explicitly required and controlled by the deployment contract.
- Seeds MUST NOT overwrite existing user data unintentionally.
- Production database operations MUST NOT be invoked by default tests or development commands.
- Rollback, recovery and migration result reporting MUST reflect actual tool and database semantics.

### Queries and Transactions

- Infrastructure-level queries MUST reside in `src/database/queries` only where they have a general database responsibility.
- Domain-specific queries MUST remain associated with the owning model or repository.
- Query execution MUST use approved parameterization and actual connection ownership.
- Database errors MUST be translated only where appropriate for the application boundary.
- A repository MUST NOT suppress an integrity violation merely to produce an apparently successful result.
- Database transactions MUST follow the database and Node.js standards.
- Connection reuse MUST NOT leak one request's transaction or authorization context into another.

### Transaction Boundaries

- The service owning an atomic application operation MUST establish or explicitly delegate the transaction boundary.
- All participating persistent operations MUST use the relevant transaction context or connection.
- Repositories MUST accept the active transaction context when their operation participates in an outer transaction.
- A separate service MUST NOT independently commit part of a larger atomic operation.
- Read-before-write patterns MUST account for actual database concurrency guarantees.
- Cross-service operations MUST distinguish database atomicity from external API, storage or messaging effects.
- Operations spanning external systems MUST define idempotency, coordination or compensation where consistency requires it.
- A rollback MUST NOT be claimed to reverse an external operation that the database does not control.
- Successful responses MUST follow the required transaction outcome rather than an intermediate query success.

## Middleware

Reference: [Express Middleware][express-middleware].

### Placement and Scope

- Reusable HTTP-chain mechanisms MUST reside in `src/middleware.`
- Route-specific middleware MUST remain associated with its route or a meaningful middleware category.
- Authentication, request correlation, access checks, parsing and logging MUST be registered only at their intended scope.
- Middleware MUST NOT own unrelated domain workflows merely because it executes before a controller.
- A middleware function MUST either intentionally complete the response, transfer control or pass a failure to the applicable error handler.
- A continuing middleware MUST NOT leave the request pending by omitting required `next` invocation.
- A middleware MUST NOT transfer control more than once.
- Async middleware MUST follow the selected Express version's promise and error behavior.
- Middleware requiring validated context MUST run after its producer.
- `Request`-scoped context MUST NOT be stored in `shared` process-wide mutable variables.
- Type augmentation for request context MUST correspond to the actual middleware guarantees.

### Middleware Order

- Application assembly MUST explicitly establish the required middleware order.
- Proxy-related settings MUST be established before mechanisms relying on forwarded address or protocol information.
- `Request` correlation and relevant diagnostics MUST be established before dependent handlers.
- `Request` parsers MUST run before handlers requiring parsed input.
- Authentication and authorization MUST run before protected operations.
- Validation MUST run before application logic consumes untrusted values.
- Specialized raw-body endpoints MUST register the necessary parser before general parsing that would destroy the required representation.
- Static serving and API routers MUST have explicit mount scope and collision behavior.
- Unmatched-route handling MUST follow all intended routes.
- The final error-handling boundary MUST follow the middleware and routers whose errors it handles.
- Middleware ordering MUST follow actual requirements rather than one mandatory sequence for every protocol.

## Validation and API Contracts

### Input Validation

- External request parameters, query values, headers, cookies and parsed bodies MUST be treated as untrusted.
- Input contracts MUST define required fields, types, permissible values and relevant bounds.
- Runtime validation MUST NOT be replaced by TypeScript assertions.
- Validation MUST reject or intentionally normalize unsupported input according to the actual contract.
- Body parsing MUST be restricted to required content types and bounded sizes.
- Query pagination and filtering MUST NOT accept arbitrary expressions or uncontrolled result sizes.
- Unknown fields MUST be rejected or intentionally ignored according to the API's actual compatibility contract.
- Structural validation MUST remain separate from business rules requiring database or domain state.
- Reusable schema files MUST reside in `schemas` or their owning source location according to the established architecture.
- Common generic validation primitives MUST reside in `shared` only when actually reusable.
- A validation library MUST be chosen according to actual requirements, not mandated by this architecture.
- Validation failures MUST produce an appropriate public error contract without exposing unnecessary submitted data.

### Response Contracts

- Output fields and types MUST follow the actual public endpoint contract.
- API responses MUST NOT serialize arbitrary ORM model instances where sensitive or irrelevant fields could escape.
- Successful and failed responses MUST use status codes matching their actual semantics.
- An empty response status MUST NOT include an incompatible response body.
- Content type MUST identify the actual representation.
- A single universal response envelope MUST NOT be mandated where existing or standard protocol contracts do not require it.
- Pagination metadata MUST reflect the result and continuation contract rather than an assumed universal total count.
- Public timestamps, identifiers and numeric representations MUST use their established semantic contract.
- Error responses MUST distinguish public diagnostic codes from internal exception details.
- `Response` streaming MUST follow the applicable Node.js lifecycle and backpressure requirements.
- API documentation and schemas MUST remain synchronized through the project's authoritative mechanism.
- Optional OpenAPI or equivalent documents MUST NOT be duplicated when another authoritative contract already generates them.

## Errors

### Error Ownership

- Application errors MUST be owned by their actual domain or reusable error mechanism.
- Shared error types MUST reside in `shared/errors` when used across independent responsibilities.
- Domain-specific failures MUST remain with their owning layer when a global type is unnecessary.
- Public HTTP errors MUST NOT be confused with underlying database, filesystem or integration error details.
- Expected validation, not-found, conflict, authorization and unexpected failures MUST be distinguishable when their HTTP behavior differs.
- Internal exceptions MUST retain relevant diagnostic information without disclosing sensitive values to clients.
- Errors MUST NOT be silently swallowed to claim successful application execution.

### Error Handling

Reference: [Express Error Handling][express-errors].

- Express 5 returned promise rejections MUST reach its documented error pipeline.
- Express 4 asynchronous handlers MUST explicitly forward failures using supported mechanisms.
- Detached callbacks and work outside the returned promise chain MUST propagate failures through their actual ownership boundary.
- Errors MUST NOT be forwarded twice by overlapping wrappers and native propagation.
- Error-handling middleware MUST use the four-argument signature recognized by Express.
- A custom handler MUST delegate using `next(error)` when response headers have already been sent and ordinary response replacement is impossible.
- A final error handler MUST translate known failures to their public response contract and unexpected failures to a safe server-error outcome.
- Untrusted error status values MUST NOT directly control the public response.
- An unmatched-route response MUST be handled after intended routers; ordinary fallthrough MUST NOT be treated as an automatically caught exception.
- Fatal runtime errors MUST follow the Node.js process-failure contract, not be concealed by HTTP middleware.
- The error path MUST avoid duplicate responses, hanging requests and accidental exposure of stack traces.
- Detailed diagnostics MUST be protected and correlated with the relevant request or operation where needed.

## Authentication and Authorization

- Authentication MUST establish the actual trusted actor or service identity before protected access.
- Authentication mechanisms MUST follow the corresponding security requirements and actual credential contract.
- Authorization MUST establish whether the actor can perform the intended action on the specific resource.
- Authentication alone MUST NOT imply authorization to any user, product, order or other identified record.
- `Request` path or body identifiers MUST NOT be accepted as proof of actor identity or ownership.
- Domain service operations MUST preserve required authorization regardless of whether invoked from HTTP, jobs or another service.
- Access restrictions MUST be applied before sensitive data is returned or persistent effects occur.
- Queries MUST constrain tenant, ownership or authorized scope where required by the domain.
- Session and token verification MUST use the approved mechanism and lifecycle.
- Cookie-based authentication MUST account for appropriate cookie security and request-forgery controls where applicable.
- Public routes MUST be intentionally designated rather than accidentally bypass inherited protection.
- Rate limits and abuse controls MUST reflect the actual authenticated and unauthenticated resource boundaries.
- Denied operations MUST NOT disclose protected object existence or other private information contrary to the security contract.
- Development shortcuts MUST NOT bypass the production authorization model.

## HTTP Security and Network Boundary

Reference: [Express Security Practices][express-security] and [Express Behind Proxies][express-proxies].

- Express and relevant middleware MUST use supported versions meeting applicable security requirements.
- TLS termination MUST be established at the actual authorized server or proxy boundary where required.
- `trust proxy` MUST match the actual trusted proxy topology; unrestricted forwarded-header trust MUST NOT be enabled by default.
- Source-address-based controls MUST account for the actual trusted proxy chain.
- CORS policy MUST be based on intended origins, credentials, methods and headers.
- CORS MUST NOT be treated as authentication or server-side authorization.
- Redirect locations MUST be controlled according to the approved destination policy.
- `Request` bodies, headers, URL parameters, uploads, processing time and output MUST respect justified limits.
- Public HTML, files and responses MUST have appropriate escaping, type and security-header behavior.
- SQL queries MUST use the actual supported parameter binding mechanism.
- External request targets MUST be validated according to the approved outbound network boundary.
- Static file roots MUST be explicitly selected; source, configuration, secrets and build internals MUST NOT become public by accidental mounting.
- Debugging information and security-sensitive configuration MUST NOT be exposed by public endpoints.
- Middleware libraries providing security controls MUST be selected according to actual deployment requirements rather than blindly included.
- Static and dynamic security controls MUST be verified at the relevant proxy and application boundary.

## Shared

### Shared Categories

| Category  | Responsibility                                                             |
| --------- | -------------------------------------------------------------------------- |
| `utils`     | Small reusable general operations without independent product ownership.   |
| `types`     | Common type contracts consumed by genuinely independent responsibilities.  |
| `configs`   | Runtime configuration loading, validation and shared configuration values. |
| `constants` | Shared stable values and identifiers.                                      |
| `libs`      | Reusable library functionality and supporting mechanisms.                  |
| `errors`    | Shared error contracts and representations.                                |

- `src/shared` MUST be expandable according to actual project requirements.
- The listed categories MUST NOT be treated as an exhaustive list.
- Optional shared categories MUST be created only when real contents justify their responsibility.
- Domain-specific types, constants and helpers MUST remain in their owning technical layer or category until genuine reuse justifies relocation.
- Shared code MUST NOT depend on higher-level controllers, services or routes.
- Shared utility files MUST have precise ownership rather than accumulate unrelated functions.
- A shared library MUST NOT contain all application logic under a generic facade.
- Duplicate shared and local definitions MUST NOT be maintained as separate authoritative contracts.
- Moving an item to `shared` MUST preserve its actual dependency and lifecycle characteristics.

### Configuration

- Runtime configuration MUST be loaded and validated at an identifiable boundary in `shared/configs` or an official tool-required location.
- Configuration precedence MUST be explicit when several sources exist.
- Environment variables MUST be converted and validated before use.
- Port, database endpoint, feature configuration and external service credentials MUST follow their actual environment contracts.
- Required values MUST fail clearly before dependent startup rather than silently produce unsafe defaults.
- Secret-bearing configuration MUST NOT be committed or returned in diagnostics.
- The project MUST supply safe configuration guidance such as `.env.example` when environment inputs require it.
- A configuration object MUST NOT expose unrestricted secrets to unrelated components.
- Tool-specific configuration outside `src` MUST remain in its required location.
- Environment-dependent operational settings MUST NOT be hard-coded into controllers or scattered across unrelated service files.

## Integrations and Background Work

### External Integrations

- `integrations` MUST contain adapters or clients for actual external services where these require separate ownership.
- External protocol details, credentials, timeout handling and response interpretation MUST NOT leak into unrelated controllers.
- A reusable external service client MUST have a defined lifecycle where it owns persistent connections or resources.
- Remote response data MUST be validated where its shape affects local behavior.
- Retries MUST account for idempotency, actual failure classification and bounded operation duration.
- An integration MUST NOT claim database transaction atomicity for an external system's effects.
- A service MUST own business decisions involving an external integration; the integration MUST own the external communication contract.
- Integration-specific configuration MUST follow the approved configuration and secret boundary.
- A simple one-off supported native operation MUST NOT be wrapped in an elaborate adapter solely to populate integrations.

### Jobs

- `jobs` MUST contain actual background, scheduled or queued work triggers and execution boundaries.
- A job MUST reuse the service owning its business operation when HTTP and background work share that operation.
- A job MUST have defined retry, duplicate-execution and concurrency behavior where required.
- Scheduled work MUST NOT rely on multiple application instances accidentally executing the same operation once.
- Durable work MUST NOT be represented as reliable solely because an in-memory timer or queue exists.
- Job startup, cancellation and shutdown MUST have identifiable ownership.
- Job failures MUST be observable without incorrectly reporting completed business effects.
- A separate worker process, message broker or queue dependency MUST be introduced only for actual workload or reliability requirements.
- Webhooks and other externally triggered callbacks MUST validate the actual source and replay contract where required.

## Resources and Public Data

- `resources` MUST be used only for internal application assets that actually exist, such as templates and localized content.
- `public` MUST be used only when the server intentionally distributes static assets.
- Internal resources MUST NOT be exposed through an unrestricted static root.
- Static asset paths MUST be resolved according to the actual build and execution location rather than an uncontrolled current directory.
- Generated distribution MUST include required assets without copying secrets, migrations or unrelated source into a public location.
- Uploads and user-generated mutable data MUST NOT be placed in authored source as a default storage strategy.
- Persistent runtime data MUST use an authorized storage location, database or external service according to its lifecycle.
- Temporary files MUST have a controlled ownership, size and cleanup policy.
- Source data, generated artifacts and user-provided files MUST remain distinguishable.
- Assets and runtime resource location MUST preserve required deployment behavior and license obligations.

## Testing

### Test Locations

- `tests` MUST exist for the project and contain its actual verification resources.
- Tests MUST follow the general testing standard and the selected Node.js verification tooling.
- `tests/unit` MUST contain focused behavior cases when such cases are needed.
- `tests/integration` MUST contain real boundary interaction cases when such interactions are required.
- `tests/e2e` MUST contain end-to-end cases when an assembled application workflow requires them.
- Test categories MUST NOT be created empty merely to copy the reference tree.
- Test files MUST be grouped within their applicable category only when volume or responsibility requires it.
- Fixtures and test helpers MUST reside under an appropriate tests location rather than production shared by default.
- A test framework's required layout MUST be respected where it conflicts with the default test organization.

### Layer Verification

- Service tests MUST verify business rules, meaningful failures and expected effects.
- Controller and route tests MUST verify input handling, middleware behavior, response shape and status codes.
- Repository or model tests requiring database behavior MUST use an appropriate isolated actual database or explicitly identify substitute limitations.
- Authorization tests MUST verify both allowed and denied access, including resource identifiers belonging to another actor where applicable.
- Cross-domain tests MUST verify required data ownership and composed result semantics.
- Transaction tests MUST verify atomic failure and relevant concurrency behavior where required.
- Middleware tests MUST verify ordering and failure paths rather than only direct invocation.
- Schema validation tests MUST include relevant malformed, missing and boundary input.
- Tests MUST NOT assert implementation details that are unrelated to the required behavior.

### Application Isolation

- HTTP tests MUST construct the application without inadvertently starting production listeners or acquiring production resources.
- Authorized network integration tests MUST use isolated endpoints and appropriate dynamically allocated ports.
- Tests MUST close their owned server, database pool, timers and other handles.
- Test configuration MUST be explicit and MUST NOT rely on production environment secrets.
- Test data MUST be synthetic or otherwise appropriately authorized and protected.
- Test commands MUST NOT migrate, truncate or otherwise mutate production databases.
- The application factory MUST support controlled dependency composition without a separate duplicate implementation of production routing.
- Verification status MUST distinguish prepared, static, executed, blocked and inconclusive results.
- Tests and builds MUST NOT execute outside applicable project workflow authorization.

## Commands

- `commands` MUST define the project's public developer operations and contain `COMMANDS.md`.
- Public operations MUST be exposed through suitable platform-compatible wrappers or the selected package manager's actual script interface.
- A `package.json` command MUST NOT be duplicated by a wrapper unless a genuine invocation or compatibility requirement exists.
- `COMMANDS.md` MUST describe each public operation, invocation, required inputs, side effects and relevant outputs.
- A documented command MUST correspond to an actual supported operation.
- Commands MUST be usable from their documented invocation contexts, including reliable project-root resolution when independent of the current directory is required.
- Development startup MUST NOT increment a release version, publish a package or migrate a production database implicitly.
- A build command MUST identify its actual output boundary.
- A test command MUST identify its verification and target environment.
- A clean command MUST remove only authorized generated artifacts.
- Migration and seed commands MUST identify the intended database and required authorization.
- Release, publication and deployment commands MUST be distinct from ordinary development where their effect or authorization differs.
- Destructive operations MUST have explicit scope and applicable authorization.
- Additional commands MUST be introduced only when actual project operations require them.
- Invalid command input and operation failure MUST preserve meaningful error and exit status.
- Platform-specific wrappers MUST NOT be mandated when the project supports another command interface.
- `COMMANDS.md` MUST remain inside `commands`, not at the project root.

## Scripts

- The `scripts/` directory MUST contain `SCRIPTS.md` and the internal executable operations that actually exist.
- When no internal executable operations are required, `SCRIPTS.md` MUST state their absence; a script MUST NOT be invented solely to populate the directory.
- Internal implementation scripts MUST be grouped into categories such as development, building, database, testing or deployment only when real contents justify them.
- Directly executed tools MUST follow their corresponding language standards.
- Public commands MUST delegate to `scripts` or supported tooling when this keeps invocation and implementation distinct.
- An internal script MUST NOT masquerade as an independently versioned application dependency.
- Script parameters, prerequisites, outputs, side effects and failure behavior MUST be identifiable.
- Scripts MUST resolve required project paths according to their actual invocation contract.
- Script operations MUST preserve unrelated project files and runtime data.
- Script failure MUST NOT be hidden through ignored subprocess exit status.
- Database maintenance, installation, distribution and destructive scripts MUST follow applicable authorization.
- Version modification MUST follow the established project release policy rather than an architecture-imposed universal version increment.
- `SCRIPTS.md` MUST document the actual internal responsibilities and scripts without duplicating public command documentation.
- `SCRIPTS.md` MUST remain inside `scripts`, not at the project root.
- A new script MUST NOT be created merely to wrap one existing native tool invocation without an actual need.

## Build and Generated Outputs

### Output Organization

| Location      | Responsibility                                                           |
| ------------- | ------------------------------------------------------------------------ |
| `build/dist`    | Compiled or packaged executable application and required runtime assets. |
| `build/test`    | Temporary outputs associated with test runs.                             |
| `build/reports` | Generated technical reports from build or verification tools.            |
| `build/temp`    | Intermediate files required by owned operations.                         |

- `build` MUST be reserved for generated or temporary output by default.
- Its subdirectories MUST be introduced only when the corresponding artifacts exist.
- Directly executed JavaScript applications MUST NOT require a compilation directory solely for structure.
- A TypeScript build MUST place compiled output in the configured generated location and identify its runtime entry point.
- Tool-required output locations MUST be honored without maintaining duplicate generated directories.
- Source maps and copied assets MUST correspond to the actual emitted source and deployment contract.
- Test results and diagnostic output MUST NOT replace persistent project reports managed by their applicable systems.
- Build artifacts, caches and temporary outputs MUST be excluded from version control unless an established delivery contract requires a specific artifact.
- Persistent user data, production secrets and authoritative migration history MUST NOT be stored in `build`.
- Release artifacts MUST follow actual delivery requirements and MUST NOT be forced into the Windows desktop packaging model.
- Multiple output profiles MUST be isolated when they have incompatible contents or execution contracts.

### Clean and Reproducible Build

- Cleaning MUST target only the specified generated paths.
- Clean operations MUST NOT remove source, project metadata, authoritative migration files or persistent data.
- Reproducible installations MUST follow the selected package manager and lockfile contract.
- Build commands MUST use actual supported compiler and runtime versions.
- Environment-specific output MUST NOT include unrelated local credentials or private system paths.
- A successful compilation MUST NOT be treated as proof that the server starts, connects to the database or passes tests.
- Compiled artifact verification MUST use its real entry point when required.
- Generated output MUST be rebuilt from its authoritative source rather than patched as ordinary source.

## Deployment and Observability

- Application deployment MUST identify the actual startup command, runtime version, required dependencies and configuration.
- Container files, service definitions and deployment configurations MUST follow the selected infrastructure's official location and behavior.
- Docker, Kubernetes and a particular reverse proxy MUST NOT be mandatory solely because Express is used.
- Production process supervision MUST follow the actual operating environment.
- Listener exposure, proxy trust, TLS and resource limits MUST match the deployment design.
- Deployment MUST preserve the intended database migration and compatibility sequence.
- Deployable artifacts MUST include required runtime resources and exclude unnecessary private content.
- Runtime diagnostics MUST support investigation of request failures, response latency and dependency failures where these matter.
- Logging MUST retain appropriate correlation without unnecessarily collecting private request payloads or credentials.
- Health endpoints and monitoring MUST follow actual readiness and service availability requirements.
- Metrics and tracing MUST be introduced according to operational needs rather than mandatory external telemetry.
- A single Express process MUST NOT be assumed to provide distributed job coordination or shared session state.
- Scaling to multiple instances MUST account for database connection capacity, persistent sessions, job coordination and actual state boundaries.
- Deployment success MUST be based on relevant authorized evidence, not merely artifact creation.

## Implementation Stability

- Agents MUST inspect the actual project structure, package manifest, runtime, framework version and persistence mechanism before making changes.
- The selected classical layered organization MUST remain the default unless an architectural change is approved.
- Official tool-imposed file placement MUST NOT be changed to imitate the reference tree.
- Existing working layers MUST NOT be expanded solely to satisfy cosmetic symmetry.
- A new feature MUST be assigned to actual technical-layer owners before files are created.
- An existing feature MUST NOT be duplicated because it is used by a second route category.
- Infrastructure and service boundaries MUST NOT be weakened to bypass a test or operational failure.
- Express-specific behavior MUST NOT be migrated between incompatible versions without compatibility assessment.
- File placement changes MUST preserve actual imports, routes, commands, tests and build paths.
- Protected project files, generated metadata and release history MUST follow applicable LuaHub systems.
- Execution evidence MUST distinguish static validation from actual installation, testing, server startup and deployment.

## Procedures

### Create a Server Project

**Prerequisites:** Required application behavior, supported Node.js and Express versions, language and execution tooling are known.

1. Select the applicable package and runtime contract.
2. Establish the initial tree using [Project Structure][project-structure].
3. Create the startup and independently constructable application boundaries using [Application and Lifecycle][application-and-lifecycle].
4. Introduce only the technical layers required by initial functionality.
5. Establish test, command and script resources using [Testing][testing], [Commands][commands] and [Scripts][scripts].

**Result:** An identified layered Express project with meaningful source and developer-operation boundaries.

### Add an Endpoint or Feature

**Prerequisites:** The domain operation, public input and output contract, and relevant authorization are identifiable.

1. Select the owning technical-layer categories and actual domain responsibility.
2. Define routing, validation and controller responsibilities.
3. Implement the necessary application operation and data access using [Services][services] and [Models and Repositories][models-and-repositories].
4. Register the required middleware and error path at the correct scope.
5. Prepare applicable verification using [Testing][testing].

**Result:** A feature integrated into the existing layered architecture without unrelated scaffolding.

### Add a Cross-Domain Operation

**Prerequisites:** The required result or state change and participating data or service owners are known.

1. Identify the primary operation owner using [Cross-Domain Operations][cross-domain-operations].
2. Determine whether an existing service, coordinated workflow or direct read query satisfies the requirement.
3. Preserve authorization and participating domain invariants.
4. Define any necessary shared transaction using [Transaction Boundaries][transaction-boundaries].
5. Prepare verification of result semantics, access restrictions and failure behavior.

**Result:** One authoritative composed operation with explicit ownership and no unnecessary shared business logic.

### Add Database Support

**Prerequisites:** The selected database, client or ORM, migration mechanism and authorized environment are known.

1. Identify official tool layout and runtime constraints.
2. Establish connection ownership and initialization using [Database][database].
3. Place actual models, repositories and queries at appropriate owners.
4. Define migration and seed operations and their command boundaries.
5. Prepare isolated persistence and lifecycle verification.

**Result:** A database integration with explicit configuration, connection ownership and migration boundaries.

### Extend a Growing Layer

**Prerequisites:** The existing layer's contents and ownership boundaries have been examined.

1. Determine whether grouping improves meaningful navigation or responsibility separation.
2. Introduce domain categories using [Category Expansion][category-expansion].
3. Move only the owned files and update actual imports and composition.
4. Preserve route contracts, commands, build paths and tests.
5. Verify the affected architecture and record authorized execution evidence.

**Result:** A more navigable technical layer retaining the selected architecture and behavior.

## Validation Criteria

| Requirement                                                              | Verification condition                                                                                     |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| [Principles][principles]                                                 | Actual source ownership, dependency direction and complexity match the selected layered design.            |
| [Compatibility][compatibility]                                           | Framework, runtime, language and tool responsibilities and supported versions are identifiable.            |
| [Project Structure][project-structure]                                   | Source layers, actual optional categories, tests and command/script boundaries have appropriate locations. |
| [Source Naming and Dependencies][source-naming-and-dependencies]         | Naming and imports reflect actual technical responsibilities, without circular or reversed dependencies.   |
| [Application and Lifecycle][application-and-lifecycle]                   | Startup, application composition, readiness and shutdown have identifiable owners.                         |
| [Routes][routes]                                                         | Endpoint registration, method/path semantics and middleware scope match public contracts.                  |
| [Controllers][controllers]                                               | HTTP translation respects validated input, operation ownership and response completion.                    |
| [Services][services]                                                     | Business logic, cross-domain ownership and persistent invariants remain explicit.                          |
| [Models and Repositories][models-and-repositories]                       | Data access and optional representations satisfy actual persistence and access contracts.                  |
| [Database][database]                                                     | Connection lifecycle, official tool placement, migrations and transactions have appropriate ownership.     |
| [Middleware][middleware]                                                 | Middleware scope, order, continuation and failure handling are consistent with actual Express behavior.    |
| [Validation and API Contracts][validation-and-api-contracts]             | Input and output contracts, limits and failure representations are enforced.                               |
| [Errors][errors]                                                         | Domain failures and actual Express error paths produce relevant safe outcomes.                             |
| [Authentication and Authorization][authentication-and-authorization]     | Protected operations preserve trusted actor and resource access boundaries.                                |
| [HTTP Security and Network Boundary][http-security-and-network-boundary] | Proxy, network, parsing and public exposure match the actual security contract.                            |
| [Shared][shared]                                                         | Shared resources have genuine reuse and do not conceal domain ownership.                                   |
| [Integrations and Background Work][integrations-and-background-work]     | External adapters and job mechanisms have bounded, appropriate lifecycle responsibilities.                 |
| [Resources and Public Data][resources-and-public-data]                   | Assets and mutable data have correct visibility and storage ownership.                                     |
| [Testing][testing]                                                       | Applicable verification resources exist with isolated execution and accurately reported evidence.          |
| [Commands][commands]                                                     | Public operations and their actual effects are documented inside `commands`.                                 |
| [Scripts][scripts]                                                       | Internal implementation scripts and their responsibilities are documented inside `scripts`.                  |
| [Build and Generated Outputs][build-and-generated-outputs]               | Generated and authoritative resources remain separate, with safe output and cleanup scope.                 |
| [Deployment and Observability][deployment-and-observability]             | Actual execution, deployment readiness and operational visibility meet requirements.                       |
| [Implementation Stability][implementation-stability]                     | Changes preserve relevant contracts and respect authorized scope.                                          |

<!-- LINKS -->

[examples-build-layout-exm-md]: ./examples/build-layout.exm.md
[examples-commands-exm-md]: ./examples/commands.exm.md
[examples-cross-domain-exm-md]: ./examples/cross-domain.exm.md
[examples-database-layout-exm-md]: ./examples/database-layout.exm.md
[examples-middleware-order-exm-md]: ./examples/middleware-order.exm.md
[examples-scripts-exm-md]: ./examples/scripts.exm.md
[examples-server-readme-exm-md]: ./examples/server/README.exm.md
[examples-server-commands-commands-exm-md]: ./examples/server/commands/COMMANDS.exm.md
[examples-server-package-exm-json]: ./examples/server/package.exm.json
[examples-server-scripts-scripts-exm-md]: ./examples/server/scripts/SCRIPTS.exm.md
[examples-server-src-app-exm-mjs]: ./examples/server/src/App.exm.mjs
[examples-server-src-controllers-productscontroller-exm-mjs]: ./examples/server/src/controllers/ProductsController.exm.mjs
[examples-server-src-main-exm-mjs]: ./examples/server/src/main.exm.mjs
[examples-server-src-middleware-errorhandler-exm-mjs]: ./examples/server/src/middleware/ErrorHandler.exm.mjs
[examples-server-src-middleware-validateuserid-exm-mjs]: ./examples/server/src/middleware/ValidateUserId.exm.mjs
[examples-server-src-repositories-productsrepository-exm-mjs]: ./examples/server/src/repositories/ProductsRepository.exm.mjs
[examples-server-src-routes-usersroutes-exm-mjs]: ./examples/server/src/routes/UsersRoutes.exm.mjs
[examples-server-src-services-productsservice-exm-mjs]: ./examples/server/src/services/ProductsService.exm.mjs
[examples-server-src-shared-configs-serverconfig-exm-mjs]: ./examples/server/src/shared/configs/ServerConfig.exm.mjs
[examples-server-tests-integration-products-test-exm-mjs]: ./examples/server/tests/integration/Products.test.exm.mjs
[examples-structure-exm-md]: ./examples/structure.exm.md
[templates-commands-tmp-md]: ./templates/commands.tmp.md
[templates-database-tmp-md]: ./templates/database.tmp.md
[templates-feature-tmp-md]: ./templates/feature.tmp.md
[templates-lifecycle-tmp-md]: ./templates/lifecycle.tmp.md
[templates-scripts-tmp-md]: ./templates/scripts.tmp.md
[templates-structure-tmp-md]: ./templates/structure.tmp.md
[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[authoritative-references]: #authoritative-references
[applicability-and-scale]: #applicability-and-scale
[resources]: #resources
[project-structure]: #project-structure
[canonical-directory-model]: #canonical-directory-model
[layer-responsibilities]: #layer-responsibilities
[category-expansion]: #category-expansion
[source-naming-and-dependencies]: #source-naming-and-dependencies
[naming]: #naming
[dependency-direction]: #dependency-direction
[application-and-lifecycle]: #application-and-lifecycle
[main-entry]: #main-entry
[application-assembly]: #application-assembly
[startup-readiness-and-shutdown]: #startup-readiness-and-shutdown
[routes]: #routes
[route-registration]: #route-registration
[http-contracts]: #http-contracts
[controllers]: #controllers
[services]: #services
[application-operations]: #application-operations
[cross-domain-operations]: #cross-domain-operations
[models-and-repositories]: #models-and-repositories
[models]: #models
[repositories]: #repositories
[database]: #database
[location-and-initialization]: #location-and-initialization
[migrations-and-seeds]: #migrations-and-seeds
[queries-and-transactions]: #queries-and-transactions
[transaction-boundaries]: #transaction-boundaries
[middleware]: #middleware
[placement-and-scope]: #placement-and-scope
[middleware-order]: #middleware-order
[validation-and-api-contracts]: #validation-and-api-contracts
[input-validation]: #input-validation
[response-contracts]: #response-contracts
[errors]: #errors
[error-ownership]: #error-ownership
[error-handling]: #error-handling
[authentication-and-authorization]: #authentication-and-authorization
[http-security-and-network-boundary]: #http-security-and-network-boundary
[shared]: #shared
[shared-categories]: #shared-categories
[configuration]: #configuration
[integrations-and-background-work]: #integrations-and-background-work
[external-integrations]: #external-integrations
[jobs]: #jobs
[resources-and-public-data]: #resources-and-public-data
[testing]: #testing
[test-locations]: #test-locations
[layer-verification]: #layer-verification
[application-isolation]: #application-isolation
[commands]: #commands
[scripts]: #scripts
[build-and-generated-outputs]: #build-and-generated-outputs
[output-organization]: #output-organization
[clean-and-reproducible-build]: #clean-and-reproducible-build
[deployment-and-observability]: #deployment-and-observability
[implementation-stability]: #implementation-stability
[procedures]: #procedures
[create-a-server-project]: #create-a-server-project
[add-an-endpoint-or-feature]: #add-an-endpoint-or-feature
[add-a-cross-domain-operation]: #add-a-cross-domain-operation
[add-database-support]: #add-database-support
[extend-a-growing-layer]: #extend-a-growing-layer
[validation-criteria]: #validation-criteria
[express-routing]: https://expressjs.com/en/5x/guide/routing/
[express-middleware]: https://expressjs.com/en/5x/guide/using-middleware/
[express-errors]: https://expressjs.com/en/5x/guide/error-handling/
[express-migration]: https://expressjs.com/en/guide/migrating-5.html
[express-api]: https://expressjs.com/en/5x/api.html
[express-security]: https://expressjs.com/en/advanced/best-practice-security/
[express-proxies]: https://expressjs.com/en/5x/guide/behind-proxies/
[express-health]: https://expressjs.com/en/advanced/healthcheck-graceful-shutdown/
