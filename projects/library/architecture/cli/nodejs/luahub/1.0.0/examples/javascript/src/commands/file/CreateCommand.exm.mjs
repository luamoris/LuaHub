/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   COMMAND: CreateCommand

   Passes validated options to the independently owned file service.

   PUBLIC:

   - runCreate(options: { directory: string, dryRun: boolean }): Promise<FileResult> — Plans or creates one file.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## MODULES
import { createFile } from "../../services/FileService.mjs";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Adapts validated CLI inputs to the file service without owning terminal output.
 * @param {{ directory: string, dryRun: boolean }} options - Validated command options.
 * @returns {Promise<import("../../services/FileService.mjs").FileResult>} File operation result.
 * @throws {Error} If the file service rejects the operation.
 */
const runCreate = ({ directory, dryRun }) => {

   return createFile(directory, dryRun);

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { runCreate };
