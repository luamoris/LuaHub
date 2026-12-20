# Runtime Security Boundary

A normal Linux HTTP service running unprivileged on a high port does not need the Docker socket, host network, privileged mode or host filesystem access. Start with the narrow permissions required by the actual workload.

If a workload needs an extra device or capability, identify the specific function, the required access, the platform and compensating controls. Review and test that exception rather than disabling all isolation.

Rootless Engine, a non-root image USER, restricted capabilities, seccomp and read-only mounts address different risks. They do not independently establish a security boundary suitable for arbitrary hostile programs.
