/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CLASS: DocumentStorage

   Owns a collection of documents.

   PUBLIC:
   - DocumentStorage — stores validated documents.
   - save(Document document): void — acquires a validated document value.
   - count() const noexcept: std::size_t — returns the number of stored documents.

   PRIVATE:
   - documents_ — owned documents.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


#pragma once


// ########## STANDARD
#include <cstddef>
#include <vector>


// ########## TYPES
#include "types.exm.hpp"


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


namespace example
{

   /** Owns validated document values. */
   class DocumentStorage
   {

   public:

      /**
       * Stores a validated document.
       * @param document Document to acquire.
       * @throws std::invalid_argument If the document is invalid.
       */
      void save(Document document);

      /**
       * Returns the number of stored documents.
       * @return Document count.
       */
      [[nodiscard]] std::size_t count() const noexcept;


   private:

      /** Owned documents. */
      std::vector<Document> documents_;

   };

}
