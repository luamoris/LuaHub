---
version: "1.0.0"
language: en
---

# YAML Standard

This standard governs authored, generated and consumed YAML documents across languages, applications and project architectures. It establishes portable defaults and requirements for syntax, data representation, formatting, validation and safe processing. It does not define the configuration format of any particular product.

## Table of Contents

- [Terminology][terminology]
- [Principles][principles]
- [Scope and Compatibility][scope-and-compatibility]
   - [Authoritative References][authoritative-references]
   - [Compatibility Contract][compatibility-contract]
- [Files and Presentation][files-and-presentation]
   - [File Names and Encoding][file-names-and-encoding]
   - [Indentation and Layout][indentation-and-layout]
   - [Comments][comments]
- [Streams and Documents][streams-and-documents]
   - [Directives][directives]
- [Collections][collections]
   - [Mappings][mappings]
   - [Sequences][sequences]
   - [Block and Flow Styles][block-and-flow-styles]
- [Scalars][scalars]
   - [Plain and Quoted Styles][plain-and-quoted-styles]
   - [Block Scalars][block-scalars]
   - [Null and Boolean Values][null-and-boolean-values]
   - [Numeric Values][numeric-values]
- [Tags and Resolution][tags-and-resolution]
   - [Recommended Schemas][recommended-schemas]
   - [Version Differences][version-differences]
   - [Explicit and Custom Tags][explicit-and-custom-tags]
- [Anchors and Aliases][anchors-and-aliases]
   - [Merge Keys][merge-keys]
- [Application Contracts][application-contracts]
   - [JSON Schema Validation][json-schema-validation]
   - [Composition and Environment][composition-and-environment]
- [Safe Processing][safe-processing]
   - [Untrusted Documents][untrusted-documents]
   - [Resource Limits][resource-limits]
   - [Sensitive Data][sensitive-data]
- [Serialization and Interchange][serialization-and-interchange]
   - [YAML and JSON][yaml-and-json]
   - [Round Trips][round-trips]
   - [Generated Documents][generated-documents]
- [Testing and Maintenance][testing-and-maintenance]
- [Resources][resources]
- [Procedures][procedures]
   - [Author a Document][author-a-document]
   - [Change or Migrate a Document][change-or-migrate-a-document]
   - [Process Untrusted YAML][process-untrusted-yaml]
- [Validation Criteria][validation-criteria]

## Terminology

| Term               | Definition                                                                                                      |
| ------------------ | --------------------------------------------------------------------------------------------------------------- |
| Stream             | A serialized sequence of zero or more YAML documents.                                                           |
| Document           | An independent YAML representation within a stream.                                                             |
| Node               | A scalar, sequence or mapping in the representation graph.                                                      |
| Scalar             | An atomic value represented by character content and a tag.                                                     |
| Sequence           | An ordered collection of nodes.                                                                                 |
| Mapping            | A collection of unique keys associated with values; mapping order is not part of the YAML representation model. |
| Tag                | A node's type identifier.                                                                                       |
| Resolution         | Determination of a tag for a node without an explicit specific tag.                                             |
| YAML Schema        | Rules for interpreting tags and resolving implicit types, such as Core, JSON or Failsafe.                       |
| Application Schema | The consumer's contract for accepted fields, types and constraints.                                             |
| Anchor             | A serialization label identifying a node for subsequent references.                                             |
| Alias              | A reference to a previously anchored node in the same document.                                                 |
| Presentation       | The textual form, including styles, indentation and comments.                                                   |
| Consumer           | Software that reads, validates or acts on a YAML document.                                                      |
| Round Trip         | Reading and writing a document while preserving the required representation or presentation.                    |

## Principles

- YAML MUST represent data rather than executable behavior unless a separately authorized consumer contract explicitly establishes that behavior.
- Valid YAML syntax, correct type resolution and a valid application configuration MUST be treated as separate conditions.
- Official format rules and consumer requirements MUST take precedence over incompatible LuaHub formatting defaults.
- The simplest structure that satisfies the consumer's contract MUST be used.
- A valid document MUST NOT be assumed portable merely because one parser accepts it.
- Configuration MUST remain understandable without relying on undocumented parser behavior.
- Material changes in values, types, order-sensitive collections or reference identity MUST be intentional.
- Generated content MUST have an identifiable source of truth.
- Secrets and untrusted input MUST be handled according to the applicable security standard.

## Scope and Compatibility

### Authoritative References

| Reference                              | Responsibility                                              |
| -------------------------------------- | ----------------------------------------------------------- |
| [YAML 1.2.2 specification][yaml-spec]  | Language syntax, information model and recommended schemas. |
| [YAML version changes][yaml-changes]   | Differences from earlier YAML versions.                     |
| [YAML media type RFC 9512][yaml-media] | Interchange and security considerations.                    |
| [JSON Schema 2020-12][json-schema]     | Optional application-level validation of compatible data.   |

- YAML 1.2, as documented by revision 1.2.2, MUST be the baseline for new general-purpose documents unless the consumer specifies a different compatible format.
- A specification revision MUST NOT be confused with a directive version or a parser package version.
- Existing projects MUST retain required consumer compatibility; a language standard MUST NOT silently migrate their document semantics.
- Application-specific fields, their names, permitted values, extension mechanisms and file locations MUST follow the official consumer contract.
- This standard MUST NOT prescribe project architecture, dependency management, shell behavior, deployment topology or product-specific configuration schemas.
- Embedded source code MUST comply with its own applicable language standard without changing the enclosing scalar's required contents.
- Existing consumer-required formatting, generated output and external documents MUST NOT be rewritten just to apply this standard's fallback style.

### Compatibility Contract

- The accepted YAML version, resolution behavior, application contract and relevant parser limitations MUST be established at the consumer boundary.
- A parser's default schema MUST NOT be assumed to implement YAML 1.2 Core.
- The compatibility contract MUST cover supported document count and required extensions when either affects behavior.
- Custom tags, merge processing, variable interpolation and include mechanisms MUST be treated as consumer features, not universal YAML facilities.
- A change in parser, schema, serializer or consumer version MUST be evaluated for changed input interpretation.
- Shared documents MUST use the intersection of constructs supported by their actual consumers.
- Unsupported version directives, tags or constructs MUST be rejected or diagnosed according to the compatibility contract rather than silently reinterpreted.

## Files and Presentation

### File Names and Encoding

- Consumer-mandated file names and extensions MUST be preserved.
- New unconstrained YAML files MUST use a consistent extension; `.yaml` is the fallback.
- `.yml` MUST NOT be treated as a different language or converted solely for style.
- New unconstrained text documents MUST use UTF-8 without a byte order mark and LF line endings.
- Required alternative encodings, line endings and byte-order indicators MUST remain compatible with the specification and consumer.
- Authored documents MUST end with a line break when this does not change required scalar content or an external byte-level contract.
- Editors and processors MUST NOT silently normalize meaningful scalar whitespace, Unicode content or binary-integrity boundaries.
- Files MUST NOT contain disallowed unescaped characters.

### Indentation and Layout

- Indentation MUST use spaces, not tab characters.
- New unconstrained hand-authored files MUST use two spaces per indentation level as a fallback convention, not a YAML syntax requirement.
- Existing consistent or tool-required indentation widths MUST be respected.
- Child nodes MUST be indented according to their syntactic context; sibling entries MUST remain at the same structural level.
- In new block mappings, nested block sequences MUST be indented consistently beneath their owning key.
- Tabs MUST NOT be prohibited inside scalar content solely because they are forbidden for indentation.
- Mapping separators and sequence indicators MUST have the separation required by their syntactic context.
- In ordinary block entries, one space MUST separate an indicator from the inline value when separation is needed.
- Artificial alignment with repeated spaces MUST NOT be introduced when ordinary spacing is sufficient.
- Blank lines MUST separate meaningful groups only when useful; they MUST NOT be inserted inside scalar blocks without checking the resulting value.
- Trailing spaces outside scalar content MUST be omitted in newly authored files; meaningful scalar whitespace MUST be preserved.
- Lines MUST NOT be wrapped at an arbitrary width if wrapping changes scalar values, comments or syntax.
- Formatters MUST respect the consumer's grammar and scalar semantics.

### Comments

- Comments MUST explain intent, constraints or non-obvious choices rather than repeat a key's name.
- Comments MUST NOT be the sole representation of information the application needs to process.
- Inline comments MUST have proper separation from the preceding token and MUST NOT be confused with characters inside a scalar.
- Comments MUST NOT contain credentials, tokens or private values.
- Temporary commented-out configuration MUST NOT become a substitute for version control or a documented alternative.
- Mandatory comment headers from unrelated language standards MUST NOT be added indiscriminately to data files.
- Comment preservation MUST be explicitly required when comments carry meaningful human-maintained information.

## Streams and Documents

- A single document MUST be the default for configuration consumed by a single-document interface.
- A multi-document stream MUST be used only when the receiving application defines how each document is handled.
- Consumers expecting one document MUST reject extra documents rather than silently ignore them.
- Independent documents in a stream MUST have the required document boundaries.
- The `---` document-start marker MUST be used where required by syntax or the consumer; it is optional for ordinary unconstrained single-document files.
- The `...` document-end marker MUST be used where needed for the stream protocol or consumer; it is not required in every file.
- Markers and directives MUST NOT be inserted into scalar content by a text transformation.
- An empty stream, an empty document, a null root node and an empty collection MUST NOT be treated as interchangeable without an application contract.

### Directives

- Directives MUST appear in their permitted positions and be followed by the required document-start marker.
- A YAML version directive MUST use the language version syntax, such as `%YAML 1.2`, not the specification revision.
- Version directives MUST NOT be relied upon to force a parser to implement a resolution schema it does not support.
- Tag directives MUST be used only when the consumer supports the resulting tag identifiers.
- Directive scope MUST NOT be assumed to extend to subsequent documents.
- Unknown or unsupported directive behavior MUST follow the specification and actual parser contract.
- Unnecessary directives MUST be omitted in new unconstrained configuration.

## Collections

### Mappings

- Mapping keys MUST be unique according to YAML node equality and the selected processing contract.
- Duplicate detection MUST occur before a loader discards or overwrites repeated entries.
- Key uniqueness MUST NOT be checked solely by comparing source spelling when differing spellings resolve to equal keys.
- Configuration intended for interoperable JSON-like consumers MUST use scalar string keys.
- Complex or non-string keys MUST be used only when their semantics are explicitly supported by the consumer.
- Field names MUST match application contracts, including case and punctuation.
- New unconstrained keys MUST use one consistent naming convention based on the domain; this standard does not mandate camelCase, snake_case or kebab-case.
- Mapping order MUST NOT be used to represent execution order or priority unless the application explicitly defines such an extension.
- A sequence MUST represent an ordered list when order is semantically significant.
- A key with no value MUST NOT be used as an abbreviation for an empty string, mapping or sequence.
- Empty mappings MUST be written as `{}` when that is the required value.
- Relevant human-oriented key grouping MUST be preserved during formatting when it does not conflict with a required generated layout.

### Sequences

- Sequence order MUST be preserved when reading, writing and editing the representation.
- Each sequence item MUST have the type and structure required by the consumer.
- Heterogeneous sequences MUST be used only when the contract accepts them.
- An empty sequence MUST be represented as `[]` when the required value is an empty list.
- Missing items, null items and empty collections MUST NOT be substituted for each other without an explicit contract.
- Repeated sequence items MUST NOT be removed automatically unless the application defines uniqueness.
- A mapping embedded in a sequence MUST retain all fields under the correct item.
- Index-based changes to configuration lists MUST account for reordering, insertion and removal.

### Block and Flow Styles

- Block style MUST be the default for nontrivial hand-authored collections.
- Flow style MUST be limited to compact, readable collections or consumer-required forms.
- Flow collections MUST use the correct delimiters and separators.
- A conversion between block and flow style MUST preserve node kinds, tags, scalar contents and reference relationships.
- A collection MUST NOT be represented as a delimiter-separated string merely for visual compactness.
- Trailing separators, explicit mapping-key syntax and other less common legal forms MUST be used only when useful and compatible with the intended tools.

## Scalars

### Plain and Quoted Styles

- Plain scalars MUST be used only when their characters, resolution and context preserve the intended value.
- Strings that resemble booleans, nulls, numeric values or consumer-specific implicit types MUST be quoted when necessary to preserve string identity.
- The same rule MUST apply to mapping keys.
- Characters with syntactic meaning MUST be quoted or represented using an appropriate scalar style when they would otherwise alter parsing.
- A colon or hash MUST NOT automatically require quoting when the selected plain-scalar context permits it; the actual separation and surrounding characters determine syntax.
- Empty strings MUST use a quoted representation.
- New unconstrained quoted scalars MUST prefer single quotes for ordinary literal text and double quotes where escape sequences are needed.
- An apostrophe inside a single-quoted scalar MUST be represented according to YAML single-quote escaping.
- Backslashes inside single-quoted scalars MUST NOT be interpreted as escape sequences.
- Double-quoted escape sequences MUST conform to the YAML grammar.
- A formatter MUST NOT switch quoting styles by textual replacement without preserving decoded content.
- Escaping required for an embedded language MUST be distinguished from escaping required by YAML.

### Block Scalars

- Literal style (`|`) MUST be used when the required text contains meaningful line breaks that must be retained subject to YAML line normalization and chomping.
- Folded style (`>`) MUST be used only when its folding behavior represents the intended text.
- A folded block MUST NOT replace a literal block that contains line-sensitive code, structured content or other significant newlines.
- Chomping behavior MUST be selected according to the intended trailing line breaks.
- The strip modifier (`-`) removes the final line break and trailing empty lines; the ordinary clip behavior preserves a final line break when present; the keep modifier (`+`) retains trailing empty lines.
- Blank lines and more-indented content MUST be accounted for when using folded style.
- An explicit indentation indicator MUST be used when automatic indentation detection would misinterpret required leading content.
- Block scalar indentation MUST remain compatible with both the enclosing collection and the intended leading spaces in the value.
- Automated editing MUST preserve block scalar content, including relevant empty lines and whitespace.
- Multiline plain and quoted scalars MUST be avoided when readers could misinterpret their folding behavior; a suitable block style or explicit escapes MUST be used instead.
- Scalar equality MUST be checked on decoded values rather than visual similarities between styles.

### Null and Boolean Values

- New unconstrained documents MUST use lowercase `true`, `false` and `null` for the corresponding values.
- Strings with the same spelling MUST be quoted.
- An omitted key, an explicit null, a false value, zero, an empty string and an empty collection MUST remain distinct unless the application defines equivalence.
- A consumer MUST NOT test whether a required field is present solely by converting its value to a boolean.
- Alternative scalar spellings MUST NOT be used to encode states absent from the application contract.

### Numeric Values

- Decimal notation MUST be preferred for ordinary numeric configuration values.
- Non-decimal notation MUST be used only when its interpretation is established and it improves the actual configuration.
- Leading zeros MUST be preserved as string content for identifiers, fixed-width codes and similar values.
- Numeric-looking identifiers, version labels and values requiring exact textual preservation MUST be represented as strings.
- Numeric range, precision, signedness and units MUST follow the application contract.
- Non-finite values MUST NOT be used unless the consumer explicitly supports and needs them.
- Scientific notation MUST be used only when it preserves the intended type and precision in all relevant consumers.
- Exact decimal amounts and integers outside a consumer's reliably supported range MUST use a representation that preserves their required precision.
- A YAML scalar's valid numeric syntax MUST NOT be confused with a runtime's numeric capacity.

## Tags and Resolution

### Recommended Schemas

| Schema   | Purpose                                                                           |
| -------- | --------------------------------------------------------------------------------- |
| Failsafe | Basic strings, sequences and mappings.                                            |
| JSON     | YAML resolution rules aligned with JSON scalar types and spellings.               |
| Core     | Recommended general-purpose YAML 1.2 resolution with additional scalar spellings. |

- Core MUST be the fallback resolution schema for new general-purpose YAML when the consumer permits selecting a schema.
- The JSON resolution schema MUST NOT be confused with the JSON Schema application-validation vocabulary.
- A consumer requiring the Failsafe, JSON or another schema MUST use that schema rather than silently switching to Core.
- A parser that defaults to YAML 1.1 rules MUST NOT be described as a Core-schema parser without verified configuration or implementation.
- Document producers MUST account for the actual consumer's resolution of both keys and values.
- Explicit tags MUST NOT be added merely to compensate for an undocumented parser default.
- Where exact type resolution is important, the consumer MUST verify the resulting tag or value type.
- Portability MUST NOT be inferred from schema names alone; actual parser behavior MUST be checked.

### Version Differences

- YAML 1.1 and YAML 1.2 values MUST NOT be assumed to resolve identically.
- Cross-version documents MUST quote intended strings such as `yes`, `no`, `on` and `off` where a legacy loader might resolve them as booleans.
- A date-like value intended to be a string MUST be quoted when any supported consumer resolves it as a timestamp.
- Legacy octal, binary, sexagesimal and underscore-separated numeric spellings MUST NOT be used in new portable YAML 1.2 configuration.
- An intended octal integer MUST use a notation supported by the specified consumer; YAML 1.2 Core uses a `0o` prefix.
- A value with leading zeros MUST NOT be migrated between versions without checking its intended type and decoded value.
- Legacy tags and merge-key behavior MUST be treated as extensions when used with YAML 1.2.
- A conversion from YAML 1.1 MUST verify decoded data and application behavior rather than simply changing the version directive.

### Explicit and Custom Tags

- Explicit tags MUST match the node kind and type contract.
- Local tags and application-defined tag identifiers MUST be supported and documented by the consumer before use.
- Untrusted documents MUST NOT be allowed to trigger unrestricted tag constructors or object instantiation.
- Custom tag processing MUST use an explicit authorization policy with defined behavior for unknown tags.
- An unsupported tag MUST NOT be silently converted into another type when doing so changes semantics.
- A custom tag MUST NOT be relied on in documents exchanged with consumers that do not implement it.
- Tag syntax, semantic meaning and application validation MUST remain separate concerns.

## Anchors and Aliases

- Anchors and aliases MUST be used only when shared identity or reduced repetition is useful and supported by the consumer.
- An alias MUST refer to a preceding anchor in the same document.
- Undefined aliases MUST be rejected.
- Anchor names MUST be descriptive where they assist human readers.
- Reusing an anchor name within a document MUST be avoided in newly authored files, even where legal, to prevent ambiguous human interpretation.
- Anchors MUST NOT be treated as application fields or persistent identifiers unless the consumer explicitly defines a corresponding presentation-level contract.
- Aliased nodes MUST NOT automatically be assumed independent copies.
- Consumers that mutate loaded nodes MUST account for shared references.
- Cyclic representation graphs MUST be accepted only by consumers with explicit cycle-aware behavior.
- Conversion to a tree-based representation MUST reject or handle reference cycles explicitly.
- Aliases MUST NOT be used to bypass size, uniqueness or application-validation limits.

### Merge Keys

- The special interpretation of `<<` MUST NOT be assumed to be a YAML 1.2 Core feature.
- Merge processing MUST be used only where the actual consumer implements it.
- The effective merged mapping MUST have an unambiguous conflict and precedence policy.
- Producers MUST NOT use merges to hide the final value of security-sensitive configuration.
- When portable output is required, the producer MUST use explicit mappings or an independently defined configuration-composition step.
- A transformation that expands merges MUST verify the resulting mappings, types and precedence.
- Duplicate-key handling MUST NOT be confused with an application's explicit merge rules.

## Application Contracts

- YAML syntax and schema resolution MUST be validated before relying on application-level values.
- A consumer MUST define its permitted root kinds, required fields and relevant constraints.
- Required fields, optional fields, nullability and default values MUST have distinct semantics.
- Unknown keys MUST be handled according to the application contract; closed contracts MUST reject them.
- A permissive extension mechanism MUST NOT bypass validation of known fields.
- Enumerations, identifier constraints, numeric limits and collection limits MUST be enforced when required.
- Cross-field conditions and external invariants MUST be validated separately when the structural schema cannot express them.
- Configuration MUST NOT be silently repaired to hide invalid values.
- Application defaults MUST be applied in a defined phase and MUST NOT conceal a missing required field.
- Errors MUST identify the failed condition with a useful document or field location.
- Sensitive values MUST NOT be copied into diagnostics.
- New contracts MUST NOT require a separate validation framework when the existing consumer already provides sufficient validation.

### JSON Schema Validation

- JSON Schema MUST be used only when required or beneficial for the application's data contract.
- Its dialect MUST be declared when the schema is maintained as a separate document.
- YAML loading and duplicate-key validation MUST precede JSON Schema validation.
- The input to a JSON Schema validator MUST conform to the validator's supported data model.
- Custom tags, non-string keys, shared identity, cycles and non-finite numbers MUST NOT be presumed supported by a JSON Schema validator.
- Format keywords MUST be treated according to the selected dialect and validator's configuration; annotation alone MUST NOT be represented as enforcement.
- Remote references MUST NOT be retrieved automatically from untrusted input.
- Validating an example against its application schema MUST NOT be represented as proving YAML-parser conformance.

### Composition and Environment

- Variable substitution, includes, inheritance, templates and overlays MUST be defined by an explicit consumer or preprocessing contract.
- YAML strings MUST NOT be presumed to expand environment variables.
- Composition order, conflict handling and sequence behavior MUST be deterministic and documented when composition is used.
- Absent values and explicit nulls MUST be handled intentionally during overlays.
- Substitution MUST preserve the required type and MUST NOT permit untrusted values to alter YAML structure.
- Secrets MUST be supplied through the approved mechanism rather than embedded in authored examples or committed configuration.
- Resolved configurations MUST be validated after composition when the operation can change validity.
- A generic YAML standard MUST NOT introduce a custom include language or project-wide configuration layout.

## Safe Processing

### Untrusted Documents

- Untrusted documents MUST be treated as data even when their file extension or source appears legitimate.
- Parsing MUST use the least capable loader that satisfies the contract.
- Arbitrary object construction, execution, command invocation and uncontrolled file or network access MUST NOT be enabled by untrusted YAML.
- Custom tag handlers MUST NOT receive unrestricted capabilities.
- File imports and external references MUST stay within authorized locations and operations.
- A safe loader label alone MUST NOT be considered sufficient evidence of bounded resource use.
- Validation errors MUST NOT trigger a fallback to a more permissive or more capable loader.
- Consumer-specific directives or features that execute embedded code MUST have separate trust and authorization boundaries.

### Resource Limits

- Untrusted parsing MUST enforce justified limits on input size, nesting, document count and processing resources.
- Aliases, shared graph structures and recursive references MUST be accounted for during parsing, traversal, validation and serialization.
- Limits MUST cover expanded or repeatedly visited content, not only the original byte size, when expansion is possible.
- Graph traversal MUST be cycle-aware when cyclic graphs are supported.
- Invalid or excessive input MUST fail in a controlled manner.
- Resource limits MUST NOT be disabled merely to accept an unusually large document without evaluating the contract.
- Parser dependencies MUST follow the applicable dependency and security requirements.

### Sensitive Data

- Credentials, private keys, access tokens and other secrets MUST NOT be included in public YAML examples or reusable templates.
- Secret-bearing configuration MUST NOT be logged, included in diagnostic dumps or copied into published artifacts.
- A placeholder MUST NOT resemble a functioning credential or become an insecure production default.
- Input-derived paths, URLs and identifier values MUST be validated before application operations use them.
- Serialization and redaction MUST account for nested values and reference identity.
- Trust MUST NOT be inferred from comments, file names, anchors or tags.

## Serialization and Interchange

### YAML and JSON

- The YAML 1.2 language's JSON compatibility MUST NOT be interpreted as a guarantee that every YAML representation can be converted losslessly to JSON.
- YAML-to-JSON conversion MUST require a representable target tree with string mapping keys and compatible scalar values.
- Unsupported tags, non-finite numbers, cycles, precision loss and shared identities MUST be handled explicitly.
- Duplicate keys MUST be rejected before conversion.
- JSON-to-YAML conversion MUST preserve values and types supported by the selected YAML schema.
- Comments, scalar styles, anchors and directives MUST NOT be claimed preserved in ordinary JSON conversion.
- Consumers MUST NOT rely on mapping order preserved incidentally by a particular serializer.

### Round Trips

- The required preservation level MUST be established before choosing a parser and emitter.
- Data-level round trips MUST preserve required node kinds, types, values and graph relationships.
- Presentation-level round trips MUST additionally preserve required comments, layout, quote styles, directives and anchors.
- A parser that loads only native values MUST NOT be assumed to preserve comments or source structure.
- Editing tools MUST avoid rewriting unrelated document content when preservation is required.
- Formatting changes MUST NOT introduce type or semantic changes.
- A lossy conversion MUST be documented and authorized before it replaces an authoritative input.

### Generated Documents

- Generated YAML MUST be reproducible when deterministic generation is required.
- The authoritative input and generation procedure MUST be identifiable.
- Generators MUST use a YAML-aware emitter or otherwise verify generated syntax and values.
- Untrusted input MUST NOT be inserted by raw text concatenation into YAML syntax.
- Generated documents MUST NOT be edited manually when regeneration would discard changes.
- Generated output MUST conform to the actual consumer's schema and supported serialization features.
- Atomic replacement or equivalent failure-safe handling MUST be used when a partially written configuration could damage an existing application state.

## Testing and Maintenance

- Applicable testing requirements MUST govern the creation and execution of tests.
- Parsing fixtures MUST use the actual supported parser, resolution mode and relevant consumer configuration.
- Positive cases MUST verify decoded values and application types, not only absence of a syntax error.
- Negative cases MUST cover relevant syntax errors, duplicates, incompatible types and rejected application fields.
- Tests MUST cover ambiguous scalars, empty and missing values, multiline content and extensions when used by the project.
- Security-related tests MUST verify rejection or bounded handling of relevant untrusted input.
- Interchange or round-trip tests MUST verify the preservation guarantees the project actually makes.
- A parser upgrade MUST be checked against representative existing documents.
- A structural or semantic configuration change MUST update affected contracts and examples.
- Unavailable validation tools and checks not executed MUST be reported accurately.
- Verification MUST NOT be represented as full specification conformance unless the relevant conformance has actually been established.

## Resources

The resources are application-neutral examples and reusable starting points. Their fictional configuration keys do not define a universal schema. Invalid fragments are documented in Markdown rather than supplied as apparently valid YAML files.

| Resource | File                                                               |
| -------- | ------------------------------------------------------------------ |
| Example  | [anchors.exm.yaml][examples-anchors-exm-yaml]                      |
| Example  | [block-scalars.exm.yaml][examples-block-scalars-exm-yaml]          |
| Example  | [collections.exm.yaml][examples-collections-exm-yaml]              |
| Example  | [compatibility.exm.md][examples-compatibility-exm-md]              |
| Example  | [composition.exm.md][examples-composition-exm-md]                  |
| Example  | [configuration.exm.yaml][examples-configuration-exm-yaml]          |
| Example  | [directives.exm.yaml][examples-directives-exm-yaml]                |
| Example  | [invalid-patterns.exm.md][examples-invalid-patterns-exm-md]        |
| Example  | [json-compatible.exm.yaml][examples-json-compatible-exm-yaml]      |
| Example  | [quoting.exm.yaml][examples-quoting-exm-yaml]                      |
| Example  | [round-trip.exm.md][examples-round-trip-exm-md]                    |
| Example  | [scalar-types.exm.yaml][examples-scalar-types-exm-yaml]            |
| Example  | [security.exm.md][examples-security-exm-md]                        |
| Example  | [stream.exm.yaml][examples-stream-exm-yaml]                        |
| Example  | [validation.exm.md][examples-validation-exm-md]                    |
| Template | [configuration.tmp.yaml][templates-configuration-tmp-yaml]         |
| Template | [document.tmp.yaml][templates-document-tmp-yaml]                   |
| Template | [validation-contract.tmp.md][templates-validation-contract-tmp-md] |

## Procedures

### Author a Document

Prerequisites: the intended consumer, its supported YAML behavior and application contract are known.

1. Establish the data model and required fields.
2. Select the compatible YAML version, resolution schema and document count.
3. Choose straightforward collections and scalar styles that preserve the intended values.
4. Apply consumer conventions or the fallback presentation rules.
5. Check syntax, duplicate keys, resolved types and application constraints.
6. Record any required extensions, unverified conditions or compatibility exceptions.

Result: a document with identifiable semantics and an established consumer boundary.

### Change or Migrate a Document

Prerequisites: the existing file, current consumer behavior and intended target are available.

1. Identify authored versus generated content and the required preservation level.
2. Establish the existing decoded values and types.
3. Make the smallest authorized change or migration.
4. Compare affected values, tags, sequence order, references and required presentation.
5. Validate against the supported target consumer and update relevant examples.
6. Report semantic changes and checks not executed.

Result: an intentional change without concealed compatibility or representation changes.

### Process Untrusted YAML

Prerequisites: authorized input sources, accepted constructs and processing limits are established.

1. Select the restricted parser configuration and supported resolution behavior.
2. Apply input, nesting, alias and document limits appropriate to the actual processing pipeline.
3. Reject unsupported constructs and duplicate mappings before information is discarded.
4. Validate resolved data against the application contract.
5. Perform only authorized application operations with validated values.
6. Report failures without exposing confidential input.

Result: accepted data within explicit resource, type and trust boundaries.

## Validation Criteria

| Requirement                                                    | Verification condition                                                             |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| [Principles][principles]                                       | Data meaning, portability, simplicity and source ownership are established.        |
| [Scope and Compatibility][scope-and-compatibility]             | The supported consumer version, resolution and extensions are identified.          |
| [Files and Presentation][files-and-presentation]               | Encoding, layout, comments and scalar whitespace meet the applicable conventions.  |
| [Streams and Documents][streams-and-documents]                 | Document boundaries, document count and directives match the consumer.             |
| [Collections][collections]                                     | Mapping uniqueness, sequence order, node kinds and key types are preserved.        |
| [Scalars][scalars]                                             | Decoded values retain intended types, characters, precision and line breaks.       |
| [Tags and Resolution][tags-and-resolution]                     | Implicit and explicit types match the selected schema and actual implementation.   |
| [Anchors and Aliases][anchors-and-aliases]                     | References, identity, cycles and any merge behavior are supported and intentional. |
| [Application Contracts][application-contracts]                 | Resolved data satisfies the required structural and semantic constraints.          |
| [Safe Processing][safe-processing]                             | Trust, capabilities, resource limits and confidential data are protected.          |
| [Serialization and Interchange][serialization-and-interchange] | Required data and presentation survive conversion and generation.                  |
| [Testing and Maintenance][testing-and-maintenance]             | Relevant cases and actual validation status are identifiable.                      |

<!-- LINKS -->

[examples-anchors-exm-yaml]: ./examples/anchors.exm.yaml
[examples-block-scalars-exm-yaml]: ./examples/block-scalars.exm.yaml
[examples-collections-exm-yaml]: ./examples/collections.exm.yaml
[examples-compatibility-exm-md]: ./examples/compatibility.exm.md
[examples-composition-exm-md]: ./examples/composition.exm.md
[examples-configuration-exm-yaml]: ./examples/configuration.exm.yaml
[examples-directives-exm-yaml]: ./examples/directives.exm.yaml
[examples-invalid-patterns-exm-md]: ./examples/invalid-patterns.exm.md
[examples-json-compatible-exm-yaml]: ./examples/json-compatible.exm.yaml
[examples-quoting-exm-yaml]: ./examples/quoting.exm.yaml
[examples-round-trip-exm-md]: ./examples/round-trip.exm.md
[examples-scalar-types-exm-yaml]: ./examples/scalar-types.exm.yaml
[examples-security-exm-md]: ./examples/security.exm.md
[examples-stream-exm-yaml]: ./examples/stream.exm.yaml
[examples-validation-exm-md]: ./examples/validation.exm.md
[templates-configuration-tmp-yaml]: ./templates/configuration.tmp.yaml
[templates-document-tmp-yaml]: ./templates/document.tmp.yaml
[templates-validation-contract-tmp-md]: ./templates/validation-contract.tmp.md
[terminology]: #terminology
[principles]: #principles
[scope-and-compatibility]: #scope-and-compatibility
[authoritative-references]: #authoritative-references
[compatibility-contract]: #compatibility-contract
[files-and-presentation]: #files-and-presentation
[file-names-and-encoding]: #file-names-and-encoding
[indentation-and-layout]: #indentation-and-layout
[comments]: #comments
[streams-and-documents]: #streams-and-documents
[directives]: #directives
[collections]: #collections
[mappings]: #mappings
[sequences]: #sequences
[block-and-flow-styles]: #block-and-flow-styles
[scalars]: #scalars
[plain-and-quoted-styles]: #plain-and-quoted-styles
[block-scalars]: #block-scalars
[null-and-boolean-values]: #null-and-boolean-values
[numeric-values]: #numeric-values
[tags-and-resolution]: #tags-and-resolution
[recommended-schemas]: #recommended-schemas
[version-differences]: #version-differences
[explicit-and-custom-tags]: #explicit-and-custom-tags
[anchors-and-aliases]: #anchors-and-aliases
[merge-keys]: #merge-keys
[application-contracts]: #application-contracts
[json-schema-validation]: #json-schema-validation
[composition-and-environment]: #composition-and-environment
[safe-processing]: #safe-processing
[untrusted-documents]: #untrusted-documents
[resource-limits]: #resource-limits
[sensitive-data]: #sensitive-data
[serialization-and-interchange]: #serialization-and-interchange
[yaml-and-json]: #yaml-and-json
[round-trips]: #round-trips
[generated-documents]: #generated-documents
[testing-and-maintenance]: #testing-and-maintenance
[resources]: #resources
[procedures]: #procedures
[author-a-document]: #author-a-document
[change-or-migrate-a-document]: #change-or-migrate-a-document
[process-untrusted-yaml]: #process-untrusted-yaml
[validation-criteria]: #validation-criteria
[yaml-spec]: https://yaml.org/spec/1.2.2/
[yaml-changes]: https://yaml.org/spec/1.2.2/ext/changes/
[yaml-media]: https://www.rfc-editor.org/rfc/rfc9512.html
[json-schema]: https://json-schema.org/draft/2020-12
