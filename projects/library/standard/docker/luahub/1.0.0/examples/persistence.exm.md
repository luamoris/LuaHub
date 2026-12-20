# Persistent Storage Example

For a fictitious application storing durable data at /data, a named volume can be mounted with:

```sh
docker volume create luahub-example-data
docker run --rm --name luahub-example-writer \
    --mount type=volume,source=luahub-example-data,target=/data \
    busybox:1.37 /bin/sh -c 'printf "%s\n" example > /data/message.txt'
docker run --rm \
    --mount type=volume,source=luahub-example-data,target=/data,readonly \
    busybox:1.37 /bin/cat /data/message.txt
```

This disposable teaching example uses the base image's default user for volume initialization; a real service must arrange ownership for its unprivileged user. Use a fresh example volume, not existing project data. The expected output is example, even after the writer container is removed. An application-consistent backup and restoration procedure is separate. The volume is deliberately not removed here.
