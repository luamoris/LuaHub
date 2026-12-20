# Generated Output Boundaries

A TypeScript Express service compiles to build/dist and runs the emitted main file. The compiler's root and output settings preserve the source-relative layout. Assets needed at runtime are copied explicitly only when they are not otherwise available.

```text
build/
├── dist/
│   ├── main.js
│   ├── App.js
│   └── services/
├── test/
├── reports/
└── temp/
```

A direct JavaScript server may have no build/dist. A package or tool imposing dist at the root may keep that convention. In both cases generated data is distinguishable from authored source and persistent user data.

Clean targets only known generated paths. Production secrets, applied migrations and database storage are never build artifacts.
