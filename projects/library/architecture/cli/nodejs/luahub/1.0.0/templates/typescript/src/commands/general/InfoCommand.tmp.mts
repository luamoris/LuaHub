/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   COMMAND: InfoCommand

   Adapts the read-only information operation to a canonical command outcome.

   PUBLIC:

   - InfoResult — Information and read-only preview contract.
   - runInfo(version: string, dryRun: boolean): InfoResult — Returns information without mutation.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## MODULES
import { getInfo } from "../../services/InfoService.mts";
import type { Info } from "../../services/InfoService.mts";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Read-only command result including its explicit preview outcome. */
interface InfoResult extends Info {

   /** Whether the caller selected preview mode. */
   dryRun: boolean;

   /** Read-only operations plan no changes. */
   changes: readonly never[];

}


/**
 * Adapts the read-only information service to the command result contract.
 * @param version - Application package version.
 * @param dryRun - Whether to report the read-only preview.
 * @returns Runtime information and an empty change plan.
 */
const runInfo = (version: string, dryRun: boolean): InfoResult => {

   return { ...getInfo(version), dryRun, changes: [] };

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { runInfo };
export type { InfoResult };
