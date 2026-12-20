# Release Artifact Identity

A release record identifies:

- source revision and build context;
- base image's verified manifest or index digest;
- build target, target platforms and non-secret parameters;
- verification outcomes and any platform checks not executed;
- image manifest or index digest;
- authorized registry destination and version tag;
- relevant SBOM, provenance and security evidence.

For a real already-published registry reference, inspect it with docker buildx imagetools inspect and record the actual digest. Do not substitute example or invented hashes. An image deployed by digest remains identifiable if a mutable tag later changes. Data migrations and configuration compatibility must be evaluated separately for rollback.
