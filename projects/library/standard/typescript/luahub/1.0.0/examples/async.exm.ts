/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: DocumentLoader

   Loads a document from a trusted URL.

   PUBLIC:

   - loadDocument(url: string, signal?: AbortSignal): Promise<DocumentData>
     Loads and validates a document.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { DocumentData } from "./interfaces.exm.js";


// ########## MODULES
import DocumentModule from "./module.exm.js";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Loads a document from a trusted URL.
 * @param url - Trusted document URL.
 * @param signal - Optional cancellation signal.
 * @returns Validated document.
 * @throws {Error} If fetching, reading or validation fails.
 */
const loadDocument = async (url: string, signal?: AbortSignal): Promise<DocumentData> => {

   const response = await fetch(url, signal ? { signal } : {});

   if (!response.ok) {

      await response.body?.cancel();

      throw new Error(`Request failed: ${response.status}`);

   }

   const content = await response.text();

   return DocumentModule.parse(content);

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { loadDocument };
