# Consume an installed package through its provided imported target.
# Requires an existing Application target and compatible ZLIB installation.

find_package(ZLIB REQUIRED)
target_link_libraries(Application PRIVATE ZLIB::ZLIB)
