/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TEST: ConfigurationTests

   Defines checks for default settings, explicit false values and invalid configuration.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import assert from "node:assert/strict";
import { test } from "node:test";


// ########## MODULES
import { loadConfig } from "./config.exm.mjs";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


test("loads defaults from an empty input", () => {

   assert.deepEqual(loadConfig({}), { port: 8080, verbose: false });

});

test("interprets an explicit false as false", () => {

   assert.deepEqual(loadConfig({ APP_PORT: "443", APP_VERBOSE: "false" }), { port: 443, verbose: false });

});

test("rejects malformed configuration instead of substituting a default", () => {

   assert.throws(() => loadConfig({ APP_PORT: "12x" }), TypeError);
   assert.throws(() => loadConfig({ APP_PORT: "65536" }), RangeError);
   assert.throws(() => loadConfig({ APP_VERBOSE: "yes" }), TypeError);

});
