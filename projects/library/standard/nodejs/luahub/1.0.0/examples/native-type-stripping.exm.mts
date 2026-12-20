/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ENTRYPOINT: NativeTypeStripping

   Demonstrates erasable TypeScript on a supported Node.js release; execution does not type-check the source.

   PRIVATE:

   - Options — Readonly command-line option contract.
   - readOptions(): Options — Parses the verbose option.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import { parseArgs } from "node:util";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Readonly command-line settings for this native TypeScript example. */
interface Options {

   /** Whether verbose mode was requested. */
   readonly verbose: boolean;

}


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Reads a small native command-line option.
 * @returns Parsed options.
 * @throws {Error} If native argument parsing rejects an invalid option.
 */
const readOptions = (): Options => {

   const { values } = parseArgs({
      options: { verbose: { type: "boolean", default: false } },
      strict: true,
      allowPositionals: false
   });

   return { verbose: values.verbose ?? false };

};


console.log(JSON.stringify(readOptions()));
