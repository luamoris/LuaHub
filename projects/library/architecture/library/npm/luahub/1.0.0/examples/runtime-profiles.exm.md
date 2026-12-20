# Runtime Profiles

| Profile | Appropriate capability | Import boundary |
| --- | --- | --- |
| Universal | Pure text parser or numeric calculation. | No Node.js-only or browser-only transitive dependency. |
| Node.js | Reading an authorized local file. | Runtime and OS support documented. |
| Browser | Creating an element in a supplied Document. | Browser context supplied explicitly. |

If a universal package later adds a Node-specific file-reading helper, expose the optional helper through a deliberate subpath that is not referenced by the universal root. The helper remains with its functional module. This does not require a separate package or platform directory.

Use actual browser tests for browser support and actual Node.js tests for Node-specific operations. A Node test for a pure function cannot by itself establish the browser package's full compatibility.
