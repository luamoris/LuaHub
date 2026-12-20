# Connected Layered Example

This deliberately small Express 5 ESM example demonstrates GET /users/:userId/products using a synthetic, in-memory product-only source. Its records are public demonstration fixtures; it does not implement login, tenancy or production persistence.

Keep the example suffixes when following the supplied commands so that relative imports resolve. For adoption into a real project, rename the files without .exm and update imports and manifest scripts consistently.

- Copy this example directory to an isolated project, rename package.exm.json to package.json, and use the project's authorized installation workflow to install Express.
- No lockfile is supplied: create the real dependency lock with the selected package manager before reproducible installation.
- The example requires a supported Node.js version satisfying the manifest and Express 5.
- npm start starts a loopback-only sample at the configured port (8080 by default).
- npm test defines an integration test that uses a temporary loopback port and closes its owned server.
- No database, external network service or authentication provider is required.

The architecture places products-specific controller, service and repository in distinct technical layers even though a user-scoped route mounts the operation. The files are prepared resources, not proof of executed integration tests.

Application construction accepts createApp(productsService, reportFailure). The composition owner supplies a trusted, nonthrowing diagnostic callback receiving an operation identifier and the original failure. The supplied diagnostic callback emits only fixed operation/category values and allowlisted system codes; it does not print raw messages, stacks or request data.

The integration case reads each response body before checking status or data. It also injects a synthetic lookup failure, checks the generic 500 response and observes the original error through its private diagnostic callback. These checks are prepared, not reported as executed.

On platforms delivering catchable SIGINT or SIGTERM events, the first signal starts shutdown. Repeated signals retain the same cleanup sequence and its five-second deadline; they do not force immediate termination. The signal listeners remain installed until server closure completes. At the deadline, remaining HTTP connections are forcibly closed and the exit status indicates failure. External forced termination can still bypass cleanup.
