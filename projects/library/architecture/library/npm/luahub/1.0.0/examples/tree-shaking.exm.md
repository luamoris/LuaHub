# Tree Shaking and Side Effects

Consider a package with two independent functions. A consumer importing only the first should be able to omit the unrelated second when its compatible bundler supports elimination. Keep static exports and do not initialize both capabilities merely because the package is imported.

The example JavaScript package has a `sideEffects false` declaration because its authored public modules only define and export functions and types. If adding a registration module that mutates a global registry, revise the metadata to preserve that required module and document its import behavior.

Verify elimination with the real supported bundler and inspect the resulting bundle. The metadata alone is not evidence that any particular amount of code was removed.
