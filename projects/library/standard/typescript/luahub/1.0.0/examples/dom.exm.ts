/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: DocumentView

   Connects a document title to a button and output element.

   PUBLIC:

   - initialize(button: HTMLButtonElement, output: HTMLElement, document: DocumentData): () => void
     Connects the view and returns a cleanup function.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { DocumentData } from "./interfaces.exm.js";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Connects the view and returns a cleanup function.
 * Initialize once per button and call the returned cleanup before reinitialization.
 * @param button - Button that displays the document title.
 * @param output - Element receiving the title.
 * @param document - Document to display.
 * @returns Function that removes the event listener.
 */
const initialize = (button: HTMLButtonElement, output: HTMLElement, document: DocumentData): (() => void) => {

   const controller = new AbortController();

   button.addEventListener("click", () => {

      output.textContent = document.title;

   }, {
      signal: controller.signal
   });

   return () => controller.abort();

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { initialize };
