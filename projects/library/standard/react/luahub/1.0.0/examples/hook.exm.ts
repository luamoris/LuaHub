/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   HOOK: useOnlineStatus

   Subscribes to browser connectivity changes.

   PUBLIC:
   - useOnlineStatus(): boolean — returns the current connectivity snapshot.

   PRIVATE:
   - subscribe(notify: () => void): () => void — manages listeners.
   - getSnapshot(): boolean — reads browser connectivity.
   - getServerSnapshot(): boolean — supplies a stable server snapshot.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { useSyncExternalStore } from "react";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Subscribes to connectivity changes.
 * @param notify - External store notification callback.
 * @returns The listener cleanup function.
 */
const subscribe = (notify: () => void): (() => void) => {

   window.addEventListener("online", notify);
   window.addEventListener("offline", notify);

   return () => {

      window.removeEventListener("online", notify);
      window.removeEventListener("offline", notify);

   };

};


/**
 * Reads the current browser connectivity state.
 * @returns Whether the browser reports connectivity.
 */
const getSnapshot = (): boolean => {

   return navigator.onLine;

};


/**
 * Supplies a deterministic server and hydration snapshot.
 * @returns The initial assumed connectivity state.
 */
const getServerSnapshot = (): boolean => {

   return true;

};


/**
 * Tracks browser connectivity without duplicating external state.
 * @returns The current connectivity snapshot.
 */
const useOnlineStatus = (): boolean => {

   return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default useOnlineStatus;
