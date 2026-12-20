/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CONFIGURATION: ServerConfig

   Validates the TCP port and keeps this synthetic example bound to loopback.

   PUBLIC:

   - ServerConfig — Loopback listener settings.
   - loadServerConfig(environment: NodeJS.ProcessEnv): ServerConfig — Loads validated settings.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/**
 * Listener settings for the local educational sample.
 * @typedef {object} ServerConfig
 * @property {string} host - Fixed IPv4 loopback address.
 * @property {number} port - TCP port in the inclusive range 1 through 65535.
 */


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Loads configuration without opening sockets or modifying the environment.
 * @param {NodeJS.ProcessEnv} environment - Authorized configuration source.
 * @returns {ServerConfig} Loopback host and validated TCP port, defaulting to 8080.
 * @throws {TypeError} If APP_PORT is not a decimal port representation.
 * @throws {RangeError} If APP_PORT is outside 1 through 65535.
 */
const loadServerConfig = (environment) => {

   const value = environment.APP_PORT ?? "8080";

   if (!/^[0-9]{1,5}$/.test(value)) {
      throw new TypeError("APP_PORT must be a decimal port number.");
   }

   const port = Number(value);

   if (port < 1 || port > 65535) {
      throw new RangeError("APP_PORT is outside the allowed range.");
   }

   return { host: "127.0.0.1", port };

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { loadServerConfig };
