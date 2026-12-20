# Build and Test Example

Run from the archive version directory using a trusted local Linux-container builder. The sample uses BusyBox with a mutable development tag; verify and pin the selected digest for release work.

Build and run the one-shot image:

```sh
docker buildx build --check -f examples/single-stage.exm.Dockerfile examples
docker buildx build --load -t luahub-example:single -f examples/single-stage.exm.Dockerfile examples
docker run --rm luahub-example:single
```

Expected output: Hello from Docker. The command should exit successfully.

Execute the explicitly selected test stage before building the runtime:

```sh
docker buildx build --target test -f examples/multi-stage.exm.Dockerfile examples
docker buildx build --load --target runtime -t luahub-example:multi -f examples/multi-stage.exm.Dockerfile examples
docker run --rm luahub-example:multi
```

The test stage verifies the generated file. The runtime stage intentionally copies from build, not test; a runtime build alone does not establish that the test ran. Use a builder and frontend supporting the indicated features.
