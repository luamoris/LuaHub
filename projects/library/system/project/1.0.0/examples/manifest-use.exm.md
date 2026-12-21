# Project manifest examples

These resources illustrate the manifest contract, not prebuilt source projects or complete initialized workspaces.

- Single: copy `single/luahub.exm-1.json` to the workspace `agents/luahub.json`; source resolves to projects/api.
- Multi: copy the multi tree beneath `agents/`, renaming every `luahub.exm-1.json` to luahub.json. The application container has one API child; CLI is a sibling. Their source locations resolve to projects/application/api and projects/cli. The root and nested application manifests have no source field.
- Internal language defaults to the root's ru value in the nested application and API; CLI explicitly selects en. Rule selections are independent, with no inheritance.
- The multi example demonstrates selected optional product lifecycle directories and the corresponding legal registry registration.

File and directory records identify intended locations. Their actual payloads, required AGENTS entrypoints, and source implementation must be created by their owning SYSTEM or ARCHITECTURE contracts. In particular, the `DOCS.json` schema reference illustrates the future resource naming convention; its existence cannot be verified until that SYSTEM set is issued. Do not treat this example as evidence that those resources are installed or that the project passes full Core validation.
