# Example: change spanning two projects

Illustrative workspace:

```text
Workspace [multi]
├── library [single]
├── web [single]
└── cli [single]
```

User request: "Update the shared library function and its web consumer to use the new return contract."

- Read the root entrypoint and manifest. Locate library and web through their registered paths.
- Resolve each affected project's own rules and read its local instructions. Do not apply web technology standards to the library or read all CLI source without a reason.
- Inspect actual consumers, contracts and compatibility. If CLI also depends on the changed interface, determine whether the requested change can preserve its existing behavior. If CLI needs a separate unapproved change, report the impact and request authorization.
- Plan the library and web changes, necessary tests and affected entity or documentation records.
- Implement only the authorized changes in the owning source locations.
- Prepare regression coverage in the affected projects. Execute only checks explicitly authorized by the user.
- Update the actual task and affected records in their owning metadata locations, subject to permissions.
- Validate cross-project references and report completed work separately for each affected project.

Do not change the unrelated CLI simply because it is a sibling. A shared physical Library installation does not imply shared project rule selections.
