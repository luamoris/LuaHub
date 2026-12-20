# Classic Layered Express Project

An example of a growing TypeScript server. Omit directories whose responsibilities are not present.

```text
project/
├── src/
│   ├── main.ts
│   ├── App.ts
│   ├── routes/
│   │   ├── UsersRoutes.ts
│   │   └── ProductsRoutes.ts
│   ├── controllers/
│   │   ├── UsersController.ts
│   │   └── ProductsController.ts
│   ├── middleware/
│   │   ├── Authenticate.ts
│   │   └── ErrorHandler.ts
│   ├── services/
│   │   ├── users/
│   │   │   └── UsersService.ts
│   │   └── products/
│   │       ├── ProductsService.ts
│   │       └── ProductSearchService.ts
│   ├── models/
│   ├── repositories/
│   │   └── ProductsRepository.ts
│   ├── schemas/
│   ├── database/
│   │   ├── InitDb.ts
│   │   ├── Database.ts
│   │   └── migrations/
│   └── shared/
│       ├── configs/
│       ├── errors/
│       ├── types/
│       └── utils/
├── tests/
│   ├── unit/
│   └── integration/
├── commands/COMMANDS.md
├── scripts/SCRIPTS.md
├── build/
│   └── dist/
├── package.json
├── package-lock.json
├── tsconfig.json
├── .env.example
├── .gitignore
└── README.md
```

The example depicts a possible mature project, not a requirement to create empty model, schema or other folders. Database files follow the selected tool's actual contract. No public assets are needed for this API.
