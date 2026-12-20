/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TEST: CliTests

   Defines isolated, bounded CLI checks for previews, exclusive creation, errors, help and version.

   PRIVATE:

   - run(cwd: string, ...args: string[]): SpawnSyncReturns<string> — Observes one bounded CLI process.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import process from "node:process";
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const expectedVersion = JSON.parse(await readFile(new URL("../../package.json", import.meta.url), "utf8")).version;
const entry = fileURLToPath(new URL("../../src/main.mjs", import.meta.url));
/**
 * Runs one bounded CLI child and returns its captured completion status and streams.
 * @param {string} cwd - Isolated caller-owned working directory.
 * @param {...string} args - Explicit CLI argument values; no shell is invoked.
 * @returns {import("node:child_process").SpawnSyncReturns<string>} Captured process result, including timeout or spawn errors.
 */
const run = (cwd, ...args) => spawnSync(process.execPath, [entry, ...args], { cwd, encoding: "utf8", timeout: 5000 });

test("Preview, aliases, create, conflict and error outcomes", async () => {

   const target = await mkdtemp(join(tmpdir(), "example-cli-"));
   try {

      const preview = run(target, "f", "c", "-d", ".", "--json", "--dry-run");
      assert.equal(preview.status, 0, preview.stderr);
      const plan = JSON.parse(preview.stdout);
      assert.equal(plan.command, "file.create");
      assert.equal(plan.data.changes[0].applied, false);
      assert.deepEqual(await readdir(target), []);

      const create = run(target, "file", "create", "-d", ".", "--json");
      assert.equal(create.status, 0, create.stderr);
      assert.equal(JSON.parse(create.stdout).data.changes[0].applied, true);
      const content = await readFile(join(target, "example.txt"), "utf8");
      assert.match(content, /Example file generated/);

      const conflict = run(target, "file", "create", "-d", ".", "--json");
      assert.equal(conflict.status, 1);
      assert.equal(JSON.parse(conflict.stdout).errors[0].code, "TARGET_EXISTS");
      assert.equal(await readFile(join(target, "example.txt"), "utf8"), content);

      const misuse = run(target, "file", "create", "--json");
      assert.equal(misuse.status, 2);
      assert.equal(JSON.parse(misuse.stdout).errors[0].code, "USAGE");

      const invalid = run(target, "--invalid", "--json");
      assert.equal(invalid.status, 2);
      assert.equal(JSON.parse(invalid.stdout).success, false);

      assert.equal(JSON.parse(run(target, "--version", "--json").stdout).data.version, expectedVersion);
      assert.match(JSON.parse(run(target, "--help", "--json").stdout).data.help, /Usage:/);

   } finally {

      await rm(target, { recursive: true, force: true });

   }

});
