/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   PUBLIC API: Index

   Exposes the public component and props without importing styles into declarations.

   PUBLIC:

   - Button(props: ButtonProps): JSX.Element — Stateless native button.
   - ButtonProps — Native non-ref attributes and visual variant.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


export { default as Button } from "./components/controls/Button/Button.js";
export type { ButtonProps } from "./components/controls/Button/Button.js";
