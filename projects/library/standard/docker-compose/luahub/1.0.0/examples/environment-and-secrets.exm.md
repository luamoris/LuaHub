# Model Variables and Secret Grants

The interpolation example has separate model inputs and container environment defaults.

```sh
docker compose -p luahub-env --env-file examples/interpolation.exm.env -f examples/interpolation.exm.yaml config --quiet
docker compose -p luahub-env --env-file examples/interpolation.exm.env -f examples/interpolation.exm.yaml run --rm task
```

In a shell without conflicting exported variables, the expected output is development: Hello from Compose. The escaped dollar sign in the command leaves expansion to the container shell.

Use a non-secret disposable value to exercise the runtime secret grant, not a production credential:

```sh
EXAMPLE_SECRET=disposable-demo docker compose -p luahub-secret -f examples/configs-secrets.exm.yaml run --rm check
```

The example checks file presence without printing the secret. An environment secret source requires Docker Compose support. File permissions and non-root access must be verified for the actual implementation. Ordinary local Compose secret delivery is not an encrypted secret store.
