# Round-Trip Requirements

Given:

```yaml
# A fixed-width reference, not a number.
reference: '001'
message: |-
  First
  Second
```

Data-level verification checks that reference is the string 001 and message is the string containing First, a newline, then Second, without a trailing newline.

If author-maintained comments and quotation styles must survive editing, select a presentation-preserving parser and emitter and verify that requirement separately. Converting the document to JSON cannot retain these YAML presentation details.
