# Version update example

A workspace project pins a rule version in its local index. A trusted Library update installs a newer version in the global Library without replacing the prior version or changing the project's selection. After the user approves an update, verify the new META and hash, inspect the differences, check compatibility and update the applicable index. If a local derivative is selected, compare its pinned origin with the new original before preparing a new local revision. Keep both origins distinguishable.

If the original version is missing, report the precise key, version and expected hash. Do not select the newest version as a silent substitute. Removal of older global versions must distinguish known local references from references in workspaces that are not currently discoverable.
