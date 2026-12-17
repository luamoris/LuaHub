/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   COMPONENT: TitleForm

   Demonstrates a controlled form with validation.

   PUBLIC:
   - TitleForm(props: TitleFormProps): JSX.Element — renders the form.

   PRIVATE:
   - handleSubmit(event: FormEvent<HTMLFormElement>): void — validates and submits the title.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { useId, useState } from "react";
import type { FormEvent, JSX } from "react";


// ########## MODULES
import DocumentModule from "./module.exm";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Form submission contract. */
interface TitleFormProps {

   /** Receives a validated title. */
   onSubmit: (title: string) => void;

}


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Renders a controlled title form.
 * @param props - Submission contract.
 * @returns The form and validation feedback.
 */
const TitleForm = ({ onSubmit }: TitleFormProps): JSX.Element => {

   const inputId = useId();
   const errorId = `${inputId}-error`;
   const [title, setTitle] = useState("");
   const [error, setError] = useState("");

   /**
    * Validates and submits the title.
    * @param event - Native form submission event wrapper.
    */
   const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {

      event.preventDefault();

      if (!DocumentModule.isTitle(title)) {

         setError("Enter a title.");
         return;

      }

      setError("");
      onSubmit(DocumentModule.normalizeTitle(title));

   };

   return (

      <form onSubmit={handleSubmit}>

         <label htmlFor={inputId}>Title</label>

         <input
            id={inputId}
            name="title"
            value={title}
            required
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            onChange={(event) => setTitle(event.currentTarget.value)}
         />

         {error && <p id={errorId} role="alert">{error}</p>}

         <button type="submit">Save</button>

      </form>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default TitleForm;
