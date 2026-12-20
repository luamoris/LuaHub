# syntax=docker/dockerfile:1
FROM busybox:1.37 AS build
WORKDIR /build
RUN printf '%s\n' 'Hello from Docker' > message.txt

FROM build AS test
RUN grep -qx 'Hello from Docker' message.txt

FROM busybox:1.37 AS runtime
WORKDIR /app
COPY --from=build /build/message.txt /app/message.txt
USER 65534:65534
ENTRYPOINT ["/bin/cat"]
CMD ["/app/message.txt"]
