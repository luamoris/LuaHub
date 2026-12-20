/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ROUTER: UsersRoutes

   Registers the user-scoped public product route with validation before its controller.

   PUBLIC:

   - createUsersRouter(productsService: ProductsService): Router — Creates the public demo router.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { Router } from "express";


// ########## MODULES
import { validateUserId } from "../middleware/ValidateUserId.exm.mjs";
import { createProductsController } from "../controllers/ProductsController.exm.mjs";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Composes the route over a caller-owned public product service.
 * @param {import("../services/ProductsService.exm.mjs").ProductsService} productsService - Public synthetic product operations.
 * @returns {import("express").Router} Router with validated GET /:userId/products handling.
 */
const createUsersRouter = (productsService) => {

   const router = Router();
   const controller = createProductsController(productsService);

   router.get("/:userId/products", validateUserId, controller.listByUser);

   return router;

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { createUsersRouter };
