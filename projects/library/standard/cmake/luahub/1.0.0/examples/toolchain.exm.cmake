# Illustrative Linux AArch64 cross toolchain; requires matching installed tools.

set(CMAKE_SYSTEM_NAME Linux)
set(CMAKE_SYSTEM_PROCESSOR aarch64)

set(CMAKE_C_COMPILER aarch64-linux-gnu-gcc)
set(CMAKE_CXX_COMPILER aarch64-linux-gnu-g++)

# Supply an actual target SDK path through the environment.
if(NOT DEFINED ENV{TARGET_SYSROOT} OR "$ENV{TARGET_SYSROOT}" STREQUAL "")
   message(FATAL_ERROR "TARGET_SYSROOT is required")
endif()

set(CMAKE_SYSROOT "$ENV{TARGET_SYSROOT}")
set(CMAKE_FIND_ROOT_PATH_MODE_PROGRAM NEVER)
set(CMAKE_FIND_ROOT_PATH_MODE_LIBRARY ONLY)
set(CMAKE_FIND_ROOT_PATH_MODE_INCLUDE ONLY)
set(CMAKE_FIND_ROOT_PATH_MODE_PACKAGE ONLY)
