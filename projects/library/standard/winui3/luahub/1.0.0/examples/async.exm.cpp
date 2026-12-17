/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   UTILITY: enqueueText

   Queues a UI update using a weak reference and an explicit acceptance result.

   PUBLIC

   bool enqueueText(const DispatcherQueue &queue, weak_ref<TextBlock> target, hstring value); — Returns whether dispatch was accepted.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## PLATFORM
#include <Windows.h>
#include <winrt/Microsoft.UI.Dispatching.h>
#include <winrt/Microsoft.UI.Xaml.Controls.h>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Queues an update for a live text element.
 * @param queue Dispatcher associated with the target element.
 * @param target Weak reference created on the owning thread.
 * @param value Text to apply if the target is still valid.
 * @return Whether the queue accepted the callback; not proof of completion.
 */
bool enqueueText(
   const winrt::Microsoft::UI::Dispatching::DispatcherQueue &queue,
   winrt::weak_ref<winrt::Microsoft::UI::Xaml::Controls::TextBlock> target,
   winrt::hstring value
)
{

   return queue.TryEnqueue([target, value]()
   {

      try
      {

         if (const auto text = target.get())
         {
            text.Text(value);
         }

      }
      catch (...)
      {
         OutputDebugStringW(L"Queued UI update failed.\n");
      }

   });

}
