# Universal TypeScript Library Starter

Copy this directory into a private project and remove the `.tmp` marker from each filename. Populate the empty package name, version and description before installation or building. The safe `private=true` and `UNLICENSED` defaults prevent accidental publication; choose the actual license, public export contracts and runtime targets. Replace example-typescript-library in both consumer fixtures with the selected package name. The starter is deliberately private.

Install development dependencies with `npm install`. Run `npm run build`, `npm test` and `npm run pack:local`. The compiler rewrites relative `.ts` imports to `.js`, generates declarations and emits JavaScript to `build/dist`. The starter requires a TypeScript compiler supporting `rewriteRelativeImportExtensions`.

The template has no browser or Node-specific runtime API. After generating the archive, install it in a separate consumer directory and run the supplied package test copied there. If using TypeScript, compile the supplied `consumer.ts` under a compatible ESM `NodeNext` setup with `noEmit`. Verify actual browser compatibility and tree shaking with the target consumer tooling if those claims apply.

Replace the illustrative normalization function with the application's actual functionality. Add resources, functional groups, integrations and build tools only when required. Never publish the sample identity accidentally.

API contract: normalize(input, options?) requires a string and an options object with an optional boolean lowercase field. It trims ECMAScript whitespace, preserves case by default and applies locale-independent lowercasing only when `lowercase=true`. Invalid input or option types throw `TypeError`. Neither input nor options are mutated, and importing the public entry performs no I/O or global initialization.

The starter targets ES2022-compatible ESM consumers. Node.js tooling and Node consumers require Node.js 22 or later; browser use requires a compatible ESM consumer or bundler. These are intended targets, not executed compatibility results. Package tests are separate from `npm test` and must run in the isolated installed consumer. Compile the negative consumer assertion with `noEmit`; do not execute that TypeScript fixture as a program. Compilation, tests, package installation, browser execution and tree-shaking checks have not been performed by merely supplying these files.
