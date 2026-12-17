/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CONTROL: {Name}

   Declares the compiled control implementation.

   PUBLIC

   {Name}(); — Initializes the control.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


#pragma once

// ########## HEADER
#include "{Name}.g.h"


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


namespace winrt::{Namespace}::implementation
{

   struct {Name} : {Name}T<{Name}>
   {

      /** Initializes the control. */
      {Name}();

   };

}


namespace winrt::{Namespace}::factory_implementation
{

   struct {Name} : {Name}T<{Name}, implementation::{Name}> {};

}
