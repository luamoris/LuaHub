/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   SERVICE: FileService

   Plans or exclusively creates a synthetic file in an explicitly authorized local directory.

   PUBLIC:

   - FileChange — Intended or successfully applied file change.
   - FileResult — Completed plan or creation outcome.
   - createFile(directory: string, dryRun: boolean): Promise<FileResult> — Validates and executes the operation.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import { lstat, readFile, realpath, stat, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * One intended file change.
 * @typedef {object} FileChange
 * @property {"CREATE"} action - Exclusive file creation.
 * @property {string} path - Absolute target in the explicitly selected directory.
 * @property {boolean} applied - Whether creation completed successfully.
 */

/**
 * File operation or preview outcome.
 * @typedef {object} FileResult
 * @property {boolean} dryRun - Whether the operation was a preview.
 * @property {string[]} stages - Completed preparation and execution stages.
 * @property {FileChange[]} changes - Planned or successfully applied changes.
 */


/**
 * Plans or exclusively creates one synthetic file in a caller-authorized local directory.
 * @param {string} directory - Existing directory selected by the caller.
 * @param {boolean} dryRun - Whether to validate and preview without writing.
 * @returns {Promise<FileResult>} Completed plan or exclusive creation result.
 * @throws {Error} If directory validation, resource loading, creation or writing fails.
 */
const createFile = async (directory, dryRun) => {

   const root = await realpath(resolve(directory));

   if (!(await stat(root)).isDirectory()) {

      throw Object.assign(new Error("Expected an existing directory."), { code: "INVALID_DIRECTORY", path: root });

   }

   const target = join(root, "example.txt");
   const content = await readFile(new URL("../../resources/templates/message.txt", import.meta.url), "utf8");

   try {

      await lstat(target);
      throw Object.assign(new Error("Target already exists; choose an empty directory."), { code: "TARGET_EXISTS", path: target });

   } catch (error) {

      if (error.code !== "ENOENT") {

         throw error;

      }

   }

   const stages = ["Validate target directory", "Prepare file content"];

   if (!dryRun) {

      // Exclusive creation avoids overwriting existing files.
      await writeFile(target, content, { encoding: "utf8", flag: "wx" });
      stages.push("Create file");

   }

   return {
      dryRun,
      stages,
      changes: [{ action: "CREATE", path: target, applied: !dryRun }]
   };

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { createFile };
