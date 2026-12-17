---
version: "1.0.0"
language: en
---

# HTML

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [Document Organization][document-organization]
   - [Document Structure][document-structure]
   - [File Header][file-header]
- [HTML Formatting][formatting]
   - [Tags and Syntax][syntax]
   - [Spacious Markup][spacious-markup]
   - [Attribute Organization][attributes]
- [Semantic HTML][semantic-html]
- [BEM][bem]
- [Identifiers and States][identifiers-and-states]
- [Accessibility][accessibility]
- [Forms][forms]
- [Images and Multimedia][media]
- [Metadata and SEO][seo]
   - [Page Metadata][metadata]
   - [Canonical URLs and Duplicates][canonical]
   - [Indexing][indexing]
   - [Language Versions][language-versions]
   - [Social Previews][social-previews]
   - [Structured Data][structured-data]
- [Comments][comments]
- [Separation of Concerns][separation]
- [Performance][performance]
- [Security][security]
- [Procedures][procedures]
   - [Create HTML][create-html]
   - [Modify HTML][modify-html]
- [Validation Criteria][validation]

## Terminology

| Term                    | Definition                                                                            |
| ----------------------- | ------------------------------------------------------------------------------------- |
| HTML                    | A markup language defining document structure and semantics.                          |
| Document                | A standalone HTML document.                                                           |
| Fragment                | Markup intended for use within a document.                                            |
| Element                 | A structural unit of an HTML document.                                                |
| Attribute               | An element parameter defining its properties, state or purpose.                       |
| Void Element            | An HTML element that permits neither contents nor an end tag.                         |
| Semantic HTML           | Markup using elements according to their semantic purpose.                            |
| Spacious Markup         | Markup with visual separation between independent semantic areas.                     |
| DOM                     | The object representation of a document's structure.                                  |
| BEM                     | A methodology for organizing and naming independent blocks, elements and modifiers.   |
| Accessible Name         | The name of an element as exposed through accessibility mechanisms.                   |
| ARIA                    | Mechanisms for providing additional semantics and states to assistive technologies.   |
| SEO                     | Optimization of page content and structure for search engines.                        |
| Canonical URL           | The preferred page URL among URLs with identical or substantially equivalent content. |
| Structured Data         | Machine-readable information about page content.                                      |
| Social Preview          | The representation of a page when its link is shared on an external platform.         |
| Progressive Enhancement | Providing basic functionality and adding supported enhancements.                      |

## Principles

| Principle               | Requirement                                                                                                                       |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Semantic HTML           | Elements MUST be used according to [Semantic HTML][semantic-html].                                                                |
| Native First            | Native HTML capabilities MUST take precedence over custom simulations of their behavior.                                          |
| Accessibility           | Markup MUST comply with [Accessibility][accessibility].                                                                           |
| Validity                | Markup MUST comply with the applicable HTML specification.                                                                        |
| Explicitness            | Element structure and purpose MUST be unambiguous.                                                                                |
| Spacious Markup         | Formatting MUST comply with [Spacious Markup][spacious-markup].                                                                   |
| Structural Integrity    | Element nesting and semantic relationships MUST be correct.                                                                       |
| Separation of Concerns  | Markup MUST comply with [Separation of Concerns][separation].                                                                     |
| Component Independence  | Independent blocks MUST retain their own semantic responsibilities.                                                               |
| Consistency             | Naming, attributes and markup organization MUST be consistent.                                                                    |
| Progressive Enhancement | Basic functionality MUST remain available without optional enhancements where supported by the architecture and resource purpose. |
| Discoverability         | Public indexable pages MUST comply with [Metadata and SEO][seo].                                                                  |
| Performance             | Markup MUST comply with [Performance][performance].                                                                               |
| Compatibility           | Markup MUST support the intended execution environments.                                                                          |
| Maintainability         | Markup MUST support localized and predictable changes.                                                                            |

HTML MUST comply with applicable Code, KISS, Security and Translation requirements. HTML-specific formatting, file headers and section separation defined in this standard take precedence over general Code conventions for those areas.

## Compatibility

- This standard MUST apply only to HTML documents, HTML templates and HTML fragments.
- JSX, TSX and similar non-HTML source formats MUST NOT be governed by this standard, even when they produce HTML.
- HTML templates and fragments stored outside `.html` or `.htm` files MUST be selected explicitly in the project rule bindings; only their HTML markup is governed by this standard.
- Markup MUST comply with the current official HTML Living Standard and account for supported browsers and project environments.
- Element nesting and permitted content models MUST conform to the HTML specification.
- SVG, MathML and other embedded formats MUST retain their own syntax requirements.
- Obsolete or unsupported features MUST NOT be used in new implementations without an established need.
- Markup MUST NOT rely on browsers automatically repairing invalid structures.

| Standard             | Reference                              |
| -------------------- | -------------------------------------- |
| HTML Living Standard | [WHATWG][whatwg]                       |
| WCAG 2.2             | [W3C][wcag]                            |
| BEM                  | [BEM Naming][bem-naming]               |
| SEO                  | [Google Search Central][google-search] |
| Structured Data      | [Schema.org][schema-org]               |
| Open Graph           | [Open Graph Protocol][open-graph]      |
| Twitter Cards        | [Cards Documentation][twitter-cards]   |

## Resources

| Resource | File                                   |
| -------- | -------------------------------------- |
| Template | [document.tmp.html][document-template] |
| Example  | [document.exm.html][document-example]  |

- Template placeholders MUST be replaced with actual values before use. The optional file header MUST be removed when its inclusion is not required by [File Header][file-header].
- Optional metadata and resource declarations MUST be included only when applicable and removed when unused.
- The example demonstrates a public page; its URLs, assets, stylesheet contract and search endpoint are illustrative and MUST NOT be copied as production values. Companion resources are not part of this markup example.

## Document Organization

### Document Structure

| Element           | Purpose                             |
| ----------------- | ----------------------------------- |
| `<!DOCTYPE html>` | HTML document type declaration.     |
| `html`            | Document root.                      |
| `head`            | Metadata and resource declarations. |
| `body`            | Document content.                   |

- Complete HTML documents MUST explicitly declare all listed elements, with `DOCTYPE` at the beginning.
- The root element MUST declare a valid `lang` attribute.
- The `head` element MUST contain the applicable metadata specified in [Page Metadata][metadata].
- Body content MUST be organized according to page purpose and [Semantic HTML][semantic-html], without a fixed sequence of semantic blocks.
- HTML fragments MUST contain only markup required for their purpose and MUST NOT duplicate complete document structure unless required by their usage.

### File Header

- Standalone HTML source files MUST contain a file header when their purpose or contents require explanation or the project requires one.
- File headers MUST follow applicable Code requirements using HTML comment syntax, with a role, name and concise purpose description.
- A document header MUST appear after `DOCTYPE`; a standalone fragment header MUST precede its markup.
- File headers MUST NOT interfere with encoding declaration requirements in [Page Metadata][metadata].
- `PUBLIC` and `PRIVATE` sections MUST be included only when corresponding program entities exist.
- File headers MUST NOT list obvious markup elements or duplicate detailed documentation.

The header frame MUST use the following visual pattern:

```text
:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
```

## HTML Formatting

### Tags and Syntax

| Area               | Requirement                                           |
| ------------------ | ----------------------------------------------------- |
| File Format        | According to Code.                                    |
| Indentation        | Three spaces per nesting level.                       |
| Tag Names          | Lowercase HTML tag names.                             |
| Attribute Names    | Lowercase HTML attribute names.                       |
| Attribute Quotes   | Double quotes.                                        |
| Closing Tags       | Explicit end tags for HTML elements that permit them. |
| Void Elements      | No end tag or trailing `/`.                           |
| Boolean Attributes | No assigned value.                                    |

- Markup MUST follow the table conventions, with indentation matching the nesting level except for the document root indentation defined below.
- Opening and closing `html`, `head` and `body` tags MUST begin at column one without leading indentation.
- Direct contents of `head` and `body` MUST use three-space indentation; each further nesting level MUST add three spaces. The `html` wrapper MUST NOT add an indentation level to `head` or `body`.
- False boolean states MUST be represented by the absence of the corresponding attribute.
- Special characters MUST be escaped according to their HTML context.
- Tags MUST NOT be combined or omitted solely to shorten markup.
- Duplicate attributes MUST NOT be used.
- Formatting MUST preserve embedded format syntax and meaningful whitespace.

### Spacious Markup

Blank lines MUST provide visual separation between independent semantic areas.

| Area                                                                     | Number of Blank Lines |
| ------------------------------------------------------------------------ | --------------------: |
| After the file header and before markup                                  |                     2 |
| At the beginning and end of non-empty `html`, `head` and `body` contents |                     1 |
| At the beginning and end of a complex multi-line container               |                     1 |
| Inside a container with one simple child                                 |                     0 |
| Between independent semantic areas                                       |                     1 |
| Between related text elements                                            |                     0 |
| Between homogeneous collection items                                     |                     0 |
| Between related metadata declarations                                    |                     0 |
| Between a comment and its associated element                             |                     0 |
| Inside an empty element                                                  |                     0 |

- Spacing MUST apply at every nesting level.
- Simple elements with short text content MUST remain on one line unless attribute formatting requires otherwise.
- Containers with multiple children or nested semantic areas MUST use internal blank lines; containers with one simple child MUST remain compact.
- Spacing for `html`, `head` and `body` MUST take precedence over the single-child exception when their contents are non-empty.
- Related elements MUST remain together without artificial separation.
- Overlapping spacing requirements MUST use the largest applicable interval without accumulation, except where an explicit exception applies.
- Formatting MUST preserve significant whitespace and text nodes, including contents of `pre`, `textarea` and whitespace-sensitive inline contexts.

### Attribute Organization

Attributes MUST follow the relative group order below.

| Order | Group          | Examples                                            |
| ----: | -------------- | --------------------------------------------------- |
|     1 | Identity       | `id`                                                |
|     2 | Classification | `class`                                             |
|     3 | Element Type   | `type`, `role`                                      |
|     4 | Name and Value | `name`, `value`                                     |
|     5 | Resources      | `href`, `src`, `srcset`                             |
|     6 | Configuration  | `method`, `action`, `target`, `rel`, `autocomplete` |
|     7 | Dimensions     | `width`, `height`, `rows`, `cols`                   |
|     8 | State          | `disabled`, `checked`, `required`, `hidden`         |
|     9 | Accessibility  | `alt`, `aria-*`, `tabindex`                         |
|    10 | Custom Data    | `data-*`                                            |
|    11 | Dynamic Styles | `style`                                             |

- Unlisted attributes MUST be grouped according to their actual purpose.
- Attribute order MUST remain consistent for equivalent elements and MUST NOT be based solely on alphabetical sorting.

| Declaration | Attribute Count | Format                                  |
| ----------- | --------------: | --------------------------------------- |
| Short       |             0–5 | All attributes on the opening tag line. |
| Long        |       6 or more | One attribute per line.                 |

- The declaration format MUST depend on attribute count, not line length. Boolean attributes MUST count as one attribute each.
- In a long declaration, each attribute MUST use one additional indentation level and the closing angle bracket MUST occupy its own line at the element indentation level.
- Blank lines MUST NOT separate attributes within one declaration.
- Attribute formatting MUST NOT modify attribute values or significant whitespace.

## Semantic HTML

| Element      | Purpose                                                      |
| ------------ | ------------------------------------------------------------ |
| `header`     | Introductory area of a page or section.                      |
| `nav`        | Significant navigation area.                                 |
| `main`       | Primary page content.                                        |
| `section`    | Thematically related content.                                |
| `article`    | Self-contained unit of content.                              |
| `aside`      | Supplementary content.                                       |
| `footer`     | Closing area of a page or section.                           |
| `div`        | Generic container without additional semantics.              |
| `span`       | Generic inline container without additional semantics.       |
| `button`     | Performing an action.                                        |
| `a`          | Navigating to a resource or document location.               |
| `form`       | Organizing data input and submission.                        |
| `dialog`     | Dialog window.                                               |
| `details`    | Expandable content.                                          |
| `summary`    | Label of expandable content.                                 |
| `figure`     | Self-contained illustrative content.                         |
| `figcaption` | Caption of illustrative content.                             |
| `time`       | Date or time.                                                |
| `address`    | Contact information for the relevant person or organization. |

- Elements MUST be selected according to their semantic purpose and behavior, not appearance.
- A page MUST have one primary `h1` when its purpose requires a heading, and heading levels MUST form a logical hierarchy.
- Heading levels MUST NOT be selected according to visual text size.
- A document MUST contain no more than one `main` element without the `hidden` attribute.
- Thematic sections MUST have a meaningful purpose; `div` and `span` MUST be used for generic grouping when additional semantics are unnecessary.
- Paragraphs MUST use `p`; lists MUST use appropriate list elements; tabular data MUST use `table` with necessary headings and cell associations.
- Navigation links MUST use `a` with a valid `href`; actions MUST use buttons when supported by native semantics.
- Tables MUST NOT be used for ordinary layout, and `br` MUST NOT be used to create visual spacing.
- Unnecessary containers and semantically unjustified nesting MUST NOT be introduced.

## BEM

Project-owned CSS classes MUST follow Block Element Modifier naming.

| Type             | Format                     | Example                   |
| ---------------- | -------------------------- | ------------------------- |
| Block            | `block-name`               | `info-card`               |
| Element          | `block__element`           | `info-card__title`        |
| Block Modifier   | `block--modifier`          | `info-card--featured`     |
| Element Modifier | `block__element--modifier` | `info-card__title--muted` |
| Value Modifier   | `block--property-value`    | `info-card--size-large`   |

- Class names MUST use English, lowercase letters and hyphens between words, and reflect semantic responsibilities.
- A block MUST represent an independent interface entity; an element MUST belong to a defined block; a modifier MUST represent a variant, property or state of its corresponding entity.
- Modifiers MUST be used alongside their base classes, with the base class preceding its modifiers.
- Elements MUST retain their block association regardless of DOM nesting depth. Independent nested blocks MUST retain their own names.
- Multiple BEM entities on one node MUST have distinct responsibilities; a mixed block and element MUST retain their respective responsibilities.
- Every used class, including dynamically generated classes, MUST have a corresponding CSS definition or be provided by an established external styling contract.
- Nested element chains such as `block__element__child` MUST NOT be created.
- Arbitrary names or names based solely on current color or position MUST NOT replace meaningful names.
- Third-party and integration classes MUST NOT be renamed without necessity. Additional prefixes MUST NOT be introduced without project requirements.

## Identifiers and States

| Attribute               | Responsibility                                 |
| ----------------------- | ---------------------------------------------- |
| `class`                 | BEM association, styling and visual variants.  |
| `id`                    | Element identification and relationships.      |
| `data-*`                | Custom data and behavior bindings.             |
| `aria-*`                | Additional accessibility semantics and states. |
| Native State Attributes | Native functional element states.              |

- IDs MUST be unique within the corresponding document tree. Project-owned IDs MUST use meaningful `kebab-case` names unless another format is required by a contract.
- ID references MUST resolve to their intended elements. IDs MUST NOT serve as the primary styling mechanism.
- Custom data attributes MUST reflect their actual purpose.
- Native state attributes MUST take precedence over custom simulations. Visual variants MUST use corresponding BEM modifiers.
- ARIA attributes MUST reflect actual element semantics and state.
- A state MUST NOT be duplicated across independent sources without an established need.

## Accessibility

User-facing web interfaces MUST use WCAG 2.2 Level AA as their baseline accessibility target.

| Area                | Requirement                                                                      |
| ------------------- | -------------------------------------------------------------------------------- |
| Accessible Name     | Interactive elements MUST have accessible names.                                 |
| Keyboard Navigation | Intended actions MUST be keyboard accessible.                                    |
| Focus Order         | Focus order MUST follow the logical interface structure.                         |
| Visible Focus       | Focus MUST remain visually distinguishable.                                      |
| Native Semantics    | Interactive elements MUST follow Native First in [Principles][principles].       |
| ARIA                | ARIA MUST follow its semantic purpose.                                           |
| Alternative Text    | Non-text content MUST have necessary text alternatives.                          |
| Language            | Document language and significant language changes MUST be correctly identified. |
| Dynamic Content     | Significant dynamic changes MUST be accessible to assistive technologies.        |
| Zoom                | Markup MUST NOT prevent required interface magnification.                        |

- Icon-only links and buttons MUST have accessible names. Decorative content MUST be excluded from accessible names and accessibility exposure where appropriate, without hiding interactive content.
- ARIA MUST be added only when native semantics are insufficient or an established requirement exists.
- ARIA states MUST remain synchronized with actual state as defined in [Identifiers and States][identifiers-and-states].
- `tabindex` MUST NOT disrupt logical keyboard navigation.
- Dialogs MUST provide appropriate focus management and accessible dismissal.
- Repeated navigation blocks MUST provide a bypass mechanism when required for access to primary content.
- Interactive elements MUST NOT be hidden from assistive technologies while remaining interactive.
- HTML compliance MUST NOT be presented as complete WCAG conformance without evaluating the rest of the interface.

## Forms

| Area         | Requirement                                                        |
| ------------ | ------------------------------------------------------------------ |
| Labels       | Fields MUST have accessible labels.                                |
| Names        | Submitted values MUST have appropriate names.                      |
| Input Types  | Input types MUST match data purposes.                              |
| Autocomplete | Applicable supported autocomplete values MUST be specified.        |
| Constraints  | Input constraints MUST match actual requirements.                  |
| Field Groups | Related fields MUST have necessary semantic grouping.              |
| Descriptions | Additional descriptions MUST be accessibly associated with fields. |
| Errors       | Input errors MUST be understandable and accessible.                |
| Button Types | Buttons MUST have explicit `type` attributes.                      |

- Labels MUST be associated with fields using native or appropriate accessibility mechanisms.
- `fieldset` and `legend` MUST identify semantic field groups when such grouping is needed.
- Validation errors MUST be associated with their fields, and `aria-invalid` MUST reflect actual validation state.
- Form submission methods and destinations MUST comply with the data processing contract.
- Placeholders MUST NOT substitute accessible labels.
- Unnecessary constraints MUST NOT reject valid user inputs.
- HTML validation MUST NOT replace required validation at other application layers.

## Images and Multimedia

- Images MUST have suitable text alternatives conveying their meaning or functional purpose. Decorative `img` elements MUST use `alt=""`.
- Meaningful images MUST NOT have empty alternatives unless an equivalent accessible alternative is provided.
- Image dimensions or equivalent mechanisms MUST reserve appropriate layout space.
- `srcset`, `sizes` and `picture` MUST be used when responsive resource variants are necessary.
- Loading strategies MUST account for resource purpose and priority. Suitable non-critical resources MUST use deferred loading; critical initial content MUST NOT be unnecessarily delayed.
- SVG MUST preserve correct semantics and accessibility.
- Audio and video MUST provide necessary controls, captions, text alternatives and other applicable WCAG accommodations.
- Audio MUST NOT start automatically without the required user interaction.
- `iframe` elements MUST have accessible names describing their embedded content and comply with [Security][security].

## Metadata and SEO

Metadata MUST reflect actual content, page purpose and established publication requirements.

### Page Metadata

| Element            | Applicability                                            |
| ------------------ | -------------------------------------------------------- |
| `meta charset`     | Complete HTML documents.                                 |
| `title`            | Complete HTML documents.                                 |
| `meta viewport`    | Responsive user-facing web interfaces.                   |
| `meta description` | Public indexable pages.                                  |
| `link icon`        | When a corresponding resource exists.                    |
| `meta theme-color` | When an interface environment color is defined.          |
| `link manifest`    | When the application uses a web manifest.                |
| Canonical          | According to [Canonical URLs and Duplicates][canonical]. |
| Robots             | According to [Indexing][indexing].                       |
| Hreflang           | According to [Language Versions][language-versions].     |
| Social Metadata    | According to [Social Previews][social-previews].         |
| Structured Data    | According to [Structured Data][structured-data].         |

- The UTF-8 declaration MUST appear at the beginning of `head` and entirely within the first 1024 bytes of the document.
- Page titles MUST reflect actual page purpose; indexable pages MUST have distinct, meaningful titles and descriptions.
- Viewport settings MUST support responsive presentation and accessibility.
- Metadata MUST match page language and content; resource references MUST use valid intended destinations.
- Single-valued metadata MUST NOT have duplicate or contradictory declarations.
- Fabricated values and unnecessary boilerplate metadata MUST NOT be added.

### Canonical URLs and Duplicates

- Public indexable pages MUST have a defined preferred URL. Duplicate or substantially equivalent pages MUST use consistent canonicalization.
- HTML canonical declarations MUST use `link` with `rel="canonical"` in `head`, with an absolute preferred accessible URL.
- Canonical declarations, internal links, redirects and sitemaps MUST use consistent preferred URLs.
- Parameter variants, alternative paths and other insignificant URL differences MUST be considered when identifying duplicates.
- Independent indexable pages MUST use self-referencing canonical URLs unless they are designated duplicates.
- Redirects MUST be used according to project architecture when alternative addresses are not intended to remain independent resources.
- Substantially different pages MUST NOT be consolidated without an established basis.
- Canonicalization MUST NOT be used as access control or as a guarantee of search exclusion. Conflicting canonical signals MUST NOT be created.

### Indexing

- Indexing policy MUST reflect page purpose and project requirements.
- Robots directives MUST be used when indexing or search presentation requires control.
- Pages intended for search MUST expose crawlable primary content and navigation links.
- HTML metadata MUST be consistent with applicable HTTP headers, `robots.txt` and sitemaps.
- `noindex` directives MUST remain accessible to crawlers expected to process them.
- Hidden content MUST NOT be used to manipulate search engines.
- Artificial keyword repetition and irrelevant keyword metadata MUST NOT be introduced.
- Indexing directives MUST NOT replace authentication or access control.

### Language Versions

- Language versions MUST have defined accessible URLs according to project architecture and correct document language declarations.
- Indexable language alternatives MUST use consistent `hreflang` declarations with supported language and region codes.
- Alternate language declarations MUST include self-references and reciprocal references.
- `x-default` MUST be used when a designated fallback page exists for unmatched language or regional preferences.
- Canonical URLs MUST be consistent with language alternatives. Independently indexable translations MUST NOT be canonicalized to the source language solely because their meaning is equivalent.
- Translated metadata MUST comply with applicable Translation requirements.

### Social Previews

Public pages intended for sharing on external platforms MUST provide applicable social preview metadata.

| Group               | Properties                                                                                   |
| ------------------- | -------------------------------------------------------------------------------------------- |
| Open Graph Identity | `og:title`, `og:type`, `og:url`                                                              |
| Open Graph Content  | `og:description`, `og:image`, `og:image:alt`                                                 |
| Open Graph Context  | `og:site_name`, `og:locale`, `og:locale:alternate`                                           |
| Open Graph Image    | `og:image:width`, `og:image:height`, `og:image:type`                                         |
| Twitter Cards       | `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt` |
| Twitter Attribution | `twitter:site`, `twitter:creator`                                                            |

- Metadata MUST match supported platforms and content types.
- Open Graph properties MUST use `property`; Twitter Card properties MUST use `name`.
- Titles, descriptions and image alternatives MUST reflect actual content.
- Page and image URLs MUST be absolute and accessible to the relevant platforms. Images MUST comply with supported card format requirements.
- `og:url` MUST match the preferred page URL. Locale values MUST follow the applicable protocol conventions.
- Attribution properties MUST be used only for confirmed relevant accounts.
- Duplicate Twitter Card values MUST NOT be added where supported Open Graph fallbacks provide the required information and no override is needed.
- Nonexistent images, accounts and unsupported claims MUST NOT be included.

### Structured Data

- Structured data MUST be used when the content and publication requirements establish a suitable machine-readable type.
- Types and properties MUST comply with applicable Schema.org definitions and target search engine requirements.
- JSON-LD MUST take precedence for new structured data implementations unless another format is established by the project.
- Structured data MUST reflect actual page content; related entities, URLs and identifiers MUST remain consistent.
- Dates, prices, ratings, authorship and other values MUST be supported by actual information.
- JSON-LD MUST retain valid JSON syntax.
- Fabricated information and irrelevant entities MUST NOT be included.
- Structured data MUST NOT be presented as a guarantee of particular search result presentation.

## Comments

- Comments MUST explain non-obvious markup purposes, limitations or behavior, use the project comment language and immediately precede the relevant markup.
- Comments MUST remain consistent with the described markup.
- Code semantic separators MUST NOT be added solely to satisfy general source file organization.
- Obvious elements MUST NOT receive redundant comments. Unused markup MUST NOT be retained in comments without an established need.
- Comments MUST comply with [Security][security].

## Separation of Concerns

| Area       | Responsibility                                      |
| ---------- | --------------------------------------------------- |
| HTML       | Structure, semantics and declarative states.        |
| CSS        | Styling, visual states and responsive presentation. |
| JavaScript | Interactive behavior and program logic.             |

- Permanent styling and program logic MUST reside in corresponding CSS and program resources.
- Native HTML capabilities MUST take precedence according to [Principles][principles].
- Dynamic styling MUST be limited to values that genuinely depend on runtime behavior.
- Inline styles, embedded executable scripts and event handler attributes MUST NOT be used without an established need.
- Exceptions for standalone resources, special formats and architectural requirements MUST be justified.
- Element semantics MUST NOT be changed solely to simplify styling or program logic.

## Performance

- DOM size and nesting depth MUST correspond to actual markup requirements.
- Resource loading MUST account for purpose, dependencies and priority; scripts MUST use appropriate loading and execution mechanisms.
- Required script execution order MUST be preserved. Resources MUST NOT block document processing without an established need.
- `preload`, `preconnect` and other resource hints MUST be used only when justified.
- Media loading and layout reservation MUST comply with [Images and Multimedia][media]. Other loaded content MUST reserve appropriate space when needed for layout stability.
- Unused resource declarations, unnecessarily heavy assets and duplicate markup MUST NOT be introduced.
- Performance improvements MUST NOT compromise semantics, accessibility or document correctness.

## Security

- HTML MUST comply with applicable Security requirements; dynamic and external content MUST be processed according to its insertion context.
- External resources MUST comply with established security, privacy and licensing requirements.
- Links opening new browsing contexts MUST use necessary opener isolation. Embedded content MUST apply appropriate capability, permission and data transfer restrictions.
- `sandbox`, `allow`, `referrerpolicy` and integrity verification MUST be used according to the trust model, established requirements and technical applicability.
- Secrets, private settings and sensitive data MUST NOT be exposed in public markup, comments, metadata or custom attributes.
- Hidden elements, HTML attributes and client-side logic MUST NOT serve as data protection or access control mechanisms.
- Unvalidated external information MUST NOT be interpreted as executable or trusted markup.

## Procedures

### Create HTML

Prerequisite: the resource purpose, requirements, task scope, applicable standards and implementation authorization are defined.

1. Examine existing markup, components and project conventions.
2. Define the structure according to [Document Organization][document-organization] and [Semantic HTML][semantic-html].
3. Define independent blocks, elements and states according to [BEM][bem] and [Identifiers and States][identifiers-and-states].
4. Create markup according to applicable accessibility, security and performance requirements.
5. Prepare applicable metadata according to [Metadata and SEO][seo].
6. Format markup according to [HTML Formatting][formatting].
7. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: semantically correct, accessible, maintainable and technically correct HTML markup appropriate to the resource purpose.

### Modify HTML

Prerequisite: existing markup, modification requirements, task scope and modification authorization are defined.

1. Examine affected markup, classes, states and related resources.
2. Determine necessary changes to structure, semantics and metadata.
3. Apply changes according to applicable requirements of this standard and Code.
4. Update affected element relationships, classes, attributes and metadata.
5. Assess preservation of unaffected structure, semantics, accessibility and behavior within established permissions.
6. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: updated HTML markup with the integrity of unaffected content and functionality preserved.

## Validation Criteria

| Criterion              | Condition                                                                           |
| ---------------------- | ----------------------------------------------------------------------------------- |
| Principles             | Applicable [Principles][principles] are satisfied.                                  |
| Compatibility          | Markup complies with [Compatibility][compatibility].                                |
| Document Organization  | Organization complies with [Document Organization][document-organization].          |
| Formatting             | Formatting complies with [HTML Formatting][formatting].                             |
| Semantics              | Semantics comply with [Semantic HTML][semantic-html].                               |
| BEM                    | Classes comply with [BEM][bem].                                                     |
| Identifiers and States | Attributes and states comply with [Identifiers and States][identifiers-and-states]. |
| Accessibility          | Applicable [Accessibility][accessibility] requirements are satisfied.               |
| Forms                  | Forms comply with [Forms][forms].                                                   |
| Media                  | Multimedia complies with [Images and Multimedia][media].                            |
| Metadata and SEO       | Metadata complies with [Metadata and SEO][seo].                                     |
| Comments               | Comments comply with [Comments][comments].                                          |
| Separation             | Responsibilities comply with [Separation of Concerns][separation].                  |
| Performance            | Applicable [Performance][performance] requirements are satisfied.                   |
| Security               | Applicable [Security][security] requirements are satisfied.                         |
| Stability              | Unaffected markup and behavior retain their integrity.                              |
| Applicable Standards   | Applicable Code, KISS, Security, Translation and project standards are satisfied.   |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Verification execution MUST comply with established permissions.
- Unexecuted checks MUST NOT be reported as successful.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[document-organization]: #document-organization
[document-structure]: #document-structure
[file-header]: #file-header
[formatting]: #html-formatting
[syntax]: #tags-and-syntax
[spacious-markup]: #spacious-markup
[attributes]: #attribute-organization
[semantic-html]: #semantic-html
[bem]: #bem
[identifiers-and-states]: #identifiers-and-states
[accessibility]: #accessibility
[forms]: #forms
[media]: #images-and-multimedia
[seo]: #metadata-and-seo
[metadata]: #page-metadata
[canonical]: #canonical-urls-and-duplicates
[indexing]: #indexing
[language-versions]: #language-versions
[social-previews]: #social-previews
[structured-data]: #structured-data
[comments]: #comments
[separation]: #separation-of-concerns
[performance]: #performance
[security]: #security
[procedures]: #procedures
[create-html]: #create-html
[modify-html]: #modify-html
[validation]: #validation-criteria
[document-template]: ./templates/document.tmp.html
[document-example]: ./examples/document.exm.html
[whatwg]: https://html.spec.whatwg.org/
[wcag]: https://www.w3.org/TR/WCAG22/
[bem-naming]: https://en.bem.info/methodology/naming-convention/
[google-search]: https://developers.google.com/search/docs
[schema-org]: https://schema.org/
[open-graph]: https://ogp.me/
[twitter-cards]: https://developer.x.com/en/docs/x-for-websites/cards/overview/markup
