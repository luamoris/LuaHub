/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   COMPONENT: App

   Composes the browser application.

   PUBLIC:
   - App(): JSX.Element — renders the application shell.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { BrowserRouter } from "react-router-dom";


// ########## TYPES
import type { JSX } from "react";


// ########## COMPONENTS
import Routes from "./routing/Routes";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Composes the application routing boundary.
 * @returns The application shell.
 */
const App = (): JSX.Element => {

   return (

      <BrowserRouter basename={import.meta.env.BASE_URL}>
         <Routes/>
      </BrowserRouter>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default App;
