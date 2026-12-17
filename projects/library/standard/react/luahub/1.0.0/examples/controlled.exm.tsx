/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   COMPONENT: Toggle

   Demonstrates a controlled boolean input.

   PUBLIC:
   - Toggle(props: ToggleProps): JSX.Element — renders a controlled checkbox.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { JSX } from "react";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Controlled toggle contract. */
interface ToggleProps {

   /** Current checked state. */
   checked: boolean;

   /** Notification of a requested change. */
   onChange: (checked: boolean) => void;

}


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Renders a controlled checkbox.
 * @param props - Controlled value and change callback.
 * @returns A labeled checkbox.
 */
const Toggle = ({ checked, onChange }: ToggleProps): JSX.Element => {

   return (

      <label>
         <input type="checkbox" checked={checked} onChange={(event) => onChange(event.currentTarget.checked)}/>
         Enable notifications
      </label>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default Toggle;
