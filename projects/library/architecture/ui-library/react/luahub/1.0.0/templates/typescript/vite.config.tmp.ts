/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CONFIGURATION: ViteConfig

   Builds ESM with external React imports and one extracted public stylesheet.

   PUBLIC:

   - config — Vite library build configuration.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { defineConfig } from "vite";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Build configuration for external React and one extracted public stylesheet. */
const config = defineConfig({

   build: {

      outDir: "build/dist",
      lib: {

         entry: "src/build.ts",
         formats: ["es"],
         fileName: "index",
         cssFileName: "styles"

      },
      rollupOptions: {

         external: (id) => /^(react|react-dom)(\/|$)/.test(id)

      }

   },
   esbuild: {

      jsx: "automatic"

   }

});


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default config;
