/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   RESOURCE: FileResource

   Implements file acquisition and cleanup.

   PUBLIC:
   - FileCloser::operator()(std::FILE *file) const noexcept: void — closes an owned file.
   - openFile(const std::filesystem::path &path): FileResource — opens a file for binary reading.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## HEADER
#include "resource.exm.hpp"


// ########## STANDARD
#include <stdexcept>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


namespace example
{

   void FileCloser::operator()(std::FILE *file) const noexcept
   {

      if (file != nullptr)
      {
         std::fclose(file);
      }

   }


   FileResource openFile(const std::filesystem::path &path)
   {

#if defined(_WIN32)
      FileResource file(_wfopen(path.c_str(), L"rb"));
#else
      FileResource file(std::fopen(path.c_str(), "rb"));
#endif

      if (!file)
      {
         throw std::runtime_error("Unable to open file.");
      }

      return file;

   }

}
