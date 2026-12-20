/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: Normalize

   Validates and normalizes text without platform dependencies or input mutation.

   PUBLIC:

   - NormalizeOptions — Readonly transformation settings.
   - normalize(input: string, options?: NormalizeOptions): string — Returns normalized text or rejects invalid input.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/** Options controlling text normalization without mutating caller state. */
interface NormalizeOptions {

   /** Whether to apply locale-independent lowercasing after trimming. */
   readonly lowercase?: boolean;

}


/**
 * Trims text and optionally lowercases it.
 * @param input - Text input.
 * @param options - Optional transformation settings.
 * @returns Normalized text.
 * @throws {TypeError} If input or transformation settings have invalid runtime types.
 */
const normalize = (input: string, options: NormalizeOptions = {}): string => {

   if (typeof input !== "string") {

      throw new TypeError("Expected text input.");

   }

   if (typeof options !== "object" || options === null || Array.isArray(options) || (options.lowercase !== undefined && typeof options.lowercase !== "boolean")) {
      throw new TypeError("Expected an options object with an optional boolean lowercase field.");
   }

   const text = input.trim();
   return options.lowercase === true ? text.toLowerCase() : text;

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { normalize };
export type { NormalizeOptions };
