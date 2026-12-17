/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TYPES: DocumentTypes

   Defines document data.

   PUBLIC:
   - Document — document value.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


#pragma once


// ########## STANDARD
#include <string>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


namespace example
{

   /** Document value. */
   struct Document
   {

      /** Stable identifier. */
      std::string id;

      /** Display title. */
      std::string title;

   };

}
