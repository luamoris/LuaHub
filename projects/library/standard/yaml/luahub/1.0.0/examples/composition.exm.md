# Explicit Composition Example

Given a base configuration:

```yaml
enabled: true
timeout_seconds: 30
labels: [alpha, beta]
```

And an application-defined override:

```yaml
timeout_seconds: 45
labels: [gamma]
```

If the application explicitly defines replacement of scalar and sequence values, the result is:

```yaml
enabled: true
timeout_seconds: 45
labels: [gamma]
```

YAML does not define this overlay algorithm. Another application might append sequences or reject duplicate fields between layers. Validate the composed result under the actual application contract.
