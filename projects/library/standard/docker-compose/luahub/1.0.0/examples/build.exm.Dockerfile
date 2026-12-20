# syntax=docker/dockerfile:1
FROM busybox:1.37
USER 65534:65534
ENTRYPOINT ["/bin/echo"]
CMD ["Built locally"]
