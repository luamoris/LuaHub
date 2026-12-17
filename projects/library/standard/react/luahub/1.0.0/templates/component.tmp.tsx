/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   COMPONENT: ComponentName

   [Describe the component responsibility.]

   PUBLIC:
   - ComponentName(props: ComponentNameProps): JSX.Element — [Describe the contract.]

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { JSX } from "react";


// ########## STYLES
import "./component.tmp.css";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** [Describe the input contract.] */
interface ComponentNameProps {

   /** [Describe the input value.] */
   title: string;

}


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * [Describe the component.]
 * @param props - [Describe the input contract.]
 * @returns [Describe the rendered result.]
 */
const ComponentName = ({ title }: ComponentNameProps): JSX.Element => {

   return <div className="component-name">{title}</div>;

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default ComponentName;
