---
version: "1.0.0"
language: en
---

# XML

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [Document Organization][document-organization]
   - [File Responsibility][file-responsibility]
   - [Document Structure][document-structure]
   - [File Header][file-header]
- [Formatting][formatting]
   - [Source Format][source-format]
   - [Spacious XML][spacious-xml]
   - [Attributes][attributes]
   - [Comments and Processing Instructions][comments-and-processing-instructions]
- [Naming][naming]
- [Namespaces][namespaces]
- [Data Contracts][data-contracts]
   - [Elements and Attributes][elements-and-attributes]
   - [Values and Types][values-and-types]
   - [Escaping and Character Data][escaping-and-character-data]
   - [Whitespace and Mixed Content][whitespace-and-mixed-content]
- [Schemas and Validation][schemas-and-validation]
   - [Contract Selection][contract-selection]
   - [Schema Design][schema-design]
   - [Validation Boundaries][validation-boundaries]
- [Processing and Serialization][processing-and-serialization]
   - [Parsing][parsing]
   - [Queries and Transformations][queries-and-transformations]
   - [Serialization and Integrity][serialization-and-integrity]
- [Security][security]
- [Evolution and Documentation][evolution-and-documentation]
- [Testing and Verification][testing-and-verification]
- [Procedures][procedures]
   - [Create a Document][create-a-document]
   - [Modify a Document or Contract][modify-a-document-or-contract]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                   | Definition                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------------- |
| XML                    | A markup language representing structured documents and data.                                                 |
| Document Element       | The single outermost element of a complete XML document.                                                      |
| Element                | A named markup construct containing attributes and content.                                                   |
| Attribute              | A named value associated with an element.                                                                     |
| Namespace              | A naming domain identified by a namespace name.                                                               |
| Expanded Name          | A name identified by its namespace name and local name, or by its local name alone when no namespace applies. |
| Mixed Content          | Content containing both character data and child elements.                                                    |
| Well-formedness        | Compliance with the applicable XML syntax and structural constraints.                                         |
| Validation             | Verification against an established document contract.                                                        |
| XSD                    | XML Schema Definition, a language for defining XML document contracts.                                        |
| DTD                    | Document Type Definition, a mechanism for declaring XML structures and entities.                              |
| Entity                 | A named or otherwise identified unit of XML storage or replacement content.                                   |
| CDATA Section          | A section containing character data without ordinary markup interpretation.                                   |
| Processing Instruction | An instruction addressed to a processing application.                                                         |
| Spacious XML           | Source organization separating independent semantic areas without changing document meaning.                  |
| Canonicalization       | Transformation into a canonical representation according to a specified algorithm.                            |

## Principles

| Principle              | Requirement                                                                                             |
| ---------------------- | ------------------------------------------------------------------------------------------------------- |
| Correctness            | Documents MUST comply with XML syntax and their established contracts.                                  |
| Explicit Contracts     | Names, values, cardinality and significant ordering MUST have defined meanings.                         |
| Single Responsibility  | Each document MUST have one cohesive responsibility.                                                    |
| Single Source of Truth | Shared definitions and authoritative values MUST have one authoritative source.                         |
| Semantic Integrity     | Formatting and transformations MUST preserve significant content and relationships.                     |
| Namespace Integrity    | Names MUST comply with [Namespaces][namespaces].                                                        |
| Predictability         | Equivalent documents MUST use consistent authored organization where their contracts permit it.         |
| Spacious XML           | Formatting MUST comply with [Spacious XML][spacious-xml].                                               |
| Native First           | Standard XML capabilities and established libraries MUST take precedence over unjustified alternatives. |
| Security               | Processing MUST comply with [Security][security].                                                       |
| Compatibility          | Implementation MUST account for actual consumer and tool capabilities.                                  |
| Maintainability        | Documents MUST support localized and predictable changes.                                               |
| Minimalism             | Unnecessary nesting, metadata, attributes and processing mechanisms MUST NOT be introduced.             |

## Compatibility

- New authored XML documents MUST use XML 1.0 unless an established contract requires another version.
- XML 1.1 MUST be used only when its required capabilities and all relevant processing environments support it.
- Document contracts MUST identify applicable namespaces, schema versions and consumer restrictions when these affect interoperability.
- Technology-specific names, structures, directives and serialization requirements MUST take precedence over general authored conventions where necessary.
- XML syntax MUST NOT be treated as interchangeable with HTML syntax, JSX or a particular XML-based technology.
- XML Schema, XPath, XSLT and other related technologies MUST use versions supported by their actual processing environments.
- Existing external formats MUST NOT be migrated, renamed or reformatted solely for formal compliance without authorization.

| Standard             | Reference                                       |
| -------------------- | ----------------------------------------------- |
| XML 1.0              | [XML 1.0 Specification][xml-reference]          |
| Namespaces           | [Namespaces in XML 1.0][namespace-reference]    |
| XML Schema           | [XML Schema 1.0 Structures][xsd-reference]      |
| XML Schema Datatypes | [XML Schema 1.0 Datatypes][datatypes-reference] |
| XPath                | [XPath 3.1][xpath-reference]                    |
| XSLT                 | [XSLT 3.0][xslt-reference]                      |
| Canonicalization     | [Canonical XML 1.1][canonical-reference]        |
| XML Security         | [OWASP XML Security][security-reference]        |
| External Entities    | [OWASP XXE Prevention][xxe-reference]           |

## Resources

| Resource | File                                     |
| -------- | ---------------------------------------- |
| Template | [document.tmp.xml][document-template]    |
| Example  | [document.exm.xml][document-example]     |
| Example  | [namespaces.exm.xml][namespaces-example] |
| Example  | [mixed-content.exm.xml][mixed-example]   |
| Example  | [catalog.exm.xsd][schema-example]        |
| Example  | [catalog.exm.xml][catalog-example]       |
| Example  | [escaping.exm.xml][escaping-example]     |

Templates MUST be completed according to actual document contracts. Illustrative names, namespaces, values and locations MUST be adapted before use. The XSD example illustrates XML validation rather than a LuaHub metadata contract.

## Document Organization

### File Responsibility

| Extension       | Responsibility             |
| --------------- | -------------------------- |
| `.xml`          | General XML documents.     |
| `.xsd`          | XML Schema definitions.    |
| `.dtd`          | Document type definitions. |
| `.xsl`, `.xslt` | XSLT stylesheets.          |

- Files MUST use names and extensions corresponding to their actual formats and consumer requirements.
- XML-based formats using specialized extensions MUST retain their prescribed names and extensions.
- Independent document types MUST have defined contracts and locations within the established project structure.
- Documents MUST NOT be split into separate files solely to reduce line counts.
- External references MUST use the resolution rules of their corresponding formats.
- Generated files MUST remain distinguishable from authored sources.

### Document Structure

| Order | Area                                                      |
| ----: | --------------------------------------------------------- |
|     1 | XML declaration.                                          |
|     2 | File header when applicable.                              |
|     3 | Necessary prolog declarations or processing instructions. |
|     4 | Document element.                                         |
|     5 | Required trailing document-level nodes when prescribed.   |

- Complete authored XML documents MUST contain exactly one document element.
- Authored standalone documents MUST begin with an XML declaration unless the applicable specialized format or consumer contract explicitly permits or requires its omission.
- The default declaration MUST be `<?xml version="1.0" encoding="UTF-8"?>`.
- When present, the XML declaration MUST precede comments, whitespace and other markup, excluding a permitted encoding signature.
- The encoding declaration MUST correspond to the actual byte encoding.
- The `standalone` declaration MUST be included only when its meaning is required and correct.
- Document type declarations MUST precede the document element and comply with [Security][security].
- Processing instructions MUST reside where their processing contracts require them.
- Character data outside the document element MUST NOT be introduced except for XML-permitted whitespace.
- XML fragments MUST NOT be treated as complete documents unless they satisfy the complete document contract.
- Format-specific prolog ordering and restrictions MUST take precedence over general section placement.

### File Header

Independent authored project configuration, manifest, schema and resource documents MUST contain a concise header when their format permits comments and the header provides useful maintenance information.

| Element     | Contents                                     |
| ----------- | -------------------------------------------- |
| Role        | Primary document responsibility.             |
| Name        | Document or primary entity name.             |
| Description | Concise explanation of the document purpose. |

The header MUST use an XML comment with the following visual frame.

```text
:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
```

- The role and name MUST occupy one line and the description MUST occupy a separate line.
- Header language MUST correspond to the established project comment language.
- Headers MUST remain synchronized with actual document responsibilities.
- Mandatory license notices and processing instructions MUST retain their required positions.
- Exchange messages, generated documents, signed documents and externally prescribed formats MUST NOT receive additional comments when comments violate their contracts or integrity.
- Headers MUST NOT contain change history, credentials or redundant copies of the document contents.

## Formatting

### Source Format

| Parameter            | Requirement                                                  |
| -------------------- | ------------------------------------------------------------ |
| Encoding             | UTF-8 without BOM by default.                                |
| Line Endings         | LF.                                                          |
| Final Newline        | One terminating newline.                                     |
| Indentation          | Three spaces per nesting level.                              |
| Tabs                 | Not used for indentation.                                    |
| Attribute Quotes     | Double quotes.                                               |
| Attribute Assignment | No spaces around `=`.                                        |
| Empty Elements       | `<Element/>` when the contract permits empty-element syntax. |
| Trailing Whitespace  | No insignificant trailing whitespace.                        |

- Formatting requirements MUST apply to authored documents where their content model permits them.
- External encoding, line-ending and serialization requirements MUST be preserved when mandatory.
- Each closing tag MUST correspond to its opening tag and indentation level.
- Empty elements MUST use self-closing syntax unless explicit paired tags are required by the consumer or lexical contract.
- Element names and attribute names MUST preserve case.
- Character data and attribute values MUST preserve required whitespace and escaping.
- Automated formatters MUST NOT modify mixed content, `xml:space="preserve"` regions or other whitespace-sensitive areas without establishing semantic equivalence.
- Generated, third-party and signed resources MUST NOT be reformatted solely to satisfy authored formatting requirements.

### Spacious XML

| Area                                                        | Blank Lines |
| ----------------------------------------------------------- | ----------: |
| Between XML declaration and file header                     |           1 |
| Between file header and document element                    |           2 |
| At the inner boundaries of a complex element-only container |           1 |
| Between independent semantic blocks                         |           1 |
| Between related homogeneous elements                        |           0 |
| Inside a simple text element                                |           0 |
| Inside an attribute list                                    |           0 |

- A complex element-only container MUST be formatted with independent child groups on separate lines when added whitespace is permitted by its contract.
- Simple text elements MUST remain compact when readable.
- Related homogeneous entries MUST remain visually grouped.
- Empty elements MUST NOT contain decorative blank lines.
- When several spacing requirements apply at one boundary, the largest applicable interval MUST be used without accumulation.
- Added whitespace MUST NOT change parsed data, schema validity, text rendering or consumer behavior.
- Mixed content MUST retain meaningful spaces and line breaks rather than mechanically applying element-only indentation.
- Containers MUST NOT be introduced solely for visual source organization.

### Attributes

| Attribute Count | Format                     |
| --------------: | -------------------------- |
|     0 through 5 | Single line when readable. |
|       6 or more | One attribute per line.    |

| Order | Group                                        |
| ----: | -------------------------------------------- |
|     1 | Default and prefixed namespace declarations. |
|     2 | Schema and document directives.              |
|     3 | Identifiers and references.                  |
|     4 | Type, version and classification.            |
|     5 | Primary values and configuration.            |
|     6 | Other semantic attributes.                   |

- Attribute counts MUST include namespace declarations.
- Multiline attributes MUST be indented one level beyond the opening element.
- A multiline opening tag MUST place its closing `>` or `/>` on a separate line at the opening tag indentation.
- Long attribute values MUST NOT be split when doing so changes their normalized or lexical values.
- Attribute grouping MUST be adapted to specialized formats when they define a more appropriate order.
- Duplicate expanded attribute names MUST NOT occur on the same element.
- Attribute order MUST NOT be used as a general XML data contract; lexical order MUST be preserved when required by an external serialization contract.

### Comments and Processing Instructions

- Comments MUST explain non-obvious constraints, independent sections or maintenance requirements.
- Comments MUST use `<!-- ... -->` and comply with XML comment grammar, including the prohibition on `--` within comment content and a trailing hyphen immediately before the closing delimiter.
- Comment placement MUST preserve the document contract and any significant text boundaries.
- Processing instructions MUST use defined target names and permitted instruction content.
- Processing instructions MUST NOT be interpreted as executable operations without an established processing contract.
- Comments MUST NOT be used as authoritative configuration values or to retain obsolete implementations without justification.

## Naming

| Entity           | Default Format                 | Example                |
| ---------------- | ------------------------------ | ---------------------- |
| Element          | PascalCase                     | `DocumentSettings`     |
| Attribute        | camelCase                      | `isEnabled`            |
| Namespace Prefix | lowercase                      | `doc`                  |
| Identifier Value | Contract-specific              | `document-01`          |
| General XML File | Established project convention | `DocumentSettings.xml` |

- Newly defined application vocabularies MUST use English names with consistent semantic naming.
- External vocabulary names, namespace prefixes with lexical significance and framework-prescribed names MUST retain their required forms.
- Names MUST comply with XML and namespace naming restrictions.
- Equivalent concepts MUST use consistent names within the same vocabulary.
- Names reserved by XML MUST NOT be repurposed for unrelated custom meanings.
- Renaming contract-defined names MUST account for all consumers, schemas and queries.

## Namespaces

- Namespace-aware processing MUST be used when documents use namespaces.
- Namespace identity MUST be determined by the namespace name rather than the chosen prefix.
- Namespace names MUST use stable absolute identifiers for newly defined namespaces.
- Namespace identifiers MUST NOT be treated as instructions to retrieve remote documents.
- Required namespace declarations MUST reside at the narrowest appropriate scope, using the document element for document-wide declarations.
- Prefixes MUST have consistent meanings within their applicable scopes.
- Default namespaces MUST be understood to apply to unprefixed element names, not ordinary unprefixed attribute names.
- Namespaced attributes MUST use explicit prefixes except where an applicable predefined binding establishes their qualified name.
- The reserved `xml` and `xmlns` bindings MUST comply with the applicable namespace specification.
- Prefix changes MUST account for QName-valued content, XPath expressions, schema references and external contracts.
- Unused declarations MUST NOT be retained without a compatibility or lexical preservation requirement.
- Matching elements by local name alone MUST NOT replace namespace-aware matching when namespace identity is significant.

## Data Contracts

### Elements and Attributes

- Element and attribute selection MUST follow the established vocabulary contract.
- New vocabularies MUST use elements for nested, repeated or structurally complex data and attributes for appropriate scalar metadata or properties.
- Each data field MUST have a defined meaning, type, cardinality and required or optional status.
- Child element order MUST follow the content model or established semantic ordering.
- Repeated values MUST have a defined representation and ordering contract.
- Independent records requiring identity MUST have defined identifier and reference semantics.
- A field MUST NOT have competing attribute and child-element representations without a defined compatibility contract.
- Empty elements, absent elements and elements containing empty text MUST NOT be treated as distinct states unless the contract and processing model define that distinction.

### Values and Types

- Scalar lexical representations MUST correspond to their actual schema or consumer types.
- Newly defined boolean values MUST use `true` and `false` unless the applicable contract specifies another representation.
- Numeric values MUST use locale-independent lexical forms according to their types, with no display-only grouping separators unless required by the contract.
- Date and time values MUST use explicitly defined formats and timezone semantics; XSD date and time types MUST follow their own lexical rules.
- Units, ranges, precision and special numeric states MUST be defined when significant.
- Missing values, empty strings, defaults and explicit null states MUST have distinguishable contracts when their meanings differ.
- `xsi:nil` MUST be used only where supported by the applicable schema and consumer contract; the declared element MUST permit nil values.
- Schema defaults MUST NOT be assumed to have been applied by a non-validating parser.
- Text content and attribute values MUST NOT be interpreted as typed values without appropriate parsing and validation.

### Escaping and Character Data

| Context                  | Requirement                                                                            |
| ------------------------ | -------------------------------------------------------------------------------------- |
| Character data           | Escape literal `&` and `<`; prevent the literal sequence `]]>` outside CDATA sections. |
| Double-quoted attributes | Escape literal `&`, `<` and the delimiting double quote.                               |
| CDATA                    | Terminate or split sections correctly before any embedded `]]>` sequence.              |
| Character references     | Use references only for characters permitted by the selected XML version.              |

- XML serializers or context-aware escaping mechanisms MUST generate values safely.
- Predefined XML entities MUST be used where appropriate; HTML-only named entities MUST NOT be assumed to exist.
- Literal characters MUST comply with the permitted character repertoire of the selected XML version.
- CDATA MUST be used only when it improves representation or satisfies a contract.
- CDATA MUST NOT be treated as an encoding, sanitization or security mechanism.
- Escaping MUST occur exactly as required by the insertion context; already serialized markup MUST NOT be escaped again as ordinary text unless that is the intended data representation.
- Arbitrary strings MUST NOT be concatenated into markup without context-aware escaping.

### Whitespace and Mixed Content

- Each text-bearing field MUST have defined whitespace semantics when normalization affects its meaning.
- Parsing MUST account for XML line-ending normalization and attribute-value normalization.
- `xml:space` MUST be interpreted according to its inherited preservation intent and the application contract.
- `xml:space="default"` MUST NOT be interpreted as permission to discard arbitrary text whitespace.
- Mixed content MUST preserve text order and meaningful spacing around inline elements.
- Whitespace-sensitive values MUST NOT be trimmed or normalized without a defined contract.
- If exact original bytes are required, the original serialized representation MUST be retained instead of assuming parsed XML preserves them.

## Schemas and Validation

### Contract Selection

- Structured application data MUST have an established validation contract.
- Existing schema definitions MUST be reused when they are authoritative for the format.
- XSD MUST be used when an established XML structural and datatype contract requires schema validation.
- XSD 1.0 MUST be the baseline for new XSD contracts unless required XSD 1.1 capabilities and processor support are established.
- Alternative schema languages or application validation MUST be used when they satisfy actual contract requirements more appropriately.
- Simple documents MUST NOT receive a separate schema solely for formal compliance when existing contracts and appropriate verification are sufficient.

### Schema Design

- Schemas MUST define required elements, attributes, datatypes, cardinality and content ordering.
- `minOccurs`, `maxOccurs` and attribute `use` MUST correspond to actual required and optional states.
- Namespace qualification, target namespaces and imported types MUST match the document vocabulary.
- `xs:sequence`, `xs:choice` and `xs:all` MUST be selected according to actual content semantics and supported schema version.
- Restrictions, enumerations, patterns and numeric bounds MUST represent actual domain constraints.
- Identity constraints MUST be used when their supported scope and semantics satisfy identifier or reference requirements.
- Reusable types MUST be defined once when they represent the same contract.
- Extension points and wildcard content MUST have defined acceptance and validation semantics.
- Schema includes and imports MUST resolve to trusted, version-compatible resources.
- Unrestricted wildcards, excessive inheritance and unnecessary generic schemas MUST NOT replace known contracts.

### Validation Boundaries

- Well-formedness MUST be established before treating XML as usable structured data.
- Schema validation MUST use the authoritative schema when the format requires it.
- Application validation MUST enforce domain rules that are not established by structural validation.
- Schema locations supplied by input MUST be treated as untrusted hints rather than authoritative schema selection.
- Validation results MUST distinguish syntax, schema and application failures where they have different handling requirements.
- XML validation MUST use controlled resource resolution according to [Security][security].
- Successful parsing MUST NOT be presented as proof of schema validity.
- Successful schema validation MUST NOT be presented as proof of authorization, safety or complete semantic correctness.

## Processing and Serialization

### Parsing

- Established XML parsers MUST be used for structured XML processing.
- Tree-based or streaming processing MUST be selected according to document size, operation requirements and memory constraints.
- Parser configuration MUST explicitly establish the required namespace, validation and security behavior.
- Parser errors MUST prevent dependent operations when document integrity is required.
- Text, attributes, elements, comments and processing instructions MUST be distinguished when their node types are significant.
- Document paths and referenced resources MUST be resolved according to their applicable base URI and access restrictions.
- Regular expressions MUST NOT replace a conforming parser for general XML processing.
- Recovery-mode parsing MUST NOT silently convert malformed input into trusted valid data.

### Queries and Transformations

- XPath expressions MUST use the namespace context appropriate to the selected XPath version and API.
- Queries MUST account for result cardinality, missing values and expected node types.
- Dynamic query values MUST use supported variable binding or another safe mechanism rather than unsafe expression concatenation.
- XSLT stylesheets MUST have defined input, output and resource-access contracts.
- Transformations MUST preserve required identifiers, namespaces, data values and ordering unless modification is part of their defined purpose.
- Transformation output MUST be validated when its target contract requires validation.
- Untrusted stylesheets MUST NOT execute with unrestricted filesystem, network or extension-function access.

### Serialization and Integrity

- Serialization MUST preserve the required namespace bindings, character data, attributes and child order.
- Output encoding, declaration and byte representation MUST agree.
- Serializers MUST use deterministic organization where reproducibility is required and supported.
- Round-trip processing MUST preserve the significant data defined by the contract.
- Canonicalization MUST use the exact algorithm and parameters required by the integrity or signature contract.
- Pretty-printing MUST NOT be treated as canonicalization.
- Signed XML MUST NOT be modified unless the authorized signature workflow permits and handles the change.
- Signature verification MUST bind trusted identity and the exact verified nodes to subsequent application processing.
- Hashes of original bytes MUST NOT be replaced with hashes of reserialized documents without an explicit integrity contract.

## Security

- External XML, schemas, stylesheets and referenced resources MUST be treated as untrusted until their required trust conditions are established.
- DTD processing MUST be disabled for untrusted XML unless a specific trusted-input processing contract requires it and provides equivalent protections.
- External entity resolution, external DTD retrieval and uncontrolled external resource access MUST be disabled by default.
- XInclude, schema resolution, stylesheet imports, document retrieval and extension functions MUST be disabled or restricted to explicitly permitted resources according to their actual usage.
- Parser and transformation settings MUST be verified for the selected implementation; one security flag MUST NOT be assumed to protect all processing stages.
- Required external resources MUST use controlled resolution with explicit allowed origins or paths and necessary containment checks.
- Input size, nesting depth, element counts, entity expansion, text length and processing resources MUST have appropriate limits according to the threat model and parser capabilities.
- XML-based archives and compressed input MUST have appropriate decompression limits before dependent processing.
- Validation and parsing errors MUST have controlled handling and MUST NOT disclose secrets or unrestricted internal paths to unauthorized consumers.
- XML documents MUST NOT contain credentials in publicly accessible or distributed resources.
- External identifiers and values MUST NOT be used to construct unrestricted filesystem paths, network destinations or executable operations.
- XML signatures MUST NOT be trusted solely because a signature element exists.
- Schema validation MUST NOT replace authorization checks or resource restrictions.

## Evolution and Documentation

- Document contracts MUST identify their authoritative definitions and applicable versions when compatibility management is required.
- Changes to names, namespaces, types, cardinality, defaults and ordering MUST account for existing consumers and stored documents.
- Unknown elements and attributes MUST be accepted or rejected according to a defined compatibility policy.
- Contract migrations MUST have defined source and target representations and failure behavior.
- Persistent document changes MUST preserve original data when migration or writing fails.
- Localized content MUST maintain defined language identifiers and relationships to its authoritative source where applicable.
- Human-readable descriptions MUST explain significant domain semantics not expressed by markup or schema constraints.
- Unaffected content, external resources and published contracts MUST NOT be modified without established authorization.
- Schema versions MUST NOT be advanced solely because unrelated project versions change.

## Testing and Verification

- Necessary verification resources MUST cover well-formedness, schema constraints, domain constraints and consumer compatibility according to the document contract.
- Processing verification MUST account for escaping, Unicode, namespace identity, significant whitespace and round-trip behavior when relevant.
- Security verification MUST cover applicable external resolution restrictions and bounded processing behavior.
- Migration and transformation verification MUST account for loss of data, invalid input and failure recovery where applicable.
- Test fixtures MUST remain separate from real confidential or user data.
- Tests, builds, linters and analysis tools MUST NOT be executed without explicit authorization.
- Unexecuted checks MUST NOT be reported as successful.

## Procedures

### Create a Document

Prerequisite: the document purpose, consumer contract, target environment and implementation authorization are defined.

1. Identify the authoritative vocabulary, schema and applicable format restrictions.
2. Select the document organization, namespace bindings and data representation according to [Document Organization][document-organization], [Namespaces][namespaces] and [Data Contracts][data-contracts].
3. Create the document using [Formatting][formatting] without changing significant data semantics.
4. Establish appropriate processing and validation requirements according to [Schemas and Validation][schemas-and-validation] and [Security][security].
5. Prepare necessary verification resources and verify [Validation Criteria][validation-criteria] within established permissions.

Result: a document with defined structure, semantics and compatible processing requirements.

### Modify a Document or Contract

Prerequisite: the existing document or contract, affected consumers, requested changes and modification authorization are defined.

1. Identify the authoritative definitions, current data and relevant consumers.
2. Assess compatibility, whitespace, namespace and integrity requirements according to [Evolution and Documentation][evolution-and-documentation].
3. Apply only the required changes while preserving unaffected content.
4. Update affected schemas, examples, documentation and verification resources.
5. Verify the changed contract and applicable [Validation Criteria][validation-criteria] within established permissions.

Result: an updated document or contract preserving required compatibility, data integrity and consumer behavior.

## Validation Criteria

| Criterion     | Condition                                                                                                    |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| Principles    | Applicable [Principles][principles] are satisfied.                                                           |
| Compatibility | Document and processors comply with [Compatibility][compatibility].                                          |
| Organization  | File and document structure comply with [Document Organization][document-organization].                      |
| Formatting    | Authored markup complies with [Formatting][formatting] without changing significant content.                 |
| Naming        | Names comply with [Naming][naming].                                                                          |
| Namespaces    | Expanded names and bindings comply with [Namespaces][namespaces].                                            |
| Data          | Values, structure and whitespace comply with [Data Contracts][data-contracts].                               |
| Validation    | Required contracts and validation boundaries comply with [Schemas and Validation][schemas-and-validation].   |
| Processing    | Parsing, queries and serialization comply with [Processing and Serialization][processing-and-serialization]. |
| Security      | Resource access and processing restrictions comply with [Security][security].                                |
| Evolution     | Changes comply with [Evolution and Documentation][evolution-and-documentation].                              |
| Verification  | Verification resources comply with [Testing and Verification][testing-and-verification].                     |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Verification execution MUST comply with established permissions.
- Unexecuted checks MUST NOT be reported as successful.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[document-organization]: #document-organization
[file-responsibility]: #file-responsibility
[document-structure]: #document-structure
[file-header]: #file-header
[formatting]: #formatting
[source-format]: #source-format
[spacious-xml]: #spacious-xml
[attributes]: #attributes
[comments-and-processing-instructions]: #comments-and-processing-instructions
[naming]: #naming
[namespaces]: #namespaces
[data-contracts]: #data-contracts
[elements-and-attributes]: #elements-and-attributes
[values-and-types]: #values-and-types
[escaping-and-character-data]: #escaping-and-character-data
[whitespace-and-mixed-content]: #whitespace-and-mixed-content
[schemas-and-validation]: #schemas-and-validation
[contract-selection]: #contract-selection
[schema-design]: #schema-design
[validation-boundaries]: #validation-boundaries
[processing-and-serialization]: #processing-and-serialization
[parsing]: #parsing
[queries-and-transformations]: #queries-and-transformations
[serialization-and-integrity]: #serialization-and-integrity
[security]: #security
[evolution-and-documentation]: #evolution-and-documentation
[testing-and-verification]: #testing-and-verification
[procedures]: #procedures
[create-a-document]: #create-a-document
[modify-a-document-or-contract]: #modify-a-document-or-contract
[validation-criteria]: #validation-criteria
[document-template]: ./templates/document.tmp.xml
[document-example]: ./examples/document.exm.xml
[namespaces-example]: ./examples/namespaces.exm.xml
[mixed-example]: ./examples/mixed-content.exm.xml
[schema-example]: ./examples/catalog.exm.xsd
[catalog-example]: ./examples/catalog.exm.xml
[escaping-example]: ./examples/escaping.exm.xml
[xml-reference]: https://www.w3.org/TR/xml/
[namespace-reference]: https://www.w3.org/TR/xml-names/
[xsd-reference]: https://www.w3.org/TR/xmlschema-1/
[datatypes-reference]: https://www.w3.org/TR/xmlschema-2/
[xpath-reference]: https://www.w3.org/TR/xpath-31/
[xslt-reference]: https://www.w3.org/TR/xslt-30/
[canonical-reference]: https://www.w3.org/TR/xml-c14n11/
[security-reference]: https://cheatsheetseries.owasp.org/cheatsheets/XML_Security_Cheat_Sheet.html
[xxe-reference]: https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html
