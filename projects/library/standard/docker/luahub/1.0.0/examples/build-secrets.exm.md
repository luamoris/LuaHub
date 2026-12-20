# Build Secret Example

Use a nonempty disposable test value in a local file outside the build context, with restricted access. Supply its path through EXAMPLE_SECRET_FILE. Do not use a production credential.

```sh
docker buildx build --target check --no-cache-filter check \
    --secret id=example,src="$EXAMPLE_SECRET_FILE" \
    -f examples/build-secret.exm.Dockerfile examples
```

The check target reads only whether the temporary file is nonempty. The final stage is independent so building the final image alone does not exercise the secret mount. The cache filter intentionally reruns the demonstration check even if a previous result was cached.

Real builds use the authorized secret only in the step that requires it and must not persist it in output files, logs or metadata.
