# Complete the rule index template

Rename `index.tmp-1.json` to `index.json` and place it in the project's `_rules/` directory. The template represents all three source variants with blank variable values. Remove unused illustrative entries, populate the remaining fields using actual verified rule metadata and validate the completed index.

Library entries have no physical path or origin. Local entries require both a local version directory and a pinned original Library version. Custom entries require a custom version directory but have no origin field. Use the actual version hash from validated META metadata. Do not substitute example hashes for real verification.

Each project binding must resolve in this project's index; unselected rules are not automatically active. After schema validation, Core must verify resource availability, identity, checksums, path containment, permissions and applicable requirements.
