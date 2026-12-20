/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CONSUMER: Consumer

   Demonstrates installed types and scoped styling in a separate consumer.

   PUBLIC:

   - Consumer(): JSX.Element — Renders a themed public button.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { Button, type ButtonProps } from "example-react-ui";


// ########## RESOURCES
import "example-react-ui/styles.css";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const props: ButtonProps = { variant: "secondary", type: "button" };

/**
 * Demonstrates the installed props and scoped theme contract.
 * @returns A themed consumer-owned button surface.
 */
const Consumer = (): import("react").JSX.Element => {

   return (

      <div data-example-theme="dark">

         <Button {...props}>Save</Button>

      </div>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default Consumer;
