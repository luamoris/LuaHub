# Multi-Platform Build Example

For a builder supporting linux/amd64 and linux/arm64, export a multi-platform OCI archive locally rather than publishing anything:

```sh
docker buildx build \
    --platform linux/amd64,linux/arm64 \
    --output type=oci,dest=./example-image.tar \
    -f examples/single-stage.exm.Dockerfile examples
```

Select a builder driver that supports the OCI exporter. Ensure the output path is writable and is not an authoritative artifact that would be overwritten. Inspect the archive index and verify runtime behavior on both intended platforms. A successful export is not a native runtime test. If release publication is required, use the authorized registry and verify its resulting index digest.
