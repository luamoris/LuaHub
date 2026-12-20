/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TERMINAL: Output

   Presents trusted command results while preserving the machine-readable stdout boundary.

   PUBLIC:

   - Diagnostic — Public failure context.
   - Result — Invocation result envelope.
   - emitResult(result: Result, json: boolean): void — Presents JSON or human output.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import process from "node:process";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Public diagnostic for this local demonstration.
 * @typedef {object} Diagnostic
 * @property {string} code - Stable diagnostic identifier.
 * @property {string} message - Actionable explanation without a stack trace.
 * @property {string} [path] - Affected local path when relevant and known.
 */

/**
 * Public invocation result envelope.
 * @typedef {object} Result
 * @property {boolean} success - Whether the operation succeeded.
 * @property {string} command - Canonical command identifier.
 * @property {(import("../services/FileService.mjs").FileResult | {help: string} | {version: string}) | null} data - Operation data, or null on failure.
 * @property {Diagnostic[]} warnings - Nonfatal diagnostics.
 * @property {Diagnostic[]} errors - Failure diagnostics.
 */


/**
 * Presents a completed result without mixing diagnostics into JSON stdout.
 * @param {Result} result - Trusted invocation result.
 * @param {boolean} json - Whether stdout must contain a single JSON value.
 * @returns {void} Completion after output has been submitted to the owned streams.
 */
const emitResult = (result, json) => {

   if (json) {

      process.stdout.write(JSON.stringify(result) + "\n");
      return;

   }

   if (!result.success) {

      for (const error of result.errors) {

         process.stderr.write(`ERROR [${error.code}] ${error.message}${error.path ? " (" + error.path + ")" : ""}\n`);

      }

      return;

   }

   if (result.data === null) {
      return;
   }

   if ("help" in result.data || "version" in result.data) {

      process.stdout.write((result.data.help ?? result.data.version) + "\n");
      return;

   }

   for (const stage of result.data.stages) {

      process.stderr.write(`SUCCESS ${stage}\n`);

   }

   for (const change of result.data.changes) {

      process.stdout.write(`${change.applied ? "CREATED" : "PLAN CREATE"} ${change.path}\n`);

   }

   process.stdout.write(result.data.dryRun ? "No changes applied.\n" : "File created.\n");

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { emitResult };
