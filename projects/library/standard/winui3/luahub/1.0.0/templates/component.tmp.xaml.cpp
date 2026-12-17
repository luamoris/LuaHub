/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CONTROL: {Name}

   Initializes the compiled control.

   PUBLIC

   {Name}(); — Initializes the control.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## HEADER
#include "pch.h"
#include "{Name}.xaml.h"
#if __has_include("{Name}.g.cpp")
#include "{Name}.g.cpp"
#endif


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


namespace winrt::{Namespace}::implementation
{

   {Name}::{Name}()
   {

      InitializeComponent();

   }

}
