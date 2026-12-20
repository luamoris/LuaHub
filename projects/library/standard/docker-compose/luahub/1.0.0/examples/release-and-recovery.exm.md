# Release and Recovery Example

Before updating a real application, record the target project, Compose file set, profiles, non-secret interpolation inputs, deployed image identity, data compatibility and recovery policy.

On an authorized target, validate the production model, retrieve its approved image, apply changes with up rather than restart, and verify service health and application behavior. If a data migration is needed, track its completion independently.

If verification fails, select the compatible previous model and image identities and apply the documented recovery procedure. A previous image does not restore incompatible data automatically. Do not invoke down --volumes to resolve update failures. Record any downtime and unexecuted verification.
