/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   RESOURCE: FileResource

   Declares scoped ownership of a C file.

   PUBLIC:
   - FileCloser — cleanup policy for an owned C file.
   - FileCloser::operator()(std::FILE *file) const noexcept: void — closes an owned file without reporting close errors.
   - FileResource — exclusive owner of a C file.
   - openFile(const std::filesystem::path &path): FileResource — opens a file for binary reading.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


#pragma once


// ########## STANDARD
#include <cstdio>
#include <filesystem>
#include <memory>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


namespace example
{

   /** Releases an owned C file. */
   struct FileCloser
   {

      /**
       * Closes an owned file; close errors are not reported by this cleanup operation.
       * @param file Valid owned file or nullptr.
       */
      void operator()(std::FILE *file) const noexcept;

   };

   /** Exclusive owner of a C file. */
   using FileResource = std::unique_ptr<std::FILE, FileCloser>;

   /**
    * Opens a file for binary reading.
    * @param path Native filesystem path.
    * @return Exclusive owner of the opened file.
    * @throws std::runtime_error If opening fails.
    */
   [[nodiscard]] FileResource openFile(const std::filesystem::path &path);

}
