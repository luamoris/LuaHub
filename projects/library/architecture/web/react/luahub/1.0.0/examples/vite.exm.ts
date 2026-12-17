/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CONFIGURATION: Vite

   Configures the illustrative browser build.

   PUBLIC:
   - config — defines the React plugin, public base path and production output settings.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const config = defineConfig({
   plugins: [react()],
   base: "/",
   build: {
      outDir: "dist",
      sourcemap: false
   }
});


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default config;
