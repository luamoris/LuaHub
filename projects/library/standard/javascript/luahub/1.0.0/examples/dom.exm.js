/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: CounterView

   Connects a counter to a browser interface.

   PUBLIC:

   - initialize(root: HTMLElement): () => void
     Connects the view and returns its cleanup function.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## MODULES
import { Counter } from "./class.exm.js";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Connects a counter view to an existing container.
 * @param {HTMLElement} root - Container with data-action="increment" and data-output="count" elements.
 * @returns {() => void} Cleanup function removing the owned listener.
 * @throws {Error} If required elements are missing or invalid.
 * Initialize once per container and call the returned cleanup before reinitialization.
 */
const initialize = (root) => {

   const button = root.querySelector("[data-action=\"increment\"]");
   const output = root.querySelector("[data-output=\"count\"]");

   if (!(button instanceof HTMLButtonElement) || !(output instanceof HTMLElement)) {
      throw new Error("Counter view elements are missing.");
   }

   const counter = new Counter();
   const controller = new AbortController();

   output.textContent = String(counter.getValue());

   button.addEventListener("click", () => {

      counter.increment();
      output.textContent = String(counter.getValue());

   }, { signal: controller.signal });

   return () => {

      controller.abort();

   };

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { initialize };
