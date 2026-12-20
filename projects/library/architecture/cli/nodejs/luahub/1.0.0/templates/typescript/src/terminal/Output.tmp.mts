/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TERMINAL: Output

   Presents trusted invocation results as JSON or concise human-facing output.

   PUBLIC:

   - Diagnostic — Public diagnostic contract.
   - ResultData — Supported operation data contract.
   - Result — Invocation result envelope.
   - emitResult(result: Result, json: boolean): void — Writes the selected presentation.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import process from "node:process";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** One public diagnostic without a stack or private configuration. */
interface Diagnostic {

   /** Stable machine-readable diagnostic identifier. */
   code: string;

   /** Actionable public explanation. */
   message: string;

}


/** Data fields used by the starter's help, version and information operations. */
interface ResultData {

   /** Help text for a help outcome. */
   help?: string;

   /** Application package version. */
   version?: string;

   /** Executing Node.js version. */
   node?: string;

   /** Whether the read-only preview was selected. */
   dryRun?: boolean;

   /** Changes planned by the operation; empty for the information command. */
   changes?: readonly unknown[];

}


/** Single JSON result envelope for every supported process outcome. */
interface Result {

   /** Whether the selected operation completed successfully. */
   success: boolean;

   /** Canonical operation identifier independent of aliases. */
   command: string;

   /** Operation data or null on failure. */
   data: ResultData | null;

   /** Nonfatal diagnostics. */
   warnings: Diagnostic[];

   /** Failure diagnostics. */
   errors: Diagnostic[];

}


/**
 * Writes exactly one JSON value or the corresponding human-facing outcome.
 * @param result - Completed invocation result.
 * @param json - Whether stdout must contain a single JSON value.
 * @returns Completion after output has been submitted to the owned streams.
 */
const emitResult = (result: Result, json: boolean): void => {

   if (json) {

      process.stdout.write(JSON.stringify(result) + "\n");
      return;

   }

   if (!result.success) {

      for (const diagnostic of result.errors) {

         process.stderr.write(`ERROR [${diagnostic.code}] ${diagnostic.message}\n`);

      }

      return;

   }

   if (result.data === null) {
      return;
   }

   if (typeof result.data.help === "string") {

      process.stdout.write(result.data.help + "\n");
      return;

   }

   if (result.command === "general.version") {

      process.stdout.write(String(result.data.version) + "\n");
      return;

   }

   process.stdout.write(`Version: ${result.data.version}\nNode: ${result.data.node}\n`);

   if (result.data.dryRun) {
      process.stdout.write("Read-only operation; no changes planned.\n");
   }

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { emitResult };
export type { Diagnostic, ResultData, Result };
