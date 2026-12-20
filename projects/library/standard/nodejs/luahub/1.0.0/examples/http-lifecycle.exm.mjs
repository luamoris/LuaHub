/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ENTRYPOINT: HttpLifecycle

   Owns a finite loopback health request and bounded HTTP server shutdown.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import { createServer } from "node:http";
import { once } from "node:events";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


// A finite, isolated loopback demonstration, not a production server.
const server = createServer({
   requestTimeout: 5000,
   headersTimeout: 3000
}, (request, response) => {

   if (request.method === "GET" && request.url === "/health") {

      response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("ok");
      return;

   }

   response.writeHead(404);
   response.end();

});

let timer;

try {

   const listening = once(server, "listening");
   server.listen(0, "127.0.0.1");
   await listening;

   const { port } = server.address();
   const response = await fetch("http://127.0.0.1:" + port + "/health", {
      signal: AbortSignal.timeout(3000),
      redirect: "error"
   });

   if (!response.ok) {

      await response.body?.cancel();
      throw new Error("Unexpected health status.");

   }

   console.log(await response.text()); // ok

} finally {

   if (server.listening) {

      const closed = new Promise((resolve, reject) => {

         server.close((error) => {

            if (error) {

               reject(error);
               return;

            }

            resolve();

         });

      });

      // The timeout is owned by this one demonstration.
      // No upgraded connections are accepted by this server.
      timer = setTimeout(() => server.closeAllConnections(), 3000);

      try {

         await closed;

      } finally {

         clearTimeout(timer);

      }

   }

}
