# syntax=docker/dockerfile:1
FROM busybox:1.37 AS check
# Demonstration: verify that a temporary input exists without exposing it.
RUN --mount=type=secret,id=example,required=true \
    test -s /run/secrets/example

FROM busybox:1.37
USER 65534:65534
CMD ["/bin/echo", "Runtime without secret input"]
