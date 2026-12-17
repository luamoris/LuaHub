/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   VIEW: HomeView

   Composes the home page presentation.

   PUBLIC

   HomeView(): ReactElement — Renders the home view.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { ReactElement } from "react";


// ########## COMPONENTS
import { HomeCounter } from "./HomeCounter";


// ########## STYLES
import "./HomeViewStyle.css";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Renders the home view.
 * @returns Home page presentation.
 */
const HomeView = (): ReactElement => {

   return (

      <main className="home-view">

         <h1 className="home-view__title">Home</h1>
         <HomeCounter/>

      </main>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { HomeView };
