/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   COMPONENT: Button

   Renders a native stateless button while preserving caller-owned attributes and events.

   PUBLIC:

   - ButtonProps — Public native non-ref props and optional visual variant.
   - Button(props: ButtonProps): JSX.Element — Renders the native button.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import type { ComponentPropsWithoutRef, JSX } from "react";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Public native non-ref button attributes and the supported visual variant. */
interface ButtonProps extends ComponentPropsWithoutRef<"button"> {

   /** Visual variant; primary by default. */
   readonly variant?: "primary" | "secondary";

}


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Renders a stateless native button without implicit form submission.
 * @param props - Native non-ref attributes and the optional visual variant.
 * @returns A native button preserving children, attributes and callback ownership.
 */
const Button = ({ variant = "primary", type = "button", className, children, ...attributes }: ButtonProps): JSX.Element => {

   const classes = ["example-ui-button", `example-ui-button--${variant}`, className].filter(Boolean).join(" ");

   return (

      <button {...attributes} className={classes} type={type}>

         {children}

      </button>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default Button;
export type { ButtonProps };
