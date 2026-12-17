/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   VIEW: NotFoundView

   Renders an unmatched application route.

   PUBLIC:
   - NotFoundView(): JSX.Element — renders the not-found screen.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { Link } from "react-router-dom";


// ########## TYPES
import type { JSX } from "react";


// ########## STYLES
import "./NotFoundViewStyle.css";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Renders an unmatched application route.
 * @returns The not-found presentation.
 */
const NotFoundView = (): JSX.Element => {

   return (

      <main className="not-found-view">

         <h1 className="not-found-view__title">Page not found</h1>
         <Link to="/">Return home</Link>

      </main>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default NotFoundView;
