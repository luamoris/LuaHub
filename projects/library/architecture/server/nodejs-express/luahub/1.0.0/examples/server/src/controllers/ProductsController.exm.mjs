/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CONTROLLER: ProductsController

   Translates validated HTTP context to the public product operation and response.

   PUBLIC:

   - ProductsController — HTTP product handler contract.
   - createProductsController(productsService: ProductsService): ProductsController — Creates handlers.
   - ProductsController.listByUser(request: Request, response: Response): Promise<void> — Sends the product listing.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/** @typedef {import("../services/ProductsService.exm.mjs").ProductsService} ProductsService */

/**
 * HTTP-facing product handlers.
 * @typedef {object} ProductsController
 * @property {import("express").RequestHandler} listByUser - Handles a request after user ID validation middleware.
 */


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Creates handlers without starting a listener or owning the supplied service.
 * @param {ProductsService} productsService - Public synthetic product operations.
 * @returns {ProductsController} Product HTTP handlers for this service instance.
 */
const createProductsController = (productsService) => {

   /**
    * Sends public products after route middleware establishes response.locals.userId.
    * @param {import("express").Request} request - Request associated with the validated route.
    * @param {import("express").Response} response - Response with a validated positive user ID in locals.
    * @returns {Promise<void>} Completion after the JSON response is submitted.
    * @throws {unknown} The original operation failure, forwarded by Express 5's promise handling.
    */
   const listByUser = async (request, response) => {

      const products = await productsService.getByUser(response.locals.userId);

      response.status(200).json({ products });

   };

   return { listByUser };

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { createProductsController };
