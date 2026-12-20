#!/usr/bin/env node
/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ENTRYPOINT: Main

   Parses one invocation, composes the command and terminal layers, and owns exit status.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import process from "node:process";
import { parseArgs } from "node:util";
import { readFile } from "node:fs/promises";


// ########## MODULES
import { runCreate } from "./commands/file/CreateCommand.mjs";
import { emitResult } from "./terminal/Output.mjs";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const args = process.argv.slice(2);
const optionArgs = args.slice(0, args.indexOf("--") === -1 ? args.length : args.indexOf("--"));
let json = optionArgs.includes("--json");
let command = "general";
const help = "Usage: example file create --directory PATH [--dry-run] [--json]\nAliases: ex, f, c\nOptions: --help/-h, --version/-v, --directory/-d, --dry-run, --json";

try {

   const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      strict: true,
      options: {
         help: { type: "boolean", short: "h" },
         version: { type: "boolean", short: "v" },
         json: { type: "boolean" },
         "dry-run": { type: "boolean" },
         directory: { type: "string", short: "d" }
      }
   });


   json = values.json === true;
   const manifest = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));

   if (typeof manifest !== "object" || manifest === null || !("version" in manifest) || typeof manifest.version !== "string" || manifest.version.length === 0) {
      throw new TypeError("Configure a nonempty application version in package.json.");
   }

   const version = manifest.version;
   let data;

   if (values.version) {

      command = "general.version";
      data = { version };

   } else if (values.help || positionals.length === 0) {

      command = "general.help";
      data = { help };

   } else {

      if (positionals.length !== 2 || !["file", "f"].includes(positionals[0]) || !["create", "c"].includes(positionals[1])) {

         throw Object.assign(new Error("Unknown command. Use --help."), { code: "USAGE", exitCode: 2 });

      }

      command = "file.create";

      if (!values.directory) {

         throw Object.assign(new Error("Supply --directory PATH."), { code: "USAGE", exitCode: 2 });

      }

      data = await runCreate({ directory: values.directory, dryRun: values["dry-run"] === true });

   }

   emitResult({ success: true, command, data, warnings: [], errors: [] }, json);

} catch (caught) {

   const error = caught instanceof Error ? caught : new Error("Unknown operation failure.", { cause: caught });
   const code = typeof error.code === "string" ? error.code : "OPERATION_FAILED";
   const usage = code === "USAGE" || code.startsWith("ERR_PARSE_ARGS");
   const diagnostic = {
      code: usage ? "USAGE" : code,
      message: error.message,
      ...(error.path ? { path: error.path } : {})
   };

   emitResult({ success: false, command, data: null, warnings: [], errors: [diagnostic] }, json);
   process.exitCode = usage ? 2 : 1;

}
