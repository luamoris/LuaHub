# CTest registration for a CMake-built test executable.
# Include at top level; the source and library target must exist.

include(CTest)

if(BUILD_TESTING)

   add_executable(DocumentTests tests/DocumentTests.cpp)
   target_link_libraries(DocumentTests PRIVATE Example::DocumentCore)

   add_test(NAME document.unit COMMAND DocumentTests)
   set_tests_properties(document.unit PROPERTIES
      LABELS unit
      TIMEOUT 30
   )

endif()
