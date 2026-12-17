/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   COMPONENT: InfoCard

   Displays a selectable information card.

   PUBLIC:
   - InfoCard(props: InfoCardProps): JSX.Element — renders a card.

   PRIVATE:
   - handleSelect(): void — notifies the consumer.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { useId } from "react";
import type { JSX } from "react";


// ########## COMPONENTS
import InfoCardDetails from "./subcomponent.exm";


// ########## STYLES
import "./component.exm.css";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Input contract for the information card. */
interface InfoCardProps {

   /** Stable card identifier. */
   id: string;

   /** Visible card title. */
   title: string;

   /** Card description. */
   description: string;

   /** Selection callback, when selection is available. */
   onSelect?: (id: string) => void;

}


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Renders an information card.
 * @param props - Card content and selection contract.
 * @returns The rendered card.
 */
const InfoCard = ({ id, title, description, onSelect }: InfoCardProps): JSX.Element => {

   const titleId = useId();

   /** Notifies the consumer of the selected card. */
   const handleSelect = (): void => {

      onSelect?.(id);

   };

   return (

      <article className="info-card" aria-labelledby={titleId}>

         <h2 id={titleId} className="info-card__title">{title}</h2>

         <InfoCardDetails description={description}/>

         {onSelect && (

            <button className="info-card__button" type="button" onClick={handleSelect}>Select</button>

         )}

      </article>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default InfoCard;
