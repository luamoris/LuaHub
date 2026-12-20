/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: Configuration

   Validates a small runtime configuration without changing process state.

   PUBLIC:

   - loadConfig(environment: NodeJS.ProcessEnv): { port: number, verbose: boolean } — Returns validated settings.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/**
 * Validates the TCP port and explicit verbose flag before dependent startup.
 * @param {NodeJS.ProcessEnv} environment - Authorized configuration source.
 * @returns {{ port: number, verbose: boolean }} Validated TCP port and verbose flag.
 * @throws {TypeError} If the port syntax or boolean representation is invalid.
 * @throws {RangeError} If the port lies outside 1 through 65535.
 */
const loadConfig = (environment) => {

   const portValue = environment.APP_PORT ?? "8080";
   const verboseValue = environment.APP_VERBOSE ?? "false";

   if (!/^[0-9]{1,5}$/.test(portValue)) {
      throw new TypeError("APP_PORT must be a decimal port number.");
   }

   const port = Number(portValue);

   if (port < 1 || port > 65535) {
      throw new RangeError("APP_PORT is outside the allowed range.");
   }

   if (verboseValue !== "true" && verboseValue !== "false") {
      throw new TypeError("APP_VERBOSE must be true or false.");
   }

   return { port, verbose: verboseValue === "true" };

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { loadConfig };
