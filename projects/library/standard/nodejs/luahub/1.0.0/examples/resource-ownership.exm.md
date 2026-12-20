# Resource Ownership

A command imports a reusable stream-processing module and runs one conversion.

| Resource | Owner | Completion boundary |
| --- | --- | --- |
| Input/output streams | Conversion operation | Successful pipeline or failed/aborted teardown. |
| Temporary destination | Conversion operation | Final authorized publication or cleanup on failure. |
| Abort controller | Command execution | Signal, deadline or normal operation completion. |
| Process exit status | Command entry point | Actual operation outcome and meaningful cleanup. |

The reusable module does not install process-wide signal handlers or terminate the process. The entry point coordinates the command's lifecycle and cancellation. The pipeline does not claim that a partially written destination is a completed artifact.

No extra resource manager is required merely to display these responsibilities in a table.
