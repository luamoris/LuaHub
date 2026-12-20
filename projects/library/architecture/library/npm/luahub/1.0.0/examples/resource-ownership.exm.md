# Resource Ownership

A package implementing a text parser may include its own static grammar data in `resources/`. Place a resource in the package allowlist only when the installed library needs it, and verify lookup in actual installed consumers.

If a selected external rule set owns a JSON Schema, do not maintain a second independent copy under resources. Load or distribute a synchronized copy as necessary while preserving its source, version and license.

Runtime user settings, credential files and cache entries do not belong in packaged resources.
