/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: readFileSize

   Uses a file-specific invalid sentinel and automatic cleanup.

   PUBLIC

   bool readFileSize(const wchar_t *path, LARGE_INTEGER &size, DWORD &error); — Queries file size and preserves the native query error.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
#include <memory>


// ########## PLATFORM
#include <Windows.h>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Queries file size without retaining the file handle.
 * @param path Null-terminated file path.
 * @param size Output size, valid on success.
 * @param error Native acquisition or query error, or ERROR_SUCCESS on success.
 * @return Whether the query succeeded.
 * @note Read error rather than thread last-error after return; cleanup can change it.
 */
bool readFileSize(const wchar_t *path, LARGE_INTEGER &size, DWORD &error)
{

   error = ERROR_SUCCESS;

   const HANDLE handle = CreateFileW(path, FILE_READ_ATTRIBUTES,
      FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE,
      nullptr, OPEN_EXISTING, FILE_ATTRIBUTE_NORMAL, nullptr);

   if (handle == INVALID_HANDLE_VALUE)
   {
      error = GetLastError();
      return false;
   }

   const auto closer = [](void *value) { CloseHandle(value); };
   const std::unique_ptr<void, decltype(closer)> owner(handle, closer);

   if (!GetFileSizeEx(owner.get(), &size))
   {
      error = GetLastError();
      return false;
   }

   return true;

}
