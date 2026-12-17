/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: runMessageLoop

   Dispatches messages and distinguishes failure from termination.

   PUBLIC

   int runMessageLoop(DWORD &error); — Returns the exit code and reports native failure separately.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## PLATFORM
#include <Windows.h>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Dispatches messages on the calling window thread.
 * @param error Receives the native GetMessageW error, or ERROR_SUCCESS on WM_QUIT.
 * @return The WM_QUIT exit code, or 1 on failure; inspect error to distinguish them.
 */
int runMessageLoop(DWORD &error)
{

   error = ERROR_SUCCESS;
   MSG message{};

   for (;;)
   {

      const BOOL result = GetMessageW(&message, nullptr, 0, 0);

      if (result == -1)
      {
         error = GetLastError();
         return 1;
      }

      if (result == 0)
      {
         return static_cast<int>(message.wParam);
      }

      TranslateMessage(&message);
      DispatchMessageW(&message);

   }

}
