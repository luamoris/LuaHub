# YAML Version Compatibility

| Source | YAML 1.2 Core interpretation | Legacy risk |
| --- | --- | --- |
| `on` | String | May resolve as boolean. |
| `010` | Decimal integer 10 | May resolve as octal 8. |
| `0o10` | Integer 8 | May resolve as string. |
| `2026-01-15` | String | May resolve as timestamp. |

For a string value, use quotes, for example:

```yaml
state: 'on'
code: '010'
date: '2026-01-15'
```

These comparisons describe resolution under the stated schemas, not every implementation. Check the actual consumer before migrating data.
