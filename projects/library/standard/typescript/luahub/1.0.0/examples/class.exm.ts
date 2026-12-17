/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CLASS: DocumentStorage

   Stores documents by identifier.

   PUBLIC:

   - DocumentStorage
     In-memory document storage.

   - save(document: DocumentData): void
     Stores a document reference.

   - get(id: string): DocumentData | undefined
     Retrieves a stored document reference.

   PRIVATE:

   - documents: Map<string, DocumentData>
     Internal document collection.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { DocumentData } from "./interfaces.exm.js";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


class DocumentStorage {

   /** Documents indexed by identifier. */
   private readonly documents: Map<string, DocumentData> = new Map();


   /**
    * Stores a document reference.
    * @param document - Document to store.
    */
   public save(document: DocumentData): void {

      this.documents.set(document.id, document);

   }


   /**
    * Retrieves a stored document reference.
    * @param id - Document identifier.
    * @returns Stored document or undefined.
    */
   public get(id: string): DocumentData | undefined {

      return this.documents.get(id);

   }

}


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { DocumentStorage };
