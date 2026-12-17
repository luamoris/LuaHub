/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: DocumentModule

   Normalizes and validates a document title.

   PUBLIC:
   - DocumentModule.normalizeTitle(value: unknown): string — validates a title.
   - DocumentModule.isTitle(value: unknown): value is string — checks a nonempty string.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/**
 * Checks whether a value contains a nonempty title.
 * @param value - Untrusted value.
 * @returns Whether the value is a nonempty string after trimming.
 */
const isTitle = (value: unknown): value is string => {

   return typeof value === "string" && value.trim().length > 0;

};


/**
 * Normalizes a document title.
 * @param value - Untrusted title value.
 * @returns The trimmed title.
 * @throws {TypeError} When the title is invalid.
 */
const normalizeTitle = (value: unknown): string => {

   if (!isTitle(value)) {
      throw new TypeError("A nonempty title is required.");
   }

   return value.trim();

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const DocumentModule = {
   normalizeTitle,
   isTitle
};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default DocumentModule;
