# SCRIPTS.md

This example belongs in scripts/SCRIPTS.md.

| Script | Responsibility | Inputs and Outputs |
| --- | --- | --- |
| building/CopyAssets.mjs | Copy required authored runtime resources into the compiled artifact | Source resource path and configured build destination. |
| database/PrepareMigration.mjs | Prepare a migration invocation with validated target configuration | Explicit target; no implicit production execution. |
| testing/RunIntegration.mjs | Coordinate an isolated integration-test environment | Authorized fixture configuration and technical results. |

These are hypothetical scripts, not a mandatory list and not executable files in this example. A real document describes actual scripts, prerequisites, effects and failure behavior. Public invocation details belong in commands/COMMANDS.md.
