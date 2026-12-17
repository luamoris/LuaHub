/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: DocumentLoader

   Loads documents using a cancellable request.

   PUBLIC:

   - loadDocument(url: string, signal?: AbortSignal): Promise<DocumentData>
     Loads and validates a document.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## MODULES
import DocumentModule from "./module.exm.js";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** @typedef {import("./types.exm.js").DocumentData} DocumentData */

/**
 * Loads and validates a document from a trusted URL.
 * @param {string} url - Document URL.
 * @param {AbortSignal} [signal] - Caller-owned cancellation signal.
 * @returns {Promise<DocumentData>} Validated document.
 * @throws {Error} If the request fails, is cancelled or the document is invalid.
 */
const loadDocument = async (url, signal) => {

   const response = await fetch(url, { signal });

   if (!response.ok) {
      await response.body?.cancel();
      throw new Error(`Request failed: ${response.status}`);
   }

   const content = await response.text();

   return DocumentModule.parse(content);

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { loadDocument };
