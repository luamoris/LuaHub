/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TEST: ConsumerTests

   Defines installed root/subpath and rejected-internal-import checks outside the source tree.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import { test } from "node:test";
import assert from "node:assert/strict";


// ########## EXTERNAL
import { summarize } from "example-metrics-library";
import { summarize as subpath } from "example-metrics-library/summary";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


test("Installed public package and subpath", () => {

   assert.deepEqual(summarize([3, 5]), { minimum: 3, maximum: 5, count: 2 });
   assert.equal(summarize, subpath);
   assert.throws(() => summarize([]), TypeError);

});

test("Unregistered internal import is rejected by Node package resolution", async () => {

   await assert.rejects(import("example-metrics-library/src/modules/Statistics/Summary.js"), { code: "ERR_PACKAGE_PATH_NOT_EXPORTED" });

});
