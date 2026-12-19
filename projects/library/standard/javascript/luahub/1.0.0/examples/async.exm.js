/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: DocumentLoader

   Loads bounded document data using a cancellable request.

   PUBLIC:

   - loadDocument(url: string, signal?: AbortSignal): Promise<DocumentData>
     Loads bounded JSON and validates the document structure.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## CONSTANTS
import { MAX_DOCUMENT_LENGTH } from "./constants.exm.js";


// ########## MODULES
import DocumentModule from "./module.exm.js";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** @typedef {import("./types.exm.js").DocumentData} DocumentData */

/**
 * Loads bounded JSON from a controlled endpoint with unique object keys.
 * @param {string} url - Controlled URL whose producer rejects duplicate JSON keys.
 * @param {AbortSignal} [signal] - Caller-owned cancellation signal.
 * @returns {Promise<DocumentData>} Document with validated field structure.
 * @throws {Error} If the request fails, is cancelled or the document is invalid.
 */
const loadDocument = async (url, signal) => {

   const response = await fetch(url, { signal });

   if (!response.ok) {

      await response.body?.cancel();
      throw new Error(`Request failed: ${response.status}`);

   }

   if (!response.body) {
      throw new Error("Response body is unavailable.");
   }

   const reader = response.body.getReader();
   const decoder = new TextDecoder("utf-8", { fatal: true });
   // Four bytes per UTF-16 code unit provide a bounded UTF-8 transport budget.
   const maxBytes = MAX_DOCUMENT_LENGTH * 4;
   let byteLength = 0;
   let content = "";

   try {

      while (true) {

         const { done, value } = await reader.read();

         if (done) {

            content += decoder.decode();
            break;

         }

         byteLength += value.byteLength;

         if (byteLength > maxBytes) {
            throw new RangeError("Response exceeds the byte limit.");
         }

         content += decoder.decode(value, { stream: true });

         if (content.length > MAX_DOCUMENT_LENGTH) {
            throw new RangeError("Document is too large.");
         }

      }

   } catch (error) {

      // Preserve the original failure if cancellation also fails.
      await reader.cancel().catch(() => undefined);
      throw error;

   } finally {
      reader.releaseLock();
   }

   return DocumentModule.parse(content);

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { loadDocument };
