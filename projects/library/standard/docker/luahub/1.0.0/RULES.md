---
version: "1.0.0"
language: en
---

# Docker Standard

This standard governs Dockerfiles, Docker build contexts, container images, Docker Engine usage and image delivery. It is independent of the application language, framework and project architecture. Docker Compose service definitions and multi-container orchestration are outside its scope.

## Table of Contents

- [Terminology][terminology]
- [Principles][principles]
- [Scope and Compatibility][scope-and-compatibility]
   - [Authoritative References][authoritative-references]
   - [Supported Environments][supported-environments]
- [Project Integration][project-integration]
   - [File Ownership and Placement][file-ownership-and-placement]
   - [Build and Runtime Boundaries][build-and-runtime-boundaries]
- [Dockerfile Presentation][dockerfile-presentation]
- [Build Context][build-context]
   - [Context Selection][context-selection]
   - [Ignore Rules][ignore-rules]
- [Base Images and Dependencies][base-images-and-dependencies]
   - [Base Image Selection][base-image-selection]
   - [Version Identity][version-identity]
   - [Dependency Installation][dependency-installation]
- [Dockerfile Instructions][dockerfile-instructions]
   - [`FROM`, `ARG` and `ENV`][from-arg-and-env]
   - [`WORKDIR` and Paths][workdir-and-paths]
   - [`COPY` and `ADD`][copy-and-add]
   - [`RUN`][run]
   - [`USER` and Permissions][user-and-permissions]
   - [Metadata and Other Instructions][metadata-and-other-instructions]
- [Build Stages and Artifacts][build-stages-and-artifacts]
- [Build Cache and Reproducibility][build-cache-and-reproducibility]
   - [Cache Behavior][cache-behavior]
   - [Reproducibility and Freshness][reproducibility-and-freshness]
- [Multi-Platform Builds][multi-platform-builds]
- [Build Secrets and Trust][build-secrets-and-trust]
- [Runtime Process and Lifecycle][runtime-process-and-lifecycle]
   - [`ENTRYPOINT` and `CMD`][entrypoint-and-cmd]
   - [Foreground Execution][foreground-execution]
   - [Stop and Restart][stop-and-restart]
   - [Health Checks][health-checks]
- [Runtime Configuration][runtime-configuration]
- [Storage and Persistence][storage-and-persistence]
   - [Writable Layer and Volumes][writable-layer-and-volumes]
   - [Bind Mounts and Temporary Storage][bind-mounts-and-temporary-storage]
   - [Backups and Recovery][backups-and-recovery]
- [Networking][networking]
- [Runtime Security][runtime-security]
   - [Host and Daemon][host-and-daemon]
   - [Least Privilege][least-privilege]
   - [Resource Controls][resource-controls]
- [Diagnostics and Operations][diagnostics-and-operations]
   - [Logging and Monitoring][logging-and-monitoring]
   - [Safe Maintenance][safe-maintenance]
- [Image Identity and Distribution][image-identity-and-distribution]
   - [Naming and Metadata][naming-and-metadata]
   - [Registry and Supply Chain][registry-and-supply-chain]
   - [Release and Rollback][release-and-rollback]
- [Testing and Verification][testing-and-verification]
- [Resources][resources]
- [Procedures][procedures]
   - [Introduce Docker to a Project][introduce-docker-to-a-project]
   - [Prepare a Release Image][prepare-a-release-image]
   - [Replace a Running Container][replace-a-running-container]
- [Validation Criteria][validation-criteria]

## Terminology

| Term           | Definition                                                                                   |
| -------------- | ----------------------------------------------------------------------------------------- |
| Image          | Content-addressed filesystem layers and image configuration used to create containers.    |
| Container      | An instance of an image with runtime configuration and its own lifecycle.                 |
| Dockerfile     | Instructions describing the construction of an image.                                     |
| Build Context  | Files and other inputs made available to a build.                                         |
| BuildKit       | Docker's build backend with support for advanced build operations.                        |
| Buildx         | Docker CLI plugin for selecting builders and executing BuildKit builds.                   |
| Stage          | A build instruction sequence beginning with `FROM`.                                         |
| Base Image     | Starting image or empty `scratch` filesystem for a stage.                                   |
| Layer          | A filesystem change set contributing to an image.                                         |
| Tag            | A human-readable image reference that can be reassigned.                                  |
| Digest         | A content identifier for an image manifest, index or other addressed artifact.            |
| Image Index    | An index referencing image manifests, commonly for different target platforms.            |
| Registry       | A service for storing and distributing images and related artifacts.                      |
| Entrypoint     | The configured executable and fixed arguments for container startup.                      |
| Writable Layer | Container-specific filesystem changes that are not inherently durable across replacement. |
| Volume         | Storage managed by the Docker daemon independently of a container's writable layer.       |
| Bind Mount     | A mount of a path from the Docker daemon host into a container.                           |
| Health Status  | Result of a configured container health probe.                                            |
| SBOM           | Software bill of materials listing identified software components.                        |
| Provenance     | Build-origin and process metadata associated with an artifact.                            |

## Principles

- Docker usage MUST follow official syntax, behavior and supported platform constraints.
- Image construction, artifact distribution, runtime configuration and application execution MUST have distinct responsibilities.
- Images MUST contain only the software and resources necessary for their declared purpose.
- Builds and releases MUST have identifiable inputs, outputs and dependency versions.
- Containers MUST be replaceable without unplanned loss of durable data.
- Runtime privileges, network exposure and host access MUST be restricted to actual requirements.
- Secrets MUST remain outside distributable image contents and unauthorized logs.
- Failure, termination, health and resource exhaustion MUST have defined behavior.
- Every additional stage, tool, container and operational mechanism MUST serve an established requirement.
- A Docker container MUST NOT be assumed equivalent to a virtual machine or a sufficient security boundary for arbitrary hostile code.

## Scope and Compatibility

### Authoritative References

| Reference                                                                | Responsibility                                        |
| ------------------------------------------------------------------------ | ----------------------------------------------------- |
| [Dockerfile reference][dockerfile]                                       | Instruction syntax, evaluation and frontend features. |
| [Docker build best practices][best-practices]                            | Image construction and maintainability.               |
| [Docker CLI reference][cli]                                              | Command-line interfaces and supported options.        |
| [Docker Engine security][engine-security]                                | Daemon trust and isolation considerations.            |
| [Docker storage][storage]                                                | Runtime filesystem and persistence mechanisms.        |
| [Docker networking][network]                                             | Container connectivity and network drivers.           |
| [Docker BuildKit][buildkit]                                              | Build backend behavior and capabilities.              |
| [Multi-stage builds][multi-stage]                                        | Separation of build outputs and runtime stages.       |
| [Cache optimization][cache] and [cache invalidation][cache-invalidation] | Cache inputs, invalidation and optimization.          |
| [Multi-platform builds][multi-platform]                                  | Build strategies and output compatibility.            |
| [Build secrets][build-secrets]                                           | Temporary build credentials.                          |
| [Port publishing][ports]                                                 | Host address bindings and network exposure.           |
| [Seccomp profiles][seccomp] and [rootless mode][rootless]                | Linux-specific security controls.                     |
| [Build checks][checks]                                                   | Static build configuration checks.                    |
| [Build attestations][attestations]                                       | SBOM and provenance metadata.                         |

- This standard MUST govern Docker integration in desktop, server, web, library and other projects when Docker is actually used.
- Applicable language standards MUST govern application code, dependency manifests and embedded scripts.
- Applicable architecture rules MUST govern repository layout, developer commands and service responsibilities.
- Security, testing and documentation standards MUST govern cross-cutting requirements.
- Docker Compose, Swarm, Kubernetes, cloud platforms and CI products MUST NOT be imposed by this standard.
- Docker Desktop features MUST NOT be assumed to exist on a standalone Docker Engine installation.
- Docker-compatible third-party runtimes MUST NOT be represented as fully interchangeable without verification.

### Supported Environments

- The required Docker Engine, CLI, builder, frontend, target operating system and CPU architecture MUST be identifiable when they affect behavior.
- New builds MUST use a supported BuildKit-capable toolchain unless an existing compatibility constraint requires otherwise.
- Dockerfile frontend features MUST match the selected frontend version and builder capabilities.
- A Linux-container instruction or command MUST NOT be assumed valid for Windows containers.
- Platform-dependent behavior involving mounts, paths, signals, permissions and networking MUST follow the actual target environment.
- Windows container host/image compatibility and isolation mode MUST follow the supported platform contract.
- Experimental options MUST NOT be treated as stable deployment interfaces.
- Official version-specific constraints MUST take precedence over local defaults.

## Project Integration

### File Ownership and Placement

- A conventional Dockerfile MUST be named `Dockerfile` when no project or tool requirement specifies otherwise.
- Additional Dockerfiles MUST have names that identify a real purpose, image or build target.
- Multiple Dockerfiles MUST NOT duplicate the same image recipe merely to represent environment variables or runtime settings.
- The effective build context and its Dockerfile location MUST be established independently.
- Docker-related resources MUST stay near their owner or in the architecture-defined infrastructure location.
- Existing project directories MUST NOT be reorganized solely because Docker is introduced.
- An optional Docker integration MUST NOT force unused services, empty directories or unrelated tooling into a project.
- Generated Dockerfiles MUST have an identifiable generator and source; they MUST NOT become independently maintained copies.

### Build and Runtime Boundaries

- Build inputs MUST be distinguished from runtime configuration and persistent data.
- Public developer commands MUST use the project's established command interface when present.
- Commands MUST select their intended context, Dockerfile, target and image reference without relying on an accidental working directory.
- Build, test, publish and deployment operations MUST retain distinct authorization and failure boundaries.
- An image build MUST NOT deploy or publish an image unless the requested operation explicitly includes that behavior.
- Containerized development MUST NOT be required merely because distribution uses Docker.
- Required environment-specific differences MUST be represented in supported configuration rather than duplicated application implementations.

## Dockerfile Presentation

- Dockerfile syntax and official conventions MUST take precedence over unrelated LuaHub source formatting.
- Instruction keywords MUST use uppercase in newly authored files for consistent readability.
- Stage aliases MUST use descriptive lowercase names when aliases are needed.
- Instructions MUST use conventional Dockerfile layout with one logical instruction per line, allowing continuations when needed.
- Continued shell commands MUST use consistent indentation and the correct escape syntax for the selected frontend and shell.
- Long instructions MUST be split only where semantics and parsing remain correct.
- Blank lines MUST separate meaningful stages or instruction groups, not every instruction.
- Comments MUST explain non-obvious constraints, dependencies or tradeoffs rather than restate each line.
- Parser directives MUST appear before ordinary instructions or comments as required by the frontend.
- The syntax directive MUST select a supported frontend when required by the build.
- The escape directive MUST be used only when appropriate for the file and target; Dockerfile escaping and shell escaping MUST NOT be confused.
- Mandatory headers from unrelated language standards MUST NOT be injected ahead of parser directives.
- UTF-8 and LF MUST be the fallback for new unconstrained Dockerfiles; target-tool requirements MUST be preserved.
- Generated or externally controlled files MUST NOT be rewritten just to enforce presentation preferences.
- Embedded scripts MUST retain their own language semantics, including indentation, quoting and line endings.

## Build Context

### Context Selection

- A build MUST receive the smallest practical context containing its required inputs.
- A Dockerfile path MUST NOT be assumed to define the context root.
- Local, remote, Git and named contexts MUST be selected deliberately and their trust boundaries established.
- Remote sources MUST use verified identities and immutable revisions when required for release reproducibility.
- Additional named contexts MUST be introduced only when actual build dependencies require them.
- Inputs outside the main context MUST be imported through a supported explicit mechanism, not accidental host-path assumptions.
- Generated inputs MUST be present before the stage that consumes them or produced by an identified earlier stage.
- Changes to context layout MUST account for every `COPY`, `ADD` and build mount source.

### Ignore Rules

- A context with unrelated, confidential or unnecessarily large files MUST have appropriate ignore rules or a narrower context.
- `.dockerignore` patterns MUST follow Docker's matching rules, not assumptions derived from `.gitignore`.
- Dockerfile-specific ignore files MUST be named and placed according to Docker's supported convention.
- A Dockerfile-specific ignore file MUST be evaluated as the effective override rather than assumed to merge with the root ignore file.
- Ignore rules MUST exclude credentials, local caches, unrelated output and unnecessary repository metadata where safe.
- Required lockfiles, runtime assets and source files MUST NOT be excluded merely because their names resemble generated output.
- Pattern ordering and negation MUST be verified when exclusions have exceptions.
- Ignore rules MUST NOT be the sole protection against including secrets in a build.

## Base Images and Dependencies

### Base Image Selection

- Each `FROM` reference MUST have an established purpose and trusted origin.
- Docker Official Images, verified upstream images or maintained organization images MUST be preferred when they satisfy the requirements.
- A smaller base MUST NOT be selected at the cost of required compatibility, maintainability or security.
- Base distributions, libc variants, certificates, locales, time zones and runtime libraries MUST match application needs.
- Scratch or minimal runtime images MUST be used only when the executable and all required runtime resources are compatible with them.
- Unmaintained base images MUST NOT be introduced without an approved compatibility and maintenance plan.
- Base-image licenses and redistribution obligations MUST be accounted for where applicable.

### Version Identity

- Release builds MUST resolve base images to known immutable content identities through explicit digests or an equivalent verified build lock.
- Mutable tags MUST NOT be the only recorded identity of a released build input.
- Human-readable version tags beside a digest MUST refer to the intended artifact.
- A manifest-index digest and platform-specific manifest digest MUST NOT be confused.
- Digest pinning MUST be accompanied by a maintenance process for receiving security and compatibility updates.
- The `latest` tag MUST NOT be used as evidence of freshness, compatibility or release reproducibility.
- Development tags MUST remain compatible with the intended dependency version.

### Dependency Installation

- System and application packages MUST be installed according to their respective official package-manager behavior.
- Application lockfiles and supported locked installation modes MUST be used when the application ecosystem provides them and reproducibility requires them.
- Build-only tools and development dependencies MUST NOT be shipped in production images unless required by the runtime.
- Package-manager metadata refresh and installation MUST be combined when separating them would permit stale cached metadata.
- Unnecessary package recommendations and optional dependencies MUST be excluded when supported and compatible.
- Temporary installer files and package caches MUST be removed in the instruction that creates them when they are not needed in a committed layer.
- Package signature and repository verification MUST NOT be disabled to work around an installation failure.
- Remote installer execution MUST have a verified source and integrity policy.
- Credentials required for private dependencies MUST use an authorized temporary build-secret mechanism.

## Dockerfile Instructions

### `FROM`, `ARG` and `ENV`

- `FROM` MUST select the intended base or previous stage for each stage.
- Global `ARG` values declared before `FROM` MUST be redeclared within a stage when required for later instruction use.
- Arguments MUST have meaningful names and documented defaults or required input behavior.
- `ARG` and `ENV` MUST NOT be used to pass confidential build values.
- `ENV` MUST describe genuine runtime or build environment defaults needed by the image.
- An `ENV` instruction MUST NOT persist build-only state unintentionally in the release image.
- The difference between shell expansion, Dockerfile replacement and application environment handling MUST be respected.
- The supported scope and inheritance of variables across stages MUST be verified.

### `WORKDIR` and Paths

- `WORKDIR` MUST define a deliberate working directory when subsequent instructions or the application rely on it.
- Newly defined application working directories MUST use unambiguous absolute paths appropriate to the target platform.
- Relative `WORKDIR` values MUST NOT rely on an undocumented upstream working directory.
- Source paths MUST be interpreted relative to their actual context, stage or named source.
- Destination paths MUST reflect the intended ownership and directory structure.
- Path forms, escaping and separators MUST be valid for the target operating system and instruction.
- A copy operation that requires a directory MUST make that intent unambiguous.

### `COPY` and `ADD`

- `COPY` MUST be used for ordinary transfer of local build inputs and stage outputs.
- `ADD` MUST be used only when its additional behavior, such as supported archive extraction or remote-source handling, is required.
- Remote `ADD` inputs MUST have a verified origin and integrity check appropriate to the source type.
- Archive extraction MUST NOT be assumed to apply uniformly to local and remote sources.
- `COPY --from` MUST reference the intended stage, image or named context.
- `COPY` flags for ownership, permissions and linking MUST follow the frontend and operating-system limitations.
- The final image MUST contain only the required application inputs or stage artifacts.
- Broad context copies MUST be preceded by an effective review of context contents and ignore rules.
- File ownership and mode changes MUST be applied during creation or copying where practical rather than by unnecessary recursive operations.

### `RUN`

- `RUN` MUST perform build-time operations, not configure a process that is expected to remain running in the resulting container.
- Command chains MUST propagate failure from critical steps.
- The shell form MUST use valid syntax for the declared or default shell.
- The exec form MUST use a valid JSON array and MUST NOT be assumed to expand shell variables without a shell.
- Shell features such as pipelines, redirection and `pipefail` MUST be used only with a shell that supports them.
- Build scripts MUST report errors rather than silently produce incomplete artifacts.
- Related operations that create and remove transient data MUST be combined where required to avoid retaining unnecessary data in layers.
- Unrelated commands MUST NOT be merged solely to reduce the visual number of instructions.
- Temporary network or security entitlements MUST be used only when justified and authorized.
- Heredocs MUST use a supported frontend and preserve quoting and content semantics.

### `USER` and Permissions

- The final image MUST declare a suitable unprivileged user when the workload does not require elevated privileges.
- Required user and group identities MUST exist where the application depends on account lookup.
- Ownership of executable files, configuration and writable directories MUST support the effective runtime user.
- Numeric IDs MUST be used consistently when identity must remain stable across environments.
- Privileged build instructions MUST NOT imply privileged runtime execution.
- Permission failures MUST NOT be solved with blanket world-writable permissions or unnecessary elevation.
- Platform-specific `USER` semantics MUST be respected.

### Metadata and Other Instructions

- `LABEL` MUST be used for maintained image metadata when needed.
- Standard OCI image annotations MUST be preferred for corresponding established metadata fields.
- Labels MUST NOT contain secrets or unsupported promises about build origin.
- `EXPOSE` MUST describe intended container-side ports where useful; it does not publish ports.
- `VOLUME` MUST NOT be declared automatically for every writable directory.
- `VOLUME` declarations MUST account for anonymous-volume creation and builder-specific behavior.
- `SHELL` MUST be introduced only when the build requires a different shell.
- `ONBUILD` triggers MUST be used only for a documented reusable base-image contract.
- Deprecated instructions MUST NOT be introduced in new Dockerfiles when a supported replacement exists.
- `STOPSIGNAL` and `HEALTHCHECK` MUST follow the lifecycle requirements defined in this standard.

## Build Stages and Artifacts

- Multi-stage builds MUST be used when separating compilation, dependency preparation or testing from runtime delivery provides a necessary boundary.
- A single stage MUST remain acceptable when it already contains only the required runtime contents.
- Significant stages MUST receive descriptive names when referenced or selected independently.
- Build, test and runtime stages MUST have identifiable responsibilities.
- A final release stage MUST NOT depend on unintended build-stage state.
- Required binaries, runtime libraries, assets and metadata MUST be copied deliberately into the final stage.
- The runtime stage MUST NOT copy an entire builder filesystem when a smaller explicit artifact set is sufficient.
- An intermediate stage that includes sensitive material MUST NOT be exported or published as a runtime image.
- A named test stage MUST NOT be treated as executed merely because it appears before the final stage.
- Required test targets MUST be built or otherwise executed by the authorized verification process.
- Artifact-only builds MUST select an appropriate output mechanism rather than create a runnable image unnecessarily.
- Buildx output behavior MUST be explicit when using a non-default builder; a successful build MUST NOT be assumed to have loaded an image into the local Engine.
- Separate debug images MUST be introduced only when supported diagnostics require them.

## Build Cache and Reproducibility

### Cache Behavior

- Cache reuse MUST NOT change the intended result of a build.
- Stable dependency descriptors MUST precede volatile source inputs when dependency installation can safely be reused.
- Cache keys MUST reflect the relevant build inputs and intentional invalidation conditions.
- `RUN` cache entries MUST NOT be assumed to refresh external package repositories or remote data automatically.
- Cache mounts MUST be regarded as disposable acceleration, not authoritative input or permanent output.
- Concurrent access to cache mounts MUST follow the package-manager and builder sharing requirements.
- Bind-mounted build inputs MUST NOT be confused with image layer contents.
- Required artifacts produced during a mounted build step MUST be written to a retained output location.
- External caches MUST only be read from trusted sources and exported to authorized locations.
- A cache miss or empty cache MUST NOT make a correctly specified build fail because of hidden dependencies.

### Reproducibility and Freshness

- A release recipe MUST identify its sources, base images, build parameters and dependency resolution inputs.
- Reproducibility requirements MUST distinguish equivalent runtime contents from byte-for-byte identical manifests and layers.
- Uncontrolled timestamps, network fetches and generated data MUST be considered when exact reproducibility is required.
- Build arguments that change behavior MUST be recorded without recording confidential values.
- A rebuild with refreshed dependencies MUST be treated as a potentially new artifact.
- Pulling updated base images and disabling build-cache reuse MUST NOT be treated as equivalent operations.
- Release verification MUST identify the actual resulting digest rather than assume a successful build reproduced an earlier digest.
- Cache cleanup MUST NOT be used as a substitute for understanding an invalid build dependency.

## Multi-Platform Builds

- Required operating-system and architecture combinations MUST be explicitly identified.
- Platform declarations MUST agree with the intended runtime hosts and upstream images.
- Build and target platforms MUST be distinguished when compilation or artifact selection depends on them.
- Automatic platform arguments MUST be declared in the relevant stage when used by stage instructions.
- A build-stage platform override MUST serve an actual native-tooling or cross-compilation need.
- Constant platform declarations MUST NOT restrict a general-purpose image unintentionally.
- Cross-compilation, native builders or emulation MUST be selected according to verified compiler and runtime behavior.
- Emulated success MUST NOT be presented as native-platform performance evidence.
- Every declared platform MUST contain the correct executable format, libraries and runtime resources.
- An image index MUST reference the expected platform manifests.
- Multi-platform outputs MUST use a compatible exporter and image store or authorized registry.
- Unsupported platform combinations MUST fail clearly instead of producing incorrectly labeled images.

## Build Secrets and Trust

- Build credentials MUST use supported temporary secret or SSH mounts with explicit authorization.
- Secrets MUST NOT be embedded in Dockerfile text, `ARG`, `ENV`, copied configuration, generated layers or image labels.
- A secret mount MUST NOT be copied into an image or emitted in command output.
- Required build secrets MUST fail clearly when absent.
- Secret changes MUST NOT be assumed to invalidate cached build steps automatically.
- SSH agent forwarding MUST be limited to the required build step and verified remote host.
- Build-context confidentiality MUST account for the selected local or remote builder.
- Untrusted Dockerfiles MUST NOT execute on builders with unauthorized secrets or host capabilities.
- Third-party frontends, build images and imported caches MUST be treated as executable supply-chain inputs.
- Provenance, cache exports, logs and intermediate artifacts MUST be reviewed for unintended confidential data.
- Insecure BuildKit entitlements MUST NOT be enabled to bypass ordinary build failures.

## Runtime Process and Lifecycle

### `ENTRYPOINT` and `CMD`

- The image MUST define its intended startup contract or explicitly document inherited behavior.
- Exec-form `ENTRYPOINT` and `CMD` MUST be preferred when launching executables directly.
- A shell entrypoint MUST be used only when shell processing is required.
- Fixed startup behavior and default replaceable arguments MUST have distinguishable responsibilities.
- A wrapper MUST preserve supplied arguments without unsafe string concatenation.
- A Linux wrapper MUST replace itself with the main executable when appropriate to preserve signals and exit status.
- A program that needs an intermediary supervisor or init MUST use one with justified responsibilities.
- The final runtime image MUST contain the executable and interpreter required by its configured startup.
- Image entrypoint and command overrides MUST be used with knowledge of Docker's combination behavior.

### Foreground Execution

- Long-running container workloads MUST keep their intended main process alive.
- Backgrounding a service merely to keep the container alive with a dummy process MUST NOT be used as ordinary application execution.
- Each container MUST have a coherent lifecycle responsibility; multiple processes are acceptable when they genuinely belong to that responsibility.
- Child-process ownership and reaping MUST be handled where the workload creates children.
- An init process MUST be introduced only when the process tree requires its behavior or the runtime contract mandates it.
- The main process's failures MUST be observable through exit status and diagnostics.
- One-shot jobs MUST terminate with a meaningful success or failure status.

### Stop and Restart

- Applications MUST handle the termination mechanism supported by the target platform.
- A configured stop signal MUST be supported by the process receiving it.
- The stop timeout MUST allow the workload's required bounded cleanup.
- Termination MUST account for in-flight work, pending writes and child processes.
- Restart policies MUST reflect whether a container is a service, task or intentionally stopped workload.
- Restart loops MUST NOT be used to conceal permanent configuration or startup failures.
- A restart policy MUST NOT be assumed to restart a container solely because its Docker health state becomes unhealthy.
- An image update MUST recreate affected containers when a new image or runtime configuration is needed.
- Restarting an existing container MUST NOT be represented as deploying a newly pulled image.

### Health Checks

- A health probe MUST be included when the application or its operational contract requires container health observability.
- A probe MUST test a meaningful condition without mutating application data.
- Probe commands and dependencies MUST exist in the final runtime image.
- Interval, timeout, retries and startup grace MUST reflect actual startup and recovery behavior.
- A probe MUST NOT expose secrets or perform expensive continuous operations unnecessarily.
- Health state, application readiness, liveness and process exit MUST remain distinct concepts.
- An unreliable external dependency MUST NOT automatically define application health without considering recovery behavior.
- Inherited probes MUST be verified against the derived image's startup contract.
- Docker health checks MUST NOT be described as a complete external monitoring or failover system.

## Runtime Configuration

- Runtime-varying settings MUST be supplied through the application's supported configuration mechanisms.
- Environment variables, arguments and mounted configuration MUST have clearly defined precedence when multiple sources exist.
- Required settings MUST be validated before the workload begins accepting traffic or work.
- Image defaults MUST NOT contain production credentials or environment-specific secret values.
- Runtime secrets MUST use authorized mechanisms appropriate to the deployment.
- Environment variables MUST NOT be treated as inherently confidential; inspection and logging exposure MUST be considered.
- Mounted secret files MUST have restricted paths, access permissions and ownership.
- Configuration files intended to be immutable MUST be mounted read-only where supported.
- Environment-file parsing MUST follow the actual Docker CLI or consumer format rather than shell or Compose assumptions.
- Changes requiring new process configuration MUST be handled by the documented restart or replacement procedure.
- Application configuration MUST NOT be derived from an accidental container name, IP address or host path.

## Storage and Persistence

### Writable Layer and Volumes

- Durable application data MUST NOT depend solely on the container writable layer.
- Storage requirements MUST identify durable, disposable, shared and temporary data.
- Docker-managed volumes MUST be preferred for durable container-owned data when compatible with the operational environment.
- Named volumes MUST have clear ownership and lifecycle when they store important data.
- Anonymous volumes MUST NOT be relied upon as the only identifiable location of durable data.
- Volume initialization and the effect of mounting over existing image contents MUST be understood.
- Simultaneous writers MUST be supported by the application and underlying storage semantics.
- Volume ownership and permissions MUST match the effective runtime user.
- Direct manipulation of Docker's internal storage directories MUST NOT be used as normal volume management.

### Bind Mounts and Temporary Storage

- Bind mounts MUST identify paths on the daemon host rather than assume paths on the client machine.
- A mounted host path MUST be limited to the resources actually required.
- Read-only mount options MUST be used when the application does not need write access.
- Host path existence and file versus directory type MUST be checked before mounting.
- Mounting over existing container files MUST be intentional.
- Development source mounts MUST NOT accidentally hide required runtime dependencies or release artifacts.
- Temporary files MUST use disposable storage appropriate to their lifetime and target platform.
- Linux tmpfs MUST NOT be treated as guaranteed secret protection against host memory or swap access.
- Temporary-storage capacity MUST be bounded when exhaustion could disrupt other workloads.

### Backups and Recovery

- Persistent data MUST have an identified backup and recovery policy when required by the business or application.
- Backups MUST use application-consistent methods; a live file copy MUST NOT be assumed safe for databases.
- Recovery MUST be verified against the actual data format, image version, permissions and storage requirements.
- Backup archives MUST be stored independently of the container and protected according to data sensitivity.
- Removing a container MUST NOT implicitly authorize removal of its persistent volumes.
- Data migrations MUST establish compatibility, failure handling and the available recovery path before deployment.
- A previous image digest MUST NOT be treated as a sufficient rollback when data has changed incompatibly.

## Networking

- Network modes and drivers MUST match the workload's communication and isolation requirements.
- Containers needing private communication MUST use an appropriate isolated network when available.
- Service discovery MUST use supported names or discovery mechanisms rather than assumed fixed container IP addresses.
- `host`, `bridge`, `none` and other network modes MUST be selected with knowledge of their platform-specific behavior.
- Internal application ports MUST be distinguished from published host ports.
- Only required ports MUST be published.
- Host bind addresses MUST match authorized exposure; omitting an address MUST NOT be treated as loopback-only publication.
- Loopback publication, firewall behavior and remote reachability MUST be checked on the actual Engine version and host network.
- Docker-managed firewall configuration MUST NOT be assumed equivalent to independent host firewall policy.
- A host networking mode MUST NOT be used merely to avoid understanding normal container routing.
- Outbound connectivity MUST be limited according to the workload's security and dependency requirements.
- TLS, authentication and authorization MUST remain application or infrastructure responsibilities; an isolated network alone MUST NOT be treated as a substitute.
- IPv4, IPv6, DNS and proxy requirements MUST be verified if they affect the deployment.
- Private container-to-container communication MUST NOT require public publication of database or administrative ports.

## Runtime Security

### Host and Daemon

- Access to Docker Engine's API, socket and administrative contexts MUST be restricted to authorized principals.
- Access to a rootful daemon MUST be treated as powerful host access, not as ordinary application permission.
- The Docker socket MUST NOT be mounted into an ordinary application container.
- A read-only filesystem mount of the Docker socket MUST NOT be assumed to enforce read-only API access.
- Remote daemon access MUST use authenticated protected transport.
- Unauthenticated remote daemon listeners MUST NOT be exposed.
- Rootless mode or user-namespace isolation MUST be evaluated where appropriate to the workload and host.
- Rootless Engine and non-root container users MUST NOT be treated as identical controls.
- Engine, host kernel and runtime dependencies MUST receive maintained security updates.
- Containers running untrusted workloads MUST have isolation suitable for the actual threat model.

### Least Privilege

- Ordinary application containers MUST NOT use privileged mode.
- Additional capabilities, device mounts and namespace sharing MUST be limited to documented requirements.
- Linux capabilities MUST be reduced to the set compatible with the workload.
- Default seccomp and supported mandatory access-control protections MUST NOT be disabled without a justified and authorized exception.
- No-new-privileges protection MUST be used where supported and compatible with the workload.
- Root filesystem writes MUST be restricted when the application supports read-only operation and explicit writable mounts.
- Host filesystem mounts MUST NOT provide unrelated system directories, credentials or sensitive devices.
- PID, IPC and other host namespace sharing MUST NOT be introduced for convenience.
- Security settings MUST follow the target platform; Linux-specific controls MUST NOT be copied indiscriminately to Windows containers.
- Exceptions MUST identify the affected capability, purpose, scope and compensating controls.

### Resource Controls

- Deployment resource budgets MUST account for memory, CPU, process counts and disk use.
- Supported runtime limits MUST be configured where required to prevent one workload from exhausting shared capacity.
- A workload MUST NOT be assumed resource-limited merely because it runs in Docker.
- Memory limits MUST account for application behavior and runtime overhead.
- OOM termination and inability to allocate resources MUST be observable and have a defined recovery policy.
- CPU constraints MUST account for latency, throughput and startup requirements.
- Process-count limits MUST account for legitimate child processes and threads.
- Shared storage, temporary files and log growth MUST have bounded operational behavior.
- Platform and cgroup support MUST be checked before relying on a particular resource flag.
- Limits MUST be based on actual workload requirements rather than arbitrary universal values.

## Diagnostics and Operations

### Logging and Monitoring

- Containerized applications MUST emit operational diagnostics through their defined output interface.
- Service images MUST prefer `stdout` and `stderr` for ordinary application logs when compatible with the workload.
- Log drivers and retention MUST be configured according to the operational environment.
- A container MUST NOT be assumed to have bounded log growth by default.
- Logs MUST NOT expose secrets, authorization headers or confidential payloads.
- Container lifecycle, exit causes, OOM status, health and resource pressure MUST be observable where operationally required.
- Diagnostic access MUST remain authorized and minimally privileged.
- Debugging tools MUST NOT become permanent production dependencies solely for occasional inspection.
- Monitoring MUST distinguish container metrics from host metrics and application behavior.

### Safe Maintenance

- Administrative commands MUST target the intended Docker context, daemon and objects.
- Running containers MUST NOT be changed manually as a substitute for maintaining the image and runtime configuration.
- Temporary diagnostic changes MUST be distinguished from durable operational configuration.
- Container removal, volume deletion and image/cache cleanup MUST remain separate operations.
- Broad pruning MUST NOT be used as routine project cleanup without explicit scope and authorization.
- Storage cleanup MUST account for stopped containers, recoverable images, build caches and persistent volumes.
- An operational script MUST NOT delete another project's resources based only on an ambiguous name or tag.
- Resource ownership MUST be identifiable through appropriate naming or labels where shared infrastructure requires it.

## Image Identity and Distribution

### Naming and Metadata

- Image references MUST identify the intended registry, namespace and repository when ambiguity matters.
- An image ID MUST NOT be substituted for an externally distributable manifest or index digest.
- Repository names and tags MUST follow registry and Docker reference restrictions.
- Version tags MUST follow the actual project's release contract.
- Immutable digests MUST be recorded for released artifacts.
- A moving convenience tag MUST NOT replace versioned release identities.
- OCI annotations for version, revision, source and licensing MUST correspond to real artifact metadata when provided.
- Image tags MUST NOT be used to represent secrets or private configuration.
- An image's configured defaults MUST remain appropriate for its declared distribution audience.

### Registry and Supply Chain

- Images MUST be built and pulled from authorized sources.
- Registry credentials MUST use supported secure credential storage and protected transmission.
- Confidential registry authentication MUST NOT be passed in command-line values that become part of logs or history.
- Registry destinations MUST be verified before an image, cache or metadata artifact is published.
- Image scanning MUST satisfy the applicable security and release policy.
- Scan findings MUST be evaluated in context; scanning alone MUST NOT establish that an image is safe.
- SBOM and provenance attestations MUST be produced when required by the release or supply-chain policy.
- Attestation contents and disclosure level MUST be compatible with the artifact's distribution boundary.
- A tag, SBOM, signature and provenance statement MUST NOT be confused with one another.
- A signing or verification mechanism MUST enforce the configured trust policy when required.
- Multi-platform publication MUST verify the resulting image index and intended platform manifests.

### Release and Rollback

- Release images MUST be built, verified and identified before publication.
- The verified artifact MUST be the artifact distributed, rather than an untracked rebuild using mutable inputs.
- Publication and deployment MUST be authorized independently when they have different effects.
- Deployment MUST select the intended known image reference and runtime configuration.
- Rollback MUST identify compatible image, configuration and persistent-data states.
- Previous required artifacts MUST remain available under the project's retention policy.
- Failed verification or publication MUST NOT be reported as a successful release.
- Retagging, promotion and deletion MUST preserve the release audit trail required by the project.

## Testing and Verification

- Applicable testing rules MUST govern creation and execution of tests.
- Dockerfile syntax, available build checks and contextual inputs MUST be verified for the supported toolchain.
- Static checks MUST NOT be presented as successful image builds or runtime tests.
- Disabled build checks MUST have a documented reason when they suppress a relevant finding.
- Build tests MUST use the intended platform, stage, context, arguments and dependency strategy.
- Runtime tests MUST use the final release image where the release behavior is under verification.
- Tests MUST cover actual startup arguments, runtime identity and required writable paths.
- Service tests MUST cover meaningful startup, health and controlled termination where applicable.
- Persistent workloads MUST verify data survival across ordinary authorized container replacement.
- Security checks MUST account for shipped files, image configuration and runtime privileges.
- Image history inspection MUST NOT be presented as a complete proof that no secret exists in any image layer, cache or metadata.
- Multi-stage tests MUST be explicitly executed when required; unreachable stages MUST NOT count as tested.
- Verification MUST NOT publish artifacts or modify unrelated running services without authorization.
- Tests that require unavailable Docker tools, private inputs or native target platforms MUST be reported as not executed.

## Resources

The resources use small workload-neutral Linux examples to demonstrate Docker mechanics. Their sample base tag is an illustrative development input, not a release digest lock. Adapt the base, platform, paths, dependency requirements and identity to the actual project. The Dockerfile resources are intentionally named as LuaHub examples or templates and must be selected using the corresponding Dockerfile option or copied to the intended project path.

| Resource | File                                                                 |
| -------- | -------------------------------------------------------------------- |
| Example  | [build-and-test.exm.md][examples-build-and-test-exm-md]              |
| Example  | [build-context.exm.md][examples-build-context-exm-md]                |
| Example  | [build-secret.exm.Dockerfile][examples-build-secret-exm-dockerfile]  |
| Example  | [build-secrets.exm.md][examples-build-secrets-exm-md]                |
| Example  | [context.exm.dockerignore][examples-context-exm-dockerignore]        |
| Example  | [multi-platform.exm.md][examples-multi-platform-exm-md]              |
| Example  | [multi-stage.exm.Dockerfile][examples-multi-stage-exm-dockerfile]    |
| Example  | [persistence.exm.md][examples-persistence-exm-md]                    |
| Example  | [release-identity.exm.md][examples-release-identity-exm-md]          |
| Example  | [runtime-service.exm.md][examples-runtime-service-exm-md]            |
| Example  | [security-boundary.exm.md][examples-security-boundary-exm-md]        |
| Example  | [service.exm.Dockerfile][examples-service-exm-dockerfile]            |
| Example  | [single-stage.exm.Dockerfile][examples-single-stage-exm-dockerfile]  |
| Template | [context.tmp.dockerignore][templates-context-tmp-dockerignore]       |
| Template | [multi-stage.tmp.Dockerfile][templates-multi-stage-tmp-dockerfile]   |
| Template | [runtime-contract.tmp.md][templates-runtime-contract-tmp-md]         |
| Template | [single-stage.tmp.Dockerfile][templates-single-stage-tmp-dockerfile] |

## Procedures

### Introduce Docker to a Project

Prerequisites: the runnable workload, target environments and project architecture are known.

1. Establish what the image must contain and what remains runtime configuration.
2. Select a maintained compatible base and required build context.
3. Create the simplest Dockerfile and applicable ignore rules.
4. Define startup, runtime identity, data ownership, network exposure and resource needs.
5. Establish the developer build command and verification procedure.
6. Verify the supported build and runtime environment, recording any unexecuted checks.

Result: a maintainable image recipe with an identifiable runtime contract.

### Prepare a Release Image

Prerequisites: an authorized release operation, supported builder, known inputs and required verification criteria.

1. Resolve source, base-image identities, dependency inputs and target platforms.
2. Build the intended release artifact using approved secret-handling and build settings.
3. Verify the final image and required platform behavior.
4. Generate the required metadata, SBOM, provenance and security evidence.
5. Record the resulting immutable identity and publish only to the authorized destination.
6. Preserve the release record and required recovery information.

Result: an identifiable verified image available at its authorized distribution destination.

### Replace a Running Container

Prerequisites: the target daemon, authorized workload, intended image, configuration and storage are identified.

1. Check deployment compatibility, required backups and recovery conditions.
2. Retrieve or otherwise make the intended verified image available.
3. Stop or transition the workload according to the authorized availability plan.
4. Recreate it using the intended image, runtime configuration and retained durable storage.
5. Verify the service or task outcome, including relevant health and data checks.
6. Apply the defined recovery procedure on failure and record the actual outcome.

Result: a verified replacement or a documented recovery outcome, without unintended data deletion.

## Validation Criteria

| Requirement                                                        | Verification condition                                                                              |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| [Principles][principles]                                           | Image purpose, ownership, isolation and actual operational needs are established.                   |
| [Scope and Compatibility][scope-and-compatibility]                 | Supported Engine, builder, frontend, target platforms and responsibility boundaries are identified. |
| [Project Integration][project-integration]                         | Build inputs, runtime settings and public command boundaries match the architecture.                |
| [Dockerfile Presentation][dockerfile-presentation]                 | Official instruction syntax and compatible file conventions are preserved.                          |
| [Build Context][build-context]                                     | Context boundaries, source paths and effective exclusions are correct.                              |
| [Base Images and Dependencies][base-images-and-dependencies]       | Trusted inputs, runtime compatibility and release dependency identities are established.            |
| [Dockerfile Instructions][dockerfile-instructions]                 | Instruction behavior, ownership, paths, metadata and shell behavior meet the image contract.        |
| [Build Stages and Artifacts][build-stages-and-artifacts]           | The selected stage contains only required artifacts and test-stage execution is explicit.           |
| [Build Cache and Reproducibility][build-cache-and-reproducibility] | Cache behavior and recorded build inputs preserve required output semantics.                        |
| [Multi-Platform Builds][multi-platform-builds]                     | Declared platform artifacts match their actual manifests and runtime requirements.                  |
| [Build Secrets and Trust][build-secrets-and-trust]                 | Builder inputs, temporary credentials, cache and metadata stay within authorized boundaries.        |
| [Runtime Process and Lifecycle][runtime-process-and-lifecycle]     | Startup, failure, signals, stop behavior and health satisfy the actual workload.                    |
| [Runtime Configuration][runtime-configuration]                     | Required settings and secrets are delivered through appropriate mechanisms.                         |
| [Storage and Persistence][storage-and-persistence]                 | Storage lifetime, permissions, backup and recovery protect required data.                           |
| [Networking][networking]                                           | Reachable endpoints and host exposure match authorized communication.                               |
| [Runtime Security][runtime-security]                               | Daemon access, isolation, privileges and resource budgets are appropriate.                          |
| [Diagnostics and Operations][diagnostics-and-operations]           | Operational evidence, maintenance scope and cleanup ownership are controlled.                       |
| [Image Identity and Distribution][image-identity-and-distribution] | Verified artifact identities, registry authorization and rollback records are preserved.            |
| [Testing and Verification][testing-and-verification]               | Actual build, runtime and security validation status is reported accurately.                        |

<!-- LINKS -->

[examples-build-and-test-exm-md]: ./examples/build-and-test.exm.md
[examples-build-context-exm-md]: ./examples/build-context.exm.md
[examples-build-secret-exm-dockerfile]: ./examples/build-secret.exm.Dockerfile
[examples-build-secrets-exm-md]: ./examples/build-secrets.exm.md
[examples-context-exm-dockerignore]: ./examples/context.exm.dockerignore
[examples-multi-platform-exm-md]: ./examples/multi-platform.exm.md
[examples-multi-stage-exm-dockerfile]: ./examples/multi-stage.exm.Dockerfile
[examples-persistence-exm-md]: ./examples/persistence.exm.md
[examples-release-identity-exm-md]: ./examples/release-identity.exm.md
[examples-runtime-service-exm-md]: ./examples/runtime-service.exm.md
[examples-security-boundary-exm-md]: ./examples/security-boundary.exm.md
[examples-service-exm-dockerfile]: ./examples/service.exm.Dockerfile
[examples-single-stage-exm-dockerfile]: ./examples/single-stage.exm.Dockerfile
[templates-context-tmp-dockerignore]: ./templates/context.tmp.dockerignore
[templates-multi-stage-tmp-dockerfile]: ./templates/multi-stage.tmp.Dockerfile
[templates-runtime-contract-tmp-md]: ./templates/runtime-contract.tmp.md
[templates-single-stage-tmp-dockerfile]: ./templates/single-stage.tmp.Dockerfile
[terminology]: #terminology
[principles]: #principles
[scope-and-compatibility]: #scope-and-compatibility
[authoritative-references]: #authoritative-references
[supported-environments]: #supported-environments
[project-integration]: #project-integration
[file-ownership-and-placement]: #file-ownership-and-placement
[build-and-runtime-boundaries]: #build-and-runtime-boundaries
[dockerfile-presentation]: #dockerfile-presentation
[build-context]: #build-context
[context-selection]: #context-selection
[ignore-rules]: #ignore-rules
[base-images-and-dependencies]: #base-images-and-dependencies
[base-image-selection]: #base-image-selection
[version-identity]: #version-identity
[dependency-installation]: #dependency-installation
[dockerfile-instructions]: #dockerfile-instructions
[from-arg-and-env]: #from-arg-and-env
[workdir-and-paths]: #workdir-and-paths
[copy-and-add]: #copy-and-add
[run]: #run
[user-and-permissions]: #user-and-permissions
[metadata-and-other-instructions]: #metadata-and-other-instructions
[build-stages-and-artifacts]: #build-stages-and-artifacts
[build-cache-and-reproducibility]: #build-cache-and-reproducibility
[cache-behavior]: #cache-behavior
[reproducibility-and-freshness]: #reproducibility-and-freshness
[multi-platform-builds]: #multi-platform-builds
[build-secrets-and-trust]: #build-secrets-and-trust
[runtime-process-and-lifecycle]: #runtime-process-and-lifecycle
[entrypoint-and-cmd]: #entrypoint-and-cmd
[foreground-execution]: #foreground-execution
[stop-and-restart]: #stop-and-restart
[health-checks]: #health-checks
[runtime-configuration]: #runtime-configuration
[storage-and-persistence]: #storage-and-persistence
[writable-layer-and-volumes]: #writable-layer-and-volumes
[bind-mounts-and-temporary-storage]: #bind-mounts-and-temporary-storage
[backups-and-recovery]: #backups-and-recovery
[networking]: #networking
[runtime-security]: #runtime-security
[host-and-daemon]: #host-and-daemon
[least-privilege]: #least-privilege
[resource-controls]: #resource-controls
[diagnostics-and-operations]: #diagnostics-and-operations
[logging-and-monitoring]: #logging-and-monitoring
[safe-maintenance]: #safe-maintenance
[image-identity-and-distribution]: #image-identity-and-distribution
[naming-and-metadata]: #naming-and-metadata
[registry-and-supply-chain]: #registry-and-supply-chain
[release-and-rollback]: #release-and-rollback
[testing-and-verification]: #testing-and-verification
[resources]: #resources
[procedures]: #procedures
[introduce-docker-to-a-project]: #introduce-docker-to-a-project
[prepare-a-release-image]: #prepare-a-release-image
[replace-a-running-container]: #replace-a-running-container
[validation-criteria]: #validation-criteria
[dockerfile]: https://docs.docker.com/reference/dockerfile/
[best-practices]: https://docs.docker.com/build/building/best-practices/
[cli]: https://docs.docker.com/reference/cli/docker/
[engine-security]: https://docs.docker.com/engine/security/
[storage]: https://docs.docker.com/engine/storage/
[network]: https://docs.docker.com/engine/network/
[buildkit]: https://docs.docker.com/build/buildkit/
[cache]: https://docs.docker.com/build/cache/optimize/
[cache-invalidation]: https://docs.docker.com/build/cache/invalidation/
[multi-stage]: https://docs.docker.com/build/building/multi-stage/
[multi-platform]: https://docs.docker.com/build/building/multi-platform/
[build-secrets]: https://docs.docker.com/build/building/secrets/
[ports]: https://docs.docker.com/engine/network/port-publishing/
[seccomp]: https://docs.docker.com/engine/security/seccomp/
[rootless]: https://docs.docker.com/engine/security/rootless/
[checks]: https://docs.docker.com/build/checks/
[attestations]: https://docs.docker.com/build/metadata/attestations/
