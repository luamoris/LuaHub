# Persistent Volume Example

Use a fresh project identity and disposable example data. The writer deliberately initializes the sample as root; production workloads must arrange ownership for their intended user. The reader runs unprivileged and receives a read-only mount.

```sh
docker compose -p luahub-data -f examples/persistence.exm.yaml run --rm writer
docker compose -p luahub-data -f examples/persistence.exm.yaml run --rm reader
docker compose -p luahub-data -f examples/persistence.exm.yaml --profile read down
docker compose -p luahub-data -f examples/persistence.exm.yaml run --rm reader
```

Both read operations should print example. The named project volume remains after ordinary down. Do not use this sample against an existing volume with important data. Removal of the demonstration volume is a separate deliberate operation, not part of ordinary teardown.
