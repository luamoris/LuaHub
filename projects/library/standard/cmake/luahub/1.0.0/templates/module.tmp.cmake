# Reusable target configuration. Adapt the function name and contract.

include_guard(GLOBAL)

# Apply required language features to an existing authored target.
function(project_configure_target targetName)

   if(NOT TARGET "${targetName}")
      message(FATAL_ERROR "Unknown target: ${targetName}")
   endif()

   target_compile_features("${targetName}" PRIVATE cxx_std_20)

endfunction()
