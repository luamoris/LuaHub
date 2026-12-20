# Module Format and Package Boundaries

A reusable package has new ESM consumers and no CommonJS compatibility requirement.

It chooses an explicit module package scope, declares public exports and uses complete relative runtime specifiers. Resource loading depends on the module URL, not on the consumer's working directory.

If CommonJS compatibility becomes an actual consumer requirement, verify the target runtime's supported interoperability and whether a separate artifact is necessary. A dual-format package can load separate module instances and consequently duplicate singleton state.

Do not rewrite an existing CommonJS project simply because ESM is the default for new unconstrained packages.
