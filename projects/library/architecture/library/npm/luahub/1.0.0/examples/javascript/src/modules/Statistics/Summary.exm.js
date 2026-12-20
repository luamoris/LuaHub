/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: Summary

   Computes finite numeric extrema and count without mutating caller data.

   PUBLIC:

   - Summary — Aggregate result contract.
   - summarize(values: readonly number[]): Summary — Validates input and computes a fresh result.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/**
 * Aggregate values produced by the public numeric operation.
 * @typedef {object} Summary
 * @property {number} minimum - Smallest input value.
 * @property {number} maximum - Largest input value.
 * @property {number} count - Number of input values.
 */


/**
 * Summarizes a nonempty array of finite numbers without mutating it.
 * @param {readonly number[]} values - Numeric input.
 * @returns {Summary} A fresh aggregate result.
 * @throws {TypeError} When input is invalid.
 */
const summarize = (values) => {

   if (!Array.isArray(values) || values.length === 0) {

      throw new TypeError("Expected a nonempty array of finite numbers.");

   }

   let minimum = Infinity;
   let maximum = -Infinity;

   for (const value of values) {

      if (typeof value !== "number" || !Number.isFinite(value)) {

         throw new TypeError("Expected a nonempty array of finite numbers.");

      }

      minimum = Math.min(minimum, value);
      maximum = Math.max(maximum, value);

   }

   return { minimum, maximum, count: values.length };

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { summarize };
