/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: DocumentModule

   Parses, validates and serializes document data.

   PUBLIC:

   - parse(content: string): DocumentData
     Parses a JSON document.

   - serialize(document: DocumentData): string
     Serializes a document.

   - DocumentModule
     Public document processing facade.

   PRIVATE:

   - isDocument(value: unknown): value is DocumentData
     Validates the document structure.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { DocumentData } from "./interfaces.exm.js";


// ########## CONFIGURATION
import { DOCUMENT_CONFIG } from "./config.exm.js";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Validates the document structure.
 * @param value - Untrusted value.
 * @returns Whether the value satisfies the document contract.
 */
const isDocument = (value: unknown): value is DocumentData => {

   if (typeof value !== "object" || value === null || Array.isArray(value)) {
      return false;
   }

   return (
      "id" in value && Object.hasOwn(value, "id") &&
      typeof value.id === "string" &&
      "title" in value && Object.hasOwn(value, "title") &&
      typeof value.title === "string" &&
      "content" in value && Object.hasOwn(value, "content") &&
      typeof value.content === "string" &&
      (!("description" in value) ||
         (Object.hasOwn(value, "description") && typeof value.description === "string"))
   );

};


/**
 * Parses JSON and validates the document structure.
 * @param content - JSON text whose producer or input boundary rejects duplicate keys.
 * @returns Document with validated field structure.
 * @throws {RangeError} If the input exceeds the configured limit.
 * @throws {SyntaxError} If the JSON is invalid.
 * @throws {TypeError} If the document structure is invalid.
 */
const parse = (content: string): DocumentData => {

   if (content.length > DOCUMENT_CONFIG.maxLength) {
      throw new RangeError("Document is too large.");
   }

   const data: unknown = JSON.parse(content);

   if (!isDocument(data)) {
      throw new TypeError("Invalid document.");
   }

   return data;

};


/**
 * Serializes a document.
 * @param document - Document to serialize.
 * @returns JSON representation.
 * @throws {TypeError} If serialization fails or produces no text.
 */
const serialize = (document: DocumentData): string => {

   const content = JSON.stringify(document);

   if (typeof content !== "string") {
      throw new TypeError("Document is not serializable.");
   }

   return content;

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const DocumentModule = {
   parse,
   serialize
};

export default DocumentModule;
