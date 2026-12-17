/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   INTERFACES: DocumentInterfaces

   Defines document and configuration structures.

   PUBLIC:

   - DocumentData
     Document data contract.

   - DocumentConfig
     Document processing configuration.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/** Document data contract. */
interface DocumentData {

   /** Stable identifier. */
   readonly id: string;

   /** Display title. */
   title: string;

   /** Document text. */
   content: string;

   /** Optional description. */
   description?: string;

}

/** Document processing configuration. */
interface DocumentConfig {

   /** Maximum input length in UTF-16 code units. */
   maxLength: number;

}


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export type { DocumentData, DocumentConfig };
