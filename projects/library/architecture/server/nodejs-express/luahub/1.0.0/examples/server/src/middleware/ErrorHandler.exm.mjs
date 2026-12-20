/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MIDDLEWARE: ErrorHandler

   Reports failures to the trusted composition owner while keeping HTTP error responses generic.

   PUBLIC:

   - ErrorReporter — Trusted diagnostic callback receiving the original failure.
   - createErrorHandler(reportFailure: ErrorReporter): ErrorRequestHandler — Creates the final HTTP error boundary.

   PRIVATE:

   - errorHandler(error: unknown, request: Request, response: Response, next: NextFunction): void — Reports and handles a request failure.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/**
 * Trusted diagnostics boundary; implementations protect messages, stacks and request data.
 * @callback ErrorReporter
 * @param {string} operation - Fixed operation identifier selected by the application.
 * @param {unknown} error - Original failure retained for the trusted diagnostic owner.
 * @returns {void} Completion after reporting according to the owner's safe logging policy.
 */


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Creates the final error boundary without installing process-wide handlers.
 * @param {ErrorReporter} reportFailure - Trusted, nonthrowing callback supplied by the composition owner.
 * @returns {import("express").ErrorRequestHandler} Middleware retaining the required four-argument signature.
 * @throws {TypeError} If no diagnostic callback is supplied.
 */
const createErrorHandler = (reportFailure) => {

   if (typeof reportFailure !== "function") {
      throw new TypeError("A diagnostic callback is required.");
   }

   /**
    * Reports the original failure before selecting a safe public outcome.
    * @param {unknown} error - Original Express or application failure.
    * @param {import("express").Request} request - Request associated with the failure.
    * @param {import("express").Response} response - Current response state.
    * @param {import("express").NextFunction} next - Delegation when headers are already sent.
    * @returns {void} A generic 500 response, or delegation to the remaining Express error boundary.
    */
   const errorHandler = (error, request, response, next) => {

      reportFailure("http.request", error);

      if (response.headersSent) {

         next(error);
         return;

      }

      response.status(500).json({ error: "INTERNAL_ERROR" });

   };

   return errorHandler;

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { createErrorHandler };
