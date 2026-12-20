# Database Location and Lifecycle

Example using a relational database with a connection pool.

```text
src/
├── database/
│   ├── InitDb.ts
│   ├── Database.ts
│   └── migrations/
│       └── 001_initial.sql
├── repositories/
│   └── ProductsRepository.ts
└── services/
    └── ProductsService.ts
```

main validates configuration, initializes the pool and constructs the app. A service receives an appropriate persistence interface, not an Express response. A transaction requiring multiple repositories supplies their shared transaction context.

The migration command invokes the selected migration tool independently of ordinary startup. If the selected ORM requires a root schema or migration directory, keep it there instead of creating a second copied migration history.

The exact connection, query and migration syntax belong to the selected database and tool. The example contains no real credentials or executable database operation.
