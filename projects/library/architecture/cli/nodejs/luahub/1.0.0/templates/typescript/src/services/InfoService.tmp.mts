/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   SERVICE: InfoService

   Reads application and runtime versions without terminal or parser dependencies.

   PUBLIC:

   - Info — Application and runtime version contract.
   - getInfo(version: string): Info — Returns the supplied version and current runtime.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import process from "node:process";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Runtime information returned by the read-only service. */
interface Info {

   /** Authoritative application package version. */
   version: string;

   /** Version of the executing Node.js runtime. */
   node: string;

}


/**
 * Reads runtime information without changing application state.
 * @param version - Validated application version from the package manifest.
 * @returns Application and runtime versions.
 */
const getInfo = (version: string): Info => {

   return { version, node: process.version };

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { getInfo };
export type { Info };
