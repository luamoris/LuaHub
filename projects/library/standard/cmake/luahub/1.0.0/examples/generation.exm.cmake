# Build-time resource generation with tracked inputs and an existing target.
# The input, generator and Application target must be supplied by the project.

find_package(Python3 REQUIRED COMPONENTS Interpreter)

set(generatedDirectory "${CMAKE_CURRENT_BINARY_DIR}/generated")
set(generatedHeader "${generatedDirectory}/Resources.hpp")
set(generatorScript "${CMAKE_CURRENT_SOURCE_DIR}/scripts/GenerateResources.py")
set(resourceInput "${CMAKE_CURRENT_SOURCE_DIR}/resources/Resources.json")

add_custom_command(
   OUTPUT "${generatedHeader}"
   COMMAND "${CMAKE_COMMAND}" -E make_directory "${generatedDirectory}"
   COMMAND "${Python3_EXECUTABLE}" "${generatorScript}" "${resourceInput}" "${generatedHeader}"
   DEPENDS "${generatorScript}" "${resourceInput}"
   VERBATIM
)

target_sources(Application PRIVATE "${generatedHeader}")
target_include_directories(Application PRIVATE "${generatedDirectory}")
