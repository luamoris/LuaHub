/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TEST: CliTests

   Defines bounded process checks for JSON, aliases, preview, help, version and usage.

   PRIVATE:

   - run(...args: string[]): SpawnSyncReturns<string> — Observes one bounded CLI process.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import process from "node:process";
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { readFile } from "node:fs/promises";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const expectedVersion = JSON.parse(await readFile(new URL("../../package.json", import.meta.url), "utf8")).version;
const entry = fileURLToPath(new URL("../../build/dist/main.mjs", import.meta.url));
/**
 * Runs one bounded CLI child and returns its captured completion status and streams.
 * @param {...string} args - Explicit CLI argument values; no shell is invoked.
 * @returns {import("node:child_process").SpawnSyncReturns<string>} Captured process result, including timeout or spawn errors.
 */
const run = (...args) => spawnSync(process.execPath, [entry, ...args], { encoding: "utf8", timeout: 5000 });

test("JSON, aliases, read-only preview, version and usage", () => {

   const info = run("g", "i", "--json", "--dry-run");
   assert.equal(info.status, 0, info.stderr);
   const result = JSON.parse(info.stdout);
   assert.equal(result.command, "general.info");
   assert.equal(result.data.dryRun, true);
   assert.deepEqual(result.data.changes, []);
   assert.equal(JSON.parse(run("--version", "--json").stdout).data.version, expectedVersion);
   assert.match(JSON.parse(run("--help", "--json").stdout).data.help, /Usage:/);
   const failure = run("unknown", "--json");
   assert.equal(failure.status, 2);
   assert.equal(JSON.parse(failure.stdout).success, false);

});
