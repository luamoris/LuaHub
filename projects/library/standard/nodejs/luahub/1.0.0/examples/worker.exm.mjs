/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ENTRYPOINT: WorkerLifecycle

   Observes one worker message and exit, then releases the owned worker.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import { Worker, isMainThread, workerData, parentPort } from "node:worker_threads";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


// Demonstrates message and exit handling, not a production worker pool.

if (isMainThread) {

   const worker = new Worker(new URL(import.meta.url), { workerData: [2, 4, 6] });

   try {

      const result = await new Promise((resolve, reject) => {

         let received = false;
         let value;

         worker.once("error", reject);
         worker.once("message", (message) => {

            received = true;
            value = message;

         });

         worker.once("exit", (code) => {

            if (code !== 0 || !received || typeof value !== "number") {

               reject(new Error("Worker failed to return a valid result."));
               return;

            }

            resolve(value);

         });

      });

      console.log(result); // 12

   } finally {

      await worker.terminate();

   }

} else {
   // The input is a fixed, bounded array supplied by the owning branch.
   parentPort.postMessage(workerData.reduce((sum, value) => sum + value, 0));
}
