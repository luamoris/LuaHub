/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   SUBCOMPONENT: InfoCardDetails

   Renders the internal description of InfoCard.

   PUBLIC:
   - InfoCardDetails(props: InfoCardDetailsProps): JSX.Element — internal directory export.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { JSX } from "react";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Internal description contract. */
interface InfoCardDetailsProps {

   /** Visible description. */
   description: string;

}


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Renders the card description.
 * @param props - Description contract.
 * @returns The description element.
 */
const InfoCardDetails = ({ description }: InfoCardDetailsProps): JSX.Element => {

   return <p className="info-card__description">{description}</p>;

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default InfoCardDetails;
