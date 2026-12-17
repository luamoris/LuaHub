/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CONSTANTS: DocumentConstants

   Defines document limits.

   PUBLIC:
   - kMaxTitleSize — maximum title size in bytes.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


#pragma once


// ########## STANDARD
#include <cstddef>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


namespace example
{

   /** Maximum title size in bytes. */
   inline constexpr std::size_t kMaxTitleSize = 256;

}
