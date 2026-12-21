# Example: custom Markdown document

Assume a single project has a database deployment note that does not belong to an existing specialized system document. Use the owning manifest directory by default.

```text
agents/
├── luahub.json
├── DATABASE.md
└── _rules/
    └── index.json
```

Add the following entry to the existing documents.files array:

```json
{
   "name": "Database Notes",
   "description": "Database organization and operational notes.",
   "path": "DATABASE.md",
   "rules": {
      "required": [
         "system.custom",
         "standard.kiss.luahub",
         "standard.markdown.luahub"
      ],
      "optional": [
         "standard.postgresql.luahub"
      ]
   },
   "permission": "approval"
}
```

Resolve the selected keys in this project's rule index. The PostgreSQL standard is applicable only to its relevant context, not to unrelated prose. A possible document body is a concise explanation of the actual database responsibilities and links to the deployment procedure; do not state that production services exist unless verified.

The user retains approval control over modifications to the document. No additional custom document registry is required.
