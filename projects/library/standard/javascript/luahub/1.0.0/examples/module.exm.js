/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: DocumentModule

   Parses and serializes document data.

   PUBLIC:

   - parse(content: string): DocumentData
     Parses and validates a document.

   - serialize(document: DocumentData): string
     Serializes a validated document.

   PRIVATE:

   - isDocument(value: unknown): boolean
     Checks the document data structure.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## CONSTANTS
import { MAX_DOCUMENT_LENGTH } from "./constants.exm.js";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** @typedef {import("./types.exm.js").DocumentData} DocumentData */

/**
 * Checks whether a value has the required document fields.
 * @param {unknown} value - Value to validate.
 * @returns {value is DocumentData} Whether the value is a document.
 */
const isDocument = (value) => {

   if (typeof value !== "object" || value === null || Array.isArray(value)) {
      return false;
   }

   return "id" in value && typeof value.id === "string"
      && "title" in value && typeof value.title === "string"
      && "content" in value && typeof value.content === "string"
      && (!("enabled" in value) || typeof value.enabled === "boolean");

};


/**
 * Parses and validates a document.
 * @param {string} content - JSON text.
 * @returns {DocumentData} Validated document.
 * @throws {RangeError} If the text exceeds the document length limit.
 * @throws {SyntaxError} If the JSON is invalid.
 * @throws {TypeError} If the document structure is invalid.
 */
const parse = (content) => {

   if (content.length > MAX_DOCUMENT_LENGTH) {
      throw new RangeError("Document is too large.");
   }

   /** @type {unknown} */
   const value = JSON.parse(content);

   if (!isDocument(value)) {
      throw new TypeError("Invalid document structure.");
   }

   return value;

};


/**
 * Serializes a validated document.
 * @param {DocumentData} document - Document to serialize.
 * @returns {string} JSON text.
 * @throws {TypeError} If the document structure is invalid or serialization fails.
 * @throws {RangeError} If the serialized text exceeds the length limit.
 */
const serialize = (document) => {

   if (!isDocument(document)) {
      throw new TypeError("Invalid document structure.");
   }

   const content = JSON.stringify(document);

   if (typeof content !== "string") {
      throw new TypeError("Document is not serializable.");
   }

   if (content.length > MAX_DOCUMENT_LENGTH) {
      throw new RangeError("Document is too large.");
   }

   return content;

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const DocumentModule = {
   parse,
   serialize
};

export default DocumentModule;
