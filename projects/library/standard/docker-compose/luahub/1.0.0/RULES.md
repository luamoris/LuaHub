---
version: "1.0.0"
language: en
---

# Docker Compose Standard

This standard governs Compose application models, Compose YAML files and the Docker Compose command-line interface. It establishes language-independent requirements for composing, configuring, running, verifying and maintaining related container services. Image construction and general Docker Engine requirements remain the responsibility of the Docker standard.

## Table of Contents

- [Terminology][terminology]
- [Principles][principles]
- [Scope and Compatibility][scope-and-compatibility]
   - [Authoritative References][authoritative-references]
   - [Supported Implementations][supported-implementations]
- [Project Identity and Organization][project-identity-and-organization]
   - [File Naming and Placement][file-naming-and-placement]
   - [Project Names][project-names]
   - [Relationship to Developer Commands][relationship-to-developer-commands]
- [YAML Configuration][yaml-configuration]
   - [Model Structure][model-structure]
- [Services and Images][services-and-images]
   - [Service Responsibilities][service-responsibilities]
   - [Image and Build][image-and-build]
   - [Process Overrides][process-overrides]
- [Composition and Reuse][composition-and-reuse]
   - [Multiple Files][multiple-files]
   - [Include and Extends][include-and-extends]
   - [Fragments and Extensions][fragments-and-extensions]
- [Profiles and Environment Models][profiles-and-environment-models]
- [Configuration and Interpolation][configuration-and-interpolation]
   - [Model-Time Variables][model-time-variables]
   - [Container Environment][container-environment]
   - [Resolved Configuration][resolved-configuration]
- [Dependencies and Health][dependencies-and-health]
   - [Startup Relationships][startup-relationships]
   - [Health Checks][health-checks]
   - [Restart and Completion][restart-and-completion]
- [Networking][networking]
   - [Service Connectivity][service-connectivity]
   - [Port Exposure][port-exposure]
   - [Shared and External Networks][shared-and-external-networks]
- [Storage][storage]
   - [Service Mounts][service-mounts]
   - [Named and External Volumes][named-and-external-volumes]
   - [Backup and Recovery][backup-and-recovery]
- [Configs and Secrets][configs-and-secrets]
   - [Configs][configs]
   - [Secrets][secrets]
- [Runtime Security and Resources][runtime-security-and-resources]
   - [Service Restrictions][service-restrictions]
   - [Resource Constraints][resource-constraints]
- [Deployment and Development Features][deployment-and-development-features]
   - [Deploy Specification][deploy-specification]
   - [Develop Specification][develop-specification]
   - [Operational Hooks][operational-hooks]
- [Operations][operations]
   - [Command Semantics][command-semantics]
   - [Updates and Release][updates-and-release]
   - [Cleanup][cleanup]
- [Diagnostics and Testing][diagnostics-and-testing]
   - [Observability][observability]
   - [Verification][verification]
- [Resources][resources]
- [Procedures][procedures]
   - [Introduce a Compose Application][introduce-a-compose-application]
   - [Add an Environment Variant][add-an-environment-variant]
   - [Deploy an Update][deploy-an-update]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                  | Definition                                                                                 |
| --------------------- | --------------------------------------------------------------------------------------- |
| Compose Specification | The application model and configuration syntax supported by Compose implementations.    |
| Project               | An identified Compose application instance and its associated resources.                |
| Service               | A declared workload configuration from which containers are created.                    |
| Effective Model       | The resolved application model after file composition, interpolation and normalization. |
| Profile               | A named activation condition for optional services.                                     |
| Override              | A Compose file applied to modify an earlier application model.                          |
| Include               | A Compose mechanism for importing separately resolved application models.               |
| Extension             | An `x-` prefixed reusable or tool-specific configuration element.                          |
| Dependency            | A declared relationship controlling service startup or related operations.              |
| One-shot Task         | A container workload intended to finish rather than run indefinitely.                   |
| Network               | A connectivity resource used by attached services.                                      |
| Volume                | A persistent storage resource referenced by services.                                   |
| Config                | A non-secret configuration source granted to selected services.                         |
| Secret                | A confidential source granted to selected services or build steps.                      |
| External Resource     | A resource whose lifecycle is managed outside the Compose project.                      |
| Replica               | An instance of a service's declared container configuration.                            |
| Orphan                | An existing project container for a service absent from the selected application model. |

## Principles

- Compose MUST represent the actual relationships and runtime needs of an application.
- The Compose Specification and supported Docker Compose behavior MUST govern configuration syntax and semantics.
- Every service, dependency, file, profile and shared resource MUST have an established purpose.
- The effective model MUST be understandable and reproducible from identified inputs.
- Build, configuration, deployment and persistent state MUST have distinguishable responsibilities.
- Optional development and administration services MUST NOT become unintended production workloads.
- Services MUST receive only required network, filesystem, secret and runtime privileges.
- Project operations MUST target the intended application instance without modifying unrelated workloads.
- Persistent state MUST survive ordinary authorized container replacement.
- Successful model validation MUST NOT be confused with successful service execution.

## Scope and Compatibility

### Authoritative References

| Reference                                                 | Responsibility                                    |
| --------------------------------------------------------- | ------------------------------------------------- |
| [Compose file reference][compose-file]                    | Application model and supported attributes.       |
| [Services reference][compose-services]                    | Workload configuration and service relationships. |
| [Compose CLI reference][cli]                              | Command behavior and options.                     |
| [Version and name][version-name]                          | Model version and project identity.               |
| [Compose Build Specification][build]                      | Service build configuration.                      |
| [Compose Deploy Specification][deploy]                    | Optional deployment attributes.                   |
| [Compose Develop Specification][develop]                  | Optional development workflows.                   |
| [Multiple Compose files][multiple]                        | Composition and environment-specific models.      |
| [Interpolation][interpolation]                            | Variable substitution.                            |
| [Environment precedence][env-precedence]                  | Effective container environment.                  |
| [Startup order][startup]                                  | Dependency and readiness behavior.                |
| [Profiles][compose-profiles]                              | Optional service activation.                      |
| [Networking][compose-networking]                          | Service discovery and connectivity.               |
| [Compose production guidance][production]                 | Production configuration and updates.             |
| [Project naming][project-name]                            | Selection and scoping of a project instance.      |
| [Merge rules][merge] and [include][include]               | Composition semantics and path resolution.        |
| [Configs][compose-configs] and [secrets][compose-secrets] | Source definitions and service grants.            |
| [Volumes][volumes]                                        | Managed and external persistent resources.        |
| [Up][up] and [down][down]                                 | Lifecycle and resource removal behavior.          |

- This standard MUST govern Compose files regardless of the application language, framework or repository architecture.
- The YAML standard MUST govern general YAML syntax and compatible presentation rules.
- Compose-specific schema, extensions and resolution rules MUST take precedence over generic YAML assumptions.
- The Docker standard MUST govern Dockerfiles, base images, build execution, image identity, general runtime security and Engine behavior.
- Architecture rules MUST govern repository layout, developer commands and service boundaries.
- Security, testing and documentation standards MUST govern cross-cutting requirements.
- Docker Compose MUST NOT be treated as an automatic replacement for all orchestration systems.
- Swarm, Kubernetes, cloud-specific deployment systems and third-party Compose implementations MUST NOT be assumed equivalent to Docker Compose.

### Supported Implementations

- New unconstrained projects MUST use the maintained Docker CLI plugin interface, `docker compose`, rather than introduce the legacy standalone interface.
- The minimum supported Compose release and relevant Engine or builder requirements MUST be identified where features depend on them.
- Model fields MUST be supported by the actual Compose implementation and target platform.
- The obsolete top-level `version` field MUST NOT be introduced in new Compose files.
- Changing a `version` field MUST NOT be used as a substitute for checking implementation support.
- Unknown attributes, unsupported optional features and validation warnings MUST be evaluated before deployment.
- Experimental features MUST NOT be used as stable deployment contracts without explicit approval.
- Linux-specific settings MUST NOT be copied into Windows workloads without checking their target behavior.
- A Compose file accepted by one implementation MUST NOT be assumed portable to every Compose implementation.

## Project Identity and Organization

### File Naming and Placement

- A new unconstrained primary definition MUST use the conventional name `compose.yaml`.
- Existing recognized names such as `compose.yml` and `docker-compose.yaml` MUST remain acceptable when required by project or tooling compatibility.
- The applicable architecture MUST determine where the primary definition and associated configuration live.
- Compose integration MUST NOT mandate an infrastructure directory or restructure a repository without a real need.
- Additional files MUST be named for their actual role, such as a development override or production overlay.
- An automatic `compose.override.yaml` file MUST contain only behavior intended for implicit selection by ordinary local Compose commands.
- Environment-specific configurations MUST NOT require duplicated complete application models when a simple override is sufficient.
- A single self-contained definition MUST remain acceptable when no actual composition need exists.
- Authored and generated definitions MUST have an identifiable owner and source of truth.

### Project Names

- Project identity MUST be stable for repeated operations on the same deployment.
- Project names MUST comply with Compose naming constraints.
- Distinct deployments or isolated test instances MUST use distinct project identities where sharing would cause conflicts.
- Commands MUST account for Compose's project-name precedence: explicit project-name option, `COMPOSE_PROJECT_NAME`, top-level `name`, and applicable directory-derived defaults.
- Project-directory and file selection MUST be explicit when automatic discovery could select the wrong model.
- A top-level `name` MUST NOT be treated as unconditionally authoritative over CLI or environment overrides.
- Production and test automation MUST NOT depend on an accidental current directory or inherited project environment.
- Project scoping MUST NOT be assumed to isolate resources given explicit unscoped names or marked external.
- Fixed names MUST be assigned only when an actual integration contract requires them.

### Relationship to Developer Commands

- Existing public developer commands MUST remain the project's interface when present.
- Commands MUST select the intended Compose files, project identity, profiles and environment sources.
- `COMMANDS.md` MUST describe the operations when required by the architecture.
- Operational implementation MUST remain in the architecture-defined script location when scripts are warranted.
- Simple direct Compose commands MUST NOT be wrapped in unnecessary abstraction.
- Build, test, deploy and destructive cleanup MUST remain distinguishable operations.
- Compose files MUST NOT be used as a substitute for application documentation or a general workflow engine.

## YAML Configuration

- Compose files MUST follow the official field names, value types and accepted top-level elements.
- New unconstrained authored files MUST use consistent two-space indentation as a YAML-style fallback.
- Mapping order MUST NOT be treated as a startup dependency or configuration precedence rule.
- Keys MUST be unique within the authored mapping before file composition.
- String-valued settings resembling numbers, booleans or null MUST be quoted when necessary to preserve their required type.
- Port mappings and other compact expressions MUST be quoted when their scalar representation could be ambiguous.
- Long syntax MUST be used where it clarifies source, target, permissions or another meaningful distinction.
- Short syntax MUST remain acceptable when simple and unambiguous.
- Comments MUST explain operational constraints rather than duplicate descriptions of every field.
- Arbitrary application-specific keys MUST NOT be added to recognized Compose objects; extensions MUST follow the `x-` prefix mechanism.
- Unused empty resource sections MUST NOT be added merely to mirror a standard template.
- Unsupported YAML tags MUST NOT be introduced; explicitly supported Compose tags MUST follow their documented meaning.

### Model Structure

- The `services` mapping MUST declare the actual workloads of the selected application.
- Network, volume, config and secret definitions MUST be declared when required by references or resource management.
- A top-level declaration MUST NOT be interpreted as granting access to every service.
- Service references MUST resolve in the effective model or follow an explicit supported external-resource contract.
- Resource options MUST match the selected driver or provider.
- The default network and implicit project-managed resources MUST be used when they already satisfy the application's needs.
- Optional deployment, development and extension sections MUST be included only when their features are supported and actually used.

## Services and Images

### Service Responsibilities

- Each service MUST have an identifiable application or operational responsibility.
- Service keys MUST be stable and descriptive within the model.
- Multiple service definitions using the same image MUST represent actual differences in process, purpose or lifecycle.
- Services MUST NOT be duplicated solely to express different environment settings for separate deployments.
- A long-running service MUST have a meaningful foreground lifecycle.
- A task or migration service MUST have a meaningful completion and exit status.
- A service MUST expose only the required application interfaces.
- Fixed `container_name` values MUST be avoided unless an actual external integration requires them.
- A service using `container_name` MUST NOT be assumed scalable to multiple replicas.

### Image and Build

- Every service MUST have an identified image source or valid build definition supported by the implementation.
- Image references MUST comply with Docker's image and registry contracts.
- Local build definitions MUST specify the correct context and any necessary Dockerfile, target or build arguments.
- Build context paths MUST be interpreted under the actual project and composition rules.
- A Dockerfile path in a build definition MUST be resolved according to Compose's build specification.
- The relationship between `image`, `build` and `pull_policy` MUST be deliberate when more than one is present.
- Pull-policy behavior MUST be verified for the supported Compose release rather than inferred from the presence of a `build` section.
- Release deployments MUST use the identified verified image artifact instead of rebuilding from mutable source unintentionally.
- Build secrets, additional contexts, SSH forwarding and platform options MUST follow the Docker standard and supported Compose Build Specification.
- Declared service platform and build platforms MUST agree with the intended output and target runtime.
- An ordinary startup command MUST NOT publish images unless publication has been explicitly authorized through the appropriate operation.

### Process Overrides

- Command and entrypoint overrides MUST represent actual workload differences.
- An omitted or null override MUST NOT be confused with an explicit empty override that suppresses image defaults.
- A command string MUST NOT be assumed to run under a shell merely because it is a string.
- Shell operators and expansion MUST use an explicit supported shell when needed.
- Argument arrays MUST preserve argument boundaries and avoid unintended command interpretation.
- An overridden entrypoint MUST account for its effect on the image's default command.
- `working_dir` and `user` overrides MUST match the runtime filesystem, permissions and workload contract.
- `tty` and `stdin_open` MUST be enabled only for actual interactive requirements.
- Init and signal settings MUST follow the main process's lifecycle and target platform.

## Composition and Reuse

### Multiple Files

- Compose files MUST be applied in a known order.
- Explicit file selection MUST be used for production, CI and other operations where default discovery could introduce an unintended override.
- An override MUST contain only the differences required by its role.
- The effective model MUST be inspected or validated after combining files.
- Paths in ordinary merged files MUST follow the first base file's project path rules unless explicitly configured otherwise.
- An override MUST NOT assume that its own directory becomes the base for every relative path.
- Interpolation MUST be understood as occurring per file before merge.
- Mappings MUST be understood to merge by key; sequence behavior MUST follow the attribute-specific Compose rules.
- `command`, `entrypoint` and `healthcheck.test` MUST be treated as replacement values under the defined merge exceptions.
- Ports, volumes, secrets and configs MUST account for Compose-specific uniqueness keys when merged.
- Adding a new port mapping in an override MUST NOT be assumed to remove earlier mappings.
- Null, empty collections and omitted values MUST NOT be assumed equivalent to deletion.
- The `!reset` and `!override` tags MUST be used only with supported implementations and the documented behavior.
- A security-sensitive override MUST verify the resulting ports, mounts, capabilities and secrets rather than rely on visual inspection of the override alone.

### Include and Extends

- Include MUST be used only when independently maintained submodels justify separate ownership or path resolution.
- Included files MUST be selected from trusted sources.
- Included models MUST resolve their own project-directory and environment inputs according to the include contract.
- Conflicting included resources MUST be resolved deliberately rather than rely on accidental name collision.
- Extends MUST be used only when reusing an existing service definition is useful.
- Dependencies and other referenced resources of an extended service MUST be declared or imported as required; `extends` MUST NOT be assumed to import an entire application.
- Includes, extends and overrides MUST NOT be stacked unnecessarily.
- Remote model references MUST have identifiable trusted origins and stable content identities where required by release policy.
- Circular references and unresolved resources MUST be rejected.

### Fragments and Extensions

- YAML anchors, aliases and `x-` prefixed extension fields MUST be used only when they reduce meaningful duplication.
- Anchor and alias scope MUST remain within the supported YAML document boundary.
- Interpolation MUST NOT be assumed available in anchor names or aliases.
- YAML merge-key usage MUST be limited to Compose-supported mapping reuse; sequence appending MUST NOT be inferred from it.
- Reusable fragments MUST preserve the visibility of security-sensitive service settings.
- Extensions MUST NOT be assumed to affect runtime behavior unless a specific authorized consumer interprets them.
- Deep fragment inheritance MUST NOT obscure the effective service definition.

## Profiles and Environment Models

- Services required for ordinary application operation MUST remain enabled without unnecessary profiles.
- Profiles MUST group optional services or operational tasks that are not always needed.
- Profile names MUST convey purpose, such as diagnostics or tests when those features exist.
- A required dependency MUST be available in every profile combination that activates its dependent service.
- Resources MUST remain valid across supported profile selections.
- Explicitly targeting a profiled service MUST be understood to activate that service and its relevant dependencies without automatically starting every peer sharing the profile.
- Profile activation MUST NOT be treated as an access-control mechanism.
- Deployments MUST explicitly identify supported profile combinations and avoid accidentally activating development tools.
- Profiles MUST NOT be used to represent arbitrary value changes to a service when configuration or overrides are sufficient.
- Separate project instances MUST be used where simultaneous development, testing or production deployments need independent state.
- The same base image and configuration contract MUST be reused across environments where compatible.
- Environment models MUST document genuine differences in ports, mounts, secrets, resources and image selection.

## Configuration and Interpolation

### Model-Time Variables

- Compose model interpolation MUST be distinguished from environment variables present inside containers.
- Required interpolation inputs MUST use a supported required-value expression or another validation mechanism.
- Default expressions MUST be selected with knowledge of the distinction between unset and empty values.
- An unresolved variable MUST NOT silently become an invalid or unsafe configuration.
- Shell variables, default `.env` inputs and explicit `--env-file` inputs MUST follow the actual Compose interpolation precedence.
- Multiple explicit environment files MUST be ordered deliberately when used.
- Shell environment overrides MUST be considered when an environment file appears to define the expected value.
- A value from `.env` MUST NOT be assumed automatically injected into every service.
- Interpolation MUST be applied only where supported, normally YAML values; dynamic mapping keys MUST use supported equal-sign list syntax when required.
- A literal dollar sign that must reach a container-side shell MUST use the documented Compose escaping mechanism.
- Unsupported shell parameter expansions MUST NOT be assumed to work in Compose interpolation.
- Interpolated paths, image references, project names and port values MUST be validated for their intended use.

### Container Environment

- Service environment MUST be set using the supported `environment` and `env_file` mechanisms or image defaults.
- The effective precedence MUST account for explicit run environment overrides, service `environment`, `env_file` entries and image `ENV` defaults.
- A service `environment` entry MUST be understood to override `env_file` for the same key according to supported Compose behavior, including empty or unset forms.
- `env_file` MUST be distinguished from the CLI `--env-file` used for model interpolation.
- Files listed in `env_file` MUST follow the supported file format and path rules.
- Later entries in an ordered `env_file` list MUST be treated according to the documented override behavior.
- Optional `env_file` entries and raw format MUST be used only with supporting implementations.
- Values MUST retain expected types as application strings where required.
- Empty, omitted and inherited values MUST NOT be interchanged without understanding the consumer.
- Projects MUST provide only useful non-secret examples for required environment settings.
- Sensitive environment values MUST NOT be included in committed examples or default production configuration.

### Resolved Configuration

- The effective model MUST be verified with the intended file inputs, project identity, profiles and interpolation sources.
- `docker compose config` output MUST be treated as potentially confidential.
- Environment diagnostics and generated resolved files MUST NOT be published or logged without checking sensitive contents.
- Quiet or appropriately filtered verification MUST be preferred when complete output is unnecessary.
- A successfully normalized model MUST NOT be assumed to establish runtime reachability, correct image contents or valid secret file permissions.
- An effective model used as a release record MUST preserve relevant identity information without disclosing secrets.

## Dependencies and Health

### Startup Relationships

- `depends_on` MUST declare genuine startup dependencies rather than encode architectural associations without lifecycle impact.
- Short-form `depends_on` MUST NOT be treated as a readiness guarantee.
- `service_started` MUST be used only where container startup is sufficient.
- `service_healthy` MUST depend on a working meaningful healthcheck when readiness is required.
- `service_completed_successfully` MUST be used for prerequisite one-shot services whose successful exit is required.
- Dependency relationships MUST NOT contain unsupported cycles.
- Optional dependency behavior MUST be used only when the application can safely run without the dependency and the implementation supports it.
- Application code MUST tolerate relevant dependency restarts and transient failures after initial startup.
- A successful startup ordering MUST NOT be treated as continuous dependency availability.
- Shutdown ordering MUST account for dependencies and application cleanup requirements.

### Health Checks

- A service MUST preserve a suitable image healthcheck or define a service-level check when needed.
- A service-level healthcheck override MUST maintain meaningful test semantics.
- `CMD`, `CMD-SHELL` and `NONE` forms MUST be used according to the supported syntax.
- A shell-based probe MUST have the required shell and tools in the final image.
- Probe intervals, timeouts, retries and startup grace MUST reflect the actual workload.
- Healthchecks MUST NOT leak credentials, cause unnecessary side effects or impose disproportionate load.
- Disabling an inherited probe MUST have a documented reason when dependency or operational behavior relies on health.
- Health MUST be distinguished from externally measured availability and application correctness.
- `docker compose up --wait` MUST NOT be represented as proof of readiness for a workload lacking an adequate healthcheck.
- A dependency condition MUST NOT be assumed to restart or continuously supervise dependents on later health changes.

### Restart and Completion

- A long-running service's restart policy MUST match its failure and maintenance requirements.
- One-shot prerequisite and task services MUST NOT have restart policies that defeat their intended completion behavior.
- Service restart policy MUST be distinguished from `depends_on` restart behavior for explicit Compose-managed dependency updates.
- Dependency restart settings MUST NOT be represented as propagating every runtime-container restart.
- Migration and initialization tasks MUST have defined rerun behavior; container recreation and explicit executions can run them again.
- Task success MUST be established from exit status and application evidence, not merely the existence of a stopped container.
- Restart loops MUST remain visible and MUST NOT conceal persistent configuration failures.

## Networking

### Service Connectivity

- The default project network MUST be sufficient where no additional isolation or topology is needed.
- Custom networks MUST represent actual connectivity or isolation responsibilities.
- Services MUST use supported DNS names or deliberate aliases for communication rather than fixed container IP addresses.
- Network aliases MUST be scoped and unique enough to resolve the intended service.
- Inter-service communication MUST use the appropriate container-side port.
- The same service name on different networks MUST NOT imply global identity.
- Network membership MUST be explicitly restricted when unrelated services must not communicate.
- `internal` networks MUST NOT be treated as a replacement for authentication or comprehensive host firewall policy.
- `network_mode` MUST be used only when its namespace behavior is required.
- Incompatible combinations of `network_mode` and `networks` MUST NOT be authored.

### Port Exposure

- `ports` MUST be used only when access from outside the service network is required.
- `expose` MUST NOT be confused with host publication or an access-control firewall.
- Service-to-service access MUST NOT require exposing a database or administrative port publicly.
- Host bind addresses MUST match authorized access requirements.
- Published port values MUST account for conflicts among host applications, projects and replicas.
- Host IP binding support and actual firewall behavior MUST be verified for the Engine and environment.
- A local-only interface MUST use an appropriate loopback binding and verify its reachability boundary.
- Production TLS, reverse proxies and public routing MUST follow the actual infrastructure and application security requirements.
- Overrides MUST verify the complete effective port list before deployment.

### Shared and External Networks

- An external network MUST have an identified owner and intended cross-project communication policy.
- External network names MUST match existing resources.
- Project-prefixed naming MUST NOT be assumed for explicitly named or external networks.
- Cross-project DNS aliases MUST avoid conflicts and unauthorized connectivity.
- External network creation and deletion MUST be managed outside ordinary project lifecycle commands.
- Driver, addressing and attachment options MUST be compatible with the target implementation.

## Storage

### Service Mounts

- Persistent data MUST use an identified named volume, authorized bind mount or supported external storage.
- Container writable layers and anonymous volumes MUST NOT be the sole basis for important durable state.
- Mount sources and targets MUST reflect actual paths, resource names and required permissions.
- Long mount syntax MUST be used when source type, read-only access or validation needs would otherwise be unclear.
- Unintended host-directory creation MUST be prevented when the mount depends on an existing path and the implementation supports that control.
- An application directory in an image MUST NOT be accidentally obscured by a bind mount.
- Production application code MUST remain in the verified image unless an explicitly approved runtime code-delivery contract requires another source.
- Temporary storage MUST match the workload's persistence and resource constraints.
- Read-only mount behavior MUST be used where the workload needs no write access.
- Multiple services sharing writable storage MUST have compatible concurrent-access semantics.

### Named and External Volumes

- Each named volume MUST have a clear data owner and lifecycle.
- Using a volume with an explicit name MUST account for the loss of ordinary project name scoping.
- A volume marked external MUST exist under the intended name and be maintained by its identified owner.
- External volume configuration MUST NOT include unsupported creation attributes.
- Volume reuse across environments MUST be deliberate and authorized.
- Project identity changes MUST account for their effect on volume names and the data selected at startup.
- Volume drivers and options MUST be supported by the actual infrastructure.
- Changing a volume source MUST NOT silently replace durable application state with an empty volume.

### Backup and Recovery

- Compose lifecycle operations MUST preserve the persistent data required by the application.
- A deployment plan MUST distinguish container replacement, volume renewal and deliberate data deletion.
- Ordinary `down` operations MUST NOT include volume removal flags for a persistent workload.
- Anonymous-volume renewal MUST NOT be used casually to solve production storage issues.
- Backup and restore MUST use application-consistent procedures defined by the data owner.
- Data migrations MUST establish compatibility, failure handling and rollback requirements.
- A prior image reference MUST NOT be claimed sufficient for rollback after incompatible state changes.
- Verification MUST account for data ownership and permissions after replacement.

## Configs and Secrets

### Configs

- Non-secret file configuration MUST use a supported config or read-only mount mechanism when appropriate.
- Top-level config declarations MUST NOT imply automatic access by every service.
- Per-service config grants MUST identify required sources and target locations.
- Config targets MUST NOT obscure unrelated files or conflict with other mounts.
- Config file modes and ownership MUST be verified against implementation-specific limitations.
- Config contents MUST remain separate from confidential material and validated by their consumer.
- Configuration changes MUST follow the application's reload or replacement contract rather than assume automatic reload.

### Secrets

- Confidential values MUST use the approved secret delivery mechanism.
- Secrets MUST NOT be stored as literal Compose environment values, build arguments or committed environment files.
- Top-level secrets MUST be granted only to the services or builds that require them.
- Runtime service grants MUST be distinguished from build secret grants.
- Secret sources MUST have an authorized lifecycle and access policy.
- Secret file paths and target locations MUST match the workload and operating system.
- Local Compose file-backed secrets MUST NOT be represented as a managed encrypted secret store.
- File ownership, permissions and supported `uid`, `gid` and `mode` behavior MUST be verified, including limitations of bind-mounted sources.
- Environment-based secret sources MUST be used only where supported by the implementation.
- A service MUST NOT dump a secret value merely to verify whether it is present.
- Secret rotation MUST define how consumers reload or recreate containers and how obsolete material is revoked.
- External secrets MUST be resolved by the intended platform before relying on them.

## Runtime Security and Resources

### Service Restrictions

- Services MUST follow the least-privilege requirements of the Docker standard.
- User overrides MUST preserve required access without unnecessary root execution.
- Privileged mode, host namespaces, socket mounts and device access MUST NOT be enabled without a real approved requirement.
- Linux capabilities and `no-new-privileges` settings MUST reflect the actual process needs.
- Read-only root filesystems MUST be used where compatible, with explicitly required writable locations.
- Security options MUST remain supported by the selected host, Engine and service.
- Labels and extension fragments MUST NOT conceal privilege differences.
- A privileged diagnostics profile MUST NOT be activated unintentionally in production.
- Untrusted Compose files MUST be reviewed before running commands that can build images, mount host paths or start workloads.

### Resource Constraints

- Shared-host service models MUST define required resource constraints according to actual workload budgets.
- CPU, memory, process and temporary-storage settings MUST use the supported units and attributes.
- Service-level settings and overlapping deploy resource settings MUST be consistent where the specification requires consistency.
- A deployment option accepted by the parser MUST NOT be assumed enforced by the target platform.
- Logging limits MUST account for the selected log driver and expected output.
- Resource limits MUST NOT be copied as universal defaults without checking workload behavior.
- Replica counts MUST fit available resources, port allocations and persistent-data semantics.
- Resource exhaustion MUST have observable behavior and an appropriate operational response.

## Deployment and Development Features

### Deploy Specification

- Deployment attributes MUST be used only when the actual Compose implementation or target platform supports them.
- The presence of `deploy` MUST NOT be treated as proof that replicas, placement, limits, reservations, update or rollback policies are implemented.
- Local Docker Compose MUST NOT be assumed to provide Swarm-style rolling updates, scheduling or high availability.
- Replica settings MUST agree with fixed naming, port exposure and storage compatibility.
- Service scaling MUST account for application state, leader election and concurrent work where relevant.
- Update and rollback settings MUST have verified runtime semantics before they become operational guarantees.

### Develop Specification

- Development-only mounts, sync rules and watch actions MUST remain scoped to supported development workflows.
- Watch features MUST be used only with implementations that support their configured actions.
- Watch and bind-mount behavior MUST NOT be assumed interchangeable.
- Sync targets and ignore patterns MUST preserve required runtime files and avoid exposing confidential sources.
- Rebuild, restart and synchronization actions MUST match the application's reload behavior.
- Development convenience settings MUST NOT appear in the production effective model unless explicitly necessary.
- Debug access and live editing MUST NOT become untracked production modifications.

### Operational Hooks

- Lifecycle hooks MUST be used only when supported and required by the workload.
- A post-start hook MUST NOT be assumed to execute before the main application starts.
- A pre-stop hook MUST NOT be relied upon for every possible termination event.
- Hook commands MUST use only authorized privileges, secrets and filesystem access.
- Hook failure semantics and timing MUST be verified before depending on them.
- Application migrations and required prerequisite work MUST use a mechanism with explicit completion and failure behavior.

## Operations

### Command Semantics

| Operation | Responsibility                                                             |
| --------- | -------------------------------------------------------------------------- |
| `config`    | Resolve and validate the selected application model.                       |
| `build`     | Construct selected service images according to their build definitions.    |
| `pull`      | Retrieve selected service images without starting containers.              |
| `up`        | Create, recreate and start the selected service application as required.   |
| `start`     | Start existing stopped service containers.                                 |
| `stop`      | Stop selected service containers without removing them.                    |
| `restart`   | Restart existing service containers; not a configuration-update operation. |
| `run`       | Execute a new one-off container based on a service definition.             |
| `exec`      | Execute a command inside an already-running service container.             |
| `ps`        | Inspect service-container state.                                           |
| `logs`      | Retrieve available service output.                                         |
| `down`      | Stop and remove selected project resources according to its options.       |

- Operations MUST target the authorized Docker context, project, files and profiles.
- Commands MUST use the correct operation for their intended effect rather than treat all lifecycle verbs as interchangeable.
- Automated commands MUST explicitly select noninteractive behavior when required.
- One-off tasks MUST account for `run`'s dependency, port-publication and container-removal behavior.
- `exec` MUST NOT be used to permanently modify an image's authoritative application files.
- Usage of `--no-deps`, `--no-recreate`, `--force-recreate` and similar flags MUST reflect verified dependency and update needs.
- Image building, pulling, publishing and starting services MUST remain distinct when their authorization or failure boundaries differ.
- Compose command failure MUST be propagated to calling scripts rather than ignored.
- Diagnostic commands MUST NOT reveal secrets through complete configuration, environment or log dumps.

### Updates and Release

- Production deployments MUST select the intended verified image references and effective production model.
- Required data compatibility and recovery conditions MUST be established before changing running services.
- Relevant image or configuration changes MUST be applied by container recreation when required.
- `restart` and `start` MUST NOT be represented as applying changed Compose configuration.
- An image pull MUST NOT be represented as a running deployment.
- The deployment procedure MUST account for affected dependencies and any migration tasks.
- Targeted service updates MUST verify compatibility with running peers.
- Availability requirements MUST account for recreation downtime on the actual deployment platform.
- A local Compose update MUST NOT be described as guaranteed zero downtime.
- The outcome MUST be verified using relevant health, service smoke tests, task status and data checks.
- Rollback MUST select compatible previous image identities, configuration and data assumptions.
- Release records MUST retain the actual deployed image identities and effective non-secret configuration inputs.

### Cleanup

- Ordinary `stop` or `down` operations MUST be scoped to the intended project.
- Container deletion, image deletion, volume deletion and global Engine cleanup MUST remain separate decisions.
- `down --volumes` MUST NOT be part of routine shutdown of a stateful application.
- External networks and volumes MUST be managed by their external owner rather than assume Compose teardown removes them.
- Orphan removal MUST be authorized and checked against the selected file set and profiles.
- Removing assistance or debug services from a temporary model MUST NOT accidentally delete active workloads in another supported model.
- Broad `system prune` MUST NOT be used as a Compose project cleanup operation.
- Failed or partial deployments MUST NOT be cleaned up by deleting durable state merely to obtain a successful restart.

## Diagnostics and Testing

### Observability

- Services MUST retain meaningful process output, status and health evidence.
- Diagnostics MUST distinguish failed build, failed dependency, failed startup, unhealthy service, exited task and resource exhaustion.
- Project-level logs MUST be interpreted with the corresponding service and container context.
- Log retention MUST match operational requirements and protect sensitive content.
- An application MUST NOT be considered available solely because its container is running.
- Monitoring of external availability MUST be provided separately when required.
- Operational documentation MUST identify the expected service states and relevant verification commands.

### Verification

- Applicable testing rules MUST govern test preparation and authorized execution.
- Static checks MUST validate YAML and relevant references before the actual Compose implementation resolves the model.
- Each supported file combination and profile model MUST be verified by the supported Compose implementation where available.
- Tests MUST include required-variable failure, configuration precedence and merge behavior when those mechanisms affect deployment.
- Build and runtime verification MUST use the intended targets and service images.
- Dependency tests MUST check relevant startup conditions and one-shot task failures.
- Runtime verification MUST cover actual service discovery, port exposure and access boundaries when used.
- Stateful services MUST verify persistence across ordinary recreation and recovery where required.
- Security tests MUST account for effective privileged options, secret grants, host mounts and network exposure.
- Isolated integration tests MUST use distinct project names and disposable resources where possible.
- Test commands MUST NOT modify unrelated containers, networks or volumes.
- A successful `config` command, YAML parse or static check MUST NOT be described as successful runtime verification.
- Unavailable validation tools, unsupported configurations and unexecuted tests MUST be reported accurately.

## Resources

The resources use illustrative Linux-container workloads and mutable development image tags. Replace tags with approved release image references, adapt operational settings to the actual workloads, and select each example explicitly. These examples do not define a universal service architecture.

| Resource | File                                                                      |
| -------- | ------------------------------------------------------------------------- |
| Example  | [base.exm.yaml][examples-base-exm-yaml]                                   |
| Example  | [build.exm.Dockerfile][examples-build-exm-dockerfile]                     |
| Example  | [build.exm.yaml][examples-build-exm-yaml]                                 |
| Example  | [compose-operations.exm.md][examples-compose-operations-exm-md]           |
| Example  | [configs-secrets.exm.yaml][examples-configs-secrets-exm-yaml]             |
| Example  | [dependencies.exm.yaml][examples-dependencies-exm-yaml]                   |
| Example  | [dependency-profiles.exm.md][examples-dependency-profiles-exm-md]         |
| Example  | [development.exm.yaml][examples-development-exm-yaml]                     |
| Example  | [environment-and-secrets.exm.md][examples-environment-and-secrets-exm-md] |
| Example  | [interpolation.exm.env][examples-interpolation-exm-env]                   |
| Example  | [interpolation.exm.yaml][examples-interpolation-exm-yaml]                 |
| Example  | [local-build.exm.md][examples-local-build-exm-md]                         |
| Example  | [override-resolution.exm.md][examples-override-resolution-exm-md]         |
| Example  | [persistence.exm.yaml][examples-persistence-exm-yaml]                     |
| Example  | [release-and-recovery.exm.md][examples-release-and-recovery-exm-md]       |
| Example  | [reuse.exm.yaml][examples-reuse-exm-yaml]                                 |
| Example  | [runtime.exm.env][examples-runtime-exm-env]                               |
| Example  | [service.exm.yaml][examples-service-exm-yaml]                             |
| Example  | [settings.exm.txt][examples-settings-exm-txt]                             |
| Example  | [volume-lifecycle.exm.md][examples-volume-lifecycle-exm-md]               |
| Template | [deployment-contract.tmp.md][templates-deployment-contract-tmp-md]        |
| Template | [environment.tmp.env][templates-environment-tmp-env]                      |
| Template | [override.tmp.yaml][templates-override-tmp-yaml]                          |
| Template | [service.tmp.yaml][templates-service-tmp-yaml]                            |

## Procedures

### Introduce a Compose Application

Prerequisites: the application workloads, image contracts, target Compose implementation and runtime environment are known.

1. Establish service responsibilities, dependencies, durable state and required communication.
2. Choose a project identity and conventional primary definition.
3. Declare the smallest complete model with compatible image sources and configuration inputs.
4. Add optional resources, profiles or overrides only where justified.
5. Establish the authorized command interface and verify the resolved model.
6. Verify startup, access boundaries, termination and persistence as relevant.

Result: an identifiable Compose application with an understandable service and resource contract.

### Add an Environment Variant

Prerequisites: the base model and real environment differences are known.

1. Determine whether interpolation, an override or an independent project identity is needed.
2. Keep the existing common service definitions authoritative.
3. Define only the required changes in the chosen mechanism.
4. Resolve the effective model using the actual files, variables and profiles.
5. Check security-sensitive settings and verify the environment's relevant runtime behavior.

Result: an environment-specific model without unintended inherited settings or unnecessary duplication.

### Deploy an Update

Prerequisites: an authorized target project, approved image identities, supported model and relevant recovery plan.

1. Resolve the intended Compose project and production inputs.
2. Validate the effective model and compatibility of configuration, images and persistent data.
3. Retrieve or prepare the verified images without starting unrelated workloads.
4. Execute the authorized update and prerequisite tasks.
5. Verify the affected service states, readiness, external interfaces and durable data as required.
6. Record the deployment outcome or execute the defined recovery procedure.

Result: a verified deployment or an accurately reported recovery outcome.

## Validation Criteria

| Requirement                                                                | Verification condition                                                                          |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [Principles][principles]                                                   | Service purpose, configuration, state and authorization boundaries are established.             |
| [Scope and Compatibility][scope-and-compatibility]                         | Supported implementation, platform and specification features are identified.                   |
| [Project Identity and Organization][project-identity-and-organization]     | File selection, project naming and developer interfaces match actual ownership.                 |
| [YAML Configuration][yaml-configuration]                                   | Document syntax, resource declarations and Compose attributes are valid.                        |
| [Services and Images][services-and-images]                                 | Each service uses the intended image, startup command and runtime configuration.                |
| [Composition and Reuse][composition-and-reuse]                             | File merging, path resolution and fragment reuse preserve intended effective settings.          |
| [Profiles and Environment Models][profiles-and-environment-models]         | Supported profile combinations and environment isolation are deliberate.                        |
| [Configuration and Interpolation][configuration-and-interpolation]         | Resolved variables and service settings match the intended source and precedence.               |
| [Dependencies and Health][dependencies-and-health]                         | Startup conditions, task completion, health and restart semantics meet workload needs.          |
| [Networking][networking]                                                   | Effective network membership, discovery and published endpoints match authorized communication. |
| [Storage][storage]                                                         | Persistent resources, mounts, ownership and recovery preserve required state.                   |
| [Configs and Secrets][configs-and-secrets]                                 | Non-secret files and confidential inputs reach only authorized consumers.                       |
| [Runtime Security and Resources][runtime-security-and-resources]           | Privileges and resource budgets are supported and appropriate.                                  |
| [Deployment and Development Features][deployment-and-development-features] | Optional features have verified implementation behavior and environment scope.                  |
| [Operations][operations]                                                   | Commands target the correct model and protect deployment and data integrity.                    |
| [Diagnostics and Testing][diagnostics-and-testing]                         | Actual model, runtime and security validation status is accurately identified.                  |

<!-- LINKS -->

[examples-base-exm-yaml]: ./examples/base.exm.yaml
[examples-build-exm-dockerfile]: ./examples/build.exm.Dockerfile
[examples-build-exm-yaml]: ./examples/build.exm.yaml
[examples-compose-operations-exm-md]: ./examples/compose-operations.exm.md
[examples-configs-secrets-exm-yaml]: ./examples/configs-secrets.exm.yaml
[examples-dependencies-exm-yaml]: ./examples/dependencies.exm.yaml
[examples-dependency-profiles-exm-md]: ./examples/dependency-profiles.exm.md
[examples-development-exm-yaml]: ./examples/development.exm.yaml
[examples-environment-and-secrets-exm-md]: ./examples/environment-and-secrets.exm.md
[examples-interpolation-exm-env]: ./examples/interpolation.exm.env
[examples-interpolation-exm-yaml]: ./examples/interpolation.exm.yaml
[examples-local-build-exm-md]: ./examples/local-build.exm.md
[examples-override-resolution-exm-md]: ./examples/override-resolution.exm.md
[examples-persistence-exm-yaml]: ./examples/persistence.exm.yaml
[examples-release-and-recovery-exm-md]: ./examples/release-and-recovery.exm.md
[examples-reuse-exm-yaml]: ./examples/reuse.exm.yaml
[examples-runtime-exm-env]: ./examples/runtime.exm.env
[examples-service-exm-yaml]: ./examples/service.exm.yaml
[examples-settings-exm-txt]: ./examples/settings.exm.txt
[examples-volume-lifecycle-exm-md]: ./examples/volume-lifecycle.exm.md
[templates-deployment-contract-tmp-md]: ./templates/deployment-contract.tmp.md
[templates-environment-tmp-env]: ./templates/environment.tmp.env
[templates-override-tmp-yaml]: ./templates/override.tmp.yaml
[templates-service-tmp-yaml]: ./templates/service.tmp.yaml
[terminology]: #terminology
[principles]: #principles
[scope-and-compatibility]: #scope-and-compatibility
[authoritative-references]: #authoritative-references
[supported-implementations]: #supported-implementations
[project-identity-and-organization]: #project-identity-and-organization
[file-naming-and-placement]: #file-naming-and-placement
[project-names]: #project-names
[relationship-to-developer-commands]: #relationship-to-developer-commands
[yaml-configuration]: #yaml-configuration
[model-structure]: #model-structure
[services-and-images]: #services-and-images
[service-responsibilities]: #service-responsibilities
[image-and-build]: #image-and-build
[process-overrides]: #process-overrides
[composition-and-reuse]: #composition-and-reuse
[multiple-files]: #multiple-files
[include-and-extends]: #include-and-extends
[fragments-and-extensions]: #fragments-and-extensions
[profiles-and-environment-models]: #profiles-and-environment-models
[configuration-and-interpolation]: #configuration-and-interpolation
[model-time-variables]: #model-time-variables
[container-environment]: #container-environment
[resolved-configuration]: #resolved-configuration
[dependencies-and-health]: #dependencies-and-health
[startup-relationships]: #startup-relationships
[health-checks]: #health-checks
[restart-and-completion]: #restart-and-completion
[networking]: #networking
[service-connectivity]: #service-connectivity
[port-exposure]: #port-exposure
[shared-and-external-networks]: #shared-and-external-networks
[storage]: #storage
[service-mounts]: #service-mounts
[named-and-external-volumes]: #named-and-external-volumes
[backup-and-recovery]: #backup-and-recovery
[configs-and-secrets]: #configs-and-secrets
[configs]: #configs
[secrets]: #secrets
[runtime-security-and-resources]: #runtime-security-and-resources
[service-restrictions]: #service-restrictions
[resource-constraints]: #resource-constraints
[deployment-and-development-features]: #deployment-and-development-features
[deploy-specification]: #deploy-specification
[develop-specification]: #develop-specification
[operational-hooks]: #operational-hooks
[operations]: #operations
[command-semantics]: #command-semantics
[updates-and-release]: #updates-and-release
[cleanup]: #cleanup
[diagnostics-and-testing]: #diagnostics-and-testing
[observability]: #observability
[verification]: #verification
[resources]: #resources
[procedures]: #procedures
[introduce-a-compose-application]: #introduce-a-compose-application
[add-an-environment-variant]: #add-an-environment-variant
[deploy-an-update]: #deploy-an-update
[validation-criteria]: #validation-criteria
[compose-file]: https://docs.docker.com/reference/compose-file/
[compose-services]: https://docs.docker.com/reference/compose-file/services/
[cli]: https://docs.docker.com/reference/cli/docker/compose/
[version-name]: https://docs.docker.com/reference/compose-file/version-and-name/
[build]: https://docs.docker.com/reference/compose-file/build/
[deploy]: https://docs.docker.com/reference/compose-file/deploy/
[develop]: https://docs.docker.com/reference/compose-file/develop/
[multiple]: https://docs.docker.com/compose/how-tos/multiple-compose-files/
[interpolation]: https://docs.docker.com/reference/compose-file/interpolation/
[env-precedence]: https://docs.docker.com/compose/how-tos/environment-variables/envvars-precedence/
[startup]: https://docs.docker.com/compose/how-tos/startup-order/
[compose-profiles]: https://docs.docker.com/compose/how-tos/profiles/
[compose-networking]: https://docs.docker.com/compose/how-tos/networking/
[production]: https://docs.docker.com/compose/how-tos/production/
[merge]: https://docs.docker.com/reference/compose-file/merge/
[include]: https://docs.docker.com/reference/compose-file/include/
[compose-secrets]: https://docs.docker.com/reference/compose-file/secrets/
[compose-configs]: https://docs.docker.com/reference/compose-file/configs/
[up]: https://docs.docker.com/reference/cli/docker/compose/up/
[down]: https://docs.docker.com/reference/cli/docker/compose/down/
[project-name]: https://docs.docker.com/compose/how-tos/project-name/
[volumes]: https://docs.docker.com/reference/compose-file/volumes/
