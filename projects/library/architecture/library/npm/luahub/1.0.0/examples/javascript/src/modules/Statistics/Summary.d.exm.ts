/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   DECLARATIONS: Summary

   Describes the public numeric API implemented by the adjacent JavaScript module.

   PUBLIC:

   - Summary — Mutable aggregate result independent of input ownership.
   - summarize(values: readonly number[]): Summary — Returns a fresh result for valid input.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/** Aggregate values returned for a nonempty finite numeric array. */
interface Summary {

   /** Smallest input value. */
   minimum: number;

   /** Largest input value. */
   maximum: number;

   /** Number of input values. */
   count: number;

}


/**
 * Summarizes finite numbers without mutating the input.
 * @param values - Nonempty readonly numeric array.
 * @returns A fresh aggregate result.
 * @throws {TypeError} If input is not a nonempty array of finite numbers.
 */
declare const summarize: (values: readonly number[]) => Summary;


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { summarize };
export type { Summary };
