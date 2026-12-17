/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ROUTE: HomePage

   Adapts the home route to its independent View.

   PUBLIC

   HomePage(): ReactElement — Renders the home route.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { ReactElement } from "react";


// ########## COMPONENTS
import { HomeView } from "@/views/home/HomeView";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Renders the home route.
 * @returns Home page presentation.
 */
const HomePage = (): ReactElement => {

   return <HomeView/>;

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default HomePage;
