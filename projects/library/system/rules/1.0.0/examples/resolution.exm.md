# Rule resolution example

The rule index samples are illustrative metadata, not installed rule resources. The `system.project` entry references the metadata of the prepared project rule package. Other IDs and hashes are deliberately illustrative and must be replaced with actual verified metadata before use. They do not prove that the corresponding rule sets are installed.

| Binding | Source | Resolution |
| --- | --- | --- |
| `system.project` | library | Resolve key and exact version from the globally installed Library registry. |
| `local.typescript` | local | Resolve _local/typescript/1.0.0 relative to this project's _rules/index.json. Check the original standard identity and hash. |
| `custom.components` | custom | Resolve _custom/components/1.0.0 relative to this project's _rules/index.json. |

A project selecting the local TypeScript variation binds `local.typescript` instead of `standard.typescript.luahub`. Other projects may independently select the original. A custom component rule can be selected at project scope and limited by its include/exclude masks, or attached to a registered document. Project-level custom and local architecture/standard selections require the corresponding `system.project` schema extension; this example demonstrates the rule index contract, not an already migrated project passport.

An original rule published in the global Library is never copied into agents/_rules/library. If the exact installed version cannot be resolved, report the missing key/version and restore it from an authorized trusted Library source before relying on its requirements.
