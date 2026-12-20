/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   COMPONENT: Button

   Demonstrates the stateless public button; CSS is collected by a private build entry.

   PUBLIC:

   - Button(props: ButtonProps): JSX.Element — Preserves native non-ref attributes and events.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/**
 * Native button with optional styling.
 * @param {import("react").ComponentPropsWithoutRef<"button"> & { variant?: "primary" | "secondary" }} props - Native non-ref attributes and visual variant.
 * @returns {import("react").JSX.Element} Stateless native button.
 */
const Button = ({ variant = "primary", type = "button", className, children, ...attributes }) => {

   const classes = ["example-ui-button", `example-ui-button--${variant}`, className].filter(Boolean).join(" ");

   return (

      <button {...attributes} className={classes} type={type}>

         {children}

      </button>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default Button;
