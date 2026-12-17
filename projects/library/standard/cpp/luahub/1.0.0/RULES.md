---
version: "1.0.0"
language: en
---

# C++

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [C++ Source Organization][source-organization]
   - [Program Modules][program-modules]
   - [Shared Declarations and Dependencies][shared-declarations]
- [File Organization][file-organization]
   - [File Responsibility][file-responsibility]
   - [File Header][file-header]
   - [Dependency Groups][dependency-groups]
   - [Semantic Separators][separators]
   - [Header Files][headers]
   - [Translation Units][translation-units]
- [Formatting][formatting]
   - [Source Format][source-format]
   - [Syntax][syntax]
   - [Spacious Code][spacious-code]
   - [Declaration Formatting][declaration-formatting]
   - [Automatic Formatting][automatic-formatting]
- [Naming][naming]
- [Namespaces][namespaces]
- [Variables and Constants][variables]
- [Type System][type-system]
   - [Type Inference][type-inference]
   - [Type Conversions][type-conversions]
   - [Optional Values][optional-values]
   - [Enumerations][enumerations]
- [Functions][functions]
   - [Parameter Passing][parameters]
   - [Return Values][return-values]
   - [Lambda Expressions][lambdas]
   - [Function Attributes and Specifiers][function-attributes]
- [Classes and Structures][classes]
   - [Class Organization][class-organization]
   - [Initialization][initialization]
   - [Special Member Functions][special-members]
   - [Inheritance and Polymorphism][inheritance]
- [Ownership and Lifetime][ownership]
   - [RAII][raii]
   - [Pointer Management][pointers]
   - [Borrowed Views][views]
   - [Copy and Move Semantics][copy-and-move]
- [Templates and Concepts][templates]
- [Operators and Control Flow][control-flow]
- [Containers and Algorithms][containers]
- [Strings and Text Data][strings]
- [Numeric Operations][numeric-operations]
- [Preprocessor][preprocessor]
- [Error Handling][error-handling]
   - [Error Contracts][error-contracts]
   - [Exceptions][exceptions]
   - [Exception Safety Guarantees][exception-safety]
   - [Interaction Boundaries][error-boundaries]
- [Concurrency and Asynchrony][concurrency]
   - [Threads][threads]
   - [Synchronization][synchronization]
   - [Cancellation][cancellation]
   - [Asynchronous Tasks][async]
- [Filesystem and Data][data]
- [Public Interfaces and ABI][abi]
- [Diagnostics][diagnostics]
- [Security][security]
- [Performance][performance]
- [Documentation][documentation]
- [Testing][testing]
- [Implementation Stability][stability]
- [Procedures][procedures]
   - [Create a Program Entity][create-entity]
   - [Modify a Program Entity][modify-entity]
- [Validation Criteria][validation]

## Terminology

| Term               | Definition                                                                                                                         |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| C++                | A general-purpose programming language supporting multiple programming paradigms.                                                  |
| Translation Unit   | A source file together with its included contents after preprocessing.                                                             |
| Header             | A file providing declarations and necessary definitions of program entities.                                                       |
| Implementation     | The realization of program contracts.                                                                                              |
| Module             | An independent program entity with a defined responsibility and interface.                                                         |
| C++ Module         | A language mechanism for organizing importable program units.                                                                      |
| Namespace          | A named scope organizing program entities.                                                                                         |
| Public Interface   | Program entities and contracts available to external consumers.                                                                    |
| ABI                | Application Binary Interface defining binary-level interaction between program entities.                                           |
| ODR                | One Definition Rule governing the number and consistency of program entity definitions.                                            |
| RAII               | Resource Acquisition Is Initialization, a mechanism binding resource management to object lifetime.                                |
| Ownership          | Responsibility for resource lifetime and release.                                                                                  |
| Borrowing          | Access to a resource without assuming responsibility for its release.                                                              |
| Lifetime           | The period during which an object exists or a resource remains valid.                                                              |
| View               | A non-owning representation of existing data.                                                                                      |
| Value Semantics    | Object organization based on independent values and their defined operations.                                                      |
| Move Semantics     | Transfer or relocation of state and resources through move operations.                                                             |
| Invariant          | A condition preserved by a valid implementation of a program entity.                                                               |
| Undefined Behavior | Behavior for which the language standard imposes no requirements.                                                                  |
| Template           | A parameterized definition of a program entity.                                                                                    |
| Concept            | A named constraint on template arguments.                                                                                          |
| Exception Safety   | Guarantees concerning state and resource integrity when exceptions occur.                                                          |
| Data Race          | Potentially concurrent conflicting actions, at least one of which is non-atomic, without the required happens-before relationship. |
| Deadlock           | A state of mutual waiting that prevents further execution.                                                                         |
| Cancellation       | An established mechanism for requesting termination of an operation.                                                               |
| Spacious Code      | Source organization with visual separation between independent semantic blocks.                                                    |
| File Header        | An extended comment describing file purpose and contents.                                                                          |

## Principles

| Principle              | Requirement                                                                                    |
| ---------------------- | ---------------------------------------------------------------------------------------------- |
| Modern C++             | Implementation MUST use appropriate standardized C++ capabilities.                             |
| Correctness            | Implementation MUST satisfy established contracts and requirements.                            |
| Type Safety            | Types and conversions MUST comply with [Type System][type-system].                             |
| Resource Safety        | Resource management MUST comply with [Ownership and Lifetime][ownership].                      |
| RAII                   | Managed resources MUST use lifetime-based automatic release whenever applicable.               |
| Explicit Ownership     | Ownership and borrowing MUST be unambiguously defined by program contracts.                    |
| Lifetime Safety        | References, pointers and views MUST remain within their valid lifetimes.                       |
| Value Semantics        | Independent values MUST take precedence over unjustified dynamic ownership.                    |
| Const Correctness      | Data mutability MUST correspond to actual contracts.                                           |
| Single Responsibility  | Each independent entity MUST have one cohesive responsibility.                                 |
| Encapsulation          | Internal implementation MUST have the minimum necessary accessibility.                         |
| Explicit Interfaces    | Program interfaces MUST define necessary types, constraints and behavior.                      |
| Single Source of Truth | Shared contracts and constant parameters MUST have one authoritative source.                   |
| Exception Safety       | Error handling MUST preserve established state and resource guarantees.                        |
| Thread Safety          | Concurrent execution MUST account for shared access and data lifetimes.                        |
| Native First           | Standard language and library capabilities MUST take precedence over unjustified alternatives. |
| Spacious Code          | Formatting MUST comply with [Spacious Code][spacious-code].                                    |
| Portability            | Implementation MUST account for supported platforms and compilers.                             |
| Performance            | Resource usage MUST correspond to actual performance requirements.                             |
| Scalability            | C++ implementations MUST support necessary expansion without unjustified complexity.           |
| Maintainability        | Implementation MUST support localized and predictable changes.                                 |
| Consistency            | Source organization, naming, typing and formatting MUST be consistent.                         |

## Compatibility

- New projects MUST use C++20 or a subsequent published C++ standard supported by their target environments.
- The selected C++ standard MUST correspond to project requirements, compiler capabilities and standard library support.
- Language and library features MUST account for all supported environments.
- Platform-specific capabilities MUST remain within their corresponding architectural responsibilities.
- Compiler extensions MUST be used only when an established need exists.
- Exception handling, RTTI, standard library and ABI configurations MUST correspond to project architecture.
- C++ Modules MUST account for compiler and build tool support.
- Experimental capabilities MUST NOT be introduced without an established architectural decision.
- Obsolete mechanisms MUST NOT be used for new implementations without compatibility requirements.
- Existing projects MUST NOT be migrated to another language standard without authorization.
- Third-party libraries MUST NOT be introduced without an established need.

| Standard               | Reference                              |
| ---------------------- | -------------------------------------- |
| C++                    | [ISO C++][iso-cpp]                     |
| C++ Guidelines         | [C++ Core Guidelines][core-guidelines] |
| Style and Organization | [Google C++ Style Guide][google-cpp]   |
| Language Reference     | [cppreference][cpp-reference]          |
| Formatting             | [Clang-Format][clang-format]           |
| Documentation          | [Doxygen][doxygen]                     |

## Resources

| Resource | File                                                |
| -------- | --------------------------------------------------- |
| Template | [module.tmp.hpp][header-template]                   |
| Template | [module.tmp.cpp][implementation-template]           |
| Template | [clang-format.tmp.yaml][formatter-template]         |
| Example  | [module.exm.hpp][header-example]                    |
| Example  | [module.exm.cpp][implementation-example]            |
| Example  | [types.exm.hpp][types-example]                      |
| Example  | [constants.exm.hpp][constants-example]              |
| Example  | [class.exm.hpp][class-header-example]               |
| Example  | [class.exm.cpp][class-implementation-example]       |
| Example  | [resource.exm.hpp][resource-header-example]         |
| Example  | [resource.exm.cpp][resource-implementation-example] |
| Example  | [threading.exm.cpp][threading-example]              |
| Example  | [clang-format.exm.yaml][formatter-example]          |

Templates MUST be completed according to the actual responsibilities of the created entities.

Illustrative names, values, dependencies, paths and configurations MUST be adapted to actual project requirements before use.

## C++ Source Organization

### Program Modules

- C++ source files MUST follow the established project structure without imposing a particular product architecture.
- Independent C++ program modules MUST have cohesive responsibilities and defined public interfaces.
- Where a module has its own directory, its primary header and implementation MUST use corresponding names.
- Header files and implementations MUST belong to the same responsibility area, even when public headers are distributed separately.
- Public headers MUST remain the authoritative declarations of their corresponding entities.
- Additional files MUST be created when independent internal responsibilities exist.
- Internal supporting entities MUST remain with their owning modules.
- Functional modules MUST use classes, namespaces or function collections according to actual requirements.
- Small supporting entities MUST remain within their corresponding implementations when independent modules are unnecessary.
- Empty implementation files MUST NOT be created for entities requiring only header definitions.
- Additional facades MUST NOT be introduced solely to formally establish public interfaces.
- Program modules MUST NOT be confused with the C++ language module mechanism described in [Translation Units][translation-units].

### Shared Declarations and Dependencies

- Shared types, constants and interfaces MUST have one authoritative definition.
- Local types, constants and supporting functions MUST remain within their corresponding implementation areas.
- Consumers MUST use the declared interfaces of corresponding entities.
- Dependencies MUST account for declaration visibility, linkage, initialization order and the lifetimes of interacting entities.
- Platform implementations MUST preserve the semantics of corresponding shared contracts.
- Platform resources MUST follow the acquisition and release contracts of their corresponding APIs.
- Platform headers and conditional compilation MUST remain within their necessary implementation responsibilities.
- Unjustified circular header dependencies MUST NOT be introduced.
- Additional interfaces and abstractions MUST NOT be created solely to separate dependencies.

## File Organization

### File Responsibility

| Extension | Responsibility                                                    |
| --------- | ----------------------------------------------------------------- |
| `.hpp`    | C++ header files.                                                 |
| `.cpp`    | C++ implementation files.                                         |
| `.h`      | C-compatible headers or headers prescribed by external contracts. |
| `.inl`    | Additional included implementations.                              |
| `.ixx`    | C++ module interface units in supported environments.             |
| `.cppm`   | C++ module interface units in supported environments.             |

- Authored C++ files MUST have one cohesive responsibility.
- New conventional C++ source files MUST use `.hpp` and `.cpp` extensions.
- Names and extensions prescribed by external technologies MUST retain their established formats.
- Public library headers MUST have defined locations and inclusion contracts.
- Implementations MUST remain separate from header declarations when this improves organization and complies with language requirements.
- Template and inline implementations MUST reside where their definitions are required.
- Files MUST NOT be separated solely to reduce line counts.

Authored source files MUST use the following relative section order.

| Order | Section            | Purpose                                          |
| ----: | ------------------ | ------------------------------------------------ |
|     1 | File Header        | Description of file purpose and contents.        |
|     2 | Directives         | Required file directives.                        |
|     3 | Dependencies       | Header dependencies and imports.                 |
|     4 | Local Declarations | Local types, constants and forward declarations. |
|     5 | Implementation     | Program entity definitions and implementations.  |

- Non-applicable sections MUST be omitted.
- Section order MUST account for language and build tool requirements.
- Declaration order MUST preserve necessary visibility and initialization sequences.
- Language mechanisms requiring specific declaration placement MUST take precedence over the general section order.

### File Header

Each independent authored C++ file MUST begin with an extended multi-line comment.

| Element     | Contents                               |
| ----------- | -------------------------------------- |
| Role        | Primary file responsibility.           |
| Name        | Name of the primary entity or file.    |
| Description | Concise description of its purpose.    |
| PUBLIC      | Public program entities and contracts. |
| PRIVATE     | Significant internal program entities. |

Visual frame:

```text
:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
```

- The role, name and description MUST always be present.
- `PUBLIC` and `PRIVATE` sections MUST be present when corresponding entities exist.
- Functions and methods MUST be listed with actual signatures and concise descriptions.
- Signatures MUST reflect significant qualifiers, constraints and types.
- Protected class members MUST be identified according to their actual accessibility.
- Entity visibility MUST correspond to the actual interface of the corresponding entity.
- Header file passports MUST describe provided declarations and contracts.
- Implementation file passports MUST describe implemented operations and significant internal entities.
- File headers MUST use the established project comment language.
- File headers MUST be updated when their described contents change.
- Mandatory license comments and special directives MUST retain their prescribed positions.
- Local variables and intermediate operations MUST NOT be listed.
- File headers MUST NOT contain change history or complete copies of entity documentation.

### Dependency Groups

Include directives and imports MUST be grouped according to their semantic purposes.

| Order | Marker        | Purpose                                          |
| ----: | ------------- | ------------------------------------------------ |
|     1 | HEADER        | Corresponding header of the implementation file. |
|     2 | STANDARD      | Standard C and C++ libraries.                    |
|     3 | EXTERNAL      | Third-party libraries.                           |
|     4 | TYPES         | Independent types.                               |
|     5 | CONSTANTS     | Independent constants.                           |
|     6 | CONFIGURATION | Configurations.                                  |
|     7 | INTERFACES    | Shared program interfaces.                       |
|     8 | MODULES       | Application modules.                             |
|     9 | UTILITIES     | Supporting program entities.                     |
|    10 | PLATFORM      | Platform-specific dependencies.                  |
|    11 | RESOURCES     | Other included resources.                        |

Marker format:

```cpp
// ########## STANDARD
```

- Each non-empty group MUST have its corresponding marker.
- Groups MUST retain their established relative order.
- The corresponding header MUST be included first in implementation files unless precompiled header or environment requirements prescribe another order.
- Each dependency MUST belong to one group according to its primary purpose.
- Dependency order MUST account for mandatory language, platform and configuration requirements.
- Standard and system headers MUST use their established inclusion syntax.
- Internal headers MUST use consistent inclusion paths.
- Each file MUST directly include the dependencies necessary for its implementation and declarations.
- Forward declarations MUST be used when complete definitions are unnecessary and the corresponding declarations are permitted.
- Implementation MUST NOT rely on incidental availability of transitive dependencies.
- Empty groups and unjustified duplicate inclusions MUST NOT be created.
- Unused dependencies MUST NOT be retained without an established reason.

### Semantic Separators

Independent dependency, declaration and implementation sections MUST be separated by the following single-line comment.

```cpp
/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */
```

- Separators MUST be used between existing independent sections.
- Separator spacing MUST comply with [Spacious Code][spacious-code].
- The file header MUST be separated from the following section by established spacing without an additional separator.
- Separators MUST NOT be used between ordinary statements.
- Separators MUST NOT create empty sections.

### Header Files

- Headers MUST be self-contained within their established inclusion contracts.
- Each conventional header MUST have protection against repeated inclusion.
- `#pragma once` MUST be used by default when supported by target compilers.
- Standard include guards MUST be used when portability requirements or environment characteristics make `#pragma once` unsuitable.
- Include guards MUST have unique names within their applicable inclusion environment.
- Public declarations MUST include necessary types, qualifiers and constraints.
- Public contract documentation MUST reside directly above corresponding declarations.
- Template and inline function definitions MUST remain available according to language requirements.
- Variable definitions in headers MUST comply with linkage and ODR requirements.
- Headers MUST NOT contain global `using namespace` directives.
- Headers MUST NOT expose internal dependencies without necessity.
- Forward declarations MUST NOT replace required complete definitions.
- Headers MUST NOT include ordinary `.cpp` implementation files without an explicitly established build mechanism.

### Translation Units

- Translation units MUST have defined responsibilities.
- Definitions MUST correspond to their associated declarations.
- Program entities MUST comply with ODR.
- Internal functions and objects MUST have the minimum necessary linkage scope.
- Translation-unit-local entities MUST use unnamed namespaces or another appropriate internal linkage mechanism.
- Template definitions MUST be available at required instantiation locations or through established explicit instantiations.
- C++ Modules MUST have defined interface and implementation units according to their selected organization.
- Exported module entities MUST correspond to the actual public interface.
- Implementation MUST NOT create conflicting definitions across translation units.
- Global objects with dependent dynamic initialization order MUST NOT be introduced without an established correctness mechanism.

## Formatting

### Source Format

| Parameter           | Requirement                                                    |
| ------------------- | -------------------------------------------------------------- |
| Encoding            | UTF-8 without BOM.                                             |
| Line Endings        | LF.                                                            |
| Final Newline       | One terminating newline.                                       |
| Indentation         | Three spaces per nesting level.                                |
| Tabs                | Tabs are not used for formatting.                              |
| Trailing Whitespace | No insignificant trailing whitespace.                          |
| Braces              | Allman Style.                                                  |
| Statements          | One independent statement per line.                            |
| Pointer Alignment   | `Type *pointer`.                                               |
| Reference Alignment | `Type &reference`.                                             |
| Const Qualification | According to [Declaration Formatting][declaration-formatting]. |

- Authored source files MUST comply with the established format.
- Significant string literal characters MUST be preserved.
- Formatting MUST NOT alter program semantics.
- Third-party and generated files MUST NOT be reformatted solely to satisfy authored source formatting requirements.

### Syntax

- Opening braces of functions, classes, structures, namespaces and control structures MUST appear on separate lines.
- Closing braces MUST correspond to the indentation of their containing declarations or control structures.
- Conditions and loops MUST use braces even when their bodies contain one statement.
- Independent statements MUST occupy separate lines.
- `else` branches and `catch` handlers MUST begin on separate lines.
- Compound control structures MUST retain continuous semantic organization.
- Operators MUST use spacing appropriate to their syntactic roles.
- Separator commas MUST be followed by spaces or newlines.
- Long declarations and expressions MUST be wrapped according to their semantic structure.
- Related short expressions MUST remain on one line when readable.
- Empty bodies MUST retain compact organization when appropriate to their syntax and purpose.
- Initialization lists MUST use formatting corresponding to their structure.
- Compact initializers MUST retain compact organization.
- Essential operations MUST NOT be combined into obscure expressions solely to shorten the code.
- Arbitrary line length limits MUST NOT be introduced without project requirements.

### Spacious Code

| Area                                                            | Number of Blank Lines |
| --------------------------------------------------------------- | --------------------: |
| After the file header                                           |                     2 |
| Between dependency groups                                       |                     2 |
| Before a semantic separator                                     |                     2 |
| After a semantic separator                                      |                     2 |
| Between independent functions                                   |                     2 |
| Between independent method definitions                          |                     2 |
| Between independent class access sections                       |                     2 |
| At the beginning and end of a non-empty function body           |                     1 |
| At the beginning and end of a non-empty method body             |                     1 |
| At the beginning and end of a non-empty class body              |                     1 |
| At the beginning and end of a non-empty structure body          |                     1 |
| At the beginning and end of a non-empty namespace               |                     1 |
| At the beginning and end of a multi-line control structure body |                     1 |
| Inside a control structure body containing one simple statement |                     0 |
| After a class access specifier                                  |                     1 |
| Between documented fields                                       |                     1 |
| Between documented method declarations                          |                     1 |
| Between independent constants                                   |                     1 |
| Between independent semantic actions                            |                     1 |
| Between a control structure and an adjacent independent action  |                     1 |
| Before each standalone `if` statement                            |                     1 |
| Between independent field groups                                |                     1 |
| Between documentation and its corresponding declaration         |                     0 |
| Between related short statements                                |                     0 |
| Between homogeneous undocumented fields                         |                     0 |
| Between related initializer elements                            |                     0 |

- Spacing requirements MUST apply at every nesting level.
- Each standalone `if` statement MUST have at least one preceding blank line, including after a directly related declaration or call and at the beginning of a block body. This requirement MUST take precedence over compact single-statement block spacing.
- `else if` continuations MUST remain part of a continuous conditional chain; a blank line MUST NOT separate `else` from its associated `if`.
- Non-empty independent function and method bodies MUST preserve internal blank lines even when they contain only one statement.
- Documentation and its corresponding declaration MUST be treated as one semantic group.
- Related declarations MUST retain meaningful grouping.
- When multiple spacing requirements apply to the same boundary, the largest applicable interval MUST be used without accumulation, except where an explicit spacing exception applies.
- Simple initializers MUST retain compact organization.
- Empty blocks MUST NOT contain decorative blank lines.
- Blank lines MUST NOT be inserted mechanically between every statement.

### Declaration Formatting

- Types and declared entity names MUST be separated by appropriate whitespace.
- Pointer and reference symbols MUST reside alongside the declared entity names.
- The `const` qualifier of a base type MUST precede that type.
- Pointer qualifiers MUST correspond to their actual qualification levels.
- Method qualifiers MUST follow parameter lists according to C++ syntax.
- Short parameter lists MUST retain compact organization.
- Multi-line parameter lists MUST use consistent indentation and semantic grouping.
- Multi-line constructor initializer lists MUST place independent initializers on separate lines.
- Complex conditions MUST be wrapped according to their semantic structure.
- Class access specifiers MUST use consistent placement relative to the containing class declaration.
- Each independent variable MUST be declared separately.
- Pointers, references and ordinary values MUST NOT be combined into ambiguous declarations.

Qualification formats:

| Declaration            | Format                      |
| ---------------------- | --------------------------- |
| Readonly Reference     | `const Type &reference`     |
| Mutable Reference      | `Type &reference`           |
| Pointer                | `Type *pointer`             |
| Pointer to Const       | `const Type *pointer`       |
| Const Pointer          | `Type *const pointer`       |
| Const Pointer to Const | `const Type *const pointer` |
| Rvalue Reference       | `Type &&reference`          |

### Automatic Formatting

- Projects MUST use consistent formatting configurations.
- `.clang-format` MUST be used when Clang-Format is the established formatting tool.
- Formatter configuration MUST correspond to the installed tool version.
- Formatters MUST preserve Allman Style, three-space indentation, established line wrapping and pointer alignment.
- Requirements unsupported by automatic formatters MUST be maintained through other established mechanisms or manual source organization.
- Automatic formatting MUST preserve program semantics and significant dependency order.
- Formatters MUST NOT be treated as complete verification of this standard.
- Unaffected source files MUST NOT be automatically reformatted without authorization.

## Naming

| Entity               | Format           | Example               |
| -------------------- | ---------------- | --------------------- |
| Class                | PascalCase       | `DocumentStorage`     |
| Struct               | PascalCase       | `DocumentData`        |
| Type Alias           | PascalCase       | `DocumentId`          |
| Concept              | PascalCase       | `Serializable`        |
| Namespace            | lowercase        | `document`            |
| Nested Namespace     | lowercase        | `document::storage`   |
| Function             | camelCase        | `parseDocument`       |
| Method               | camelCase        | `getContent`          |
| Variable             | camelCase        | `documentName`        |
| Parameter            | camelCase        | `filePath`            |
| Public Field         | camelCase        | `documentId`          |
| Private Field        | camelCase + `_`  | `documents_`          |
| Independent Constant | kPascalCase      | `kSettingsVersion`    |
| Macro                | UPPER_SNAKE_CASE | `APP_DEBUG`           |
| Enum                 | PascalCase       | `DocumentStatus`      |
| Enum Member          | camelCase        | `published`           |
| Template Parameter   | PascalCase       | `T`, `TValue`         |
| Module Directory     | PascalCase       | `DocumentStorage/`    |
| Functional Area      | lowercase        | `settings/`           |
| Header File          | PascalCase       | `DocumentStorage.hpp` |
| Implementation File  | PascalCase       | `DocumentStorage.cpp` |
| Entrypoint           | Established name | `Main.cpp`            |

- Names MUST use English and reflect actual entity purposes.
- Function and method names MUST reflect the actions performed.
- Boolean names MUST express states or conditions unambiguously.
- Collection names MUST indicate the multiplicity of their contents.
- Type names MUST reflect the semantics of their contracts.
- File names MUST correspond to their primary responsibilities.
- Identical concepts MUST use consistent names within the same semantic context.
- Names defined by external contracts MUST retain their prescribed formats.
- Local immutable values MUST NOT automatically use independent constant naming conventions.
- Ordinary classes MUST NOT receive mandatory prefixes or suffixes solely to identify their declaration syntax.
- Identifiers reserved by C++ or target environments MUST NOT be used for authored entities.
- Unjustified abbreviations, ambiguous designations and misleading names MUST NOT be used.

## Namespaces

- Project entities MUST belong to defined namespaces when required to prevent naming conflicts or organize public interfaces.
- Namespaces MUST correspond to the semantic organization of the project.
- Nested namespaces MUST be used when independent responsibility areas exist.
- Nested namespace syntax MUST correspond to the supported C++ standard.
- Internal entities MUST use appropriate linkage restriction mechanisms.
- Namespace aliases MUST be used when they improve readability.
- Local `using` declarations MUST have the minimum necessary scope.
- Namespaces MUST NOT be created solely to reproduce every filesystem directory level.
- Global `using namespace std` directives MUST NOT be used.
- Namespace `std` MUST NOT be extended beyond cases explicitly permitted by the C++ standard.

## Variables and Constants

- Variables MUST have the minimum necessary scope.
- Values MUST be initialized before their first use.
- Declarations MUST maintain a clear relationship with their corresponding usage.
- `const` MUST be used for values and operations that are not intended to modify their corresponding data.
- `constexpr` MUST be used for suitable constants and computations when compile-time capability is required or beneficial.
- `consteval` MUST be used when a contract requires compile-time evaluation.
- `constinit` MUST be used when guaranteed static initialization is required for objects with applicable storage duration.
- Initialization mechanisms MUST correspond to actual type and constructor semantics.
- Initialization MUST account for narrowing conversions.
- Shared constraints, default values and reusable parameters MUST have one authoritative source.
- Independent constants MUST reside according to their responsibilities.
- Mutable state MUST have defined owners.
- Objects with static storage duration MUST account for initialization and destruction order.
- Reference variables MUST have established valid lifetimes.
- Uninitialized values MUST NOT be used.
- Unjustified global mutable state MUST NOT be introduced.
- Unexplained fixed values MUST NOT replace necessary named parameters.
- Macros MUST NOT replace typed constants when language mechanisms are sufficient.

## Type System

- Types MUST reflect actual data purposes.
- Program contracts MUST use types corresponding to permitted values and operations.
- Significant units, ranges and special states MUST be defined by their contracts.
- Independent types MUST be used when they prevent mixing semantically incompatible values.
- Standard types MUST take precedence over unjustified custom alternatives.
- Types MUST account for platform differences in size, representation and alignment.
- Fixed-width numeric types MUST be used when exact widths are required and corresponding types are available.
- Type selection MUST NOT depend exclusively on minimum representation size.
- Unjustified general-purpose types MUST NOT replace known specific contracts.

### Type Inference

| Mechanism        | Purpose                                                              |
| ---------------- | -------------------------------------------------------------------- |
| `auto`           | Type deduction from initialization or corresponding context.         |
| `decltype`       | Type determination according to expression rules.                    |
| `decltype(auto)` | Type deduction using decltype semantics.                             |
| `auto &`         | Reference type deduction.                                            |
| `const auto &`   | Readonly reference type deduction.                                   |
| `auto &&`        | Reference type deduction with applicable reference collapsing rules. |

- Type inference MUST be used when it preserves unambiguous contracts and improves readability.
- Public functions MUST have explicitly defined return types except when deduction is part of their necessary template semantics.
- `auto` usage MUST account for copying, references and qualifiers.
- `decltype(auto)` MUST be used only when its specific deduction semantics are necessary.
- Reference types MUST be preserved when required by their contracts.
- Type inference MUST NOT conceal significant ownership, lifetime or representation characteristics.
- Obvious local types MUST NOT receive redundant annotations without practical necessity.

### Type Conversions

| Mechanism          | Purpose                                                                               |
| ------------------ | ------------------------------------------------------------------------------------- |
| `static_cast`      | Explicit conversion according to applicable type rules.                               |
| `dynamic_cast`     | Runtime-checked conversions where applicable within polymorphic hierarchies.          |
| `const_cast`       | Modification of supported cv-qualification.                                           |
| `reinterpret_cast` | Low-level conversions with implementation and representation constraints.             |
| `std::bit_cast`    | Transfer of object representation between compatible types according to its contract. |

- Conversions MUST use mechanisms corresponding to their actual semantics.
- Potentially narrowing conversions MUST account for permitted value ranges.
- Checked conversion results MUST be processed according to their contracts.
- Pointer conversions MUST account for alignment, object lifetime and access rules.
- Low-level conversions MUST have established reasons.
- `const_cast` MUST NOT be used to modify objects originally defined as const.
- `reinterpret_cast` MUST NOT be treated as a general-purpose safe data conversion mechanism.
- C-style casts MUST NOT be used for new C++ implementations without established compatibility requirements.
- Explicit conversions MUST NOT conceal incompatible program contracts.

### Optional Values

| Construct            | Purpose                                                       |
| -------------------- | ------------------------------------------------------------- |
| `std::optional<T>`   | A value that can be absent.                                   |
| `T *`                | Pointer access with a defined object availability contract.   |
| `std::variant<T...>` | One of a defined set of alternative value types.              |
| `std::monostate`     | An explicit empty alternative within a corresponding variant. |
| `nullptr`            | Null pointer value.                                           |

- Absent values MUST have unambiguous representations.
- Optional values MUST be checked before operations requiring their presence.
- Alternative states MUST have defined contracts.
- `std::variant` usage MUST account for `valueless_by_exception` when applicable.
- Null pointers MUST use `nullptr`.
- Numeric and string values MUST NOT serve as implicit absence indicators without an established contract.
- Optional values MUST NOT be dereferenced without establishing their availability.
- Invalid states MUST NOT be represented as valid values solely to simplify processing.

### Enumerations

- `enum class` MUST take precedence for new independent enumerations.
- Enumerations MUST represent defined sets of permitted values.
- Underlying numeric types MUST be explicitly specified when required by storage, transmission or ABI contracts.
- Numeric values MUST be explicitly specified when they form part of external contracts.
- Enumeration values MUST remain stable when used in persistent data and public protocols.
- Incoming numeric values MUST be validated before being treated as domain-specific enumeration states.
- Bit flags MUST have defined combination semantics and corresponding operations.
- Unjustified implicit conversions from enumerations to numeric values MUST NOT be used.
- Unscoped enumerations MUST NOT replace `enum class` without compatibility requirements or necessary semantics.

## Functions

- Each independent function MUST have one cohesive responsibility.
- Parameters and results MUST have unambiguous types.
- Functions MUST have defined preconditions and result guarantees where applicable.
- Significant side effects MUST be predictable and documented.
- Free functions MUST be used when corresponding operations do not require class state or class membership.
- Overloads MUST represent consistent variants of the same operation.
- Default parameter values MUST comply with actual contracts.
- Independent logic MUST be extracted into separate functions when doing so improves understanding, reuse or maintainability.
- Functions MUST NOT be separated solely to satisfy arbitrary line count restrictions.
- Unjustified numbers of interdependent parameters MUST NOT replace clearer independent contracts.
- Overloads MUST NOT introduce ambiguous operation semantics.

### Parameter Passing

| Construct            | Purpose                                                               |
| -------------------- | --------------------------------------------------------------------- |
| `T`                  | Passing an independent value or acquiring value ownership.            |
| `const T &`          | Borrowed readonly access to an existing object.                       |
| `T &`                | Borrowed mutable access to an existing object.                        |
| `const T *`          | Non-owning readonly access with a defined pointer contract.           |
| `T *`                | Non-owning mutable access with a defined pointer contract.            |
| `T &&`               | Passing an object for moving or another established rvalue operation. |
| `std::unique_ptr<T>` | Transfer of exclusive ownership.                                      |
| `std::shared_ptr<T>` | Acquisition or transfer of shared ownership.                          |
| `std::string_view`   | Borrowed string representation.                                       |
| `std::span<T>`       | Borrowed representation of a contiguous sequence.                     |

- Parameter passing MUST correspond to ownership, mutability and lifetime requirements.
- Small, inexpensive-to-copy values MUST be passed by value when appropriate to their contracts.
- Borrowed access to larger objects MUST use const references or suitable views when independent copies are unnecessary.
- Mutable references MUST be used only when modification of the supplied object is permitted.
- Pointer parameters MUST define whether `nullptr` is permitted.
- Smart pointer parameters MUST express required ownership semantics.
- Asynchronous operation parameters MUST account for the lifetimes of supplied data.
- Forwarding references MUST be used only when corresponding forwarding semantics are necessary.
- Shared ownership MUST NOT be introduced solely to provide temporary object access.
- Borrowed access MUST NOT persist beyond the valid lifetime of the underlying data.

### Return Values

- Returned values MUST comply with established contracts.
- Independent results MUST be returned by value when appropriate to their purposes.
- Reference and pointer results MUST have defined ownership and lifetime contracts.
- Optional results MUST use appropriate absence representations.
- Multiple related results MUST use defined structural contracts when doing so improves understanding.
- Output parameters MUST be used only when required by interface or behavior constraints.
- Returned results MUST remain valid after function completion according to their contracts.
- Return value organization MUST account for copy elision.
- Functions MUST NOT return dangling references, pointers or views of local objects.
- `std::move` MUST NOT be applied to returned local objects when unnecessary and when doing so prevents applicable copy elision.

### Lambda Expressions

- Lambda expressions MUST represent local callable entities with defined responsibilities.
- Captures MUST correspond to lifetime and ownership requirements.
- Return types MUST be explicitly defined when deduction is insufficient for unambiguous contracts.
- Generic lambdas MUST be used when corresponding generic semantics are required.
- `mutable` MUST be used only when captured values need modification.
- Asynchronous and stored callbacks MUST have safe captures.
- Capturing `this` MUST account for the actual lifetime of the corresponding object.
- Simple local lambdas MUST retain compact organization.
- Multi-line lambda bodies MUST comply with [Spacious Code][spacious-code].
- Unjustified default captures MUST NOT be used for long-lived callable entities.
- Lambdas MUST NOT replace independent functions when the corresponding logic has a separate responsibility.

### Function Attributes and Specifiers

| Mechanism        | Purpose                                                                  |
| ---------------- | ------------------------------------------------------------------------ |
| `[[nodiscard]]`  | Identification of results whose omission can violate contracts.          |
| `[[noreturn]]`   | Identification of functions that do not return control to their callers. |
| `[[deprecated]]` | Identification of deprecated program contracts.                          |
| `noexcept`       | A contract under which exceptions do not escape the function normally.   |
| `constexpr`      | Support for compile-time evaluation according to language requirements.  |
| `inline`         | Definition and linkage semantics governed by language rules.             |

- Attributes and specifiers MUST correspond to actual function behavior.
- `[[nodiscard]]` MUST be used for results whose omission can cause incorrect operation handling.
- `noexcept` MUST be used only when its corresponding contract is established.
- `constexpr` MUST be used when compile-time evaluation capability has a defined purpose.
- Deprecated public contracts MUST have appropriate deprecation declarations when gradual replacement is required.
- `inline` MUST be used according to language semantics and definition requirements.
- Attributes MUST NOT be introduced solely as decorative declaration elements.
- `inline` MUST NOT be treated as a guarantee of compiler function inlining.
- `noexcept` MUST NOT be introduced without accounting for performed operations and possible exceptions.

## Classes and Structures

- `struct` MUST be preferred for data structures and entities with open state semantics.
- `class` MUST be preferred for entities requiring managed invariants, encapsulation or corresponding behavior.
- Each independent entity MUST have defined construction, usage and destruction contracts.
- Internal state MUST have the minimum necessary accessibility.
- Class operations MUST preserve established invariants.
- Classes MUST be used only when corresponding object responsibilities exist.
- Classes MUST NOT be introduced solely to group functions.
- Internal state MUST NOT become public solely to simplify external access.

### Class Organization

| Order | Area                               |
| ----: | ---------------------------------- |
|     1 | Public nested types and constants. |
|     2 | Constructors and destructor.       |
|     3 | Special copy and move operations.  |
|     4 | Public operations.                 |
|     5 | Protected contracts.               |
|     6 | Internal types and constants.      |
|     7 | Internal operations.               |
|     8 | Internal state.                    |

- Public interfaces MUST have predictable organization.
- Class members MUST be grouped according to accessibility and purpose.
- Necessary declaration and initialization order MUST take precedence over formal area placement.
- Significant fields MUST have individual documentation.
- Methods that do not modify observable object state MUST use `const` when appropriate to their contracts.
- `mutable` MUST be limited to established logical constness requirements or another defined purpose.
- Static operations MUST be used when instance state is unnecessary and the operation belongs to the class responsibility.
- Unjustified public getters and setters MUST NOT be created for every internal field.

### Initialization

- Constructors MUST establish valid initial object states.
- Fields MUST have defined initialization mechanisms.
- Member initialization MUST account for actual declaration order.
- Constructor initializer lists MUST remain consistent with actual initialization order.
- Default member initializers MUST be used when they correspond to all applicable constructors.
- Constructors MUST use `explicit` when implicit conversion is not part of their contracts.
- Initialization failures MUST have defined handling behavior.
- Resources acquired during partially completed construction MUST be released through appropriate automatic mechanisms.
- Two-phase initialization MUST NOT be introduced without corresponding functional necessity.
- Objects MUST NOT expose invalid partially initialized states to external consumers.

### Special Member Functions

- The Rule of Zero MUST take precedence for classes whose members provide necessary resource management.
- Classes managing resources independently MUST account for all special copy, move and destruction operations.
- The need for the Rule of Five MUST be determined by actual ownership contracts.
- `= default` MUST be used when compiler-generated behavior satisfies the corresponding contract.
- `= delete` MUST be used for explicitly prohibited operations.
- Copying MUST preserve intended state and resource semantics.
- Moving MUST preserve the valid state of the source object according to its contract.
- Assignment operations MUST account for self-assignment when applicable.
- Destructors MUST release resources owned by their objects.
- Destructors MUST NOT allow exceptions to escape.
- Special member functions MUST NOT be manually implemented without corresponding necessity.

### Inheritance and Polymorphism

- Inheritance MUST have an established functional purpose.
- Public inheritance MUST preserve substitutability contracts.
- Virtual operations MUST have unambiguous contracts.
- Virtual method overrides MUST use `override`.
- `final` MUST be used when restricting further inheritance or overriding has an established purpose.
- Base classes permitting destruction through base pointers MUST provide appropriate accessible virtual destructors.
- Base classes prohibiting such destruction MUST enforce corresponding destruction contracts.
- Polymorphic objects MUST be passed without unintended object slicing.
- Virtual function calls during construction and destruction MUST account for their special C++ semantics.
- Composition MUST take precedence over unjustified inheritance hierarchies.
- Inheritance MUST NOT be introduced solely to reuse small implementation fragments.
- Unsafe downcasts MUST NOT replace correct polymorphic contracts.

## Ownership and Lifetime

Each managed resource MUST have a defined owner and lifecycle.

### RAII

- Resource management MUST use RAII when resource lifetime can be represented by an owning object's lifetime.
- Ownership MUST be established when a resource is acquired.
- Resource release MUST occur when the owner's lifetime ends.
- Release mechanisms MUST correspond to the specific acquisition mechanisms.
- Early returns and exceptions MUST preserve correct resource release.
- Partially acquired resources MUST have established automatic cleanup mechanisms.
- Custom RAII wrappers MUST be used when suitable existing resource owners are unavailable.
- RAII wrappers MUST define permitted copy and move operations.
- RAII wrappers MUST account for invalid and empty resource states.
- Borrowed resources MUST NOT be released by entities that do not own them.
- Resource release MUST NOT depend exclusively on reaching the final statement of a function.

### Pointer Management

| Mechanism         | Purpose                                                       |
| ----------------- | ------------------------------------------------------------- |
| Value             | An independent object with automatic lifetime management.     |
| `std::unique_ptr` | Exclusive ownership of a dynamically managed object.          |
| `std::shared_ptr` | Shared ownership of a dynamically managed object.             |
| `std::weak_ptr`   | Non-owning access to an object with shared ownership.         |
| Reference         | Borrowed object access.                                       |
| Raw Pointer       | Pointer access with an explicitly defined ownership contract. |

- Ordinary values and automatic lifetime management MUST take precedence over unjustified dynamic allocation.
- `std::unique_ptr` MUST take precedence when exclusive dynamic ownership is required.
- `std::shared_ptr` MUST be used only when shared ownership is required.
- `std::weak_ptr` MUST be used when non-owning access to shared ownership is required.
- Standard smart pointers MUST be created using `std::make_unique` or `std::make_shared` when their construction mechanisms satisfy resource requirements.
- Custom deleters MUST correspond to their managed resources.
- Raw pointers MUST be treated as non-owning by default.
- Exceptions to non-owning raw pointer semantics MUST be explicitly defined by their contracts.
- Results of `std::weak_ptr::lock()` MUST account for possible object absence.
- Shared ownership MUST account for potential ownership cycles.
- `std::shared_ptr` MUST NOT be treated as a guarantee of thread safety for the managed object.
- Direct `new`, `delete`, `new[]` and `delete[]` operations MUST NOT be used in application implementations without established low-level requirements.
- One resource MUST NOT be assigned to multiple independent owners that release it separately.

### Borrowed Views

- References, pointers, iterators and views MUST be used only while their corresponding data remains valid.
- `std::string_view` MUST be used for borrowed string access when its semantics satisfy the contract.
- `std::span` MUST be used for suitable borrowed contiguous sequence representations.
- Views MUST account for modification and reallocation of their underlying containers.
- Long-lived operations MUST retain owned values or another established lifetime extension mechanism.
- Returned views MUST have defined validity conditions.
- `std::string_view::data()` MUST NOT be treated as a guarantee of null termination.
- Views MUST NOT outlive their underlying data.
- Non-owning views MUST NOT replace necessary resource owners.

### Copy and Move Semantics

- Copying MUST be used when independent state is required.
- Moving MUST be used when transfer of resources or state is intended.
- `std::move` MUST be applied only when movement is intentionally permitted.
- `std::forward` MUST comply with forwarding reference semantics.
- Moved-from objects MUST be used only according to their guaranteed post-move states.
- Owning entities MUST have defined copy semantics.
- Copying large objects MUST account for actual necessity and operation cost.
- Moving MUST NOT be treated as a guaranteed inexpensive operation for arbitrary types.
- `std::move` MUST NOT be mechanically applied to all passed and returned values.
- Moved-from objects MUST NOT be assumed to contain empty states unless guaranteed by their contracts.

## Templates and Concepts

- Templates MUST represent actual generic implementation requirements.
- Template parameters MUST have defined semantic contracts.
- Concepts and `requires` expressions MUST be used to express necessary constraints in supported language versions.
- Constraints MUST reflect operations and properties actually required by their implementations.
- Template interfaces MUST have unambiguous parameter organization.
- `if constexpr` MUST be used when conditional compile-time behavior is required.
- Specializations MUST have defined functional purposes.
- Explicit instantiations MUST be used only when required by implementation organization.
- Standard type traits and concepts MUST take precedence over unjustified custom alternatives.
- Template contract violations MUST provide sufficient diagnostic information.
- Template implementations MUST account for compilation cost and generated code size.
- Templates MUST NOT replace sufficient concrete types without a corresponding benefit.
- Complex metaprogramming mechanisms MUST NOT be introduced without established functional requirements.
- SFINAE MUST NOT replace clearer Concepts when corresponding semantics and compiler support are sufficient.

## Operators and Control Flow

- Conditions MUST express actual operation requirements.
- Preconditions MUST be verified before dependent operations.
- Early returns MUST be used when they eliminate unnecessary nesting without compromising correctness.
- Loops MUST have defined termination conditions.
- Iteration mechanisms MUST correspond to the nature of processed data.
- `switch` branches MUST have defined termination behavior.
- Intentional fallthrough MUST use `[[fallthrough]]` when applicable.
- Finite enumerations and variants MUST account for all states requiring processing.
- Ternary operators MUST be limited to understandable selections between simple expressions.
- Overloaded operators MUST preserve expected operation semantics.
- Expression evaluation MUST account for language sequencing guarantees.
- Statements MUST NOT depend on unspecified evaluation order where correctness requires a particular order.
- Significant side effects MUST NOT be concealed within obscure compound expressions.
- Unjustified nested ternary expressions MUST NOT be introduced.
- `goto` MUST NOT be used without an established low-level requirement.
- Operator overloading MUST NOT introduce unexpected application semantics.

## Containers and Algorithms

| Mechanism             | Purpose                                                               |
| --------------------- | --------------------------------------------------------------------- |
| `std::array`          | Fixed-size sequence.                                                  |
| `std::vector`         | Dynamic contiguous sequence.                                          |
| `std::deque`          | Sequence supporting corresponding access and end insertion semantics. |
| `std::map`            | Ordered key-value collection.                                         |
| `std::unordered_map`  | Hash-based key-value collection.                                      |
| `std::set`            | Ordered collection of unique values.                                  |
| `std::unordered_set`  | Hash-based collection of unique values.                               |
| `std::list`           | Linked collection when its specific properties are required.          |
| `std::queue`          | Queue adapter.                                                        |
| `std::stack`          | Stack adapter.                                                        |
| `std::priority_queue` | Priority-based queue adapter.                                         |

- Containers MUST be selected according to actual operations, data volumes and reference stability requirements.
- `std::vector` MUST take precedence for ordinary dynamic sequences when its properties satisfy the corresponding contract.
- Fixed-size sequences MUST use appropriate typed representations.
- Standard algorithms MUST be used when they provide understandable and correct implementations.
- Range-based `for` MUST be used when direct sequential element access is sufficient.
- Ranges MUST be used when their capabilities provide corresponding benefits and are supported.
- Iterators MUST comply with the requirements of their corresponding containers and algorithms.
- Container modifications MUST account for invalidation of references, pointers and iterators.
- Indexed access MUST have established valid bounds.
- Comparisons, hashing and predicates MUST preserve the contracts required by their corresponding mechanisms.
- Sorting operations MUST use valid ordering relationships.
- Capacity reservation MUST be used when a justified expected size exists.
- Long-lived collections MUST have appropriate limits or accumulated data release mechanisms.
- Unjustified collection copies MUST NOT be introduced.
- Complex transformation chains MUST NOT replace clearer loops without corresponding benefits.
- Custom containers and algorithms MUST NOT be introduced when sufficient standard alternatives exist.

## Strings and Text Data

- Text data MUST have defined encoding contracts.
- `std::string` MUST be used for owning character sequences when its text or byte representation satisfies the selected contract.
- `std::wstring`, `std::u8string`, `std::u16string` and `std::u32string` MUST be selected according to actual representation and interface requirements.
- Borrowed strings MUST comply with [Borrowed Views][views].
- Encoding conversions MUST have defined behavior for invalid input data.
- Unicode operations MUST distinguish bytes, code units, code points and grapheme clusters according to actual operation requirements.
- API interactions MUST account for null-termination requirements.
- String formatting MUST use appropriate type-aware mechanisms.
- Text sizes MUST account for actual measurement units.
- String literals MUST use representations corresponding to their target contracts.
- Unbounded formatting and buffer copying MUST NOT be performed.
- `std::string` size MUST NOT automatically be interpreted as a Unicode character count.
- `wchar_t` size MUST NOT be assumed identical across platforms.
- Encoding conversions MUST NOT be implemented through mechanical pointer casts.

## Numeric Operations

- Numeric types MUST correspond to actual ranges and precision requirements.
- Sizes, indices and quantities MUST use appropriate types.
- Arithmetic operations MUST account for possible overflow.
- Division MUST account for valid divisors and representable results.
- Signed and unsigned conversions MUST account for actual values.
- Narrowing conversions MUST be checked when significant data loss is possible.
- Bitwise operations MUST account for permitted operand widths and shift counts.
- Floating-point calculations MUST account for required precision and rounding guarantees.
- Floating-point comparisons MUST correspond to actual numeric contracts.
- Significant measurement units MUST have unambiguous representations.
- Time intervals and durations MUST use `std::chrono` when its contracts satisfy the task.
- Elapsed time measurements MUST use a monotonic clock when independence from system clock adjustments is required.
- Signed integer overflow MUST NOT be used as an arithmetic mechanism.
- Unsigned wraparound MUST NOT be used without intentionally defined semantics.
- Unsigned types MUST NOT be selected solely to prohibit negative values.
- Conversions MUST NOT conceal significant losses of precision or range.

## Preprocessor

- The preprocessor MUST be used for operations requiring corresponding pre-compilation processing.
- Macros MUST have defined purposes and limited scopes of influence.
- Macro names MUST comply with established naming requirements.
- Configuration macros MUST have one authoritative definition source.
- Conditional compilation MUST preserve correctness across all supported configurations.
- Platform conditions MUST remain within corresponding responsibilities.
- Macros affecting public declarations or ABI MUST have consistent values across related translation units.
- Diagnostic configurations MUST correspond to actual capabilities of the resulting build.
- Macros MUST NOT replace functions, types, constants and templates when language mechanisms are sufficient.
- Macros MUST NOT conceal obscure control flow changes.
- Conditional compilation MUST NOT conceal incorrect implementations of supported configurations.

## Error Handling

### Error Contracts

- Each potentially unsuccessful operation MUST have a defined error handling contract.
- Error representation mechanisms MUST correspond to actual operation purposes and project architecture.
- Exceptions, error codes and structured results MUST be used consistently.
- Expected errors MUST be distinguished from invariant violations and unexpected failures when this affects their handling.
- `std::error_code` MUST be used when corresponding operations provide that error contract.
- `std::expected` or another established structured result mechanism MUST be used when value-or-error representation is required and supported.
- Significant operation results MUST be checked.
- Error messages MUST provide necessary diagnostic context.
- Errors MUST propagate to responsible callers when the current entity cannot handle them correctly.
- Assertions MUST be used for established program assumptions and invariant checks.
- Assertions MUST NOT replace necessary external data validation.
- Assertions MUST NOT contain side effects required for program correctness.
- Errors MUST NOT be concealed through false successful results.
- Sensitive information MUST NOT be included in diagnostic messages available to unauthorized parties.

### Exceptions

- Exceptions MUST comply with established error handling architecture.
- Exceptions MUST use appropriate types.
- Standard exception types MUST be used when they correspond to error purposes.
- Exceptions MUST be thrown by value.
- Typed exception handlers MUST catch exception objects by const reference to preserve their object information and avoid slicing.
- Rethrowing the current exception MUST preserve original exception information.
- Exceptions MUST be caught at the appropriate level of responsibility.
- Exception transformations MUST preserve significant original causes.
- Resource release MUST use established RAII mechanisms.
- `try/catch` MUST NOT be introduced without corresponding error handling responsibility.
- Exceptions MUST NOT be used for ordinary control flow without an established reason.
- Empty exception handlers MUST NOT be introduced without a defined contract.

### Exception Safety Guarantees

| Guarantee          | Definition                                                               |
| ------------------ | ------------------------------------------------------------------------ |
| No-throw Guarantee | The operation does not allow exceptions to escape.                       |
| Strong Guarantee   | A failed operation preserves its original observable state.              |
| Basic Guarantee    | A failed operation preserves invariants and correct resource management. |

- Potentially unsuccessful operations MUST provide appropriate state and resource guarantees.
- State modifications MUST preserve established invariants when exceptions occur.
- Operations requiring atomic observable state changes MUST provide corresponding guarantees.
- Partially completed modifications MUST have established consistency mechanisms.
- Destructors and automatic release mechanisms MUST preserve their contracts during error handling.
- No-throw guarantees MUST NOT be declared without ensuring their required behavior.
- Strong guarantees MUST NOT be imposed on operations whose contracts require only a weaker guarantee.

### Interaction Boundaries

- External ABIs, system callbacks and cross-language interfaces MUST follow their established error transmission mechanisms.
- Exceptions MUST be caught and translated at boundaries that do not support corresponding C++ exception semantics.
- Thread entry points MUST prevent unintended exception escape.
- Interaction boundaries MUST preserve necessary error information.
- Owned resources MUST be released according to the lifecycle of the corresponding operation.
- Error handling MUST account for callback execution constraints.
- Exceptions MUST NOT cross incompatible ABIs or C interfaces.
- Exceptions MUST NOT escape callbacks whose contracts prohibit such behavior.

## Concurrency and Asynchrony

### Threads

- Each thread MUST have a defined responsibility and owner.
- Thread lifetimes MUST account for the lifetimes of accessed resources.
- `std::jthread` MUST take precedence over manually managed `std::thread` when its semantics satisfy the task.
- Thread creation MUST account for environment constraints.
- Thread completion MUST have established joining or ownership transfer mechanisms.
- Long-running background operations MUST account for application shutdown.
- Thread callbacks MUST comply with the constraints of their execution environments.
- Operations requiring a particular execution thread MUST run on that thread.
- Detached threads MUST NOT be created without defined independent lifecycles.
- Unbounded thread creation MUST NOT be introduced.
- Application shutdown MUST NOT leave unmanaged background operations.

### Synchronization

| Mechanism                     | Purpose                                                                 |
| ----------------------------- | ----------------------------------------------------------------------- |
| `std::mutex`                  | Mutual exclusion for shared state access.                               |
| `std::lock_guard`             | Scoped lock ownership.                                                  |
| `std::unique_lock`            | Scoped locking with additional ownership operations.                    |
| `std::scoped_lock`            | Scoped acquisition of one or more mutexes.                              |
| `std::shared_mutex`           | Synchronization for corresponding shared and exclusive access patterns. |
| `std::atomic`                 | Atomic operations and established inter-thread synchronization.         |
| `std::condition_variable`     | Waiting for corresponding conditions.                                   |
| `std::condition_variable_any` | Condition waiting with supported lock types.                            |

- Shared mutable data MUST have a defined synchronization model.
- Locks MUST use RAII.
- Acquisition of multiple locks MUST prevent deadlock.
- Lock scopes MUST correspond to the minimum necessary protected state.
- Condition waiting MUST account for spurious wakeups.
- Atomic operations MUST use memory ordering appropriate to required inter-thread semantics.
- Weaker memory ordering MUST have an established correctness justification.
- Thread safety MUST account for complete state contracts rather than individual memory accesses alone.
- Critical sections MUST NOT contain unjustified long-running operations.
- External callbacks MUST NOT execute while locks are held without an established safe contract.
- `volatile` MUST NOT be used as an inter-thread synchronization mechanism.
- Atomic variables MUST NOT be treated as automatic guarantees of compound operation correctness.
- Lock-free implementations MUST NOT be introduced without established necessity and demonstrable correctness.

### Cancellation

- Long-running operations MUST support established termination mechanisms when required by their lifecycles.
- Cancellation mechanisms MUST account for actual operation support.
- `std::stop_token` MUST be used when corresponding cooperative cancellation semantics are appropriate.
- Cancellation requests MUST propagate to dependent operations supporting cancellation.
- Waiting operations MUST have wakeup mechanisms when termination requires them.
- Cancellation MUST preserve state and resource consistency.
- Stale results MUST NOT overwrite current state.
- Cancellation requests MUST NOT be treated as guarantees of immediate termination.
- Forced thread termination MUST NOT be used without an explicitly established system contract.

### Asynchronous Tasks

- Asynchronous tasks MUST have defined initiation, completion and error handling conditions.
- Supplied data MUST have sufficient lifetimes.
- Dependent operations MUST execute in their required sequence.
- Independent operations MUST execute concurrently when concurrency is necessary and permitted.
- Task queues MUST have established limits when work can arrive without a defined upper bound.
- Queue overflow MUST have a defined handling strategy.
- `std::future`, `std::promise` and other mechanisms MUST comply with their contracts.
- `std::async` usage MUST account for launch policies and asynchronous result lifetimes.
- Coroutines MUST use appropriate execution, ownership and completion mechanisms.
- Suspended coroutines MUST account for the lifetimes of accessed objects, parameters and captures.
- Asynchronous exceptions MUST have established handling or propagation mechanisms.
- Background tasks MUST NOT use unjustified unbounded queues.
- Coroutines MUST NOT be introduced solely because their syntax is available.
- Asynchronous interfaces MUST NOT conceal blocking operations when doing so violates their contracts.

## Filesystem and Data

- Filesystem paths MUST use appropriate types and account for target platform requirements.
- `std::filesystem` MUST take precedence for supported standard filesystem operations.
- File operations MUST verify significant results.
- Files, streams and other managed resources MUST comply with [Ownership and Lifetime][ownership].
- External data MUST be validated before dependent operations.
- Data validation MUST account for required types, sizes, nesting and permitted values.
- Binary formats MUST define byte order, field sizes and other significant representation characteristics.
- Serialization MUST comply with established data contracts.
- Persistent data MUST have defined behavior for read failures, write failures and format incompatibilities.
- Critical data modifications MUST use appropriate integrity preservation mechanisms.
- Unknown format versions MUST be handled according to established compatibility contracts.
- File deletion and replacement MUST account for actual locations and permitted operation boundaries.
- Paths MUST NOT be constructed from unvalidated external values without necessary restrictions.
- Raw C++ object memory representations MUST NOT be used as general-purpose portable serialization formats.
- Failed read operations MUST NOT automatically destroy or overwrite original data.

## Public Interfaces and ABI

- Public program interfaces MUST define types, ownership, constraints and guarantees.
- Public headers MUST comply with [Header Files][headers].
- Exported library symbols MUST correspond to established public interfaces.
- Internal symbols MUST have the minimum necessary visibility.
- Binary interfaces MUST account for compilers, ABI configurations, calling conventions and standard libraries.
- External C interfaces MUST use corresponding language linkage contracts.
- Resources crossing library boundaries MUST have defined ownership and release mechanisms.
- Binary structures MUST define size and alignment requirements when these form part of external contracts.
- Changes to public types MUST account for source and binary compatibility.
- PImpl MUST be used only when corresponding implementation isolation or ABI stability requirements exist.
- Internal compiler and standard library representations MUST NOT be treated as universal binary contracts.
- Resources MUST NOT be released through incompatible allocation and deallocation mechanisms.
- Source compatibility MUST NOT automatically be presented as a guarantee of binary compatibility.

## Diagnostics

- Diagnostic mechanisms MUST have defined responsibilities.
- Logs MUST provide information necessary to diagnose corresponding operations.
- Diagnostics MUST account for actual resource constraints.
- High-frequency diagnostics MUST account for execution cost and influence on primary functionality.
- Duration measurements MUST comply with applicable requirements in [Numeric Operations][numeric-operations].
- Measurement data MUST have defined units and contextual information.
- Missing or incomplete diagnostic data MUST be considered when interpreting results.
- Configurable diagnostic capabilities MUST correspond to actual build configurations.
- Diagnostic buffers MUST have established limits.
- Logging failures MUST have defined handling behavior.
- Diagnostics MUST NOT unjustifiably modify functional application behavior.
- Sensitive information MUST NOT be included in diagnostic resources without established necessity and appropriate protection.
- The presence of diagnostic mechanisms MUST NOT be presented as proof of complete or reliable measurements.

## Security

- Implementation MUST comply with language requirements for valid memory access.
- Object access MUST account for actual lifetimes and validity according to [Ownership and Lifetime][ownership].
- Buffers MUST have defined sizes and valid access boundaries.
- External values MUST be validated before dependent memory, resource and state operations.
- Memory allocation MUST account for permitted sizes and possible arithmetic overflow.
- Low-level operations MUST account for alignment, aliasing rules and object representation.
- Objects MUST be constructed and destroyed according to their type requirements.
- Concurrent access MUST prevent data races according to [Synchronization][synchronization].
- Cryptographic operations MUST use appropriate established mechanisms.
- System operation results MUST be checked according to actual contracts.
- Unsafe interfaces MUST have restricted usage scopes and defined preconditions.
- Debug-only checks MUST NOT replace mandatory validation in distributed implementations.
- Out-of-bounds memory access MUST NOT occur.
- Released resources MUST NOT be reused without established reacquisition.
- Uninitialized values MUST NOT be accessed.
- Incompatible types MUST NOT be used to bypass object access rules.
- Unjustified memory protection modifications MUST NOT be used to compensate for ordinary implementation errors.
- Undefined behavior MUST NOT be treated as an acceptable optimization.
- Secrets MUST NOT reside in distributed source files or binary resources accessible to unauthorized consumers.

## Performance

- Optimization MUST correspond to actual usage scenarios and project requirements.
- Algorithms MUST account for expected data volumes and computational complexity.
- Containers MUST comply with [Containers and Algorithms][containers].
- Copying and dynamic allocation MUST correspond to actual ownership and implementation requirements.
- Object lifetime organization MUST account for correctness and resource management costs.
- Repeated computations MUST be eliminated when they create established unjustified workloads.
- Caches MUST have defined keys, validity conditions and necessary limits.
- High-frequency callbacks MUST perform only the necessary synchronous operations.
- Blocking operations MUST account for responsiveness requirements and execution thread constraints.
- Concurrency MUST account for synchronization costs and available resources.
- Template and compile-time mechanisms MUST account for compilation time and generated code size.
- Optimizations MUST be verified in appropriate configurations when their effectiveness requires measurement.
- Measurement results MUST account for environment, configuration and diagnostic limitations.
- Optimization MUST preserve correctness, security and maintainability.
- Caches MUST NOT replace mandatory external state validity checks.
- Premature optimization MUST NOT complicate implementations without established necessity.
- Unjustified caches, object pools, custom allocators and parallel execution mechanisms MUST NOT be introduced in advance.
- Measured performance improvements MUST NOT be claimed without actual measurements.

## Documentation

Documentation MUST use Doxygen-compatible comments.

| Tag           | Purpose                               |
| ------------- | ------------------------------------- |
| `@param`      | Parameter purpose.                    |
| `@return`     | Meaning of the returned value.        |
| `@throws`     | Established exceptions.               |
| `@tparam`     | Template parameter purpose.           |
| `@pre`        | Preconditions.                        |
| `@post`       | Postconditions and result guarantees. |
| `@note`       | Significant clarification.            |
| `@warning`    | Significant restriction or hazard.    |
| `@deprecated` | Deprecated program contract.          |

- Documentation MUST use the established project comment language.
- Independent functions, significant methods, classes, structures, Concepts and independent types MUST have descriptions of their purposes.
- Documentation MUST appear immediately above its corresponding declaration or definition.
- Public contracts MUST be documented in their corresponding public declarations.
- Each parameter MUST be documented through a separate `@param` tag.
- Template parameters MUST use `@tparam` when they belong to independent contracts.
- Returned values MUST use `@return` when they form part of the corresponding contract.
- Significant exceptions MUST use `@throws`.
- Significant fields and independent constants MUST have individual descriptions.
- Ownership, nullability and lifetime restrictions MUST be documented when they form part of contracts.
- Thread safety and execution thread requirements MUST be documented when significant.
- Preconditions, invariants, side effects and result guarantees MUST be documented according to their applicability.
- Measurement units and value ranges MUST be documented when significant.
- Documentation MUST describe actual implementation behavior.
- Documentation MUST be updated when corresponding contracts change.
- Complete public contract descriptions MUST NOT be duplicated between headers and implementations.
- Obvious type information MUST NOT be repeated without additional semantic purpose.
- Obvious local operations MUST NOT receive redundant comments.
- Empty and non-applicable documentation elements MUST NOT be created.

## Testing

- Tests MUST reside within established project test areas.
- Tests MUST verify actual program contracts.
- New and modified program entities MUST receive necessary tests according to task requirements.
- Tests MUST have defined prerequisites, executed actions and verified results.
- Test resources MUST remain independent of user data.
- Tests MUST account for applicable boundary values and error scenarios.
- Resource management MUST be verified during normal completion and corresponding failure scenarios.
- Concurrent operations MUST receive necessary synchronization, cancellation and completion checks.
- Public interface tests MUST verify established contracts rather than incidental implementation details.
- Lifetime verification MUST use appropriate analysis mechanisms when necessary.
- Static analysis, compiler warnings and sanitizers MUST be used according to established configurations and environment support.
- Identified diagnostic issues MUST be resolved or have documented justifications.
- Test scenarios MUST account for actual build configurations.
- Execution of tests, builds and analysis tools MUST comply with established permissions.
- Internal entities MUST NOT become public solely to simplify testing.
- Compilation MUST NOT be treated as proof of complete correctness.
- The absence of detected problems during an individual check MUST NOT be presented as proof that no defects exist.
- Unexecuted checks MUST NOT be reported as successful.

## Implementation Stability

- Changes MUST remain within the approved task scope.
- Unaffected program behavior MUST be preserved.
- Public interface changes MUST account for existing consumers.
- Changes to types and structures MUST account for usage locations, persistent data and corresponding binary contracts.
- Ownership changes MUST account for the lifetimes of all related entities.
- Concurrent behavior changes MUST account for synchronization, execution order and operation completion.
- Architectural changes MUST account for corresponding dependencies and build targets.
- Configuration changes MUST account for supported environments and actual build behavior.
- File headers, documentation and related verification resources MUST be updated when their described implementations change.
- Refactoring MUST have an established purpose and corresponding authorization.
- Refactoring MUST preserve existing behavior unless its modification is separately approved.
- Non-obvious constraints and exceptions MUST have concise explanations.
- Unused commented-out code MUST NOT be retained without an established need.
- Unaffected source files MUST NOT be reformatted, relocated or reorganized without corresponding justification and authorization.
- Third-party and generated resources MUST NOT be modified solely to satisfy authored source formatting requirements.

## Procedures

### Create a Program Entity

Prerequisite: the entity purpose, requirements, task scope, target environment and implementation authorization are defined.

1. Examine existing program entities, architectural boundaries, contracts and target environment capabilities.
2. Determine entity responsibility and location within the established project structure according to [C++ Source Organization][source-organization].
3. Define necessary types, dependencies and public interfaces.
4. Establish ownership, lifetime and error handling requirements.
5. Create the implementation according to applicable requirements of this standard.
6. Organize source files according to [File Organization][file-organization], [Formatting][formatting] and [Documentation][documentation].
7. Prepare necessary tests and verification resources according to [Testing][testing].
8. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: an independent correct implementation with defined contracts, managed resources and predictable behavior.

### Modify a Program Entity

Prerequisite: the existing implementation, modification requirements, task scope and modification authorization are defined.

1. Examine affected implementations, contracts, dependencies and usage locations.
2. Determine necessary changes according to [Implementation Stability][stability].
3. Assess the effects of changes on typing, ownership, lifetime, error handling and concurrency.
4. Apply changes according to applicable requirements of this standard.
5. Update affected declarations, file headers, documentation and tests.
6. Assess preservation of unaffected contracts and program behavior.
7. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: an updated implementation satisfying task requirements while preserving the integrity of unaffected contracts, state and resources.

## Validation Criteria

| Criterion           | Condition                                                                             |
| ------------------- | ------------------------------------------------------------------------------------- |
| Principles          | All applicable [Principles][principles] are satisfied.                                |
| Compatibility       | Implementation complies with [Compatibility][compatibility].                          |
| Source Organization | Organization complies with [C++ Source Organization][source-organization].            |
| Dependencies        | Dependencies comply with [Shared Declarations and Dependencies][shared-declarations]. |
| File Organization   | Files comply with [File Organization][file-organization].                             |
| File Header         | File headers reflect actual contents and comply with [File Header][file-header].      |
| Headers             | Headers comply with [Header Files][headers].                                          |
| Translation Units   | Translation units comply with [Translation Units][translation-units].                 |
| Formatting          | Source files comply with [Formatting][formatting].                                    |
| Naming              | Names comply with [Naming][naming].                                                   |
| Namespaces          | Namespaces comply with [Namespaces][namespaces].                                      |
| Variables           | Declarations comply with [Variables and Constants][variables].                        |
| Type Safety         | Types comply with [Type System][type-system].                                         |
| Functions           | Functions comply with [Functions][functions].                                         |
| Classes             | Classes comply with [Classes and Structures][classes].                                |
| Ownership           | Ownership complies with [Ownership and Lifetime][ownership].                          |
| RAII                | Managed resources comply with [RAII][raii].                                           |
| Templates           | Templates comply with [Templates and Concepts][templates].                            |
| Control Flow        | Execution complies with [Operators and Control Flow][control-flow].                   |
| Collections         | Containers and operations comply with [Containers and Algorithms][containers].        |
| Strings             | Text data complies with [Strings and Text Data][strings].                             |
| Numeric Operations  | Requirements in [Numeric Operations][numeric-operations] are satisfied.               |
| Preprocessor        | Requirements in [Preprocessor][preprocessor] are satisfied.                           |
| Error Handling      | Error handling complies with [Error Handling][error-handling].                        |
| Exception Safety    | Guarantees comply with [Exception Safety Guarantees][exception-safety].               |
| Concurrency         | Requirements in [Concurrency and Asynchrony][concurrency] are satisfied.              |
| Cancellation        | Cancellation complies with [Cancellation][cancellation].                              |
| Data                | Requirements in [Filesystem and Data][data] are satisfied.                            |
| ABI                 | Interfaces comply with [Public Interfaces and ABI][abi].                              |
| Diagnostics         | Diagnostic mechanisms comply with [Diagnostics][diagnostics].                         |
| Security            | Requirements in [Security][security] are satisfied.                                   |
| Performance         | Requirements in [Performance][performance] are satisfied.                             |
| Documentation       | Documentation complies with [Documentation][documentation].                           |
| Testing             | Verification resources comply with [Testing][testing].                                |
| Stability           | Changes comply with [Implementation Stability][stability].                            |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Verification execution MUST comply with established permissions.
- Unexecuted checks MUST NOT be reported as successful.
- Successful compilation MUST NOT be presented as proof of complete functional correctness, memory safety or thread safety.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[source-organization]: #c-source-organization
[program-modules]: #program-modules
[shared-declarations]: #shared-declarations-and-dependencies
[file-organization]: #file-organization
[file-responsibility]: #file-responsibility
[file-header]: #file-header
[dependency-groups]: #dependency-groups
[separators]: #semantic-separators
[headers]: #header-files
[translation-units]: #translation-units
[formatting]: #formatting
[source-format]: #source-format
[syntax]: #syntax
[spacious-code]: #spacious-code
[declaration-formatting]: #declaration-formatting
[automatic-formatting]: #automatic-formatting
[naming]: #naming
[namespaces]: #namespaces
[variables]: #variables-and-constants
[type-system]: #type-system
[type-inference]: #type-inference
[type-conversions]: #type-conversions
[optional-values]: #optional-values
[enumerations]: #enumerations
[functions]: #functions
[parameters]: #parameter-passing
[return-values]: #return-values
[lambdas]: #lambda-expressions
[function-attributes]: #function-attributes-and-specifiers
[classes]: #classes-and-structures
[class-organization]: #class-organization
[initialization]: #initialization
[special-members]: #special-member-functions
[inheritance]: #inheritance-and-polymorphism
[ownership]: #ownership-and-lifetime
[raii]: #raii
[pointers]: #pointer-management
[views]: #borrowed-views
[copy-and-move]: #copy-and-move-semantics
[templates]: #templates-and-concepts
[control-flow]: #operators-and-control-flow
[containers]: #containers-and-algorithms
[strings]: #strings-and-text-data
[numeric-operations]: #numeric-operations
[preprocessor]: #preprocessor
[error-handling]: #error-handling
[error-contracts]: #error-contracts
[exceptions]: #exceptions
[exception-safety]: #exception-safety-guarantees
[error-boundaries]: #interaction-boundaries
[concurrency]: #concurrency-and-asynchrony
[threads]: #threads
[synchronization]: #synchronization
[cancellation]: #cancellation
[async]: #asynchronous-tasks
[data]: #filesystem-and-data
[abi]: #public-interfaces-and-abi
[diagnostics]: #diagnostics
[security]: #security
[performance]: #performance
[documentation]: #documentation
[testing]: #testing
[stability]: #implementation-stability
[procedures]: #procedures
[create-entity]: #create-a-program-entity
[modify-entity]: #modify-a-program-entity
[validation]: #validation-criteria
[header-template]: ./templates/module.tmp.hpp
[implementation-template]: ./templates/module.tmp.cpp
[formatter-template]: ./templates/clang-format.tmp.yaml
[header-example]: ./examples/module.exm.hpp
[implementation-example]: ./examples/module.exm.cpp
[types-example]: ./examples/types.exm.hpp
[constants-example]: ./examples/constants.exm.hpp
[class-header-example]: ./examples/class.exm.hpp
[class-implementation-example]: ./examples/class.exm.cpp
[resource-header-example]: ./examples/resource.exm.hpp
[resource-implementation-example]: ./examples/resource.exm.cpp
[threading-example]: ./examples/threading.exm.cpp
[formatter-example]: ./examples/clang-format.exm.yaml
[iso-cpp]: https://isocpp.org/std/the-Standard
[core-guidelines]: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines
[google-cpp]: https://google.github.io/styleguide/cppguide.html
[cpp-reference]: https://en.cppreference.com/
[clang-format]: https://clang.llvm.org/docs/ClangFormatStyleOptions.html
[doxygen]: https://www.doxygen.nl/manual/
