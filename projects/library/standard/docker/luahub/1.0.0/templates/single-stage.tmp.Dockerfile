# syntax=docker/dockerfile:1
# Replace the development base with the verified application base.
ARG BASE_IMAGE=busybox:1.37
FROM ${BASE_IMAGE}
WORKDIR /app
# Add only the runtime files and dependencies required by the workload.
USER 65534:65534
# Replace this harmless placeholder command with the actual entrypoint.
ENTRYPOINT ["/bin/echo"]
CMD ["Configure the application entrypoint"]
