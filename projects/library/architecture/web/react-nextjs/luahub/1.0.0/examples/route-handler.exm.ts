/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ROUTE HANDLER: Status

   Returns public service status without private data.

   PUBLIC

   GET(): Response — Returns a public status response.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/**
 * Returns a public status response.
 * @returns HTTP response with non-sensitive status information.
 */
const GET = (): Response => {

   return Response.json({ status: "ok" });

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { GET };
