# syntax=docker/dockerfile:1
# Replace both bases and build actions with the actual application contract.
ARG BUILD_IMAGE=busybox:1.37
ARG RUNTIME_IMAGE=busybox:1.37

FROM ${BUILD_IMAGE} AS build
WORKDIR /build
RUN printf '%s\n' 'Replace with actual build output' > artifact.txt

FROM ${RUNTIME_IMAGE} AS runtime
WORKDIR /app
COPY --from=build /build/artifact.txt /app/artifact.txt
USER 65534:65534
ENTRYPOINT ["/bin/cat"]
CMD ["/app/artifact.txt"]
