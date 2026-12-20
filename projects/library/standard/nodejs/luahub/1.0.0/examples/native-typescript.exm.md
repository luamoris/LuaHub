# Native TypeScript Execution

A command-line tool uses TypeScript and a runtime supporting native type stripping.

1. Establish the exact supported Node.js version.
2. Use syntax compatible with native execution and explicit type imports.
3. Resolve relative import extensions according to the directly executed source.
4. Configure a separate TypeScript type check.
5. Execute the actual entry point only when authorized.

Node.js type stripping is not compilation with arbitrary compiler transformations. It does not apply TypeScript path alias mappings or validate types. If the project needs transformations or broader compatibility, select an appropriate compilation or supported loader strategy.

The language standard governs source conventions. This example does not require both JavaScript and TypeScript copies of the same tool.
