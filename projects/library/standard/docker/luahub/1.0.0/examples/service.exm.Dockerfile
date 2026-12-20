# syntax=docker/dockerfile:1
FROM busybox:1.37
RUN mkdir -p /www \
    && printf '%s\n' 'ok' > /www/index.html
USER 65534:65534
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1
ENTRYPOINT ["/bin/httpd", "-f", "-p", "8080", "-h", "/www"]
