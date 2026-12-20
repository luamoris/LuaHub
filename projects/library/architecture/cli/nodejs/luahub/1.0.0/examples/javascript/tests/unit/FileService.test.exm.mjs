/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TEST: FileServiceTests

   Defines parser-independent checks for preview, exclusive creation and existing-target preservation.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";


// ########## MODULES
import { createFile } from "../../src/services/FileService.mjs";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


test("service preview is read-only and creation never overwrites an existing target", async () => {

   const directory = await mkdtemp(join(tmpdir(), "example-file-service-"));

   try {

      const preview = await createFile(directory, true);
      assert.equal(preview.changes[0].applied, false);
      assert.deepEqual(await readdir(directory), []);

      const result = await createFile(directory, false);
      assert.equal(result.changes[0].applied, true);

      const target = join(directory, "example.txt");
      const content = await readFile(target, "utf8");
      assert.match(content, /Example file generated/);

      await assert.rejects(createFile(directory, false), { code: "TARGET_EXISTS" });
      assert.equal(await readFile(target, "utf8"), content);

   } finally {

      await rm(directory, { recursive: true, force: true });

   }

});
