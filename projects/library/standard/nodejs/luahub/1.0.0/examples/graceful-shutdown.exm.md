# Graceful Shutdown

A long-lived Node.js application owns a listener, active tasks and an outbound client.

1. Enter a stopping state only once and stop accepting new tasks.
2. Close the listener to new connections.
3. Complete or cancel active operations within the deployment's deadline.
4. Close the client and remaining owned resources.
5. Return the actual exit outcome; escalate to bounded forced cleanup if required.

The exact sequence depends on operations requiring the client or listener. Do not close a resource before dependent work completes. Upgraded HTTP connections require their own owner and closure policy.

Signal behavior varies across operating systems. Forced termination can bypass cleanup entirely, so durable work requires independent recovery. A process supervisor owns restart after fatal failure.
