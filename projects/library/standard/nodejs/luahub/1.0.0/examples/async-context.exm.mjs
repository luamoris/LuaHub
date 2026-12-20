/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ENTRYPOINT: AsyncContext

   Demonstrates task-local correlation through two bounded asynchronous operations.

   PRIVATE:

   - readContext(requestId: string): Promise<string> — Resolves its own correlation identifier.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import { AsyncLocalStorage } from "node:async_hooks";
import { setTimeout as delay } from "node:timers/promises";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const context = new AsyncLocalStorage();

try {

   /**
    * Resolves the identifier retained by its own asynchronous context.
    * @param {string} requestId - Synthetic correlation identifier, not authentication data.
    * @returns {Promise<string>} The identifier from the current task store.
    */
   const readContext = (requestId) => context.run({ requestId }, async () => {

      await delay(1);
      return context.getStore().requestId;

   });

   // These identifiers are for correlation, not authentication.
   const result = await Promise.all([readContext("a"), readContext("b")]);

   console.log(result); // ["a", "b"]

} finally {

   context.disable();

}
