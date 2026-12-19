# Export an existing DocumentCore target as an installed package.
# Assumes project version and include/ tree are defined by the project.

include(GNUInstallDirs)
include(CMakePackageConfigHelpers)

set(packageDirectory "${CMAKE_INSTALL_LIBDIR}/cmake/Example")

install(TARGETS DocumentCore EXPORT ExampleTargets
   ARCHIVE DESTINATION "${CMAKE_INSTALL_LIBDIR}"
   LIBRARY DESTINATION "${CMAKE_INSTALL_LIBDIR}"
   RUNTIME DESTINATION "${CMAKE_INSTALL_BINDIR}"
)
install(DIRECTORY include/ DESTINATION "${CMAKE_INSTALL_INCLUDEDIR}")
install(EXPORT ExampleTargets
   NAMESPACE Example::
   DESTINATION "${packageDirectory}"
)

configure_package_config_file(
   "${CMAKE_CURRENT_SOURCE_DIR}/cmake/ExampleConfig.cmake.in"
   "${CMAKE_CURRENT_BINARY_DIR}/ExampleConfig.cmake"
   INSTALL_DESTINATION "${packageDirectory}"
)
write_basic_package_version_file(
   "${CMAKE_CURRENT_BINARY_DIR}/ExampleConfigVersion.cmake"
   VERSION "${PROJECT_VERSION}"
   COMPATIBILITY ExactVersion
)
install(FILES
   "${CMAKE_CURRENT_BINARY_DIR}/ExampleConfig.cmake"
   "${CMAKE_CURRENT_BINARY_DIR}/ExampleConfigVersion.cmake"
   DESTINATION "${packageDirectory}"
)
