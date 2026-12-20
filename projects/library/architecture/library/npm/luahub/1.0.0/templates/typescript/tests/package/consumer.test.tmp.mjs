/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TEST: ConsumerTests

   Defines installed-package API checks to run outside the source project.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import { test } from "node:test";
import assert from "node:assert/strict";


// ########## EXTERNAL
import { normalize } from "example-typescript-library";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


test("Installed public API", () => {

   assert.equal(normalize(" TEST ", { lowercase: true }), "test");

});
