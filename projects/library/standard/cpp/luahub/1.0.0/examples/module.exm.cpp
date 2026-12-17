/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: DocumentModule

   Implements document validation.

   PUBLIC:
   - isValid(const Document &document) noexcept: bool — validates a document.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## HEADER
#include "module.exm.hpp"


// ########## CONSTANTS
#include "constants.exm.hpp"


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


namespace example
{

   bool isValid(const Document &document) noexcept
   {

      return !document.id.empty() && !document.title.empty() && document.title.size() <= kMaxTitleSize;

   }

}
