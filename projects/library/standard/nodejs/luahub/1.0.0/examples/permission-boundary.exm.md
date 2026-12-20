# Permission and Trust Boundary

An offline tool reads one approved input and writes its own output. It does not need network access or subprocess execution.

The deployment limits the process's OS-level access to the required directories and capabilities. Supported Node.js permission flags can add defense in depth where appropriate. Their version-specific behavior is checked independently.

The tool does not evaluate arbitrary user-supplied JavaScript, and neither a worker nor node:vm is assumed to provide a security sandbox.

Validate file scope with the actual filesystem and threat model, including symlinks and race conditions. Lexical path checks alone do not establish authorized access.
