# JavaScript CLI Example

Copy this example directory to a private development directory and remove the `.exm` marker from each filename (including `cli.test.exm.mjs`). No external dependencies are required. The sample is private to prevent accidental npm publication; choose your actual package identity and license before considering publication.

Run `npm install --package-lock-only` to generate the local lockfile, then `npm test` and `npm run pack:local`. To test a package, install the generated archive into an isolated location; use the supported npm execution or global installation workflow only against the intended environment.

Run the entry directly:

```sh
node src/main.mjs --help
node src/main.mjs --version --json
node src/main.mjs file create --directory ./existing-empty-directory --dry-run --json
node src/main.mjs f c -d ./existing-empty-directory --json
```

Create a disposable empty target directory before the last two commands. The first previews creation; the second writes `example.txt` exclusively and refuses to overwrite an existing file. The resource is resolved relative to the installed package rather than the target directory. The operation has no network effects.

This small example demonstrates categorized command handling, application service, terminal output, aliases, required options and isolated process tests. Its file operation is illustrative; larger operations must report partial changes and implement their own consistency strategy.

The JSON envelope is `{success, command, data, warnings, errors}`. Canonical commands are `general.help`, `general.version` and `file.create`. Success data contains help, version, or dryRun/stages/changes respectively. Every file change has `action=CREATE`, an absolute path and an applied flag. Failures return `data=null` and error diagnostics containing code, message and an optional relevant path. Exit codes are 0 for success, 1 for operation failure and 2 for invalid usage. Human progress and diagnostics go to `stderr`; JSON mode emits only one JSON value on `stdout`. All operations are noninteractive.

Use an explicitly authorized local directory whose ancestors are not concurrently controlled by an adversary. Resolving a real path and using exclusive creation prevents ordinary overwrites but does not establish a filesystem sandbox or eliminate parent-directory races. A write failure can leave an incomplete exclusively created file; a failed invocation makes no claim that the target is absent or that a rollback occurred. Inspect the reported target before recovery.

Unit and end-to-end checks are prepared, not reported as executed. Dependency resolution, tests, packing, actual package installation and supported-platform verification remain separate authorized operations. No production credentials are used.
