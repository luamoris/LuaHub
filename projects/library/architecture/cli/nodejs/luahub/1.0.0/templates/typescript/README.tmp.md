# TypeScript CLI Starter

Copy this directory into the intended project and remove the `.tmp` marker from every filename, including `cli.test.tmp.mjs`. The package is private by default. Populate the empty package name, version and description before installation or building. The executable names example-ts and et, `private=true` and `UNLICENSED` are explicit starter defaults; adapt them consistently with help, bin and documentation. Choose the actual license and compatible Node.js range before distribution.

Install development dependencies with `npm install`, then `npm run build`, `npm test` and `npm run pack:local`. The compiler rewrites relative `.mts` imports to `.mjs` and emits executable JavaScript in `build/dist`; installed consumers do not require TypeScript. This example uses a TypeScript compiler supporting `rewriteRelativeImportExtensions`.

The starter implements a read-only info command with a documented no-op preview. Replace the illustrative operation with actual services. Any mutating command must implement genuine preview behavior before exposure.

Run `node build/dist/main.mjs --help` or `node build/dist/main.mjs g i --json --dry-run` after building. Test actual package installation before publication. No registry publication is part of the starter workflow.

The JSON envelope is `{success, command, data, warnings, errors}`. The command is the canonical `general.help`, `general.version` or `general.info` identifier. Successful data contains help text, the package version, or version/node/dryRun/changes respectively. Read-only info always returns an empty changes list. Failures use `data=null` and diagnostics with code and message. Exit codes are 0 for success, 1 for operation failure and 2 for invalid usage. JSON help and version are supported; no prompts or network effects occur.

The included process checks are prepared resources. Installation, compiler execution, tests, packing, extracted-package verification and platform checks must be authorized and performed separately; their inclusion is not evidence that they passed. Inspect package contents and exercise the installed executable from an unrelated working directory before release.
