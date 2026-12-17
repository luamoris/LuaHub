/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CLASS: Attachment

   Illustrates explicit subscription ownership and repeatable cleanup.

   PUBLIC

   void attach(const FrameworkElement &element); — Subscribes once.
   void detach(); — Removes the subscription.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
#include <utility>


// ########## PLATFORM
#include <winrt/Microsoft.UI.Xaml.h>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


namespace sample
{

   using winrt::Microsoft::UI::Xaml::FrameworkElement;

   /** Owns one attachment subscription on the UI thread. */
   class Attachment
   {

   public:

      Attachment() = default;
      Attachment(const Attachment &) = delete;
      Attachment &operator=(const Attachment &) = delete;
      Attachment(Attachment &&) = delete;
      Attachment &operator=(Attachment &&) = delete;

      /** Releases the owned subscription. */
      ~Attachment()
      {

         detach();

      }


      /**
       * Subscribes to size changes once.
       * @param element Non-null element owned by this UI thread.
       */
      void attach(const FrameworkElement &element)
      {

         detach();

         auto subscription = element.SizeChanged(winrt::auto_revoke, [](const auto &, const auto &) {
            // Apply attachment-specific visual behavior here.
         });

         subscription_ = std::move(subscription);

      }


      /** Releases the previous subscription. */
      void detach() noexcept
      {

         subscription_.revoke();

      }


   private:

      /** Revokes the event when the attachment ends. */
      FrameworkElement::SizeChanged_revoker subscription_{};

   };

}
