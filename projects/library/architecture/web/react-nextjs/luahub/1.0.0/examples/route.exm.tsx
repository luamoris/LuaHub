/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ROUTE: HomePage

   Adapts the home route to its independent View.

   PUBLIC

   HomePage(): JSX.Element — Renders the home route.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { JSX } from "react";


// ########## COMPONENTS
import { HomeView } from "@/views/home/HomeView";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Renders the home route.
 * @returns Home page presentation.
 */
const HomePage = (): JSX.Element => {

   return <HomeView/>;

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default HomePage;
