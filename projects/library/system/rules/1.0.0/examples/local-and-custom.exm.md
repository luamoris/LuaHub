# Local and custom resources

Illustrative local and custom rule locations:

```text
_rules/
├── index.json
├── _local/
│   └── typescript/
│       ├── rule.json
│       └── 1.0.0/
│           ├── version.json
│           ├── RULES.md
│           ├── schemas/
│           ├── templates/
│           └── examples/
└── _custom/
    └── components/
        ├── rule.json
        └── 1.0.0/
            ├── version.json
            ├── RULES.md
            ├── schemas/
            ├── templates/
            └── examples/
```

Local packages have their own distinct IDs and local keys. Store the pinned original key, ID, version and hash in the selected local index entry; the META metadata files retain their existing contract without an extra origin field.

Custom packages use custom keys and independent identities. Both package kinds follow the META resource layout. The source of a local rule does not itself override any rule: substitution requires changing the authorized project binding and checking applicable requirements.
