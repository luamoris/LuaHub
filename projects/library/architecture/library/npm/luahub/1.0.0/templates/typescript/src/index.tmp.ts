/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   PUBLIC API: Index

   Selects the supported root runtime and type exports without initialization.

   PUBLIC:

   - normalize(input: string, options?: NormalizeOptions): string — Normalizes text.
   - NormalizeOptions — Public transformation settings.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


export { normalize } from "./modules/Text/Normalize.ts";
export type { NormalizeOptions } from "./modules/Text/Normalize.ts";
