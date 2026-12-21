# Example: custom JSON document without a specialized schema

A user wants a simple set of design reference values, without defining a machine-enforced field contract yet.

Place the document as `design/NOTES.json` under the owning project's metadata directory, and register it in the design directory entry:

```json
{
   "name": "Design Notes",
   "description": "Reference color values for a proposed design.",
   "path": "NOTES.json",
   "rules": {
      "required": [
         "system.custom",
         "standard.json.luahub"
      ],
      "optional": []
   },
   "permission": "approval"
}
```

Illustrative file content:

```json
{
   "background": "#0f0f0f",
   "accent": "#00ff41"
}
```

This example has no specialized JSON Schema. Syntax and the registered JSON rules still apply. The notes must not be presented as the implemented design without corroborating evidence. If a stricter data contract becomes necessary, register an actual rule-owned schema before claiming schema validation.
