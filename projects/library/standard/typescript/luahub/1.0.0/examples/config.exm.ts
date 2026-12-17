/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CONFIGURATION: DocumentConfiguration

   Defines document processing defaults.

   PUBLIC:

   - DOCUMENT_CONFIG
     Default processing configuration.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { DocumentConfig } from "./interfaces.exm.js";


// ########## CONSTANTS
import { MAX_DOCUMENT_LENGTH } from "./constants.exm.js";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Default document processing configuration. */
const DOCUMENT_CONFIG = {
   maxLength: MAX_DOCUMENT_LENGTH
} as const satisfies DocumentConfig;


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { DOCUMENT_CONFIG };
