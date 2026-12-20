/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: ModuleResource

   Resolves the current module path independently of the caller working directory.

   PUBLIC:

   - modulePath: string — Absolute native filesystem path of this module.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import { fileURLToPath } from "node:url";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Absolute native path of this module, independent of the caller's working directory. */
const modulePath = fileURLToPath(import.meta.url);


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { modulePath };
