/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: Cancellation

   Provides a cancellable timer operation with an explicit signal owner.

   PUBLIC:

   - wait(milliseconds: number, signal: AbortSignal): Promise<void> — Waits or rejects on cancellation.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import { setTimeout as delay } from "node:timers/promises";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Waits for a delay or rejects when the owning signal is aborted.
 * @param {number} milliseconds - Validated delay in milliseconds within the supported timer range.
 * @param {AbortSignal} signal - Cancellation signal.
 * @returns {Promise<void>} Completion after the delay when it is not canceled.
 * @throws {unknown} The original signal reason when already aborted.
 * @throws {Error} If an active delay is aborted or timer setup fails.
 */
const wait = async (milliseconds, signal) => {

   signal.throwIfAborted();
   await delay(milliseconds, undefined, { signal });

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { wait };
