/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: applyDpiRectangle

   Applies the suggested window rectangle during WM_DPICHANGED.

   PUBLIC

   bool applyDpiRectangle(HWND window, const RECT &rectangle); — Updates bounds.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## PLATFORM
#include <Windows.h>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Applies the suggested rectangle synchronously on the owning thread.
 * @param window Target window.
 * @param rectangle Suggested screen rectangle from WM_DPICHANGED.
 * @return Whether the window position was updated.
 */
bool applyDpiRectangle(HWND window, const RECT &rectangle)
{

   return SetWindowPos(window, nullptr, rectangle.left, rectangle.top,
      rectangle.right - rectangle.left, rectangle.bottom - rectangle.top,
      SWP_NOZORDER | SWP_NOACTIVATE) != FALSE;

}
