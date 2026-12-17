---
created: 2026-12-16
updated: 2026-12-16
version: 1
language: en
---

# Scripts

Illustrative internal automation registry. Paths describe a sample project, not executable resources supplied with this document.

## Contents

- [Dispatcher][dispatcher]
- [Build][build]
- [Versioning][versioning]
- [Packaging][packaging]
- [Signing][signing]

## Dispatcher

| Field | Description |
|---|---|
| Path | `scripts/Run.ps1` |
| Purpose | Route public commands to internal operations. |
| Invocation | `Run.ps1 -Command Dev` |
| Inputs | Command name and validated arguments. |
| Outputs | Operation result and exit status. |
| Dependencies | Supported PowerShell runtime. |
| Consumers | Public command wrappers. |
| Side Effects | Only those of the selected operation. |
| Failure Behavior | Propagate a nonzero exit status. |
| Repeatability | Defined by the selected operation. |

## Build

| Field | Description |
|---|---|
| Path | `scripts/build/Build.ps1` |
| Purpose | Compile selected build targets. |
| Invocation | `Build.ps1 -Profile Test` |
| Inputs | Profile, target architecture, configuration and source resources. |
| Outputs | Isolated binaries, intermediates and logs under `build/profiles/`. |
| Dependencies | Configured compiler and build tools. |
| Consumers | Dispatcher and packaging workflow. |
| Side Effects | Selected build output area only. |
| Failure Behavior | Stop dependent packaging and return failure. |
| Repeatability | Reuse valid incremental outputs. |

## Versioning

| Field | Description |
|---|---|
| Path | `scripts/versioning/Version.ps1` |
| Purpose | Manage version selection and transaction recovery. |
| Invocation | Internal workflow operation. |
| Inputs | Current version, requested increment or explicit version, verified artifact state. |
| Outputs | Candidate version or committed version state. |
| Dependencies | Supported PowerShell runtime and exclusive locking mechanism. |
| Consumers | Patch, Build and Release workflows. |
| Side Effects | Version configuration and transaction state. |
| Failure Behavior | Preserve or recover last committed state. |
| Repeatability | Reconcile incomplete transactions before processing a new request. |

## Packaging

| Field | Description |
|---|---|
| Path | `scripts/packaging/Package.ps1` |
| Purpose | Prepare and verify distribution artifacts. |
| Invocation | Internal workflow operation with explicit profile and version. |
| Inputs | Compiled binaries, resources and packaging configuration. |
| Outputs | Candidate packages in isolated staging areas. |
| Dependencies | Platform packaging and signing tools. |
| Consumers | Patch, Build and Release workflows. |
| Side Effects | Candidate package output only; no direct version commit. |
| Failure Behavior | Reject incomplete or invalid artifacts. |
| Repeatability | Recreate candidate staging without modifying committed releases. |

## Signing

| Field | Description |
|---|---|
| Path | `scripts/signing/SignPackage.ps1` |
| Purpose | Sign candidate packages and verify their resulting signatures. |
| Invocation | Internal packaging workflow operation with an explicit candidate package, profile and signing identity. |
| Inputs | Prepared candidate package, selected profile, signing identity and applicable verification requirements. |
| Outputs | Signed candidate package and signature verification result. |
| Dependencies | Supported PowerShell runtime, trusted platform signing tools and authorized access to the selected signing identity. |
| Consumers | Packaging workflow. |
| Side Effects | Selected candidate artifacts and signing diagnostics only; no version commit or certificate trust changes. |
| Failure Behavior | Report signing or verification failure, stop artifact promotion and preserve committed packages and releases. |
| Repeatability | Sign only explicitly selected candidate artifacts; re-sign only when required by the preparation contract, without modifying committed releases. |

Private signing keys remain in protected credential storage and are not copied into the project, packages or diagnostics.

<!-- LINKS -->

[dispatcher]: #dispatcher
[build]: #build
[versioning]: #versioning
[packaging]: #packaging
[signing]: #signing
