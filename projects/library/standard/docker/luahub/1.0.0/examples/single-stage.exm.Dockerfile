# syntax=docker/dockerfile:1
FROM busybox:1.37
WORKDIR /app
USER 65534:65534
ENTRYPOINT ["/bin/echo"]
CMD ["Hello from Docker"]
