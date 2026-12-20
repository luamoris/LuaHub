# Commands

After adapting package.exm.json as package.json and installing the declared dependency in an authorized environment:

| Operation | Invocation | Effect |
| --- | --- | --- |
| Start | npm start | Starts a local sample at APP_PORT or 8080. |
| Verify | npm test | Runs an isolated loopback integration case. |

The default bind address is 127.0.0.1. The sample uses only synthetic in-memory records. No release, build or migration command is required.
