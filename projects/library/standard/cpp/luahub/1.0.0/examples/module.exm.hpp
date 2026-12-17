/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: DocumentModule

   Declares document validation.

   PUBLIC:
   - isValid(const Document &document) noexcept: bool — validates a document.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


#pragma once


// ########## TYPES
#include "types.exm.hpp"


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


namespace example
{

   /**
    * Checks required document fields and title size.
    * @param document Document to validate.
    * @return Whether the document satisfies the contract.
    */
   [[nodiscard]] bool isValid(const Document &document) noexcept;

}
