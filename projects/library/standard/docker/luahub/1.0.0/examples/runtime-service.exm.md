# Local Service Example

From the version directory, on a trusted Linux-container Engine:

```sh
docker buildx build --load -t luahub-example:web -f examples/service.exm.Dockerfile examples
docker run --detach --name luahub-example-web \
    --publish 127.0.0.1:18080:8080 \
    --read-only --cap-drop ALL --security-opt no-new-privileges \
    --memory 64m --cpus 0.5 --pids-limit 64 \
    luahub-example:web
```

Verify HTTP response, health and identity:

```sh
curl --fail http://127.0.0.1:18080/
docker inspect --format '{{.State.Health.Status}}' luahub-example-web
docker exec luahub-example-web id
```

The expected response is ok; health becomes healthy after a successful probe; the user is non-root. Health does not prove external access or restart behavior. Verify Engine version and firewall behavior before relying on loopback publication. Limits are illustrative for this small workload only.

After verification, stop and remove only this disposable example container:

```sh
docker stop luahub-example-web
docker rm luahub-example-web
```
