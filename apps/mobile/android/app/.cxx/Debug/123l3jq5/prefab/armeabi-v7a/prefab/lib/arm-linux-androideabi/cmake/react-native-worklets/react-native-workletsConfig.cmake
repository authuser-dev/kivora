if(NOT TARGET react-native-worklets::worklets)
add_library(react-native-worklets::worklets SHARED IMPORTED)
set_target_properties(react-native-worklets::worklets PROPERTIES
    IMPORTED_LOCATION "/Volumes/developer/jscode/templates/next-nest-directus-native/apps/mobile/node_modules/react-native-worklets/android/build/intermediates/cxx/Debug/566m6b6p/obj/armeabi-v7a/libworklets.so"
    INTERFACE_INCLUDE_DIRECTORIES "/Volumes/developer/jscode/templates/next-nest-directus-native/apps/mobile/node_modules/react-native-worklets/android/build/prefab-headers/worklets"
    INTERFACE_LINK_LIBRARIES ""
)
endif()

