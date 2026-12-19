/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   VIEW: HomeView

   Composes the home page presentation.

   PUBLIC

   HomeView(): JSX.Element — Renders the home view.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { JSX } from "react";


// ########## COMPONENTS
import { HomeCounter } from "./HomeCounter";


// ########## STYLES
import "./HomeViewStyle.css";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Renders the home view.
 * @returns Home page presentation.
 */
const HomeView = (): JSX.Element => {

   return (

      <main className="home-view">

         <h1 className="home-view__title">Home</h1>
         <HomeCounter/>

      </main>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { HomeView };
