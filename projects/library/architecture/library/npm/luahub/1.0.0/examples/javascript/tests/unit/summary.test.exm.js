/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TEST: SummaryTests

   Defines deterministic summary, non-mutation and invalid-input checks.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import { test } from "node:test";
import assert from "node:assert/strict";


// ########## MODULES
import { summarize } from "../../src/index.js";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


test("Public summary is deterministic and does not change inputs", () => {

   const input = Object.freeze([4, -2, 8]);
   assert.deepEqual(summarize(input), { minimum: -2, maximum: 8, count: 3 });
   assert.deepEqual(input, [4, -2, 8]);

});

test("Invalid inputs fail explicitly", () => {

   for (const value of [[], [NaN], [Infinity], ["4"], Array(1), null]) {

      assert.throws(() => summarize(value), TypeError);

   }

});
