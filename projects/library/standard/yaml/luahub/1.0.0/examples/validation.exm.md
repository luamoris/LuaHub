# Application Validation Example

The associated ordinary configuration example is fictional. Its application contract could require:

- A mapping root with fields `application`, `limits`, `features` and `description`.
- A nonempty string name, a boolean enabled flag and a string revision.
- Positive integer limits with units documented by the consumer.
- A sequence of strings representing enabled features.
- A nullable string description.

Validate YAML syntax, duplicate keys and resolved values first. Then validate these application rules. For a closed contract, reject unexpected fields. Verify cross-field constraints separately when necessary.

A JSON Schema document is optional; the contract does not depend on a particular implementation language.
