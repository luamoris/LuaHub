# Rejected or Nonportable Patterns

## Duplicate keys

```yaml
name: first
name: second
```

Reject rather than retaining either entry silently.

## Incorrect intended type

```yaml
identifier: 123
```

This is syntactically valid but violates a contract requiring a string identifier. Write `identifier: '123'`.

## Undefined alias

```yaml
settings: *missing
```

Reject because no earlier anchor defines the referenced node.

## Unsafe or unsupported custom tag

```yaml
resource: !CustomResource example
```

The syntax can be legal; a data-only consumer must reject an unsupported tag instead of granting arbitrary construction capabilities.

## Unexpected second document

```yaml
---
name: first
---
name: second
```

Valid as a stream, invalid under a single-document application contract.
