---
version: "1.0.0"
language: en
---

# Code

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [File Responsibility][file-responsibility]
- [File Organization][file-organization]
   - [File Header][file-header]
   - [Dependency Groups][dependency-groups]
   - [Semantic Separators][separators]
   - [Public Interface][public-interface]
- [Code Formatting][formatting]
   - [File Format][file-format]
   - [Spacious Code][spacious-code]
   - [Line Organization][line-organization]
- [Naming][naming]
- [Code Documentation][code-documentation]
   - [Comments][comments]
   - [Function and Method Documentation][function-documentation]
   - [Type and Field Documentation][type-documentation]
   - [Constant Documentation][constant-documentation]
- [Code Organization][code-organization]
   - [Responsibilities and Encapsulation][responsibilities]
   - [Functions and Methods][functions]
   - [Control Flow][control-flow]
   - [Dependencies and Scalability][scalability]
- [Type Safety and Contracts][type-safety]
- [State and Resource Management][state-and-resources]
- [Error Handling][error-handling]
- [Code Smells][code-smells]
- [Testability][testability]
- [Code Stability and Refactoring][stability]
- [Procedures][procedures]
   - [Create Code][create-code]
   - [Modify Code][modify-code]
- [Validation Criteria][validation]

## Terminology

| Term               | Definition                                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------------- |
| Clean Code         | Clear, correct and maintainable program code.                                                     |
| Spacious Code      | Code with visual separation between semantic blocks and areas.                                    |
| Responsibility     | The defined purpose of a program entity.                                                          |
| Entity             | An independent program element with a defined responsibility.                                     |
| File Header        | An extended comment describing the purpose and contents of a source file.                         |
| Semantic Block     | A group of logically related statements or declarations.                                          |
| Semantic Separator | A single-line comment separating major semantic sections of a file.                               |
| Contract           | Defined conditions governing interaction between program entities.                                |
| Public Interface   | Program entities accessible to external consumers.                                                |
| Encapsulation      | Isolation of internal implementation details from external consumers.                             |
| Cohesion           | The degree of semantic relatedness between elements of an entity.                                 |
| Coupling           | The degree of dependency between program entities.                                                |
| Side Effect        | A change of state or interaction with the environment beyond the returned result.                 |
| Type Safety        | Compliance with established data type constraints.                                                |
| Scalability        | The ability of an implementation to accommodate growth in functionality, data volume or workload. |
| Code Smell         | An indication of a potential problem in code organization or implementation.                      |
| Refactoring        | Modification of internal code organization while preserving its established behavior.             |

## Principles

| Principle              | Requirement                                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------- |
| Clean Code             | Code MUST be clear, correct and maintainable.                                                                 |
| Readability            | Code MUST have a readable organization and an unambiguous semantic purpose.                                   |
| Spacious Code          | Formatting MUST comply with [Spacious Code][spacious-code].                                                   |
| Correctness            | Implementation MUST satisfy established requirements.                                                         |
| Single Responsibility  | Each entity MUST have one defined and cohesive responsibility.                                                |
| Separation of Concerns | Independent areas of responsibility MUST be separated.                                                        |
| Encapsulation          | Internal implementation MUST be isolated according to [Responsibilities and Encapsulation][responsibilities]. |
| High Cohesion          | Related entities MUST be organized according to their shared responsibility.                                  |
| Low Coupling           | Dependencies MUST be limited to necessary interactions.                                                       |
| Explicitness           | Behavior and contracts MUST be unambiguous.                                                                   |
| Consistency            | Organization, naming and formatting MUST be consistent.                                                       |
| Maintainability        | Implementation MUST support localized and predictable changes.                                                |
| Scalability            | Implementation MUST comply with [Dependencies and Scalability][scalability].                                  |
| Type Safety            | Typing MUST comply with [Type Safety and Contracts][type-safety].                                             |
| Contract Integrity     | Interactions MUST comply with established contracts.                                                          |
| Reliability            | Implementation MUST correctly handle established states and errors.                                           |
| Resource Efficiency    | Resource usage MUST correspond to actual requirements.                                                        |
| Testability            | Implementation MUST comply with [Testability][testability].                                                   |

Code MUST comply with applicable KISS, Security and language-specific standards.

- File headers, dependency markers, separators, indentation and blank-line requirements in this standard MUST serve as defaults where the applicable language or format standard does not define a specialized convention.
- Explicit specialized conventions MUST take precedence over conflicting defaults for the same formatting responsibility, including optional headers and separators.
- Formatting exceptions MUST NOT waive requirements for correctness, security, resource ownership or meaningful contract documentation.

## File Responsibility

Each source file MUST have one defined and cohesive area of responsibility.

| Responsibility   | Contents                                               |
| ---------------- | ------------------------------------------------------ |
| Types            | Types, interfaces and data contracts.                  |
| Constants        | Independent constants, constraints and default values. |
| Configuration    | Configuration and environment settings.                |
| Modules          | Implementation of defined functionality.               |
| Services         | Interaction with other systems and resources.          |
| Components       | Independent interface components.                      |
| Utilities        | Supporting operations.                                 |
| Styles           | Styling and visual presentation.                       |
| Tests            | Verification of program behavior.                      |
| Entrypoints      | Initialization and startup.                            |
| Public Interface | Organization of public declarations and exports.       |

- Independent types, interfaces, constants and configuration MUST reside in files with the corresponding responsibility.
- Supporting declarations exclusively associated with a file's responsibility MUST remain within that responsibility unless separate placement is justified.
- Independent and reusable functionality MUST have a defined implementation location.
- Test code MUST be separated from the main implementation according to the project organization.
- Files MUST NOT combine independent areas of responsibility.
- File separation MUST NOT be performed solely to reduce line counts or increase the number of entities.
- File and directory organization MUST account for mandatory language conventions and project architecture.

## File Organization

Source files MUST use the following semantic sections in the specified order where supported by the language.

| Order | Section          | Purpose                                             |
| ----- | ---------------- | --------------------------------------------------- |
| 1     | File Header      | Description of the file purpose and contents.       |
| 2     | Dependencies     | Inclusion of necessary dependencies.                |
| 3     | Implementation   | Implementation of the file responsibility.          |
| 4     | Public Interface | Definition or organization of the public interface. |

- Sections MUST be separated according to [Semantic Separators][separators] and [Spacious Code][spacious-code].
- Non-applicable sections MUST be omitted.
- Mandatory ordering of declarations, directives and other language elements MUST be preserved.
- Where physical separation of sections is not supported, their logical responsibilities MUST be preserved within the organization provided by the language.

### File Header

Each source file supporting comments MUST begin with a file header using the comment syntax of the corresponding language.

| Element     | Contents                                           |
| ----------- | -------------------------------------------------- |
| Role        | The specific responsibility of the file.           |
| Name        | The name of the primary entity or file.            |
| Description | A concise description of the purpose and contents. |
| PUBLIC      | Public named entities.                             |
| PRIVATE     | Internal named entities.                           |

- `Role`, `Name` and `Description` MUST be present in every file header.
- `PUBLIC` and `PRIVATE` MUST be present when corresponding entities exist.
- Function and method entries MUST contain their names, signatures and concise descriptions.
- Signatures MUST reflect actual parameters and return types where supported by the language.
- Other independent named entities MUST be listed by name with concise descriptions.
- Entity visibility MUST be determined by actual accessibility.
- File headers MUST use the consistent visual format defined by the applicable language standard.
- File headers MUST use the established project comment language.
- File headers MUST be updated when their described responsibility, entity composition or signatures change.
- Local variables, anonymous functions and intermediate operations MUST NOT be listed.
- File headers MUST NOT contain change history or complete copies of entity documentation.
- Mandatory language directives, license headers and other required declarations MUST retain their prescribed positions.

### Dependency Groups

Dependencies MUST be grouped according to their semantic purpose.

| Order | Group         | Purpose                                 |
| ----- | ------------- | --------------------------------------- |
| 1     | STANDARD      | Standard language libraries.            |
| 2     | EXTERNAL      | Third-party libraries and dependencies. |
| 3     | TYPES         | Types and contracts.                    |
| 4     | CONSTANTS     | Constants.                              |
| 5     | CONFIGURATION | Configuration.                          |
| 6     | INTERNAL      | Internal program entities.              |
| 7     | RESOURCES     | Styles and other resources.             |

- Groups MUST retain their established relative order unless dependency initialization requirements determine a different order.
- Specialized language groups MUST be defined by the corresponding language standards.
- Each group MUST have a single-line comment marker.
- Markers MUST use consistent formatting and established names.
- Each dependency MUST belong to one group according to its primary purpose.
- Dependencies within each group MUST follow a predictable order.
- Dependency ordering MUST preserve required execution and initialization sequences.
- Empty groups and duplicate inclusions MUST NOT be created.
- Group spacing MUST comply with [Spacious Code][spacious-code].

### Semantic Separators

Major semantic sections MUST be separated by a single-line separator using the following visual pattern, enclosed in the corresponding language comment syntax.

```text
::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::
```

- Separators MUST be used between dependencies, implementation, the public interface and other independent major sections.
- The file header boundary MUST use the spacing defined in [Spacious Code][spacious-code] without requiring an additional separator.
- Separator spacing MUST comply with [Spacious Code][spacious-code].
- Separators MUST NOT be used between minor operations or create empty semantic sections.

### Public Interface

- Public entities MUST have explicitly defined visibility and contracts.
- The public interface MUST be separated from internal implementation details.
- Independent export declarations MUST reside in the corresponding file section where supported by the language.
- Entities MUST NOT become public without a functional requirement.
- Public interface changes MUST comply with [Code Stability and Refactoring][stability].

## Code Formatting

### File Format

| Parameter           | Requirement                           |
| ------------------- | ------------------------------------- |
| Encoding            | UTF-8 without BOM.                    |
| Line Endings        | LF.                                   |
| Final Newline       | One terminating newline.              |
| Indentation         | Three spaces per nesting level.       |
| Tabs                | Tabs are not used for formatting.     |
| Trailing Whitespace | No insignificant trailing whitespace. |

- Source files MUST comply with the established format.
- Mandatory syntactic requirements and explicit conventions of the applicable language or format standard MUST take precedence over incompatible formatting defaults.
- Formatting MUST NOT alter program behavior or significant whitespace.
- Automatic formatters MUST preserve applicable formatting requirements.

### Spacious Code

Blank lines MUST provide visual separation between independent semantic blocks.

| Area                                                                   | Number of Blank Lines |
| ---------------------------------------------------------------------- | --------------------: |
| After the file header and before the next section                      |                     2 |
| Between dependency groups                                              |                     2 |
| Before a semantic separator                                            |                     2 |
| After a semantic separator                                             |                     2 |
| Between independent functions and methods                              |                     2 |
| At the beginning and end of a non-empty function or method body        |                     1 |
| At the beginning and end of a non-empty class body                     |                     1 |
| At the beginning and end of a multi-line control structure body        |                     1 |
| At the beginning and end of a single-statement control structure body  |                     0 |
| Between independent semantic actions                                   |                     1 |
| Between a control structure and an adjacent independent action         |                     1 |
| At the beginning and end of a multi-line type or interface declaration |                     1 |
| Between documented fields                                              |                     1 |
| Between documented independent constants                               |                     1 |
| Between an entity description and its declaration                      |                     0 |
| Between related short statements                                       |                     0 |
| Between homogeneous undocumented fields                                |                     0 |

- Spacing requirements MUST apply at every nesting level.
- Bodies of conditions, loops, error handlers and other control structures containing one simple statement on one line MUST have no internal blank lines.
- The single-statement exception MUST NOT apply to functions, methods, classes or equivalent independent program entities.
- Related branches of compound control structures MUST NOT be separated by additional external blank lines.
- When multiple spacing requirements apply to the same boundary, the largest applicable interval MUST be used without accumulation, except where an explicit spacing exception applies.
- A documentation comment and its corresponding declaration MUST be treated as one semantic group.
- Logically related statements MUST remain together without artificial separation.
- Empty blocks MUST NOT contain decorative blank lines.
- Significant whitespace MUST be preserved.

### Line Organization

- Independent statements MUST occupy separate lines.
- Multi-line data structure declarations MUST contain one field or property per line.
- Long expressions, signatures and conditions MUST be wrapped according to their semantic structure.
- Related short expressions MUST remain on one line when readable.
- Control structures MUST use explicit body delimiters where supported by the language.
- Essential operations MUST NOT be combined into obscure compound expressions solely to shorten the code.
- Line length MUST NOT be restricted by arbitrary numeric limits unless established by the language standard or project.

## Naming

- Entity names MUST reflect their actual purpose.
- Operation names MUST reflect the actions performed.
- State and boolean names MUST express their meaning unambiguously.
- Collection names MUST indicate the multiplicity of their contents.
- Identical concepts MUST be named consistently within the same semantic context.
- File names MUST correspond to their primary responsibility.
- Established notation and abbreviations MUST be used according to their context.
- Naming conventions for letter case, prefixes and suffixes MUST comply with applicable language and project standards.
- Ambiguous names, unjustified abbreviations and misleading designations MUST NOT be used.
- Clear existing names MUST NOT be replaced with unnecessarily complicated alternatives.

## Code Documentation

### Comments

| Type                 | Purpose                                       |
| -------------------- | --------------------------------------------- |
| File Header          | Description of the file purpose and contents. |
| Documentation        | Description of an entity and its contract.    |
| Field Description    | Description of a data structure field.        |
| Constant Description | Description of an independent constant.       |
| Explanation          | Explanation of a non-obvious decision.        |
| Warning              | Notification of a limitation or risk.         |
| Section Marker       | Identification of a semantic group.           |
| Semantic Separator   | Separation of major semantic sections.        |
| TODO                 | Identification of specific incomplete work.   |
| FIXME                | Identification of a known issue.              |

- Comments MUST use the established project comment language and applicable language syntax.
- Documentation comments MUST appear immediately above their corresponding declarations.
- Comments MUST reflect the actual implementation.
- Non-obvious decisions, essential limitations and significant behavior MUST have the necessary explanations.
- Comments MUST be updated when the described implementation changes.
- Comments MUST NOT restate obvious statements or substitute meaningful naming.
- Unused commented-out code MUST NOT be retained without an established need.
- TODO and FIXME comments MUST identify specific work or issues and MUST NOT replace the established task management system.

### Function and Method Documentation

Every named module function and every method with a meaningful contract MUST have a documentation comment.

| Element       | Contents                                                      |
| ------------- | ------------------------------------------------------------- |
| Description   | The purpose of the entity.                                    |
| Parameters    | The purpose of each input parameter.                          |
| Return Value  | The meaning of the returned result.                           |
| Errors        | Established errors and their occurrence conditions.           |
| Preconditions | Required preliminary conditions.                              |
| Side Effects  | Significant side effects.                                     |
| Limitations   | Usage restrictions.                                           |
| Lifecycle     | Relevant execution, completion and resource cleanup behavior. |

- The entity purpose MUST always be documented.
- Each input parameter MUST be documented separately.
- Remaining elements MUST be documented when applicable to the contract.
- Units of measurement, permitted values and special states MUST be specified when they affect entity usage.
- Documented errors MUST correspond to actual possible errors.
- Documentation MUST NOT repeat information already expressed unambiguously by signatures or established contracts.
- Empty and non-applicable documentation elements MUST NOT be created.

### Type and Field Documentation

- Each independent type, interface and data structure MUST have a description of its purpose.
- Each significant field MUST have an individual documentation comment immediately above its declaration.
- Field descriptions MUST define their meaning and purpose.
- Units of measurement, permitted values, requiredness, missing values and relationships with other fields MUST be explained when they are non-obvious or affect the contract.
- Descriptions of independent fields MUST NOT be combined into an ambiguous comment.
- Documentation MUST NOT repeat information expressed unambiguously by the type system.

### Constant Documentation

- Independent constants MUST have documentation comments immediately above their declarations.
- Descriptions MUST define the purpose of the constants.
- Units of measurement, constraints and reasons for selected values MUST be specified when significant.
- Shared default values and constraints MUST be placed according to [File Responsibility][file-responsibility].
- Obvious local immutable values MUST NOT require separate documentation solely because of their declaration mechanism.

## Code Organization

### Responsibilities and Encapsulation

- Program entities MUST comply with Single Responsibility and Separation of Concerns defined in [Principles][principles].
- Independent areas of logic, presentation, data access and infrastructure MUST be separated according to the project architecture.
- Responsibility boundaries and execution environments MUST be explicit.
- Internal state and implementation details MUST be accessible only to necessary consumers.
- Interactions between entities MUST occur through defined contracts.
- Related data and operations MUST be organized together according to their responsibility.
- Internal implementation details MUST NOT become part of the public contract without a functional requirement.

### Functions and Methods

- Functions and methods MUST have a defined purpose, input data and expected result.
- Significant side effects MUST be predictable and documented.
- Access to external state MUST correspond to the entity responsibility.
- Independent logic MUST be extracted into separate entities when doing so improves understanding, reuse or maintainability.
- Parameters MUST have unambiguous purposes.
- Optional parameters MUST have defined behavior when values are absent.
- Functions MUST NOT be divided solely to satisfy arbitrary line or parameter count restrictions.

### Control Flow

- Execution flow MUST be clear and predictable.
- Preconditions MUST be verified before operations that depend on them.
- Early returns MUST be used when they eliminate unnecessary nesting without compromising correctness.
- Conditions and loop termination criteria MUST be unambiguous.
- Logically related actions MUST retain their natural sequence.
- Data retrieval, validation, computation, side effects and completion MUST be organized according to their actual dependencies.
- Essential operations MUST NOT be hidden within obscure expressions.
- Unnecessary nesting and complexity in control structures MUST NOT be introduced.

### Dependencies and Scalability

- Dependencies MUST be explicit, necessary and consistent with architectural boundaries.
- Implementation MUST support functional expansion within the established architecture.
- Changes within one area of responsibility MUST limit their impact on independent areas.
- Interchangeable implementations MUST interact through consistent contracts when interchangeability is required.
- Data volume, operation volume and workload MUST be considered according to established usage scenarios.
- Significant architectural constraints affecting scalability MUST be identified and documented.
- Dependencies MUST NOT introduce unjustified cycles or prevent independent maintenance of entities.
- Scalability MUST NOT be achieved through unjustified abstractions, extensions, configuration or infrastructure for hypothetical future requirements.

## Type Safety and Contracts

- Code MUST use strict and unambiguous typing mechanisms within the capabilities of the language.
- Significant inputs, outputs, public entities and data structures MUST have explicitly defined types or equivalent contracts.
- Type inference MUST be used only when the resulting type is unambiguous and does not conceal an essential part of the contract.
- Types MUST represent the actual permitted values and data states.
- Missing values, empty collections and special states MUST be handled according to the contract.
- Unknown external data MUST be validated before use according to applicable Security requirements.
- Static typing MUST NOT substitute necessary runtime data validation.
- Undefined or excessively broad types MUST NOT replace available specific types without an established need.
- Unsafe conversions, forced type assertions and diagnostic suppressions MUST NOT be used to conceal type inconsistencies.
- Justified exceptions MUST be explained and preserve contract correctness.
- Specific typing mechanisms MUST comply with applicable language standards.

## State and Resource Management

- Each mutable state MUST have a defined owner.
- State modifications MUST occur through predictable mechanisms according to established contracts.
- Derived values MUST NOT introduce additional sources of truth without necessity.
- Data mutability and global state MUST be limited to established needs.
- Resources MUST have a defined acquisition, usage and release lifecycle.
- Asynchronous operations MUST account for completion, errors and cancellation where applicable to their purpose.
- Concurrent operations MUST ensure consistent access to shared data and resources.
- Timers, subscriptions, connections and other managed resources MUST be released according to their lifecycle.
- Operation completion or failure MUST NOT result in unjustified resource retention or inconsistent state.

## Error Handling

- Errors MUST be handled at the appropriate level of responsibility.
- Expected errors MUST be distinguished from unexpected failures when this affects their handling.
- Error information MUST support identification of its cause within available and permitted data.
- Propagated errors MUST retain necessary diagnostic context.
- Error recovery MUST preserve state and resource consistency.
- Errors MUST NOT be ignored or concealed without justification.
- Unsuccessful execution MUST NOT be presented as a successful result.
- Error mechanisms MUST NOT introduce unnecessary complexity into normal control flow.
- Error handling and diagnostic data MUST comply with applicable Security requirements.

## Code Smells

| Code Smell             | Potential Problem                                                |
| ---------------------- | ---------------------------------------------------------------- |
| God Object             | Combination of numerous independent responsibilities.            |
| Mixed Responsibilities | Violation of responsibility boundaries.                          |
| Long Method            | An execution sequence that is difficult to understand.           |
| Deep Nesting           | Unnecessary nesting.                                             |
| Magic Values           | Fixed values with non-obvious purposes.                          |
| Dead Code              | Unused implementation.                                           |
| Commented-out Code     | Obsolete implementation retained as comments.                    |
| Duplicate Code         | Unjustified duplication of logic.                                |
| Hidden Side Effects    | Non-obvious state changes.                                       |
| Tight Coupling         | Excessive dependencies between entities.                         |
| Circular Dependencies  | Cyclic dependencies.                                             |
| Leaky Abstraction      | Exposure of internal implementation details.                     |
| Feature Envy           | Excessive reliance on another entity's data or behavior.         |
| Shotgun Surgery        | The need to modify numerous independent areas for one operation. |
| Boolean Blindness      | Ambiguous purposes of boolean values.                            |
| Speculative Generality | Abstractions for unconfirmed future requirements.                |
| Error Swallowing       | Ignoring or concealing errors.                                   |
| Stale Comments         | Comments inconsistent with implementation.                       |
| Resource Leak          | Incorrect release of resources.                                  |

- Identified code smells MUST be evaluated against their actual context and applicable requirements.
- Confirmed issues MUST be addressed according to established permissions and task scope.
- A code smell MUST NOT automatically be considered proof of a defect or authorization to perform refactoring.

## Testability

- Implementation MUST support verification of essential program behavior.
- Contracts MUST define expected results and established errors.
- Tests, scripts and supporting tools MUST comply with applicable requirements of this standard.
- Tests MUST be organized according to the behavior being verified.
- Data preparation, action execution and result verification MUST be visually separated according to [Spacious Code][spacious-code].
- The purpose of test data and supporting entities MUST be clear.
- Test doubles MUST NOT provide false confirmation of actual implementation correctness.
- Testability MUST NOT be achieved by unjustified exposure of internal implementation details.
- Test creation and execution MUST comply with the applicable workflow and project permissions.
- Verification tool configuration MUST NOT be modified solely to conceal errors.

## Code Stability and Refactoring

- Changes MUST remain within the approved task scope.
- Unaffected program behavior MUST be preserved.
- Public contracts and existing consumers MUST be considered when modifying implementation.
- Changes to types, interfaces, dependencies and public entities MUST account for affected usage locations.
- File headers, comments, tests and related documentation MUST be updated when their described behavior changes.
- Refactoring MUST have an established purpose and comply with project permissions.
- Refactoring MUST preserve established behavior and contracts unless their modification is separately approved.
- Unaffected code MUST NOT be reformatted without necessity.
- Independent fixes, dependency changes and file reorganization MUST NOT be performed without corresponding justification and authorization.

## Procedures

### Create Code

Prerequisite: requirements, task scope, applicable standards and implementation authorization are defined.

1. Examine existing solutions, architectural boundaries and contracts.
2. Define the responsibilities of the new entities according to [File Responsibility][file-responsibility].
3. Define types, contracts and dependencies according to [Type Safety and Contracts][type-safety] and [Code Organization][code-organization].
4. Implement the functionality according to applicable requirements of this standard.
5. Organize source files according to [File Organization][file-organization] and [Code Formatting][formatting].
6. Prepare the necessary documentation and tests according to applicable requirements.
7. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: a correct, readable, documented and maintainable implementation that satisfies the established requirements.

### Modify Code

Prerequisite: the existing implementation, modification requirements, task scope and modification authorization are defined.

1. Examine the affected implementation, contracts and dependencies.
2. Determine necessary changes according to [Code Stability and Refactoring][stability].
3. Apply changes according to applicable requirements of this standard.
4. Update affected file headers, comments, contracts, tests and related documentation.
5. Assess preservation of unaffected behavior and public contracts within established permissions.
6. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: a modified implementation that satisfies the task requirements while preserving the integrity of unaffected code.

## Validation Criteria

| Criterion            | Condition                                                                             |
| -------------------- | ------------------------------------------------------------------------------------- |
| Principles           | All applicable [Principles][principles] are satisfied.                                |
| File Responsibility  | File responsibilities comply with [File Responsibility][file-responsibility].         |
| File Organization    | File organization complies with [File Organization][file-organization].               |
| File Header          | File headers reflect actual contents and comply with [File Header][file-header].      |
| Formatting           | Formatting complies with [Code Formatting][formatting].                               |
| Naming               | Names comply with [Naming][naming].                                                   |
| Documentation        | Comments and documentation comply with [Code Documentation][code-documentation].      |
| Code Organization    | Implementation complies with [Code Organization][code-organization].                  |
| Scalability          | Applicable requirements in [Dependencies and Scalability][scalability] are satisfied. |
| Type Safety          | Types and contracts comply with [Type Safety and Contracts][type-safety].             |
| State and Resources  | Requirements in [State and Resource Management][state-and-resources] are satisfied.   |
| Error Handling       | Error handling complies with [Error Handling][error-handling].                        |
| Code Smells          | Identified indications are evaluated according to [Code Smells][code-smells].         |
| Testability          | Requirements in [Testability][testability] are satisfied.                             |
| Stability            | Changes comply with [Code Stability and Refactoring][stability].                      |
| Applicable Standards | Applicable KISS, Security, language and project standards are satisfied.              |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Verification execution MUST comply with established permissions.
- Unexecuted checks MUST NOT be reported as successful.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[file-responsibility]: #file-responsibility
[file-organization]: #file-organization
[file-header]: #file-header
[dependency-groups]: #dependency-groups
[separators]: #semantic-separators
[public-interface]: #public-interface
[formatting]: #code-formatting
[file-format]: #file-format
[spacious-code]: #spacious-code
[line-organization]: #line-organization
[naming]: #naming
[code-documentation]: #code-documentation
[comments]: #comments
[function-documentation]: #function-and-method-documentation
[type-documentation]: #type-and-field-documentation
[constant-documentation]: #constant-documentation
[code-organization]: #code-organization
[responsibilities]: #responsibilities-and-encapsulation
[functions]: #functions-and-methods
[control-flow]: #control-flow
[scalability]: #dependencies-and-scalability
[type-safety]: #type-safety-and-contracts
[state-and-resources]: #state-and-resource-management
[error-handling]: #error-handling
[code-smells]: #code-smells
[testability]: #testability
[stability]: #code-stability-and-refactoring
[procedures]: #procedures
[create-code]: #create-code
[modify-code]: #modify-code
[validation]: #validation-criteria
