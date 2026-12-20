# COMMANDS.md

This example belongs in commands/COMMANDS.md. It documents public operations implemented through the selected package manager or command wrappers.

| Command | Responsibility | Effects and Preconditions |
| --- | --- | --- |
| npm run dev | Start development server | Uses explicit local configuration; no release version change. |
| npm start | Start the configured application | Requires runtime dependencies and validated configuration. |
| npm run build | Compile TypeScript | Writes build/dist; no deployment. |
| npm test | Run isolated project tests | Requires authorized test resources. |
| npm run clean | Remove selected generated output | Never removes source or persistent database data. |
| npm run migrate | Apply approved migrations | Requires explicit target and authorization; independent of ordinary startup. |

This table is illustrative. A real COMMANDS.md lists only operations actually supported by the project. Pure JavaScript projects may not require a separate build command.
