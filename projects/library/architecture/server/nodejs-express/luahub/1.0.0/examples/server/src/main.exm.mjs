/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ENTRYPOINT: Main

   Owns loopback startup, bounded shutdown and diagnostic output containing only approved fields.

   PRIVATE:

   - reportFailure(operation: string, error: unknown): void — Emits bounded safe diagnostic fields.
   - shutdown(): void — Starts idempotent closure of the owned listener.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import process from "node:process";
import { createServer } from "node:http";
import { once } from "node:events";


// ########## MODULES
import { createApp } from "./App.exm.mjs";
import { loadServerConfig } from "./shared/configs/ServerConfig.exm.mjs";
import { createProductsRepository } from "./repositories/ProductsRepository.exm.mjs";
import { createProductsService } from "./services/ProductsService.exm.mjs";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Reports fixed context and an allowlisted failure classification.
 * Raw messages, stacks, request values and arbitrary error properties are not printed.
 * @param {string} operation - Application-selected operation identifier; unknown values are replaced.
 * @param {unknown} error - Original failure received by the trusted diagnostic owner.
 * @returns {void} Completion after a bounded JSON diagnostic is submitted to stderr.
 */
const reportFailure = (operation, error) => {

   const knownOperations = ["http.request", "server.startup", "server.error", "server.close"];
   const context = knownOperations.includes(operation) ? operation : "server.unknown";
   let category = "NON_ERROR_FAILURE";
   /** @type {string | null} */
   let code = null;

   try {

      if (error instanceof Error) {

         category = "UNEXPECTED_ERROR";

         if (error instanceof TypeError) {
            category = "TYPE_ERROR";
         } else if (error instanceof RangeError) {
            category = "RANGE_ERROR";
         }

         // Inspect only an own data property; do not invoke a custom code getter.
         const descriptor = Object.getOwnPropertyDescriptor(error, "code");
         const candidate = descriptor?.value;
         const knownCodes = ["EADDRINUSE", "EACCES", "ECONNRESET", "ETIMEDOUT"];

         if (typeof candidate === "string" && knownCodes.includes(candidate)) {
            code = candidate;
         }

      }

   } catch {

      category = "UNINSPECTABLE_FAILURE";

   }

   console.error(JSON.stringify({ operation: context, category, code }));

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** @type {import("node:http").Server | undefined} */
let server;
let stopping = false;


/**
 * Stops new connections and closes the owned server within the demo deadline.
 * Repeated signals retain the same bounded cleanup sequence without interrupting it.
 * @returns {void} Immediate return while server closure completes asynchronously.
 */
const shutdown = () => {

   const activeServer = server;

   if (stopping || activeServer === undefined) {
      return;
   }

   stopping = true;

   const timeout = setTimeout(() => {

      process.exitCode = 1;
      activeServer.closeAllConnections();

   }, 5000);

   activeServer.close((error) => {

      clearTimeout(timeout);
      process.off("SIGTERM", shutdown);
      process.off("SIGINT", shutdown);

      if (error) {

         process.exitCode = 1;
         reportFailure("server.close", error);

      }

   });

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


try {

   const config = loadServerConfig(process.env);
   const repository = createProductsRepository();
   const service = createProductsService(repository);

   server = createServer({
      requestTimeout: 5000,
      headersTimeout: 3000
   }, createApp(service, reportFailure));

   const listening = once(server, "listening");

   server.listen(config.port, config.host);
   await listening;

   process.on("SIGTERM", shutdown);
   process.on("SIGINT", shutdown);

   server.on("error", (error) => {

      reportFailure("server.error", error);
      process.exitCode = 1;
      shutdown();

   });

   console.log("Sample available at http://" + config.host + ":" + config.port);

} catch (error) {

   process.exitCode = 1;
   reportFailure("server.startup", error);

   if (server?.listening) {
      shutdown();
   }

}
