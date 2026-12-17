/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   PROVIDER: ThemeProvider

   Owns theme state for its descendants.

   PUBLIC:
   - ThemeProvider(props: ThemeProviderProps): JSX.Element — provides theme state.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { useState } from "react";
import type { JSX, ReactNode } from "react";


// ########## CONTEXTS
import ThemeContext from "./context.exm";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Theme provider input contract. */
interface ThemeProviderProps {

   /** Descendant content receiving the theme context. */
   children: ReactNode;

}


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Provides shared theme state.
 * @param props - Descendant content.
 * @returns The context provider.
 */
const ThemeProvider = ({ children }: ThemeProviderProps): JSX.Element => {

   const [theme, setTheme] = useState<"light" | "dark">("dark");

   return (

      <ThemeContext.Provider value={{ theme, setTheme }}>

         {children}

      </ThemeContext.Provider>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default ThemeProvider;
