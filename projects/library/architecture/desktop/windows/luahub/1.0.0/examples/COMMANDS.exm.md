---
created: 2026-12-16
updated: 2026-12-16
version: 1
language: en
---

# Commands

Illustrative Windows desktop project command interface.

## Contents

- [Development][dev]
- [Patch and Build][build]
- [Release][release]
- [Test][test]
- [Clean][clean]

## Development

| Field | Description |
|---|---|
| Invocation | `dev.bat` |
| Purpose | Compile and launch the development application. |
| Prerequisites | Configured compiler and runtime. |
| Outputs | Development profile binaries under `build/profiles/`. |
| Version Effect | None. |
| Failure Behavior | Nonzero exit status; do not launch after failed compilation. |

## Patch and Build

| Invocation | Version Effect | Outputs |
|---|---|---|
| `patch.bat` | Increment patch. | Verified Test package and installer ZIP. |
| `build.bat` | Increment minor and reset patch. | Verified Test package and installer ZIP. |

Both commands acquire the version lock, prepare artifacts under `build/`, and commit the version only after successful artifact verification. Failure preserves the previous committed version and working package.

## Release

| Invocation | Version Effect |
|---|---|
| `release.bat` | Increment major; reset minor and patch. |
| `release.bat -Patch` | Increment patch. |
| `release.bat -Minor` | Increment minor; reset patch. |
| `release.bat -Version 1.2.0` | Select a valid explicit target version. |

Only one version selection option is permitted. The operation requires a configured signing certificate for Test and a valid target version. It prepares the Test package, installer ZIP and Store package when configured. Outputs reside in `release/`. Failed preparation does not replace existing released artifacts. Recovery reconciles incomplete transactions before another version change.

## Test

`test.bat -Profile Test` executes the selected configured checks and writes results under `build/`. A failed or unexecuted check is not reported as passing. No version change occurs.

## Clean

`clean.bat -Profile Dev` removes selected inactive intermediate results. Releases, authoring resources, signing keys, active locks and retained working test packages are excluded. No version change occurs.

All commands resolve paths relative to their project root and propagate meaningful failure status.

<!-- LINKS -->

[dev]: #development
[build]: #patch-and-build
[release]: #release
[test]: #test
[clean]: #clean
