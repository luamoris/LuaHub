/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CONTROL: InfoCard

   Initializes the compiled control.

   PUBLIC

   InfoCard(); — Initializes the control.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## HEADER
#include "pch.h"
#include "InfoCard.xaml.h"
#if __has_include("InfoCard.g.cpp")
#include "InfoCard.g.cpp"
#endif


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


namespace winrt::SampleApp::implementation
{

   InfoCard::InfoCard()
   {

      InitializeComponent();

   }

}
