/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   UTILITY: loadInfoText

   Loads trusted literal markup and resolves a named element.

   PUBLIC

   Grid loadInfoText(); — Returns the validated root.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
#include <stdexcept>


// ########## PLATFORM
#include <winrt/Microsoft.UI.Xaml.Controls.h>
#include <winrt/Microsoft.UI.Xaml.Markup.h>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Loads fixed trusted markup on the owning UI thread.
 * @return The validated root retained by the caller.
 * @throws std::runtime_error If the expected element is absent.
 */
winrt::Microsoft::UI::Xaml::Controls::Grid loadInfoText()
{

   using namespace winrt::Microsoft::UI::Xaml;

   const auto root = Markup::XamlReader::Load(LR"xaml(
      <Grid xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation" xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml">
         <TextBlock x:Name="InfoText"/>
      </Grid>
   )xaml").as<Controls::Grid>();

   const auto text = root.FindName(L"InfoText").try_as<Controls::TextBlock>();

   if (!text)
   {
      throw std::runtime_error("Missing InfoText");
   }

   return root;

}
