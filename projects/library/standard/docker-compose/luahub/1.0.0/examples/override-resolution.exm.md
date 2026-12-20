# Environment Override Example

The base model sets a non-secret environment value and does not publish ports. The development override adds one loopback port and replaces the environment value.

```sh
docker compose -p luahub-override -f examples/base.exm.yaml config
docker compose -p luahub-override -f examples/base.exm.yaml -f examples/development.exm.yaml config
```

Verify that the second model contains EXAMPLE_MODE=development and only the intended published port. The base image does not consume this illustrative variable; the example demonstrates model resolution.

For real configurations, avoid printing a complete model if it contains secrets. Port list changes do not generally replace the previous list in Compose merges. Use a supported explicit replacement mechanism when the intended change removes existing bindings.
