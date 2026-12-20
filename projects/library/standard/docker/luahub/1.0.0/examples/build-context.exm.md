# Build Context Example

Suppose the repository contains an authored Dockerfile under deployment/ and source under src/. A project command launched from the repository root could select:

```sh
docker buildx build --load -f deployment/Dockerfile -t project:dev .
```

The final dot selects the repository root as the context; COPY paths are relative to that context. Place .dockerignore at the context root, or use deployment/Dockerfile.dockerignore for the specific Dockerfile. The specific ignore file takes precedence.

The example ignore resource is illustrative; review every pattern against actual application inputs. An ignored environment file must not be reintroduced through a separate named context. Do not exclude required build artifacts if the project explicitly builds them before image construction.
