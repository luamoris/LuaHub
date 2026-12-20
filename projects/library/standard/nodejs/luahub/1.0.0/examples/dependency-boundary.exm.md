# Dependency and Installation Boundary

An internal Node.js CLI uses native filesystem and argument APIs. It does not install a framework or a package that reproduces a built-in function.

If a new capability genuinely requires an external package:

- Identify whether it is required in production, development, as a peer, or optionally.
- Verify its compatibility, license, source and lifecycle scripts.
- Amend the relevant manifest and update the actual lockfile through the selected package manager.
- Review resolved tree changes and perform the appropriate approved verification.

A package manifest and its lockfile describe distinct responsibilities. Do not manufacture lockfile entries by hand. A dependency installation is executable activity and requires the applicable workflow authorization.
