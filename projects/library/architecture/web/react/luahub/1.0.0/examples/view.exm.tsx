/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   VIEW: HomeView

   Renders the home page.

   PUBLIC:
   - HomeView(): JSX.Element — renders the home screen.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { JSX } from "react";


// ########## STYLES
import "./HomeViewStyle.css";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Renders the home screen.
 * @returns The home screen content.
 */
const HomeView = (): JSX.Element => {

   return (

      <main className="home-view">

         <h1 className="home-view__title">Home</h1>
         <p>Welcome to the application.</p>

      </main>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default HomeView;
