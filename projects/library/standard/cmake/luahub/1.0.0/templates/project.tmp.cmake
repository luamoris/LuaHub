# Root project definition. Rename to CMakeLists.txt and adapt inputs.

cmake_minimum_required(VERSION 3.25)
project(ProjectName VERSION 0.1.0 LANGUAGES CXX)

add_executable(ProjectName
   src/Main.cpp
)

target_compile_features(ProjectName PRIVATE cxx_std_20)
set_target_properties(ProjectName PROPERTIES CXX_EXTENSIONS OFF)
