/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MIDDLEWARE: ValidateUserId

   Validates the public demo route identifier and stores it in request-scoped response locals.

   PUBLIC:

   - validateUserId(request: Request, response: Response, next: NextFunction): void — Validates or rejects the route identifier.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/**
 * Validates an input identifier without treating it as authentication evidence.
 * @param {import("express").Request} request - Request with the named userId route parameter.
 * @param {import("express").Response} response - Request-scoped destination for the validated ID.
 * @param {import("express").NextFunction} next - Continuation called exactly once on success.
 * @returns {void} A 400 JSON response on invalid input, otherwise continuation.
 */
const validateUserId = (request, response, next) => {

   const value = request.params.userId;

   if (typeof value !== "string" || !/^[1-9][0-9]{0,9}$/.test(value)) {

      response.status(400).json({ error: "INVALID_USER_ID" });
      return;

   }

   const userId = Number(value);

   if (!Number.isSafeInteger(userId)) {

      response.status(400).json({ error: "INVALID_USER_ID" });
      return;

   }

   response.locals.userId = userId;
   next();

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { validateUserId };
