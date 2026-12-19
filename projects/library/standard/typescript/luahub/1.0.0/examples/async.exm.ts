/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: DocumentLoader

   Loads bounded JSON from a controlled endpoint with unique object keys.

   PUBLIC:

   - loadDocument(url: string, signal?: AbortSignal): Promise<DocumentData>
     Loads bounded JSON and validates the document structure.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { DocumentData } from "./interfaces.exm.js";


// ########## CONFIGURATION
import { DOCUMENT_CONFIG } from "./config.exm.js";


// ########## MODULES
import DocumentModule from "./module.exm.js";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Loads bounded JSON from a controlled endpoint with unique object keys.
 * @param url - Controlled URL whose producer rejects duplicate JSON keys.
 * @param signal - Optional cancellation signal.
 * @returns Document with validated field structure.
 * @throws {Error} If fetching, reading or validation fails.
 */
const loadDocument = async (url: string, signal?: AbortSignal): Promise<DocumentData> => {

   const response = await fetch(url, signal ? { signal } : {});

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
   const maxBytes = DOCUMENT_CONFIG.maxLength * 4;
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

         if (content.length > DOCUMENT_CONFIG.maxLength) {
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
