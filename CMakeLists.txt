cmake_minimum_required(VERSION 3.20)

project(Calculator)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

include(FetchContent)

FetchContent_Declare(
    Crow
    GIT_REPOSITORY https://github.com/CrowCpp/Crow.git
    GIT_TAG master
)

FetchContent_MakeAvailable(Crow)

add_executable(Calculator backend/main.cpp)

target_link_libraries(Calculator PRIVATE Crow::Crow ws2_32 mswsock)