/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   COMPONENT: Routes

   Maps application URLs to independent views.

   PUBLIC:
   - Routes(): JSX.Element — renders the matching route.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { Route, Routes as RouterRoutes } from "react-router-dom";


// ########## TYPES
import type { JSX } from "react";


// ########## COMPONENTS
import HomeView from "../../views/home/HomeView";
import NotFoundView from "../../views/not-found/NotFoundView";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Resolves application routes.
 * @returns The selected route presentation.
 */
const Routes = (): JSX.Element => {

   return (

      <RouterRoutes>

         <Route path="/" element={<HomeView/>}/>
         <Route path="*" element={<NotFoundView/>}/>

      </RouterRoutes>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default Routes;
