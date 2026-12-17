/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   HOOK: useTheme

   Provides access to the theme context.

   PUBLIC:
   - useTheme(): ThemeContextValue — returns the current context.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { useContext } from "react";


// ########## TYPES
import type { ThemeContextValue } from "./context.exm";


// ########## CONTEXTS
import ThemeContext from "./context.exm";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Reads the theme context.
 * @returns The current theme contract.
 * @throws {Error} When no theme provider is available.
 */
const useTheme = (): ThemeContextValue => {

   const context = useContext(ThemeContext);

   if (context === undefined) {
      throw new Error("ThemeProvider is required.");
   }

   return context;

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default useTheme;
