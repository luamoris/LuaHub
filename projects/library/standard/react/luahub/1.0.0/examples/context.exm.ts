/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CONTEXT: ThemeContext

   Defines a shared theme contract.

   PUBLIC:
   - ThemeContext — theme context with an absent-provider sentinel.
   - ThemeContextValue — shared value contract.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { createContext } from "react";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Shared theme state and update contract. */
interface ThemeContextValue {

   /** Active theme. */
   theme: "light" | "dark";

   /** Changes the active theme. */
   setTheme: (theme: "light" | "dark") => void;

}


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** An undefined value indicates an absent provider. */
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export type { ThemeContextValue };
export default ThemeContext;
