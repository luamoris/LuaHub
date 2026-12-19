# Standalone CTest-only root definition for externally built binaries.

cmake_minimum_required(VERSION 3.25)
project(ExternalVerification LANGUAGES NONE)

enable_testing()

set(TEST_EXECUTABLE "" CACHE FILEPATH "Path to an externally built test executable")

if(NOT IS_ABSOLUTE "${TEST_EXECUTABLE}" OR NOT EXISTS "${TEST_EXECUTABLE}" OR IS_DIRECTORY "${TEST_EXECUTABLE}")
   message(FATAL_ERROR "TEST_EXECUTABLE must identify an existing executable file")
endif()

add_test(NAME external.unit COMMAND "${TEST_EXECUTABLE}")
set_tests_properties(external.unit PROPERTIES TIMEOUT 30)
