/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CONTROL: InfoCard

   Declares the compiled control implementation.

   PUBLIC

   InfoCard(); — Initializes the control.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


#pragma once

// ########## HEADER
#include "InfoCard.g.h"


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


namespace winrt::SampleApp::implementation
{

   struct InfoCard : InfoCardT<InfoCard>
   {

      /** Initializes the control. */
      InfoCard();

   };

}


namespace winrt::SampleApp::factory_implementation
{

   struct InfoCard : InfoCardT<InfoCard, implementation::InfoCard> {};

}
