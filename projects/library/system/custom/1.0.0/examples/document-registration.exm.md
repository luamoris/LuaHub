# Example: selected subdirectory and nested project ownership

A child project in a multi workspace owns its own operational notes. The user selects a research/ subdirectory beneath the child's manifest directory.

```text
agents/
├── luahub.json
└── projects/
    └── service/
        ├── AGENTS.md
        ├── luahub.json
        ├── research/
        │   └── ANALYSIS.md
        └── _rules/
            └── index.json
```

Add the following directory entry to the service manifest's documents.directories array:

```json
{
   "name": "Research",
   "description": "User-managed technical investigations.",
   "path": "research",
   "files": [
      {
         "name": "Analysis",
         "description": "Technical investigation findings.",
         "path": "ANALYSIS.md",
         "rules": {
            "required": [
               "system.custom",
               "standard.kiss.luahub",
               "standard.markdown.luahub"
            ],
            "optional": []
         },
         "permission": "readonly"
      }
   ],
   "directories": []
}
```

The document resolves relative to the child manifest, not the workspace root. The root manifest does not duplicate this registration, and the child's rule index resolves the listed keys independently. Readonly access remains in force when the document is consulted for a task.
