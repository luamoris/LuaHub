# Runtime Compatibility

An application supports a maintained Node.js LTS version; a reusable library supports several versions.

The application deploys a tested runtime artifact and reproducible dependency set. The library declares its actually supported runtime range and verifies its consumer-facing exports at the relevant compatibility boundaries.

For each upgrade, review runtime defaults, package resolution, native dependency support, test tooling and deployment configuration. Verify new features against the minimum supported runtime rather than inferring support from the latest documentation.

Version managers, package managers and deployment tools must agree where each participates. A manifest engines range alone does not guarantee which binary is executed.
