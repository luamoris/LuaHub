/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TEST: NormalizeTests

   Defines checks for normalization, immutable options and invalid runtime inputs.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import { test } from "node:test";
import assert from "node:assert/strict";


// ########## MODULES
import { normalize } from "../../build/dist/index.js";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


test("Text normalization preserves documented options", () => {

   assert.equal(normalize(" TEST "), "TEST");
   assert.equal(normalize(" TEST ", { lowercase: true }), "test");
   assert.throws(() => normalize(42), TypeError);

});

test("Invalid settings are rejected instead of silently reinterpreted", () => {

   for (const options of [null, [], { lowercase: "true" }, { lowercase: 1 }]) {

      assert.throws(() => normalize(" TEST ", options), TypeError);

   }

   assert.equal(normalize(" TEST ", { lowercase: false }), "TEST");
   const options = Object.freeze({ lowercase: true });
   assert.equal(normalize(" TEST ", options), "test");
   assert.deepEqual(options, { lowercase: true });

});
