/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   HOOK: useHookName

   [Describe the hook responsibility.]

   PUBLIC:
   - useHookName(): boolean — [Describe the return contract.]

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { useState } from "react";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * [Describe the hook.]
 * @returns [Describe the returned state.]
 */
const useHookName = (): boolean => {

   const [value] = useState(false);

   return value;

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default useHookName;
