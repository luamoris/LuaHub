/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TYPES: DocumentTypes

   Defines reusable document data and callback contracts.

   PUBLIC:

   - DocumentData
     Document data structure.

   - DocumentVisitor
     Callback receiving a document.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/**
 * Document data.
 * @typedef {object} DocumentData
 * @property {string} id - Document identifier.
 * @property {string} title - Document title.
 * @property {string} content - Document text.
 * @property {boolean} [enabled] - Whether the document is enabled.
 */

/**
 * Receives a document for processing.
 * @callback DocumentVisitor
 * @param {DocumentData} document - Document to process.
 * @returns {void}
 */


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export {};
