/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TEST: ProductsIntegration

   Defines isolated checks for routing, public data, invalid input and safe failure diagnostics.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import { test } from "node:test";


// ########## MODULES
import { createApp } from "../../src/App.exm.mjs";
import { createProductsRepository } from "../../src/repositories/ProductsRepository.exm.mjs";
import { createProductsService } from "../../src/services/ProductsService.exm.mjs";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


test("routes preserve public product contracts and report failures without exposing them", async () => {

   const repository = createProductsRepository();
   const expectedFailure = new Error("PRIVATE_DIAGNOSTIC_SENTINEL");
   let failLookup = false;

   /** @type {Array<{ operation: string, error: unknown }>} */
   const failures = [];

   const controlledRepository = {
      /**
       * Uses the real public fixture source unless the isolated failure case is selected.
       * @param {number} userId - Validated synthetic user identifier.
       * @returns {Promise<import("../../src/repositories/ProductsRepository.exm.mjs").ProductRecord[]>} Fixture records.
       * @throws {Error} The fixed synthetic failure when the failure case is enabled.
       */
      async findByUser(userId) {

         if (failLookup) {
            throw expectedFailure;
         }

         return repository.findByUser(userId);

      }
   };
   const service = createProductsService(controlledRepository);
   const server = createServer(createApp(service, (operation, error) => {

      // This trusted, test-local observer retains the original synthetic error privately.
      failures.push({ operation, error });

   }));

   try {

      const ready = once(server, "listening");
      server.listen(0, "127.0.0.1");
      await ready;

      const origin = "http://127.0.0.1:" + server.address().port;

      const response = await fetch(origin + "/users/10/products", { signal: AbortSignal.timeout(3000) });
      const responseBody = await response.json();
      assert.equal(response.status, 200);
      assert.deepEqual(responseBody, { products: [{ id: 1, title: "Notebook" }, { id: 3, title: "Folder" }] });

      const invalid = await fetch(origin + "/users/invalid/products", { signal: AbortSignal.timeout(3000) });
      const invalidBody = await invalid.json();
      assert.equal(invalid.status, 400);
      assert.deepEqual(invalidBody, { error: "INVALID_USER_ID" });

      const missing = await fetch(origin + "/missing", { signal: AbortSignal.timeout(3000) });
      const missingBody = await missing.json();
      assert.equal(missing.status, 404);
      assert.deepEqual(missingBody, { error: "NOT_FOUND" });
      assert.deepEqual(failures, []);

      failLookup = true;

      const failed = await fetch(origin + "/users/10/products", { signal: AbortSignal.timeout(3000) });
      const failedBody = await failed.json();
      assert.equal(failed.status, 500);
      assert.deepEqual(failedBody, { error: "INTERNAL_ERROR" });
      assert.equal(failures.length, 1);
      assert.equal(failures[0].operation, "http.request");
      assert.strictEqual(failures[0].error, expectedFailure);

   } finally {

      if (server.listening) {

         await new Promise((resolve, reject) => {

            server.close((error) => error ? reject(error) : resolve());
            server.closeAllConnections();

         });

      }

   }

});
