---
version: "1.0.0"
language: en
---

# JSON

## Contents

- [Terminology][terminology]
- [Compatibility][compatibility]
- [Resources][resources]
- [File Format][file-format]
- [Formatting][formatting]
- [Naming][naming]
- [Data Types][data-types]
   - [String Formats][string-formats]
- [Data Structure][data-structure]
   - [Objects][objects]
   - [Arrays][arrays]
   - [Empty and Missing Values][empty-values]
- [JSON Schema][json-schema]
   - [Core Requirements][schema-requirements]
   - [Keywords][schema-keywords]
   - [Versioning][schema-versioning]
- [Templates and Examples][templates-and-examples]
- [Document Stability][document-stability]
- [Security][security]
- [Procedures][procedures]
   - [Create a Document][create-document]
   - [Update a Document][update-document]
   - [Create a Schema][create-schema]
   - [Update a Schema][update-schema]
- [Validation Criteria][validation]

## Terminology

| Term           | Definition                                                                                  |
| -------------- | ------------------------------------------------------------------------------------------- |
| JSON           | JavaScript Object Notation, a format for representing structured data.                      |
| JSON Schema    | A machine-readable contract for JSON data.                                                  |
| Property       | A named member of an object.                                                                |
| Instance       | Data being validated against a schema.                                                      |
| Schema Dialect | An edition of the JSON Schema specification defining available keywords and their behavior. |
| Validation     | Verification of data against an established contract.                                       |
| Migration      | Transformation of data between contract versions.                                           |

## Compatibility

- JSON documents MUST comply with the latest officially published version of the [JSON Specification][json-specification].
- New schemas MUST use the latest officially published version of the [JSON Schema Specification][json-schema-specification] supported by the target environment.
- External specifications MUST be consulted when necessary to clarify requirements or verify their applicability.
- Complete external specifications MUST NOT be loaded solely because they are referenced by this standard.
- Specialized contracts and external formats MUST take precedence over general data organization conventions when they define their own requirements.

## Resources

| Resource       | File                                       |
| -------------- | ------------------------------------------ |
| Template       | [document.tmp.json][document-template]     |
| Example        | [document.exm.json][document-example]      |
| Schema Example | [document.schema.exm.json][schema-example] |

## File Format

| Parameter       | Requirement              |
| --------------- | ------------------------ |
| Extension       | `.json`                  |
| Encoding        | UTF-8 without BOM.       |
| Line Endings    | LF.                      |
| End of File     | One final newline.       |
| Indentation     | Three spaces.            |
| Tabs            | Not used for formatting. |
| Trailing Spaces | Not used.                |
| Line Length     | No artificial limit.     |

JSON files MUST comply with the specified format.

Visual formatting requirements apply to files intended for development and editing.

Automatically generated data and network messages MUST use a format appropriate to their purpose and applicable contract.

## Formatting

| Element           | Requirement                                            |
| ----------------- | ------------------------------------------------------ |
| Indentation       | Three spaces per nesting level.                        |
| Colon             | One space after the colon.                             |
| Comma             | No space before the comma.                             |
| Object Properties | Each property on a separate line.                      |
| Array Items       | Each item on a separate line.                          |
| Opening Bracket   | On the line where the value begins.                    |
| Closing Bracket   | On a separate line at the corresponding nesting level. |
| Empty Object      | `{}`                                                   |
| Empty Array       | `[]`                                                   |

- Non-empty objects and arrays MUST use multiline formatting.
- Nested structures MUST use consistent indentation levels.
- Blank lines MUST NOT be inserted between object properties or array items.
- Formatting MUST NOT alter data values, types or semantics.

## Naming

- Property names in project-defined JSON contracts MUST use camelCase.
- Names MUST be concise, specific and reflect the purpose of their values.
- Similar properties MUST use consistent naming.
- Boolean property names MUST allow unambiguous interpretation of both states.
- Names of homogeneous collections MUST reflect the plurality of their elements.

| Purpose         | Examples                       |
| --------------- | ------------------------------ |
| Common Property | `name`, `description`          |
| Compound Name   | `displayName`, `storagePath`   |
| State           | `enabled`, `isActive`          |
| Presence        | `hasAccess`, `hasChildren`     |
| Capability      | `canEdit`, `canDelete`         |
| Collection      | `items`, `users`, `components` |
| Identifier      | `id`, `projectId`              |
| Date            | `created`, `updated`           |
| Quantity        | `count`, `itemCount`           |
| Version         | `version`, `schema`            |

JSON Schema keywords, dynamic keys and properties defined by external contracts MUST retain the spelling specified by their corresponding contracts.

## Data Types

The type of a value MUST be determined by its semantic purpose.

| Type    | Purpose                                     |
| ------- | ------------------------------------------- |
| string  | Text, identifiers and string-based formats. |
| number  | Numeric values.                             |
| boolean | Logical states.                             |
| null    | Explicit absence of a value.                |
| object  | Structured data with named properties.      |
| array   | An ordered sequence of elements.            |

- Identifiers and values with significant leading zeros MUST use string representations.
- Numeric values MUST preserve the required precision.
- Units of measurement MUST be defined by the contract.
- Values MUST NOT be converted to other types solely for storage convenience.
- Readable Unicode characters MUST be preserved without unjustified escaping.

### String Formats

| Purpose       | Format                             |
| ------------- | ---------------------------------- |
| Calendar Date | `YYYY-MM-DD`                       |
| Date and Time | [RFC 3339][rfc-3339]               |
| Language Tag  | [BCP 47][bcp-47]                   |
| Identifier    | According to the contract.         |
| Version       | According to the contract.         |
| URL           | According to the resource purpose. |

String formats MUST comply with the established conventions.

## Data Structure

### Objects

- Object structure and nesting MUST reflect actual relationships between data.
- Each property MUST have an established purpose.
- Objects MUST NOT contain duplicate keys.
- Dynamic properties MUST be defined by the corresponding contract.

#### Property Order

- Property order MUST comply with the established template or contract.
- Similar objects MUST use a consistent property order.
- In the absence of an established order, identifying properties, metadata and primary data MUST appear in a logical sequence.
- Existing property order MUST be preserved according to [Document Stability][document-stability].
- Program logic MUST NOT depend on JSON object property order.

### Arrays

- Homogeneous collections MUST use a consistent item structure.
- Arrays containing different item types MUST define the permitted types in their contracts.
- Item order and uniqueness MUST correspond to the purpose of the collection.
- Array indices MUST NOT be used as permanent entity identifiers when their positions can change.
- Empty arrays MUST be retained when required by the contract.
- Working arrays MUST NOT contain artificial items solely to populate their structure.

### Empty and Missing Values

| Representation   | Meaning                                            |
| ---------------- | -------------------------------------------------- |
| `null`           | The property exists, but its value is absent.      |
| `""`             | An existing string without content.                |
| `[]`             | An existing collection without items.              |
| `{}`             | An existing object without properties.             |
| Missing Property | The property is not provided or is not applicable. |
| `false`          | A negative logical state.                          |
| `0`              | A numeric value equal to zero.                     |

- Empty and missing values MUST be used according to their semantic purpose and applicable contract.
- Required properties MUST be present.
- The contract MUST define differences between a missing property and `null` when they affect system behavior.
- The values `false` and `0` MUST NOT be interpreted as missing values.
- Different representations of empty values MUST NOT be treated as interchangeable.
- Unknown values MUST NOT be replaced with fabricated data.

## JSON Schema

### Core Requirements

- Each standalone schema MUST explicitly declare its dialect through `$schema`.
- A schema MUST contain `title` and `description`.
- Each defined property MUST contain a concise description of its purpose through `description`.
- Descriptions MUST use the established documentation language.
- Descriptions MUST NOT replace machine-readable constraints or unnecessarily repeat them.
- Schemas MUST define data types, required properties and established contract constraints.
- Objects with fixed structures MUST reject unknown properties.
- Dynamic properties MUST have defined constraints.
- Shared subschemas MUST be defined once and reused through `$ref`.
- Schemas MUST NOT contain constraints that are unrelated to contract requirements.
- Constraints that cannot be expressed using JSON Schema MUST be enforced by corresponding program logic.

### Keywords

Keywords MUST be selected according to contract requirements and the applicable JSON Schema dialect.

#### General Keywords

| Keyword       | Purpose                                    |
| ------------- | ------------------------------------------ |
| `$schema`     | JSON Schema dialect identifier.            |
| `$id`         | Schema resource identifier.                |
| `title`       | Contract name.                             |
| `description` | Description of purpose.                    |
| `type`        | Permitted data types.                      |
| `const`       | A single permitted value.                  |
| `enum`        | A finite set of permitted values.          |
| `default`     | Default value annotation.                  |
| `examples`    | Example value annotation.                  |
| `deprecated`  | Identification of deprecated properties.   |
| `readOnly`    | Annotation of values intended for reading. |
| `writeOnly`   | Annotation of values intended for writing. |

#### Strings and Numbers

| Keyword                                | Purpose                          |
| -------------------------------------- | -------------------------------- |
| `minLength`, `maxLength`               | String length constraints.       |
| `pattern`                              | Regular expression constraint.   |
| `format`                               | Specialized value format.        |
| `minimum`, `maximum`                   | Inclusive numeric boundaries.    |
| `exclusiveMinimum`, `exclusiveMaximum` | Exclusive numeric boundaries.    |
| `multipleOf`                           | Numeric multiplicity constraint. |

#### Objects

| Keyword                          | Purpose                                                             |
| -------------------------------- | ------------------------------------------------------------------- |
| `properties`                     | Contracts for named properties.                                     |
| `required`                       | Required properties.                                                |
| `additionalProperties`           | Contract for additional properties.                                 |
| `patternProperties`              | Contracts for properties matching name patterns.                    |
| `propertyNames`                  | Property name constraints.                                          |
| `minProperties`, `maxProperties` | Property count constraints.                                         |
| `dependentRequired`              | Properties required when another property is present.               |
| `dependentSchemas`               | Additional contracts applied when specified properties are present. |
| `unevaluatedProperties`          | Constraints on properties not evaluated by applicable subschemas.   |

#### Arrays

| Keyword                      | Purpose                                                      |
| ---------------------------- | ------------------------------------------------------------ |
| `items`                      | Contract for items not covered by `prefixItems`.             |
| `prefixItems`                | Contracts for items at their initial positions.              |
| `minItems`, `maxItems`       | Item count constraints.                                      |
| `uniqueItems`                | Item uniqueness constraint.                                  |
| `contains`                   | Contract for items required to occur in an array.            |
| `minContains`, `maxContains` | Constraints on the number of items matching `contains`.      |
| `unevaluatedItems`           | Constraints on items not evaluated by applicable subschemas. |

#### Composition and References

| Keyword                         | Purpose                                                 |
| ------------------------------- | ------------------------------------------------------- |
| `allOf`                         | Validation against all specified schemas.               |
| `anyOf`                         | Validation against at least one specified schema.       |
| `oneOf`                         | Validation against exactly one specified schema.        |
| `not`                           | Prohibition of validation against the specified schema. |
| `if`, `then`, `else`            | Conditional application of contracts.                   |
| `$defs`                         | Reusable subschema definitions.                         |
| `$ref`                          | Reference to an existing schema or subschema.           |
| `$anchor`                       | Named subschema anchor.                                 |
| `$dynamicRef`, `$dynamicAnchor` | Dynamic reference resolution.                           |

#### Usage Considerations

| Keyword                                         | Requirement                                                                                                             |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `default`                                       | The value MUST comply with its subschema. Its application MUST be handled by the established document processing logic. |
| `format`                                        | Required format validation MUST be enforced through validator configuration or a separate check.                        |
| `readOnly`, `writeOnly`                         | Read and write restrictions MUST be enforced by program logic.                                                          |
| `$ref`                                          | Reference resolution MUST comply with the applicable specification dialect.                                             |
| `additionalProperties`, `unevaluatedProperties` | Constraints MUST account for interactions between applicable subschemas.                                                |

JSON Schema annotations MUST NOT be treated as automatically executed operations or independent security mechanisms.

### Versioning

- Contract versioning MUST be determined by project requirements.
- The contract version MUST be semantically distinct from the JSON Schema dialect and the document version.
- Contract changes MUST account for compatibility with existing documents.
- Incompatible changes MUST be accompanied by a defined migration procedure.
- Documents MUST be validated against their applicable contract versions.
- An unknown contract version MUST NOT be interpreted as the latest known version.

## Templates and Examples

### Templates

- Templates MUST contain the defined document structure.
- Fixed values and established default values MUST be populated.
- Variable string properties MUST use empty strings or placeholders defined by the contract.
- Nested objects MUST demonstrate the established structure.
- Arrays MUST contain at least one illustrative item of each defined item type or structural variant.
- Recursive arrays MUST have a finite nesting depth.
- Arrays required to remain empty by the contract MUST remain empty.
- Completed templates MUST comply with their applicable schemas after irrelevant illustrative items are removed.
- Templates MUST NOT contain fabricated operational identifiers, checksums or secrets.

### Examples

- Examples MUST contain valid illustrative values.
- Examples MUST demonstrate the defined data types and nested structures.
- Examples MUST comply with their associated schemas.
- Examples MUST NOT contain confidential information or represent illustrative data as the actual state of a system.

## Document Stability

| Principle            | Requirement                                                        |
| -------------------- | ------------------------------------------------------------------ |
| Minimal Changes      | Changes MUST be limited to the scope of the current task.          |
| Stable Keys          | Property names MUST be preserved unless modification is justified. |
| Stable Types         | Value types MUST be preserved according to the contract.           |
| Stable Order         | Property order MUST be preserved.                                  |
| Data Integrity       | Unaffected values MUST be preserved.                               |
| Contract Consistency | Changes MUST comply with the applicable contract.                  |
| Compatibility        | Schema changes MUST account for existing documents.                |

Contract changes MUST include updates to affected schemas, templates and examples.

## Security

- Untrusted JSON data MUST be validated before use.
- Processing of untrusted data MUST account for size and nesting depth limits.
- External schema reference resolution MUST be restricted to authorized resources.
- Processing of dynamic properties MUST prevent unauthorized modification of internal application structures.
- JSON Schema MUST NOT replace business logic, authorization or security checks.

## Procedures

### Create a Document

Prerequisite: the document purpose and applicable contract are defined.

1. Create the document using the corresponding template when available.
2. Populate properties according to the contract and [Data Types][data-types].
3. Organize data according to [Data Structure][data-structure].
4. Apply [Formatting][formatting] and [File Format][file-format].
5. Verify compliance with [Validation Criteria][validation].

Result: a valid JSON document that complies with its applicable contract.

### Update a Document

Prerequisite: the existing document and modification requirements are defined.

1. Identify affected properties and the applicable contract.
2. Apply changes according to [Document Stability][document-stability].
3. Update related data and metadata according to the contract.
4. Verify compliance with [Validation Criteria][validation].

Result: an updated document with preserved data integrity.

### Create a Schema

Prerequisite: data structure requirements and permitted values are defined.

1. Determine the supported JSON Schema dialect.
2. Establish the contract according to [Core Requirements][schema-requirements].
3. Use the necessary [Keywords][schema-keywords].
4. Prepare associated templates and examples according to the contract.
5. Verify compliance with [Validation Criteria][validation].

Result: a valid JSON Schema defining a machine-readable data contract.

### Update a Schema

Prerequisite: the existing schema and required contract changes are defined.

1. Analyze the compatibility of the changes.
2. Determine the contract version according to [Versioning][schema-versioning].
3. Apply the approved changes.
4. Update affected resources according to [Document Stability][document-stability].
5. Define a migration procedure for incompatible changes.
6. Verify compliance with [Validation Criteria][validation].

Result: an updated schema with defined compatibility and migration requirements.

## Validation Criteria

| Criterion     | Condition                                                               |
| ------------- | ----------------------------------------------------------------------- |
| Compatibility | Documents and schemas comply with [Compatibility][compatibility].       |
| File Format   | Files comply with [File Format][file-format].                           |
| Formatting    | Formatting complies with [Formatting][formatting].                      |
| Naming        | Naming complies with [Naming][naming].                                  |
| Data Types    | Values comply with [Data Types][data-types].                            |
| Structure     | Data complies with [Data Structure][data-structure].                    |
| JSON Schema   | Schemas comply with [JSON Schema][json-schema].                         |
| Resources     | Resources comply with [Templates and Examples][templates-and-examples]. |
| Stability     | Changes comply with [Document Stability][document-stability].           |
| Security      | Applicable requirements in [Security][security] are satisfied.          |
| Contract      | Documents comply with their applicable contracts.                       |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Unexecuted checks MUST NOT be reported as successful.
- Execution of validation checks MUST comply with established project permissions.

<!-- LINKS -->

[terminology]: #terminology
[compatibility]: #compatibility
[resources]: #resources
[file-format]: #file-format
[formatting]: #formatting
[naming]: #naming
[data-types]: #data-types
[string-formats]: #string-formats
[data-structure]: #data-structure
[objects]: #objects
[arrays]: #arrays
[empty-values]: #empty-and-missing-values
[json-schema]: #json-schema
[schema-requirements]: #core-requirements
[schema-keywords]: #keywords
[schema-versioning]: #versioning
[templates-and-examples]: #templates-and-examples
[document-stability]: #document-stability
[security]: #security
[procedures]: #procedures
[create-document]: #create-a-document
[update-document]: #update-a-document
[create-schema]: #create-a-schema
[update-schema]: #update-a-schema
[validation]: #validation-criteria

[document-template]: ./templates/document.tmp.json
[document-example]: ./examples/document.exm.json
[schema-example]: ./examples/document.schema.exm.json

[json-specification]: https://www.rfc-editor.org/rfc/rfc8259
[json-schema-specification]: https://json-schema.org/specification
[rfc-3339]: https://www.rfc-editor.org/rfc/rfc3339
[bcp-47]: https://www.rfc-editor.org/rfc/rfc5646
