# Example: custom JSON contract

This example illustrates a user-defined schema available through a hypothetical `custom.design` rule. The complete rule package and index entry must be created and verified separately under `system.rules`. The snippets do not establish that the package is installed.

The selected version registers `schemas/colors.schema-1.json` as a schema resource. A `design/COLORS.json` document is registered within the design catalog directory:

```json
{
   "name": "Design Colors",
   "description": "Proposed design color palette.",
   "path": "COLORS.json",
   "rules": {
      "required": [
         "system.custom",
         "standard.json.luahub",
         "custom.design"
      ],
      "optional": []
   },
   "permission": "automatic",
   "schema": {
      "rule": "custom.design",
      "path": "schemas/colors.schema-1.json"
   }
}
```

Illustrative custom schema:

```json
{
   "$schema": "https://json-schema.org/draft/2020-12/schema",
   "title": "Design Colors",
   "description": "Two explicit hexadecimal design color values.",
   "type": "object",
   "properties": {
      "background": {
         "description": "Background color.",
         "type": "string",
         "pattern": "^#[0-9a-f]{6}$",
         "minLength": 7,
         "maxLength": 7
      },
      "accent": {
         "description": "Accent color.",
         "type": "string",
         "pattern": "^#[0-9a-f]{6}$",
         "minLength": 7,
         "maxLength": 7
      }
   },
   "required": [
      "background",
      "accent"
   ],
   "additionalProperties": false
}
```

Illustrative valid document:

```json
{
   "background": "#0f0f0f",
   "accent": "#00ff41"
}
```

The document schema is a resource of `custom.design`, not an additional `system.custom` schema. Resolve the exact registered version, verify its metadata and hash, then validate the document. The actual project must also authorize the document operation.
