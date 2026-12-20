# Dependency and Profile Example

The dependency model has a successful prerequisite, a long-running service and an optional check task. The web service depends on init's successful completion; the check depends on web health. The internal network has no published ports.

With a fresh project identity and an authorized Linux-container context:

```sh
docker compose -p luahub-dependencies -f examples/dependencies.exm.yaml --profile check config --quiet
docker compose -p luahub-dependencies -f examples/dependencies.exm.yaml up --detach --wait web
docker compose -p luahub-dependencies -f examples/dependencies.exm.yaml run --rm check
docker compose -p luahub-dependencies -f examples/dependencies.exm.yaml --profile check down
```

The targeted check service runs once and verifies web reachability through the service DNS name. A successful healthcheck is necessary for the declared initial dependency, but Compose does not continuously guarantee that web remains healthy.
