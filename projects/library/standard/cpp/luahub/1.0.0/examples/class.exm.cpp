/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CLASS: DocumentStorage

   Implements storage operations.

   PUBLIC:
   - DocumentStorage::save(Document document): void — stores a validated document.
   - DocumentStorage::count() const noexcept: std::size_t — returns the document count.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## HEADER
#include "class.exm.hpp"


// ########## STANDARD
#include <stdexcept>
#include <utility>


// ########## MODULES
#include "module.exm.hpp"


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


namespace example
{

   void DocumentStorage::save(Document document)
   {

      if (!isValid(document))
      {
         throw std::invalid_argument("Invalid document.");
      }

      documents_.push_back(std::move(document));

   }


   std::size_t DocumentStorage::count() const noexcept
   {

      return documents_.size();

   }

}
