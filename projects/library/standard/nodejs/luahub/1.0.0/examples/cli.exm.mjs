/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ENTRYPOINT: CommandLine

   Parses a bounded name argument and keeps machine-readable output separate from diagnostics.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import process from "node:process";
import { parseArgs } from "node:util";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


// Example: node cli.exm.mjs --name Alex
try {

   const { values } = parseArgs({
      options: {
         name: { type: "string" },
         help: { type: "boolean", short: "h" }
      },
      strict: true,
      allowPositionals: false
   });

   if (values.help) {
      console.log("Usage: node cli.exm.mjs --name <name>");
   } else {

      const name = values.name?.trim();

      if (!name || name.length > 80) {
         throw new TypeError("Provide a name of 1–80 characters.");
      }

      console.log(JSON.stringify({ name }));

   }

} catch (error) {

   console.error(error.message);
   process.exitCode = 1;

}
