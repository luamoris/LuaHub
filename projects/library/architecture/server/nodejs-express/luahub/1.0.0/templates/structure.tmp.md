# <Express Project Structure>

```text
project/
├── src/
│   ├── main.<ext>
│   ├── App.<ext>
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── services/
│   ├── <required additional layers>/
│   └── shared/
│       └── <actual shared categories>/
├── tests/
│   └── <actual test categories>/
├── commands/COMMANDS.md
├── scripts/SCRIPTS.md
├── package.json
└── <required tool configuration>
```

Use JavaScript or TypeScript extensions according to the actual executor. Keep only directories with meaningful content. Preserve official ORM, migration, compiler and package manager requirements.
