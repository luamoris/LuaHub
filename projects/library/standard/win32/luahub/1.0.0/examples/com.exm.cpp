/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: withComApartment

   Balances successful COM initialization on the calling thread.

   PUBLIC

   HRESULT withComApartment(); — Initializes and releases an STA context.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## PLATFORM
#include <Windows.h>
#include <objbase.h>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Demonstrates COM initialization and balancing on the calling thread.
 * @return The CoInitializeEx result: S_OK, S_FALSE or the initialization failure.
 */
HRESULT withComApartment()
{

   const HRESULT result = CoInitializeEx(nullptr, COINIT_APARTMENTTHREADED);

   if (FAILED(result))
   {
      return result;
   }

   // COM operations and their owners belong within this scope.
   CoUninitialize();

   return result;

}
