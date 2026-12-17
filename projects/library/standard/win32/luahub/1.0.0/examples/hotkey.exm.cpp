/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: registerFeatureHotkey

   Registers a user-configured hotkey for an existing window.

   PUBLIC

   bool registerFeatureHotkey(HWND window, int id, UINT modifiers, UINT key); — Registers a hotkey.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## PLATFORM
#include <Windows.h>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Registers a hotkey on the window-owning thread.
 * @param window Target window.
 * @param id Application-assigned identifier.
 * @param modifiers Modifier flags.
 * @param key Virtual-key code.
 * @return Whether registration succeeded. The caller owns unregistration.
 */
bool registerFeatureHotkey(HWND window, int id, UINT modifiers, UINT key)
{

   return RegisterHotKey(window, id, modifiers | MOD_NOREPEAT, key) != FALSE;

}
