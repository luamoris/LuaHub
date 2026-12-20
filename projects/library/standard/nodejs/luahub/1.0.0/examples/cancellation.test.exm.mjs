/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TEST: CancellationTests

   Defines checks for already-aborted signals and cancellation of an owned pending timer.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import assert from "node:assert/strict";
import { test } from "node:test";


// ########## MODULES
import { wait } from "./cancellation.exm.mjs";


test("rejects before starting a delay when already canceled", async () => {

   const controller = new AbortController();
   controller.abort();

   await assert.rejects(wait(1000, controller.signal), { name: "AbortError" });

});

test("aborts an owned pending timer", async () => {

   const controller = new AbortController();
   const pending = wait(1000, controller.signal);
   controller.abort();

   await assert.rejects(pending, { name: "AbortError" });

});
