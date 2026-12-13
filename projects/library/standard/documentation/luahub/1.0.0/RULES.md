---
version: "1.0.0"
language: en
---

# Documentation

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Documentation Necessity][documentation-scope]
- [Minimalist Documentation][minimalist-documentation]
- [Information Organization][information-organization]
   - [Single Source of Truth][single-source-of-truth]
   - [Information Classification][information-classification]
   - [Connectivity][connectivity]
- [Documentation Maintenance][maintenance]
- [Procedures][procedures]
   - [Create Documentation][create-documentation]
   - [Update Documentation][update-documentation]
- [Validation Criteria][validation]

## Terminology

| Term                     | Definition                                                                                                  |
| ------------------------ | ----------------------------------------------------------------------------------------------------------- |
| Documentation            | Information describing a product, system, process or decision.                                              |
| Document Contract        | Requirements defining the purpose, structure and content of a document.                                     |
| Authoritative Source     | A source that establishes the authoritative state of information.                                           |
| Single Source of Truth   | The principle of maintaining information in a single authoritative source.                                  |
| Minimalist Documentation | Documentation containing the minimum sufficient amount of information.                                      |
| Traceability             | The ability to establish a relationship between information and its source, requirements or implementation. |

## Principles

| Principle              | Requirement                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| Accuracy               | Information MUST correspond to verified facts and applicable requirements.                       |
| Relevance              | Content MUST correspond to the purpose of the document.                                          |
| Completeness           | Documentation MUST contain all necessary information.                                            |
| Minimalism             | The amount of information MUST comply with [Minimalist Documentation][minimalist-documentation]. |
| Single Source of Truth | Information MUST be organized according to [Single Source of Truth][single-source-of-truth].     |
| Consistency            | Related documents MUST use consistent information and terminology.                               |
| Discoverability        | Information MUST be accessible through predictable structure and navigation.                     |
| Maintainability        | Documentation organization MUST allow updates without unjustified complexity.                    |
| Audience Awareness     | Content MUST correspond to the purpose and audience defined by the document contract.            |
| Traceability           | Essential information MUST have an identifiable relationship with its corresponding source.      |
| Explicitness           | Assumptions, limitations and unknown information MUST be identified explicitly.                  |
| Currency               | Documentation MUST be maintained according to [Documentation Maintenance][maintenance].          |

## Documentation Necessity

Information MUST be documented when required by the document contract or when it satisfies at least one of the following criteria.

| Criterion              | Purpose                                                              |
| ---------------------- | -------------------------------------------------------------------- |
| Understanding          | Helps understand a product, system or decision.                      |
| Usage                  | Helps use a product or system correctly.                             |
| Maintenance            | Helps maintain, analyze or modify a system.                          |
| Error Prevention       | Prevents errors and misinterpretation.                               |
| Knowledge Preservation | Prevents the loss of essential knowledge.                            |
| Decision Context       | Explains the reasoning behind significant and non-obvious decisions. |

Documentation MUST NOT be created solely to increase the number of documents or the amount of information.

The purpose, required content and structure of specific documents MUST be defined by their corresponding contracts.

## Minimalist Documentation

- Information MUST be concise, specific and unambiguous.
- The amount of detail MUST correspond to the complexity of the documented subject.
- Essential information MUST be preserved regardless of its length.
- Explanations and examples MUST be included only when necessary to understand or apply the information.
- Obvious facts MUST NOT be documented without a meaningful reason.
- Information MUST NOT be repeated without justified necessity.
- Temporary reasoning, intermediate actions and insignificant details MUST NOT be included in permanent documentation.
- Reducing documentation MUST NOT result in the loss of essential information, accuracy or clarity.

Minimalist documentation is determined by the sufficiency of information, not by the number of lines, sections or files.

## Information Organization

### Single Source of Truth

- Essential information MUST have one defined authoritative source within its applicable context.
- Related documents MUST reference the authoritative source instead of duplicating its information in full.
- Brief summaries of information from another source MUST be used only when necessary to preserve context.
- Summaries MUST remain consistent with the authoritative source.
- Derived information MUST NOT be treated as an independent authoritative source.
- Conflicts between sources MUST be identified and resolved according to established project permissions and requirements.

### Information Classification

Information MUST unambiguously reflect its actual state.

| Category    | Meaning                                      |
| ----------- | -------------------------------------------- |
| Actual      | A verified factual state.                    |
| Requirement | An established requirement.                  |
| Planned     | An approved intention or planned change.     |
| Proposal    | A suggestion that has not yet been approved. |
| Assumption  | An assumption requiring confirmation.        |
| Limitation  | An existing constraint.                      |
| Unknown     | Information that is not yet known.           |

- Categories MUST be distinguishable by their meaning regardless of the document format.
- Planned functionality MUST NOT be described as implemented.
- Unapproved proposals MUST NOT be described as established requirements.
- Assumptions MUST NOT be presented as verified facts.
- Unknown information MUST NOT be replaced with fabricated information.

### Connectivity

- Information MUST be placed in documents according to their purpose.
- Relationships between documents MUST reflect actual relationships between the documented subjects.
- References MUST be used to provide access to related sources and additional information.
- Essential information MUST remain understandable within the context of the document.
- Documents MUST NOT introduce unjustified reference chains that make information difficult to obtain.
- Information MUST NOT be distributed across multiple documents solely to reduce their size.

## Documentation Maintenance

- Documentation MUST be updated when the information it describes changes.
- Changes MUST account for related and dependent documents.
- Factual information MUST be verified against its corresponding authoritative sources.
- Requirements MUST remain consistent with approved contracts and decisions.
- Outdated information MUST be updated, removed or explicitly identified as historical according to the purpose of the document.
- Historical information MUST be preserved when required by the contract or when it has independent value.
- Identified inconsistencies MUST be explicitly indicated until resolved.
- Unaffected information MUST be preserved.
- Documents MUST NOT be modified when changes to the documented subject do not affect them.
- Documentation MUST NOT independently modify established requirements to match an incorrect implementation.

The creation, modification and removal of documentation MUST comply with applicable contracts, permissions and project workflows.

## Procedures

### Create Documentation

Prerequisite: the document purpose, applicable contract and information sources are defined.

1. Determine the necessary information according to [Documentation Necessity][documentation-scope].
2. Check for existing authoritative sources.
3. Determine the actual state of the information according to [Information Classification][information-classification].
4. Organize information according to [Information Organization][information-organization].
5. Establish the content according to the document contract and [Minimalist Documentation][minimalist-documentation].
6. Verify compliance with [Validation Criteria][validation].

Result: accurate, sufficient and non-redundant documentation that complies with its purpose.

### Update Documentation

Prerequisite: the change to the documented subject or the documentation update requirements are defined.

1. Identify affected documents and authoritative sources.
2. Determine the actual state of the changed information.
3. Update the corresponding sources according to [Documentation Maintenance][maintenance].
4. Update affected derived information and relationships.
5. Verify that unaffected information has been preserved.
6. Verify compliance with [Validation Criteria][validation].

Result: current and consistent documentation with preserved information integrity.

## Validation Criteria

| Criterion         | Condition                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------ |
| Principles        | All applicable [Principles][principles] are satisfied.                                           |
| Necessity         | Documented information complies with [Documentation Necessity][documentation-scope].             |
| Minimalism        | Content complies with [Minimalist Documentation][minimalist-documentation].                      |
| Source Integrity  | Authoritative sources are defined according to [Single Source of Truth][single-source-of-truth]. |
| Information State | Information states comply with [Information Classification][information-classification].         |
| Connectivity      | Information organization complies with [Connectivity][connectivity].                             |
| Maintenance       | Documentation complies with [Documentation Maintenance][maintenance].                            |
| Contract          | Documentation complies with its applicable contract.                                             |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Unexecuted checks MUST NOT be reported as successful.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[documentation-scope]: #documentation-necessity
[minimalist-documentation]: #minimalist-documentation
[information-organization]: #information-organization
[single-source-of-truth]: #single-source-of-truth
[information-classification]: #information-classification
[connectivity]: #connectivity
[maintenance]: #documentation-maintenance
[procedures]: #procedures
[create-documentation]: #create-documentation
[update-documentation]: #update-documentation
[validation]: #validation-criteria
