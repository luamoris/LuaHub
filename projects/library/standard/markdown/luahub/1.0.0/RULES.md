---
version: "1.0.0"
language: en
---

# Markdown

## Contents

- [Terminology][terminology]
- [Compatibility][compatibility]
- [Resources][resources]
- [Document Structure][document-structure]
   - [Metadata][metadata]
   - [Title][title]
   - [Description][description]
   - [Table of Contents][table-of-contents]
- [File Format][file-format]
- [Spacing][spacing]
- [Markdown Elements][markdown-elements]
   - [Headings][headings]
   - [Paragraphs][paragraphs]
   - [Lists][lists]
   - [Tables][tables]
   - [Text Formatting][text-formatting]
   - [Code Blocks][code-blocks]
   - [Blockquotes and Notes][blockquotes]
   - [Images][images]
   - [Links][references]
   - [Horizontal Rules][horizontal-rules]
   - [Comments][comments]
   - [Escaping][escaping]
- [Document Stability][document-stability]
- [Limitations][limitations]
- [Procedures][procedures]
   - [Create a Document][create-document]
   - [Update a Document][update-document]
- [Validation Criteria][validation]

## Terminology

| Term                 | Definition                                                                            |
| -------------------- | ------------------------------------------------------------------------------------- |
| Markdown             | A markup language for structuring text documents.                                     |
| CommonMark           | A standardized specification of Markdown syntax.                                      |
| GFM                  | GitHub Flavored Markdown, an extension of CommonMark.                                 |
| YAML Front Matter    | A structured metadata block at the beginning of a document.                           |
| Block                | An independent document element.                                                      |
| Inline               | A formatting element within a line or text block.                                     |
| Fenced Code Block    | A code block enclosed by fence markers.                                               |
| Anchor               | A section identifier used for internal navigation.                                    |
| Reference-style Link | A link whose destination is defined separately from its usage.                        |
| Semantic Formatting  | Selection of markup elements according to the meaning of the represented information. |
| Renderer             | A software component that converts Markdown into a visual representation.             |

## Compatibility

- Documents MUST use syntax defined by the latest officially published versions of [CommonMark][commonmark] and [GFM][gfm].
- Metadata MUST use YAML Front Matter according to [Metadata][metadata] or the applicable specialized document contract.
- Additional extensions MUST be used only when supported by the target environment.

| Feature           | Application                                                        |
| ----------------- | ------------------------------------------------------------------ |
| CommonMark        | Core Markdown syntax.                                              |
| GFM               | Tables, task lists, strikethrough and other supported extensions.  |
| YAML Front Matter | Document metadata.                                                 |
| HTML              | Elements that cannot be represented using standard Markdown.       |
| Mermaid           | Diagrams when supported by the target environment.                 |
| LaTeX             | Mathematical expressions when supported by the target environment. |

- Documents MUST remain compatible with the established Markdown processing tools.
- External specifications MUST be consulted when necessary to resolve syntax uncertainties or verify current requirements.
- Complete external specifications MUST NOT be loaded solely because they are referenced by this standard.
- Non-standard extensions MUST NOT be used without an established need.
- Specialized document contracts MUST take precedence over the general document structure and metadata requirements when they define their own requirements.

## Resources

| Resource | File                                 |
| -------- | ------------------------------------ |
| Template | [document.tmp.md][document-template] |
| Example  | [document.exm.md][document-example]  |

## Document Structure

Project documentation MUST use the following sequence of elements.

| Element           | Required         | Position                     |
| ----------------- | ---------------- | ---------------------------- |
| YAML Front Matter | Yes              | Beginning of the document.   |
| Title             | Yes              | After metadata.              |
| Description       | Yes              | After the title.             |
| Table of Contents | Yes              | After the description.       |
| Main Content      | Yes              | After the table of contents. |
| Link Definitions  | When links exist | End of the document.         |

The organization of the main content depends on the purpose of the document.

Specialized documents, including library rules documents, MUST follow their corresponding contracts.

### Metadata

- Metadata MUST use YAML Front Matter.
- Metadata MUST appear at the beginning of the file.
- Metadata MUST be delimited by lines containing `---`.
- Metadata MUST contain the following fields in the specified order.

| Field    | Type    | Required | Description                               |
| -------- | ------- | -------- | ----------------------------------------- |
| created  | string  | Yes      | Document creation date.                   |
| updated  | string  | Yes      | Date of the latest document modification. |
| version  | integer | Yes      | Sequential document revision number.      |
| language | string  | Yes      | Document language.                        |

#### Value Formats

| Field    | Format                                      |
| -------- | ------------------------------------------- |
| created  | `YYYY-MM-DD`                                |
| updated  | `YYYY-MM-DD`                                |
| version  | Positive integer.                           |
| language | Language tag according to [BCP 47][bcp-47]. |

- Dates MUST be represented as strings enclosed in double quotes.
- The version MUST be represented as an integer without quotes.
- The language MUST correspond to the actual document language.
- Metadata MUST NOT contain information that is not defined by the applicable document contract.

#### Metadata Maintenance

- When a document is created, `version` MUST be initialized to `1`.
- When a document is created, `created` and `updated` MUST contain the creation date.
- When document content changes, `version` MUST be incremented by one.
- When document content changes, `updated` MUST contain the date on which the editing operation is completed.
- The version MUST be incremented once per completed editing operation, regardless of the number of intermediate saves.
- Multiple changes to the same document within one completed editing operation MUST be treated as one revision.
- The `created` field MUST NOT change during subsequent revisions.
- Reading a document MUST NOT modify its metadata.
- An operation that does not change document content MUST NOT increment the version or change the update date.
- Updating metadata as part of a revision MUST NOT be treated as an independent revision.

### Title

- A document MUST contain one H1 heading according to [Headings][headings].
- The title MUST unambiguously identify the document content.
- The title MUST be concise and specific.
- The title MUST NOT contain unjustified decorative elements.

### Description

- The description MUST briefly define the purpose of the document.
- The description MUST appear immediately after the title.
- The description MUST be formatted as a regular paragraph.
- The description MUST NOT have a separate heading.
- The description MUST NOT repeat the title or provide an extensive summary of the document content.

### Table of Contents

- Every document MUST contain a table of contents regardless of its size.
- The table of contents MUST use an H2 heading.
- The heading MUST correspond to the document language.
- The table of contents MUST reflect the actual hierarchy of the main sections.
- Entries MUST be formatted as a nested unordered list.
- Each entry MUST link to its corresponding section.
- Links MUST comply with [Links][references].
- The table of contents MUST be updated when the document structure changes.
- The table of contents MUST NOT link to nonexistent sections.
- The table of contents MUST NOT include a link to itself.

## File Format

| Parameter       | Requirement                             |
| --------------- | --------------------------------------- |
| Extension       | `.md`                                   |
| Encoding        | UTF-8 without BOM.                      |
| Line Endings    | LF.                                     |
| End of File     | One final newline.                      |
| Indentation     | Spaces according to Markdown syntax.    |
| Tabs            | Not used for document formatting.       |
| Line Length     | No artificial limit.                    |
| Trailing Spaces | Only when required by supported syntax. |

- Files MUST comply with the specified format.
- Documents MUST NOT contain BOM or mixed line endings.
- Sentences MUST NOT be manually split to satisfy a fixed line length.
- Code block contents MUST preserve necessary formatting according to [Code Blocks][code-blocks].

## Spacing

One blank line MUST separate independent document blocks.

| Element          | Spacing                                                   |
| ---------------- | --------------------------------------------------------- |
| Headings         | One blank line before and after.                          |
| Paragraphs       | One blank line between paragraphs.                        |
| Lists            | One blank line before and after the list.                 |
| Tables           | One blank line before and after the table.                |
| Code Blocks      | One blank line before and after the block.                |
| Blockquotes      | One blank line before and after the block.                |
| Horizontal Rules | One blank line before and after.                          |
| Images           | One blank line before and after a standalone image block. |

- Simple lists MUST NOT contain blank lines between items.
- Tables MUST NOT contain blank lines between rows.
- Complex lists MUST preserve the spacing required for correct interpretation of nested blocks.
- The beginning and end of the document MUST comply with [File Format][file-format].
- Documents MUST NOT contain multiple consecutive blank lines between independent blocks.
- Spacing requirements MUST NOT alter the contents of examples or code blocks.

## Markdown Elements

Markdown elements MUST be selected according to the meaning of the represented information.

| Element                             | Syntax           | Application                                   |
| ----------------------------------- | ---------------- | --------------------------------------------- |
| [Heading][headings]                 | `#`, `##`, `###` | Document hierarchy.                           |
| [Paragraph][paragraphs]             | Plain text       | Presentation of one main idea.                |
| [Bold][text-formatting]             | `**text**`       | Key terms and essential information.          |
| [Italic][text-formatting]           | `*text*`         | Additional semantic emphasis.                 |
| [Strikethrough][text-formatting]    | `~~text~~`       | Identification of withdrawn information.      |
| [Inline Code][text-formatting]      | `` `code` ``     | Technical values and identifiers.             |
| [Code Block][code-blocks]           | Triple backticks | Code, commands, examples and directory trees. |
| [Unordered List][lists]             | `-`              | Independent elements.                         |
| [Ordered List][lists]               | `1.`             | Sequential elements or actions.               |
| [Task List][lists]                  | `- [ ]`, `- [x]` | Completion tracking.                          |
| [Table][tables]                     | `\| Column \|`   | Structured and comparable information.        |
| [Blockquote][blockquotes]           | `>`              | Quotations and standalone notes.              |
| [Image][images]                     | `![Alt][id]`     | Visual information.                           |
| [Link][references]                  | `[Text][id]`     | Navigation and related resources.             |
| [Horizontal Rule][horizontal-rules] | `---`            | Separation of major independent parts.        |
| [Comment][comments]                 | `<!-- ... -->`   | Source document maintenance information.      |
| [Escaping][escaping]                | `\`              | Preservation of literal characters.           |

Formatting MUST NOT be determined solely by the desired visual appearance of the document.

### Headings

- A document MUST contain one H1 heading.
- Headings MUST use ATX syntax with `#` characters.
- Heading levels MUST reflect the actual information hierarchy.
- Heading levels MUST be used consecutively without skipping levels.
- Headings MUST follow [Spacing][spacing].
- Heading titles MUST be concise, specific and distinguishable.
- Headings MUST provide unambiguous internal navigation.
- Headings MUST NOT be used solely to change text size.
- Headings MUST NOT be replaced with bold text.
- Headings MUST NOT contain manual numbering unless the numbering has independent semantic significance.
- Headings MUST NOT contain decorative characters without a semantic purpose.

### Paragraphs

- Each paragraph MUST express one main idea.
- Related sentences MUST be grouped into one paragraph.
- Independent ideas MUST be separated into distinct paragraphs.
- Paragraphs MUST generally contain two or three sentences.
- Independent elements MUST be formatted according to [Lists][lists].
- Structured recurring data MUST be formatted according to [Tables][tables].
- Paragraphs MUST NOT be artificially divided when doing so disrupts the integrity of an idea.
- Paragraphs MUST NOT represent sequences that are more clearly expressed as lists.

### Lists

| Type           | Application                                                     |
| -------------- | --------------------------------------------------------------- |
| Unordered List | Independent elements whose order does not affect their meaning. |
| Ordered List   | Actions or elements whose sequence is significant.              |
| Task List      | Elements with tracked completion states.                        |
| Nested List    | Elements with an actual hierarchical relationship.              |

#### Unordered Lists

- Independent elements MUST be formatted as unordered lists.
- Unordered lists MUST use the `-` marker.
- One space MUST follow the marker.
- Items within the same list MUST use a consistent grammatical form.
- Markers MUST NOT be followed by additional decorative characters.
- The `*` and `+` markers MUST NOT be used instead of `-`.

#### Ordered Lists

- Sequential actions MUST be formatted as ordered lists.
- Ordered lists MUST start with `1.` unless the context requires a different starting number.
- Item numbers MUST increase consecutively.
- One space MUST follow each marker.
- Numbering MUST correspond to the actual sequence of elements.
- Ordered lists MUST NOT be used for independent elements without a meaningful order.

#### Task Lists

- Task lists MUST use GFM syntax.
- Incomplete items MUST use the `- [ ]` marker.
- Completed items MUST use the `- [x]` marker.
- Item states MUST correspond to actual completion status.
- Incomplete or unverified actions MUST NOT be marked as completed.

#### Nested Lists

- Nesting MUST reflect the actual hierarchy of elements.
- Indentation MUST ensure correct interpretation according to CommonMark.
- Indentation MUST account for the width of the parent item marker.
- Nested paragraphs, tables and code blocks MUST remain associated with their corresponding list items.
- Nesting MUST NOT be used solely for visual indentation.
- Unjustified nesting levels MUST NOT be introduced.

### Tables

Tables MUST be used for information with recurring structures or comparable characteristics.

| Information Type | Table Application                                                |
| ---------------- | ---------------------------------------------------------------- |
| Parameters       | Description of values and characteristics.                       |
| Properties       | Representation of fields and their purposes.                     |
| Comparisons      | Comparison of objects using common criteria.                     |
| Terminology      | Association of terms with definitions.                           |
| Contracts        | Description of fields, types and constraints.                    |
| Statuses         | Representation of element states.                                |
| Characteristics  | Structured descriptions of objects.                              |
| Requirements     | Association of requirements with their categories or principles. |

#### Table Format

- Tables MUST use GFM syntax.
- Each column MUST have a heading.
- Column headings MUST reflect their purpose.
- Each row MUST contain the same number of cells.
- All cells MUST contain values or unambiguous representations of missing values.
- Rows MUST start and end with a pipe character.
- One space MUST separate cell content from its surrounding pipe characters.
- Each column in the header delimiter row MUST contain at least three hyphens.
- Pipe characters within cell values MUST be escaped according to [Escaping][escaping].
- Cell contents MUST be concise and correspond to the purpose of their columns.
- Tables MUST NOT contain blank lines.
- Tables MUST NOT be used solely for visual element positioning.

#### Missing Values

| Value         | Meaning                                 |
| ------------- | --------------------------------------- |
| `—`           | The value is absent or not applicable.  |
| `Not Defined` | The value has not yet been established. |
| `Unknown`     | The value exists but is unknown.        |

- Representations MUST correspond to the actual information state.
- Textual representations MUST correspond to the document language.
- If the meaning of `—` is ambiguous, the document MUST define its meaning or use an explicit textual representation.
- Unknown values MUST NOT be replaced with fabricated data.

#### Table Limitations

- Extensive explanations MUST be placed in independent paragraphs or sections.
- Sequential actions MUST be formatted according to [Lists][lists].
- Standalone code examples MUST be formatted according to [Code Blocks][code-blocks].
- Complex nested structures MUST be described using separate tables or other suitable Markdown elements.
- Tables MUST NOT contain unjustifiably extensive text blocks.

### Text Formatting

| Format        | Syntax       | Application                          |
| ------------- | ------------ | ------------------------------------ |
| Bold          | `**text**`   | Essential information and key terms. |
| Italic        | `*text*`     | Additional semantic emphasis.        |
| Strikethrough | `~~text~~`   | Withdrawn information.               |
| Inline Code   | `` `code` `` | Technical notation.                  |

#### Bold

- Bold formatting MUST identify key terms and essential information.
- Bold formatting MUST use double asterisks.
- Bold formatting MUST NOT be applied to entire paragraphs without semantic necessity.
- Bold formatting MUST NOT replace headings.

#### Italic

- Italic formatting MUST provide additional semantic emphasis.
- Italic formatting MUST use single asterisks.
- Italic formatting MUST NOT be used solely as a decorative element.

#### Strikethrough

- Strikethrough MUST identify information whose withdrawal is relevant to the document.
- Strikethrough MUST NOT replace the removal of outdated information that does not need to be retained.

#### Inline Code

Inline Code MUST be used for the following technical notation:

- file and directory names;
- filesystem paths;
- commands;
- arguments and parameters;
- identifiers;
- function and method names;
- class and type names;
- object properties;
- variables and constants;
- configuration values;
- technical literals.

- Inline Code MUST preserve the exact spelling of technical values.
- Inline Code MUST be used for short fragments that form part of a sentence or table cell.
- Standalone multiline fragments MUST be formatted according to [Code Blocks][code-blocks].
- Inline Code MUST NOT be used solely to visually emphasize ordinary text.

### Code Blocks

Standalone code examples, commands, technical structures and directory trees MUST be formatted as fenced code blocks.

#### Language Identifiers

| Content        | Identifier   |
| -------------- | ------------ |
| Plain Text     | `text`       |
| Directory Tree | `text`       |
| Markdown       | `markdown`   |
| JSON           | `json`       |
| YAML           | `yaml`       |
| HTML           | `html`       |
| CSS            | `css`        |
| JavaScript     | `js`         |
| TypeScript     | `ts`         |
| JavaScript JSX | `jsx`        |
| TypeScript JSX | `tsx`        |
| C++            | `cpp`        |
| Rust           | `rust`       |
| Python         | `python`     |
| SQL            | `sql`        |
| Bash           | `bash`       |
| PowerShell     | `powershell` |
| Diff           | `diff`       |
| Mermaid        | `mermaid`    |

#### Requirements

- Code blocks MUST use backticks as fence markers.
- Fences MUST contain at least three backticks.
- Each code block MUST include the corresponding language or format identifier.
- Non-interpreted text examples MUST use the `text` identifier.
- Code block contents MUST comply with the represented syntax.
- Nested fences MUST contain fewer backticks than their enclosing fences.
- Code blocks MUST follow [Spacing][spacing].
- Formatting MUST NOT alter syntax, indentation or values within an example to satisfy the surrounding Markdown requirements.
- Code blocks MUST NOT be used to represent ordinary text paragraphs.
- Examples MUST NOT contain arbitrary metadata attributes unrelated to the demonstrated content.

### Blockquotes and Notes

Blockquotes MUST be used for quotations and standalone explanations requiring semantic emphasis.

| Type      | Application                                          |
| --------- | ---------------------------------------------------- |
| Quote     | Quotation from an external source.                   |
| Note      | Additional information.                              |
| Important | Essential information required for understanding.    |
| Warning   | Information about risks or undesirable consequences. |

- Blockquotes MUST use the standard `>` marker.
- Quotations from external sources MUST include a source reference when the source is known.
- Notes MUST use an emphasized type label when the type is necessary for understanding.
- Note type labels MUST correspond to the document language.
- Notes MUST be concise and specific.
- Blockquotes and notes MUST follow [Spacing][spacing].
- Blockquotes MUST NOT be used solely for visual formatting of ordinary text.
- Specialized note extensions MUST comply with [Compatibility][compatibility].

### Images

- Images MUST communicate necessary visual information.
- Images MUST use reference-style links according to [Links][references].
- Informative images MUST contain meaningful alternative text.
- Alternative text MUST describe the purpose or essential content of the image.
- Local images MUST use relative paths.
- Images MUST correspond to the content of their sections.
- Images MUST NOT be used solely as decorative document content.
- Images MUST NOT replace necessary textual descriptions when the information must remain accessible without the visual resource.

### Links

All links to sections, documents, images and external resources MUST use reference-style links.

#### Link Format

| Element         | Format                        |
| --------------- | ----------------------------- |
| Text Link       | `[Text][reference-id]`        |
| Image           | `![Alt][reference-id]`        |
| Link Definition | `[reference-id]: destination` |

- Links MUST use the full reference-style format.
- Link text MUST reflect the purpose of the destination resource.
- Link identifiers MUST use lowercase Latin letters, digits and hyphens.
- Link identifiers MUST be concise and unambiguous.
- Link identifiers MUST be unique within the document.
- Link identifiers MUST remain stable according to [Document Stability][document-stability].
- Documents MUST NOT use inline links.
- Documents MUST NOT use collapsed or shortcut reference-style links.
- Raw URLs MUST NOT replace formatted links in the main content, except when a URL represents a technical value or forms part of an example.

#### Link Definitions

- All link definitions MUST appear at the end of the document.
- The definition block MUST begin after the `<!-- LINKS -->` comment.
- Each definition MUST occupy a separate line.
- Definitions MUST be grouped by meaning when the document contains independent resource groups.
- Independent definition groups MUST be separated by one blank line.
- Each reused destination MUST have a single link definition.
- Unused link definitions MUST be removed.
- Documents MUST NOT contain link definitions within the main content.
- Documents MUST NOT contain a separate visible heading for link definitions.

#### Link Destinations

| Type              | Destination Format             |
| ----------------- | ------------------------------ |
| Internal Section  | Anchor of an existing heading. |
| Local Document    | Relative path.                 |
| Local Image       | Relative path.                 |
| External Resource | Absolute URL.                  |

- Internal links MUST identify existing sections.
- Anchors MUST comply with the anchor generation algorithm of the target environment.
- Local paths MUST resolve relative to the document location.
- Local paths MUST use `/` separators.
- External links MUST contain valid absolute URLs.
- Links MUST be updated when destination resources are moved or renamed.
- Links MUST NOT identify nonexistent local resources.
- Links MUST NOT contain absolute local filesystem paths when the document is intended for portable use.

### Horizontal Rules

- Horizontal rules MUST use the `---` syntax.
- Horizontal rules MUST be used only to separate major independent parts of a document.
- Horizontal rules MUST follow [Spacing][spacing].
- Horizontal rules MUST NOT be placed after every heading or subsection.
- Horizontal rules MUST NOT replace heading hierarchy.

### Comments

- Maintenance comments MUST use HTML comment syntax.
- Comments MUST contain only information necessary when working with the source document.
- Comments MUST NOT contain information required to understand the rendered document.
- Comments MUST NOT be used to conceal essential requirements.
- Comments MUST NOT contain secrets or confidential information.
- Outdated maintenance comments MUST be removed.

### Escaping

- Special characters MUST be escaped when their literal representation would otherwise interfere with Markdown syntax.
- Escaping MUST use standard CommonMark and GFM mechanisms.
- Pipe characters within table cells MUST be escaped using a backslash.
- Technical values MUST retain their original spelling.
- Escaping MUST NOT change the meaning of the represented information.
- Characters MUST NOT be escaped without syntactic necessity.

## Document Stability

| Principle              | Requirement                                                              |
| ---------------------- | ------------------------------------------------------------------------ |
| Minimal Changes        | Changes MUST be limited to the scope of the current task.                |
| Stable Headings        | Headings MUST be preserved unless modification is required.              |
| Stable References      | Link identifiers MUST be preserved unless modification is required.      |
| Navigation Integrity   | Structural changes MUST update the table of contents and affected links. |
| Metadata Preservation  | Metadata MUST be maintained according to [Metadata][metadata].           |
| Formatting Consistency | Changes MUST preserve the established document style.                    |
| Content Integrity      | Content unaffected by the task MUST be preserved.                        |

- Document editing MUST preserve the correctness of existing content.
- Moving sections MUST account for associated links and heading hierarchy.
- Renaming resources MUST include updates to affected links.
- Changes MUST NOT cause unjustified reformatting of unaffected sections.
- Documents MUST NOT be rewritten entirely when the task requires a localized change.
- Documents MUST NOT contain outdated navigation, links or metadata.

## Limitations

### Semantic Formatting

- Elements MUST be used according to their purposes defined in [Markdown Elements][markdown-elements].
- Formatting MUST ensure readability of both the source document and its rendered representation.
- Decorative elements MUST NOT interfere with understanding the content.
- Emojis MUST be used only when they have a semantic purpose.
- Emojis MUST NOT unjustifiably replace standard Markdown elements.
- Formatting MUST NOT cause information loss or alter the meaning of the content.

### HTML and Extensions

- HTML MUST be used only when an established need exists and the target environment supports it.
- Additional extensions MUST comply with [Compatibility][compatibility].
- HTML MUST NOT be used for tasks that can be fully addressed using standard Markdown.
- HTML MUST NOT be used solely for decorative document modifications.
- Documents MUST NOT contain active executable JavaScript outside inert code examples.
- Embedded elements MUST NOT be used without established support and necessary security restrictions.

### Security

- Documents MUST NOT contain secrets, active tokens, passwords or sensitive information not intended for disclosure.
- Examples MUST use safe illustrative values.
- Documents MUST NOT contain active links or constructs intended to cause unauthorized code execution.
- Document content MUST NOT violate applicable project security requirements.

## Procedures

### Create a Document

Prerequisite: the document purpose, language and applicable document contract are defined.

1. Create the file using the [Document Template][document-template] or the applicable specialized contract.
2. Initialize metadata according to [Metadata][metadata] or the applicable specialized contract.
3. Establish the structure according to [Document Structure][document-structure].
4. Organize the main content.
5. Select appropriate elements according to [Markdown Elements][markdown-elements].
6. Create the navigation according to [Table of Contents][table-of-contents] and link definitions according to [Links][references].
7. Check [File Format][file-format] and [Spacing][spacing].
8. Verify compliance with [Validation Criteria][validation].

Result: a structured Markdown document with initialized metadata, valid navigation and content that complies with its applicable contract.

### Update a Document

Prerequisite: the existing document and the requirements for its modification are defined.

1. Identify affected sections.
2. Apply the required changes according to [Document Stability][document-stability].
3. Check and update affected headings, the table of contents and links.
4. Update metadata according to [Metadata][metadata] or the applicable specialized contract if document content has changed.
5. Check the formatting of modified elements.
6. Verify that unaffected content has been preserved.
7. Verify compliance with [Validation Criteria][validation].

Result: an updated document with consistent content, valid navigation and metadata corresponding to the completed revision.

## Validation Criteria

| Criterion         | Condition                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------- |
| Compatibility     | Syntax and extensions comply with [Compatibility][compatibility].                                  |
| Structure         | The document complies with [Document Structure][document-structure] or its specialized contract.   |
| Metadata          | Metadata complies with [Metadata][metadata] or the applicable specialized contract.                |
| Title             | The title complies with [Title][title].                                                            |
| Description       | The description complies with [Description][description] when required by the applicable contract. |
| Table of Contents | Navigation complies with [Table of Contents][table-of-contents].                                   |
| File Format       | The file complies with [File Format][file-format].                                                 |
| Spacing           | Blank lines and block separation comply with [Spacing][spacing].                                   |
| Headings          | Heading hierarchy complies with [Headings][headings].                                              |
| Paragraphs        | Paragraphs comply with [Paragraphs][paragraphs].                                                   |
| Lists             | Lists comply with [Lists][lists].                                                                  |
| Tables            | Tables comply with [Tables][tables].                                                               |
| Text Formatting   | Inline formatting complies with [Text Formatting][text-formatting].                                |
| Code Blocks       | Code blocks comply with [Code Blocks][code-blocks].                                                |
| Blockquotes       | Quotations and notes comply with [Blockquotes and Notes][blockquotes].                             |
| Images            | Images comply with [Images][images].                                                               |
| References        | Links and definitions comply with [Links][references].                                             |
| Horizontal Rules  | Horizontal rules comply with [Horizontal Rules][horizontal-rules].                                 |
| Comments          | Comments comply with [Comments][comments].                                                         |
| Escaping          | Escaping complies with [Escaping][escaping].                                                       |
| Stability         | Changes comply with [Document Stability][document-stability].                                      |
| Limitations       | All applicable [Limitations][limitations] are satisfied.                                           |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Unexecuted checks MUST NOT be reported as successful.

<!-- LINKS -->

[terminology]: #terminology
[compatibility]: #compatibility
[resources]: #resources
[document-structure]: #document-structure
[metadata]: #metadata
[title]: #title
[description]: #description
[table-of-contents]: #table-of-contents
[file-format]: #file-format
[spacing]: #spacing
[markdown-elements]: #markdown-elements
[headings]: #headings
[paragraphs]: #paragraphs
[lists]: #lists
[tables]: #tables
[text-formatting]: #text-formatting
[code-blocks]: #code-blocks
[blockquotes]: #blockquotes-and-notes
[images]: #images
[references]: #links
[horizontal-rules]: #horizontal-rules
[comments]: #comments
[escaping]: #escaping
[document-stability]: #document-stability
[limitations]: #limitations
[procedures]: #procedures
[create-document]: #create-a-document
[update-document]: #update-a-document
[validation]: #validation-criteria

[document-template]: ./templates/document.tmp.md
[document-example]: ./examples/document.exm.md

[commonmark]: https://spec.commonmark.org/
[gfm]: https://github.github.com/gfm/
[bcp-47]: https://www.rfc-editor.org/rfc/rfc5646
