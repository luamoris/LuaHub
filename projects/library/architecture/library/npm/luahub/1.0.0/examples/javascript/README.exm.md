# Universal JavaScript Library Example

Copy this directory into an isolated project and remove the `.exm` marker from every filename, including `index.d.exm.ts` and `consumer.test.exm.mjs`. The package is private by default. Select an actual package name and license before considering publication, updating both consumer fixtures and the documented archive name when the identity changes.

This example deliberately has no runtime dependencies or build step. Its pure summary function works on finite, nonempty numeric arrays without mutating input. It declares an ESM root and an additional public subpath. The hand-maintained declaration files describe the same runtime interface.

Run `npm install --package-lock-only`, `npm test` and `npm run pack:local`. In an isolated consumer directory, install the resulting local archive and copy the package test files there:

```sh
npm install /absolute/path/to/example-metrics-library-0.1.0.tgz
node --test consumer.test.mjs
```

With a compatible TypeScript compiler available, verify the copied `consumer.ts` in an ESM project using `NodeNext` resolution and `noEmit`. The negative type assertion must be checked as well. Test browser consumption with the actual supported browser tooling; Node tests do not establish browser compatibility or bundle elimination.

The package is illustrative and must not be published under its sample name. The sample contains no project-level examples or docs directory.

API contract: summarize(values) accepts a nonempty array containing only finite numbers. It returns a fresh object with minimum, maximum and count, does not mutate or retain the input, and throws `TypeError` for an invalid array or element. The root and `/summary` subpath expose the same function. Their declarations accept readonly input but do not claim that the returned result is frozen. No import or call performs I/O or changes global state.

The intended profile is universal ESM: Node.js 22 or later and modern ESM-capable browsers through an appropriate module consumer or bundler. The supplied Node tests and compile-only fixtures are prepared resources, not evidence of executed Node, browser, compiler, archive or tree-shaking verification. Package tests remain a separate installed-consumer step, outside the source tree. Negative TypeScript assertions are compiled with `noEmit` and must not be executed as runtime examples.
