/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TYPE TEST: ConsumerTypes

   Compile-only consumer fixture for the installed root API; do not execute negative type assertions.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { normalize, type NormalizeOptions } from "example-typescript-library";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const options: NormalizeOptions = { lowercase: true };
const result: string = normalize(" TEXT ", options);

// @ts-expect-error Invalid public input type.
normalize(42);

void result;
