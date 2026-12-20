# Public Export Boundaries

A library exposes its stable API through the root export and, if useful, selected subpaths such as `/summary`. Its root source index selects public functions and types explicitly.

A consumer imports the package name or a registered subpath. Internal source paths, generated file locations and implementation helpers are not supported public imports. Moving an internal helper therefore need not change the consumer contract.

For dual ESM/CommonJS output, use actual compatible import and require targets and verify corresponding declaration resolution. Avoid a dual build if no consumer needs it. A package that claims shared mutable identity across both formats must test that guarantee rather than assume it.
