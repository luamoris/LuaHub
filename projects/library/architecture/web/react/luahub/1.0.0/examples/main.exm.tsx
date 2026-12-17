/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ENTRYPOINT: main

   Initializes the browser root.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";


// ########## COMPONENTS
import App from "./app/App";


// ########## STYLES
import "./assets/styles/_style.css";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const rootElement = document.getElementById("root");

if (rootElement === null) {
   throw new Error("Application root is missing.");
}

createRoot(rootElement).render(

   <StrictMode>
      <App/>
   </StrictMode>

);
