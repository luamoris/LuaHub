/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TYPE TEST: ConsumerTypes

   Compile-only installed-package fixture for root/subpath types; do not execute negative assertions.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { summarize, type Summary } from "example-metrics-library";
import { summarize as subpath } from "example-metrics-library/summary";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const value: Summary = summarize([3, 5]);
const count: number = subpath([1]).count;

// @ts-expect-error The API accepts numbers, not strings.
summarize(["invalid"]);

void value;
void count;
