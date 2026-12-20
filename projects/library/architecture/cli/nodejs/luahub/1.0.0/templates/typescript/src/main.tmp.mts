#!/usr/bin/env node
/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ENTRYPOINT: Main

   Parses one CLI invocation and owns composition, public output and process status.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import process from "node:process";
import { parseArgs } from "node:util";
import { readFile } from "node:fs/promises";


// ########## MODULES
import { runInfo } from "./commands/general/InfoCommand.mts";
import { emitResult } from "./terminal/Output.mts";
import type { ResultData } from "./terminal/Output.mts";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const args = process.argv.slice(2);
let json = args.slice(0, args.indexOf("--") === -1 ? args.length : args.indexOf("--")).includes("--json");
let command = "general";

try {

   const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      strict: true,
      options: {
         help: { type: "boolean", short: "h" },
         version: { type: "boolean", short: "v" },
         json: { type: "boolean" },
         "dry-run": { type: "boolean" }
      }
   });

   json = values.json === true;
   const manifest: unknown = JSON.parse(await readFile(new URL("../../package.json", import.meta.url), "utf8"));

   if (typeof manifest !== "object" || manifest === null || !("version" in manifest) || typeof manifest.version !== "string" || manifest.version.length === 0) {
      throw new TypeError("Configure a nonempty application version in package.json.");
   }

   const version = manifest.version;
   const help = "Usage: example-ts general info [--json] [--dry-run]\nAliases: et, g, i\nOptions: --help/-h, --version/-v, --json, --dry-run";
   let data: ResultData;

   if (values.version) {

      command = "general.version";
      data = { version };

   } else if (values.help || positionals.length === 0) {

      command = "general.help";
      data = { help };

   } else if (positionals.length === 2 && ["general", "g"].includes(positionals[0]) && ["info", "i"].includes(positionals[1])) {

      command = "general.info";
      data = runInfo(version, values["dry-run"] === true);

   } else {

      throw Object.assign(new Error("Unknown command. Use --help."), { code: "USAGE", exitCode: 2 });

   }

   emitResult({ success: true, command, data, warnings: [], errors: [] }, json);

} catch (caught) {

   const error = caught instanceof Error ? caught : new Error("Unknown operation failure.", { cause: caught });
   const code = "code" in error && typeof error.code === "string" ? error.code : "OPERATION_FAILED";
   const usage = code === "USAGE" || code.startsWith("ERR_PARSE_ARGS");

   emitResult({ success: false, command, data: null, warnings: [], errors: [{ code: usage ? "USAGE" : code, message: error.message }] }, json);
   process.exitCode = usage ? 2 : 1;

}
