/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TYPES: DocumentTypes

   Defines document states and operation contracts.

   PUBLIC:

   - DocumentStatus
     Supported document states.

   - Result<T>
     Successful or failed operation result.

   - DocumentHandler
     Callback receiving a document.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { DocumentData } from "./interfaces.exm.js";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Supported document states. */
type DocumentStatus = "draft" | "published";

/** Mutually exclusive operation results. */
type Result<T> =
   | { success: true; data: T }
   | { success: false; error: string };

/** Callback receiving a document. */
type DocumentHandler = (document: DocumentData) => void;


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export type { DocumentStatus, Result, DocumentHandler };
