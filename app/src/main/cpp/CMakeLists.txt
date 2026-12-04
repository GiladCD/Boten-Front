# The bridge that starts the embedded Node.js (nodejs-mobile) for hosting.
# libnode/ is fetched by the build workflow (see .github/workflows): the
# library for each ABI and Node's headers.
cmake_minimum_required(VERSION 3.10)
project(nodebridge CXX)

set(LIBNODE_DIR ${CMAKE_SOURCE_DIR}/../../../libnode)

add_library(nodebridge SHARED native-lib.cpp)
target_include_directories(nodebridge PRIVATE ${LIBNODE_DIR}/include/node)

add_library(libnode SHARED IMPORTED)
set_target_properties(libnode PROPERTIES
    IMPORTED_LOCATION ${LIBNODE_DIR}/bin/${ANDROID_ABI}/libnode.so)

find_library(log-lib log)
target_link_libraries(nodebridge libnode ${log-lib})
