---
version: "1.0.0"
language: en
---

# Translation

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Translation and Localization][translation-and-localization]
- [Translatable and Protected Elements][elements]
- [Structural and Functional Integrity][integrity]
- [Terminology Consistency][terminology-consistency]
- [Regional Conventions][regional-conventions]
- [Source Integrity][source-integrity]
- [Translation Synchronization][synchronization]
- [Procedures][procedures]
   - [Create a Translation][create-translation]
   - [Update a Translation][update-translation]
- [Validation Criteria][validation]

## Terminology

| Term              | Definition                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| Translation       | Conveying the original meaning of information in another language.                                |
| Localization      | Adapting information to the linguistic, cultural and regional conventions of the target audience. |
| Source Language   | The language of the authoritative source resource.                                                |
| Target Language   | The language into which information is translated.                                                |
| Locale            | A combination of linguistic and regional conventions.                                             |
| Source Resource   | The authoritative resource from which translations are created.                                   |
| Protected Element | An element whose spelling, value or functional purpose must be preserved.                         |
| Placeholder       | A replaceable element intended for dynamic value substitution.                                    |
| Terminology       | A collection of terms and established conventions for their use.                                  |

## Principles

| Principle            | Requirement                                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Accuracy             | Translations MUST preserve the original meaning of information.                                                     |
| Completeness         | Translations MUST cover all information within the defined task scope.                                              |
| Naturalness          | Translations MUST sound natural in the target language.                                                             |
| Consistency          | Terminology MUST comply with [Terminology Consistency][terminology-consistency].                                    |
| Structural Integrity | Logical structure MUST be preserved according to [Structural and Functional Integrity][integrity].                  |
| Functional Integrity | The functional purpose of elements MUST be preserved according to [Structural and Functional Integrity][integrity]. |
| Context Awareness    | Translations MUST account for the semantic context of information.                                                  |
| Cultural Adaptation  | Localization MUST account for applicable linguistic, cultural and regional conventions.                             |
| Source Integrity     | The source resource MUST be preserved according to [Source Integrity][source-integrity].                            |
| Synchronization      | Translations MUST comply with [Translation Synchronization][synchronization].                                       |

## Translation and Localization

| Approach     | Purpose                                                                                       |
| ------------ | --------------------------------------------------------------------------------------------- |
| Translation  | Conveying the original meaning using natural linguistic constructions in the target language. |
| Localization | Conveying the original meaning while adapting information to the target audience and region.  |

- The approach MUST be selected according to the resource purpose and task requirements.
- Translations MUST account for the grammar, style, context and natural linguistic constructions of the target language.
- Tone, formality and semantic emphasis MUST correspond to the original content and resource purpose.
- Localization MUST preserve facts, requirements, limitations and commitments.
- Information MUST NOT be translated mechanically or word for word when doing so compromises naturalness or accuracy.
- Original formulations MUST NOT be unnecessarily complicated, simplified or expanded.
- Localization MUST NOT alter the original meaning solely to accommodate the target audience.

## Translatable and Protected Elements

Elements MUST be processed according to their semantic and functional purposes.

| Element                                  | Action                                                                                      |
| ---------------------------------------- | ------------------------------------------------------------------------------------------- |
| Plain text                               | Translate.                                                                                  |
| Headings and subheadings                 | Translate.                                                                                  |
| Descriptions                             | Translate.                                                                                  |
| Section names                            | Translate.                                                                                  |
| Product feature names                    | Translate unless an official protected name exists.                                         |
| Interface text                           | Translate.                                                                                  |
| Notifications and error messages         | Translate user-facing text.                                                                 |
| Tooltips and hints                       | Translate.                                                                                  |
| Image alternative text                   | Translate.                                                                                  |
| Image and table captions                 | Translate.                                                                                  |
| Displayed link text                      | Translate.                                                                                  |
| Code comments                            | Translate when included in the task scope.                                                  |
| Quotations                               | Translate while preserving meaning and attribution unless the original wording is required. |
| Product names                            | Preserve official spelling or use an approved localized name.                               |
| Brand names                              | Preserve official spelling.                                                                 |
| Company and organization names           | Use the official name or official translation.                                              |
| Technology names                         | Preserve official spelling.                                                                 |
| Programming language names               | Preserve official spelling.                                                                 |
| Library and framework names              | Preserve official spelling.                                                                 |
| Protocol and standard names              | Preserve official designations.                                                             |
| Proper names                             | Use an established translation, transliteration or original spelling.                       |
| Terms without an established translation | Preserve original spelling.                                                                 |
| Abbreviations                            | Preserve or use an established equivalent.                                                  |
| Normative operators                      | Preserve normative meaning and required notation.                                           |
| Identifiers                              | Preserve.                                                                                   |
| File and directory names                 | Preserve unless localization explicitly requires otherwise.                                 |
| Function, method and variable names      | Preserve.                                                                                   |
| Structured data keys                     | Preserve.                                                                                   |
| Machine-readable values                  | Preserve according to their functional purpose.                                             |
| Commands and arguments                   | Preserve.                                                                                   |
| Error codes                              | Preserve.                                                                                   |
| Versions and checksums                   | Preserve.                                                                                   |
| Program code                             | Preserve syntax, semantics and functionality.                                               |
| Placeholders                             | Preserve according to the applicable syntax.                                                |
| Control sequences                        | Preserve their functional purpose.                                                          |
| URLs                                     | Preserve or use an established localized destination.                                       |
| Link identifiers                         | Preserve.                                                                                   |
| Internal anchors                         | Update when corresponding headings change.                                                  |
| Numeric values                           | Preserve actual values.                                                                     |
| Dates and times                          | Preserve actual values while adapting their representation when necessary.                  |

- The table requirements MUST apply to corresponding elements regardless of the resource format.
- Elements MUST be identified as translatable or protected before modification.
- Protected elements MUST NOT be translated or modified except as permitted by the corresponding requirements.
- Elements whose purpose is unclear MUST remain unchanged until their purpose is established.

## Structural and Functional Integrity

- Translations MUST preserve the logical structure, hierarchy and semantic relationships of the source resource.
- Translations MUST preserve syntactic correctness and resource functionality.
- Placeholders, template expressions, control sequences and markup elements MUST retain their functional purposes.
- Placeholder identifiers, types and substitution semantics MUST be preserved according to the requirements of the applicable mechanism.
- Changes to placeholder order or occurrence count MUST be limited to linguistically necessary adaptations supported by the applicable mechanism.
- Plural forms and grammatical variants MUST comply with the target language and applicable localization mechanism.
- Links MUST retain valid destinations.
- Translation language and revision metadata MUST correspond to the actual resource state.
- Translations MUST NOT disrupt resource processing, rendering or usage.
- Translations MUST NOT modify protected values, program logic or data contracts.

Changes to word order, grammatical constructions and sentence length MUST be determined by the need to convey the original meaning naturally.

## Terminology Consistency

- Terms MUST be used consistently within the same semantic context.
- Terms with established translations MUST use their corresponding translations according to context.
- Terms, official names and designations MUST follow [Translatable and Protected Elements][elements].
- Approved project terminology MUST take precedence over independently selected translations.
- Ambiguous terms MUST be translated according to their actual meaning.
- Terms MUST NOT be replaced with arbitrary synonyms when doing so compromises consistency or clarity.
- New translations of technical terms and official names without established translations MUST NOT be invented.

## Regional Conventions

Localization MUST account for applicable target language and regional conventions.

| Area                 | Conventions                                        |
| -------------------- | -------------------------------------------------- |
| Dates                | Calendar date representation.                      |
| Time                 | Time and time offset representation.               |
| Numbers              | Decimal separators and digit grouping.             |
| Currencies           | Monetary notation and representation.              |
| Units of Measurement | Established notation and regional conventions.     |
| Plural Forms         | Grammatical forms expressing quantity.             |
| Forms of Address     | Formality and established forms of address.        |
| Text Direction       | Direction of reading and information presentation. |
| Punctuation          | Punctuation and typographic conventions.           |

- Internal data representation MUST remain separate from localized presentation when required by the resource purpose.
- Conversion of currencies, units of measurement and other quantitative values MUST occur only when explicitly required.
- Regional adaptation MUST NOT alter factual values except through required equivalent conversions or violate data contracts.
- Regional conventions MUST NOT be applied to protected elements when doing so compromises their functional purpose.

## Source Integrity

- Each translatable resource MUST have one defined authoritative source in the source language.
- Translations MUST be created and updated from the authoritative source.
- Facts, requirements, limitations and commitments MUST retain their original semantic and normative meaning.
- Identified source errors and inconsistencies MUST be reported separately from the translation.
- Significant ambiguities MUST be resolved before the affected information is finalized.
- Translations MUST NOT independently correct or modify source information.
- Translations MUST NOT introduce missing information or unsupported claims.
- The source resource MUST NOT be modified as part of a translation task without separate authorization.
- Derived translations MUST NOT replace the authoritative source when creating other language versions.

## Translation Synchronization

- Each translation MUST correspond to a defined state of the authoritative source.
- Source changes MUST be considered when determining the currency of related translations.
- Affected information MUST be identified when updating a translation.
- Unaffected and correct translated information MUST be preserved.
- Related changes to terminology, structure and functional elements MUST be considered during translation updates.
- Outdated or partial translations MUST be identified according to the applicable contract.
- Outdated translations MUST NOT be presented as corresponding to the current state of the source.
- Translation changes MUST NOT automatically modify the source resource.

Mechanisms for determining translation currency, maintaining versions and establishing relationships between language resources MUST comply with applicable project requirements.

## Procedures

### Create a Translation

Prerequisite: the authoritative source, target language, task scope and applicable requirements are defined.

1. Select the approach according to [Translation and Localization][translation-and-localization].
2. Identify translatable and protected elements according to [Translatable and Protected Elements][elements].
3. Determine applicable [Terminology Consistency][terminology-consistency] and [Regional Conventions][regional-conventions] requirements.
4. Perform the translation according to [Structural and Functional Integrity][integrity] and [Source Integrity][source-integrity].
5. Establish the relationship between the translation and the corresponding source state according to [Translation Synchronization][synchronization].
6. Verify compliance with [Validation Criteria][validation].

Result: a complete translation within the defined task scope that is natural, technically correct and consistent with the authoritative source.

### Update a Translation

Prerequisite: the existing translation, authoritative source and update requirements are defined.

1. Identify source changes or necessary translation corrections.
2. Determine affected information according to [Translation Synchronization][synchronization].
3. Update affected information according to applicable translation requirements.
4. Verify terminology consistency, structural integrity and functional integrity.
5. Verify that unaffected information has been preserved.
6. Update the relationship between the translation and its corresponding source state.
7. Verify compliance with [Validation Criteria][validation].

Result: an updated translation with preserved semantic, structural and functional integrity.

## Validation Criteria

| Criterion            | Condition                                                                                      |
| -------------------- | ---------------------------------------------------------------------------------------------- |
| Principles           | All applicable [Principles][principles] are satisfied.                                         |
| Translation Approach | The approach complies with [Translation and Localization][translation-and-localization].       |
| Semantic Accuracy    | Original meaning, facts, requirements and commitments are preserved.                           |
| Completeness         | All information within the defined task scope is translated.                                   |
| Language Quality     | The translation is grammatically correct and natural in the target language.                   |
| Protected Elements   | Elements are processed according to [Translatable and Protected Elements][elements].           |
| Integrity            | All applicable requirements in [Structural and Functional Integrity][integrity] are satisfied. |
| Terminology          | Terminology complies with [Terminology Consistency][terminology-consistency].                  |
| Regional Conventions | All applicable [Regional Conventions][regional-conventions] are satisfied.                     |
| Source Integrity     | All applicable requirements in [Source Integrity][source-integrity] are satisfied.             |
| Synchronization      | The translation complies with [Translation Synchronization][synchronization].                  |
| Contract             | The translation complies with applicable resource and task requirements.                       |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Unexecuted checks MUST NOT be reported as successful.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[translation-and-localization]: #translation-and-localization
[elements]: #translatable-and-protected-elements
[integrity]: #structural-and-functional-integrity
[terminology-consistency]: #terminology-consistency
[regional-conventions]: #regional-conventions
[source-integrity]: #source-integrity
[synchronization]: #translation-synchronization
[procedures]: #procedures
[create-translation]: #create-a-translation
[update-translation]: #update-a-translation
[validation]: #validation-criteria
