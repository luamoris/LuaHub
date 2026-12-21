# Initialize a project manifest

Choose the single or multi template and rename it to `luahub.json` in the correct metadata directory. Populate the blank identity, name, description, paths, language and rule selections. Replace empty illustrative rule and child entries with appropriate values or remove them; keep valid empty arrays. Remove unused optional document or directory entries, and remove public documentation configuration if not selected. Remove architecture when no architecture applies. For nested nodes, omit the root-only tools directory from the catalog and optionally omit documentation.language to use the ancestor setting.

The additional blank document illustrates a schema reference; remove that reference when inapplicable. The blank directory illustrates nested catalogs. Complete applicable fields or remove the entire illustrative entry. Schema paths for future subsystems must be verified against their final published resource names; do not treat provisional links as installed resources.

Validate the completed manifest against schema 1, then verify physical locations, mandatory subsystem records, rule resolution and semantic relationships through Core. Templates are intentionally unfilled, not valid operational manifests before completion.
