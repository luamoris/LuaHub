/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ENTRYPOINT: FileHandle

   Writes synthetic data within a uniquely owned temporary directory and releases its resources.

   PRIVATE:

   - main(): Promise<void> — Creates, writes, closes and removes the isolated temporary resources.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import { mkdtemp, open, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Writes synthetic text and releases only uniquely owned temporary resources.
 * File closure precedes directory cleanup, including operation failure paths.
 * This demonstration does not claim crash-safe persistent replacement.
 * @returns {Promise<void>} Completion after writing and successful cleanup.
 * @throws {Error} If temporary resource creation, writing, closure or cleanup fails.
 */
const main = async () => {

   const directory = await mkdtemp(join(tmpdir(), "luahub-node-"));

   try {

      const file = await open(join(directory, "sample.txt"), "wx", 0o600);

      try {

         await file.writeFile("Synthetic sample.\n", "utf8");

      } finally {

         await file.close();

      }

   } finally {

      await rm(directory, { recursive: true, force: true });

   }

};


await main();
