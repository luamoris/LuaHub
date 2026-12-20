# Validate and Run a Local Service

Run from the version directory using an authorized Linux-container Docker context. Choose a fresh project name and confirm that the sample port is available.

```sh
docker compose -p luahub-compose-demo -f examples/service.exm.yaml config --quiet
docker compose -p luahub-compose-demo -f examples/service.exm.yaml up --detach --wait
docker compose -p luahub-compose-demo -f examples/service.exm.yaml ps
curl --fail http://127.0.0.1:18080/
```

The expected response is ok. The service creates a single disposable document in its temporary writable directory and serves only that directory. The root filesystem is read-only. This is a local demonstration, not a production server configuration.

After verification, stop and remove only the demo project:

```sh
docker compose -p luahub-compose-demo -f examples/service.exm.yaml down
```

This does not request volume removal. Use a supported Compose implementation that provides --wait. Verify loopback exposure on the actual Engine.
