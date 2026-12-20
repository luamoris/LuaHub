# Local Image Build Example

The build definition references a Dockerfile relative to its context, both in the examples directory. It sets an explicit local image name and requests build behavior.

```sh
docker compose -p luahub-build -f examples/build.exm.yaml config --quiet
docker compose -p luahub-build -f examples/build.exm.yaml build task
docker compose -p luahub-build -f examples/build.exm.yaml run --rm --no-deps task
```

Expected output: Built locally. The selected pull policy permits a build when launching the task; an explicit build is shown to illustrate a separately verifiable operation. A release must instead select its verified immutable image reference. No registry publication is requested.
