/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   APPLICATION: App

   Assembles an isolated Express application with caller-owned service and diagnostics boundaries.

   PUBLIC:

   - createApp(productsService: ProductsService, reportFailure: ErrorReporter): Express — Constructs the application without listening.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import express from "express";


// ########## MODULES
import { createUsersRouter } from "./routes/UsersRoutes.exm.mjs";
import { createErrorHandler } from "./middleware/ErrorHandler.exm.mjs";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Constructs routing and final error handling without acquiring a listening socket.
 * @param {import("./services/ProductsService.exm.mjs").ProductsService} productsService - Caller-owned public product operations.
 * @param {import("./middleware/ErrorHandler.exm.mjs").ErrorReporter} reportFailure - Trusted, nonthrowing diagnostic owner.
 * @returns {import("express").Express} Independently constructed application instance.
 * @throws {TypeError} If the required diagnostic callback is absent.
 */
const createApp = (productsService, reportFailure) => {

   const app = express();
   const errorHandler = createErrorHandler(reportFailure);

   app.disable("x-powered-by");
   app.use("/users", createUsersRouter(productsService));

   app.use((request, response) => {

      response.status(404).json({ error: "NOT_FOUND" });

   });

   app.use(errorHandler);

   return app;

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { createApp };
