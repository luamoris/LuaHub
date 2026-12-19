# Independent library and executable with explicit usage requirements.

cmake_minimum_required(VERSION 3.25)
project(Example VERSION 1.0.0 LANGUAGES CXX)

add_library(DocumentCore STATIC src/Document.cpp)
add_library(Example::DocumentCore ALIAS DocumentCore)

target_include_directories(DocumentCore PUBLIC
   "$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>"
   "$<INSTALL_INTERFACE:include>"
)
target_compile_features(DocumentCore PUBLIC cxx_std_20)

add_executable(ExampleApp src/Main.cpp)
target_link_libraries(ExampleApp PRIVATE Example::DocumentCore)
