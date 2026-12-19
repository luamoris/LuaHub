---
version: "1.0.0"
language: en
---

# Python

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [Python Source Organization][python-source-organization]
   - [Program Modules][program-modules]
   - [Standalone Scripts][standalone-scripts]
   - [Packages and Shared Entities][packages-and-shared-entities]
- [File Organization][file-organization]
   - [File Responsibilities][file-responsibilities]
   - [File Header][file-header]
   - [Section Order][section-order]
   - [Import Groups][import-groups]
   - [Semantic Separators][semantic-separators]
   - [Public Interface][public-interface]
- [Formatting][formatting]
   - [Source Format][source-format]
   - [Spacious Code][spacious-code]
   - [Declaration Formatting][declaration-formatting]
   - [Automatic Formatting][automatic-formatting]
- [Naming][naming]
- [Execution and Scope][execution-and-scope]
   - [Module Execution][module-execution]
   - [Scope and Bindings][scope-and-bindings]
- [Variables and Constants][variables-and-constants]
- [Type System][type-system]
   - [Annotations][annotations]
   - [Unknown and Dynamic Data][unknown-and-dynamic-data]
   - [Optional Values and Unions][optional-values-and-unions]
   - [Shared Types and Generics][shared-types-and-generics]
   - [Records and Enumerations][records-and-enumerations]
- [Functions][functions]
   - [Function Design][function-design]
   - [Parameters][parameters]
   - [Return Values][return-values]
   - [Lambdas and Callbacks][lambdas-and-callbacks]
   - [Decorators][decorators]
- [Classes and Objects][classes-and-objects]
   - [Class Organization][class-organization]
   - [Initialization and State][initialization-and-state]
   - [Methods and Properties][methods-and-properties]
   - [Inheritance and Polymorphism][inheritance-and-polymorphism]
- [Ownership and Lifetime][ownership-and-lifetime]
   - [Object References][object-references]
   - [Context Managers][context-managers]
   - [Resource Boundaries][resource-boundaries]
- [Operators and Control Flow][operators-and-control-flow]
- [Collections and Iteration][collections-and-iteration]
   - [Collections][collections]
   - [Comprehensions and Generators][comprehensions-and-generators]
   - [Algorithms][algorithms]
- [Strings and Text][strings-and-text]
- [Numeric Operations and Time][numeric-operations-and-time]
- [Errors and Exceptions][errors-and-exceptions]
   - [Error Contracts][error-contracts]
   - [Handling and Propagation][handling-and-propagation]
   - [Interaction Boundaries][interaction-boundaries]
- [Filesystem and Data][filesystem-and-data]
   - [Paths][paths]
   - [File IO][file-io]
   - [Persistent Updates][persistent-updates]
   - [Serialization and Configuration][serialization-and-configuration]
- [Concurrency and Asynchrony][concurrency-and-asynchrony]
   - [Execution Model][execution-model]
   - [Threads and Processes][threads-and-processes]
   - [Synchronization][synchronization]
   - [Async Functions and Tasks][async-functions-and-tasks]
- [External Operations][external-operations]
   - [Native Processes][native-processes]
   - [Network and External Services][network-and-external-services]
- [Dependencies and Packaging][dependencies-and-packaging]
   - [Environments][environments]
   - [Dependency Management][dependency-management]
   - [Distribution Contracts][distribution-contracts]
- [Diagnostics][diagnostics]
- [Security][security]
- [Performance][performance]
- [Documentation][documentation]
   - [Docstrings][docstrings]
   - [Comments][comments]
   - [Interface Documentation][interface-documentation]
- [Testing][testing]
   - [Test Design][test-design]
   - [Isolation and Fixtures][isolation-and-fixtures]
   - [Async and Compatibility Tests][async-and-compatibility-tests]
- [Implementation Stability][implementation-stability]
- [Procedures][procedures]
   - [Create a Standalone Script][create-a-standalone-script]
   - [Create a Program Module][create-a-program-module]
   - [Create a Data Boundary][create-a-data-boundary]
   - [Create an Asynchronous Operation][create-an-asynchronous-operation]
   - [Modify a Python Entity][modify-a-python-entity]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                | Definition                                                                                                 |
| ------------------- | ---------------------------------------------------------------------------------------------------------- |
| Python              | A general-purpose language with dynamic object semantics and optional static type annotations.             |
| Module              | An importable Python unit with a namespace.                                                                |
| Program Module      | A cohesive application or supporting entity implemented by one or more Python modules.                     |
| Package             | An importable namespace that can contain submodules.                                                       |
| Distribution        | An installable Python software artifact identified by distribution metadata.                               |
| Public Interface    | The supported names, types, behavior and lifecycle contracts exposed to consumers.                         |
| Entry Point         | A designated mechanism for starting an executable operation.                                               |
| Script              | A Python source file intended to execute a specific operation.                                             |
| File Header         | An extended source comment describing the responsibility and contents of a file.                           |
| Spacious Code       | Restrained visual separation of meaningful semantic areas within official Python conventions.              |
| Annotation          | Type information associated with a declaration or expression.                                              |
| Type Alias          | A named representation of a type expression.                                                               |
| Generic             | A type or function parameterized by type variables.                                                        |
| Protocol            | A structural type contract describing supported operations.                                                |
| TypedDict           | A static typing contract describing dictionary keys and value types.                                       |
| Dataclass           | A class using dataclasses to generate selected data-oriented methods.                                      |
| Invariant           | A condition maintained throughout valid operations on an entity.                                           |
| Mutability          | The ability to modify the state of an existing object.                                                     |
| Iterator            | An object implementing sequential retrieval of values.                                                     |
| Generator           | A function or expression producing values through suspended execution.                                     |
| Context Manager     | An entity defining entry and exit behavior for a managed scope.                                            |
| Descriptor          | An object implementing attribute-access behavior.                                                          |
| Decorator           | A callable transforming a function or class at definition time.                                            |
| Coroutine           | An awaitable execution unit produced by an asynchronous function.                                          |
| Task                | A scheduled asynchronous execution unit.                                                                   |
| Cancellation        | A request for an operation to stop according to its contract.                                              |
| Interpreter         | The Python runtime executing Python code.                                                                  |
| Virtual Environment | An isolated interpreter environment for project dependencies.                                              |
| GIL                 | A runtime mechanism restricting simultaneous Python execution under applicable interpreter configurations. |
| Serialization       | Transformation of data into a representation suitable for storage or transport.                            |
| Runtime Validation  | Verification of actual input values against an established contract.                                       |
| Atomic Replacement  | Replacement of a filesystem entry as an indivisible visibility operation where supported.                  |
| Fixture             | Controlled data, state or environment prepared for verification.                                           |

## Principles

| Principle              | Requirement                                                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Python Native First    | Standard language and library capabilities MUST take precedence over unjustified alternatives.                            |
| Simplicity             | Implementations MUST use the smallest cohesive set of entities satisfying actual requirements.                            |
| Explicit Contracts     | Functions, classes and public modules MUST define their inputs, results, errors and significant side effects.             |
| Single Responsibility  | Each independent entity MUST have one cohesive responsibility.                                                            |
| Encapsulation          | Implementation details MUST remain within their owning responsibility.                                                    |
| Single Source of Truth | Shared types, configuration and state MUST have authoritative definitions.                                                |
| Type Safety            | Static annotations and runtime validation MUST serve their corresponding responsibilities.                                |
| Predictable Execution  | Imports and entry points MUST preserve defined execution boundaries.                                                      |
| Resource Safety        | Managed resources MUST have defined ownership and release behavior.                                                       |
| Data Integrity         | Operations MUST preserve required data and state contracts.                                                               |
| Portability            | Platform and interpreter assumptions MUST be explicit.                                                                    |
| Official Conventions   | Authored source MUST follow official Python conventions and [Spacious Code][spacious-code] without conflicting overrides. |
| Security               | Trust boundaries MUST comply with [Security][security].                                                                   |
| Reproducibility        | Interpreter, dependency and operation inputs MUST be identifiable.                                                        |
| Performance            | Optimization MUST correspond to actual workload requirements.                                                             |
| Maintainability        | Changes MUST be localized and preserve unaffected contracts.                                                              |

## Compatibility

- New implementations MUST use Python 3 and a supported interpreter release appropriate to the target environment.
- New standalone tooling and projects MUST prefer Python 3.11 or later when supported by the host and required dependencies.
- The minimum version MUST be selected according to actual deployment, library and platform requirements rather than the newest available syntax.
- The declared Python version range MUST match the features and dependencies used throughout the supported implementation.
- Existing projects MUST NOT have their minimum version, interpreter or dependency manager changed without authorization.
- Language features introduced after the minimum version MUST NOT appear unconditionally in shared source.
- Runtime guards MUST NOT be treated as protection against source syntax unsupported by the parser.
- CPython-specific behavior MUST NOT be represented as a language-wide guarantee.
- Interpreter architecture, operating system, native dependency compatibility and ABI MUST be treated as separate constraints.
- Experimental or implementation-specific features MUST have an established requirement and documented compatibility boundary.
- Python 2 compatibility mechanisms MUST NOT be added to new Python 3 implementations without an established requirement.
- Platform-specific APIs MUST remain within corresponding implementation boundaries.
- Language requirements MUST apply to tools, applications, libraries and scripts without imposing their product architecture.
- Python language semantics and applicable official specifications MUST take precedence over style preferences.
- PEP 8 and PEP 257 MUST be the baseline for authored code and docstrings. LuaHub conventions MUST only supplement them and MUST NOT contradict their guidance.
- Established external interface requirements and PEP 8's documented compatibility exceptions MUST be preserved; style changes MUST NOT break existing behavior.
- The examples in this rule set target Python 3.11 or later unless explicitly marked otherwise.

| Reference                                     | Responsibility                                            |
| --------------------------------------------- | --------------------------------------------------------- |
| [Python Language Reference][python-reference] | Language semantics.                                       |
| [Python Standard Library][stdlib-reference]   | Standard library contracts.                               |
| [PEP 8][pep8]                                 | Authoritative Python style conventions for LuaHub source. |
| [PEP 257][pep257]                             | Docstring conventions.                                    |
| [PEP 484][pep484]                             | Type annotations.                                         |
| [Typing Documentation][typing-reference]      | Typing constructs and availability.                       |
| [Python Packaging][packaging-reference]       | Distribution metadata, builds and dependency contracts.   |
| [Python Data Model][data-model-reference]     | Object and protocol semantics.                            |
| [Import System][import-reference]             | Module and package execution.                             |
| [Asyncio Tasks][asyncio-reference]            | Asynchronous execution and cancellation.                  |

## Resources

| Resource | File                                                      |
| -------- | --------------------------------------------------------- |
| Template | [class.tmp.py][templates-class-tmp-py]                    |
| Template | [editorconfig.tmp.ini][templates-editorconfig-tmp-ini]    |
| Template | [module.tmp.py][templates-module-tmp-py]                  |
| Template | [pyproject.tmp.toml][templates-pyproject-tmp-toml]        |
| Template | [script.tmp.py][templates-script-tmp-py]                  |
| Template | [test.tmp.py][templates-test-tmp-py]                      |
| Example  | [async-test.exm.py][examples-async-test-exm-py]           |
| Example  | [async.exm.py][examples-async-exm-py]                     |
| Example  | [atomic-write.exm.py][examples-atomic-write-exm-py]       |
| Example  | [class.exm.py][examples-class-exm-py]                     |
| Example  | [cli.exm.py][examples-cli-exm-py]                         |
| Example  | [config.exm.py][examples-config-exm-py]                   |
| Example  | [constants.exm.py][examples-constants-exm-py]             |
| Example  | [context-manager.exm.py][examples-context-manager-exm-py] |
| Example  | [decorator.exm.py][examples-decorator-exm-py]             |
| Example  | [editorconfig.exm.ini][examples-editorconfig-exm-ini]     |
| Example  | [generic.exm.py][examples-generic-exm-py]                 |
| Example  | [iterator.exm.py][examples-iterator-exm-py]               |
| Example  | [json-validation.exm.py][examples-json-validation-exm-py] |
| Example  | [logging.exm.py][examples-logging-exm-py]                 |
| Example  | [module.exm.py][examples-module-exm-py]                   |
| Example  | [native-process.exm.py][examples-native-process-exm-py]   |
| Example  | [package-init.exm.py][examples-package-init-exm-py]       |
| Example  | [package-main.exm.py][examples-package-main-exm-py]       |
| Example  | [path.exm.py][examples-path-exm-py]                       |
| Example  | [protocol.exm.py][examples-protocol-exm-py]               |
| Example  | [pyproject.exm.toml][examples-pyproject-exm-toml]         |
| Example  | [sql.exm.py][examples-sql-exm-py]                         |
| Example  | [test.exm.py][examples-test-exm-py]                       |
| Example  | [threading.exm.py][examples-threading-exm-py]             |
| Example  | [types.exm.py][examples-types-exm-py]                     |

- Templates MUST be completed according to the actual entity responsibility.
- Examples demonstrate distinct mechanisms rather than constitute a complete application.
- Resource filenames MUST be adapted to real importable Python identifiers when used in projects.
- Illustrative dependency versions, project names, paths and configuration MUST be replaced with actual established values.
- No resource constitutes authorization to execute a build, install dependencies, mutate persistent data or publish a distribution.

## Python Source Organization

### Program Modules

- A program module MUST implement a cohesive responsibility and expose a defined interface.
- A single Python module MUST take precedence when the responsibility fits naturally within one file.
- A package MUST be introduced when independent cooperating responsibilities, a public namespace or distribution requirements justify it.
- A program module MUST NOT be represented by a class solely to imitate object-oriented module facades from other languages.
- Module-level functions, classes and data MUST be selected according to actual behavior and state requirements.
- Internal supporting entities MUST remain with their owner unless they have an independent reusable responsibility.
- A package MUST NOT contain empty subpackages created solely for anticipated features.
- Files MUST NOT be divided solely to reduce line count.
- A shared type, constant, configuration or utility MUST be extracted only when independent reuse or ownership justifies separation.
- File placement and root directory structure MUST follow the selected architecture.
- Project-level commands, release layout and deployment conventions MUST NOT be defined by this language standard.

### Standalone Scripts

- A small independent tool MUST remain a standalone file when sufficient.
- A standalone script MUST have an explicit operation, input contract, result and failure behavior.
- Filesystem, network and process operations MUST be initiated from an explicit entry point rather than from import-time statements.
- Reusable logic MUST remain callable independently from command-line argument parsing.
- A script MUST NOT require an application package, dependency-injection container, service layer or CLI framework solely to meet structural conventions.
- Repeated or independently reusable operations MUST be considered for extraction only when this improves the actual implementation.
- Additional configuration files MUST be introduced only when settings require separate ownership or editing.
- Script-relative resources MUST be resolved independently of incidental working directory, unless the working directory is part of the documented input contract.
- Long-running or state-changing tools MUST implement the corresponding resource, error and safety contracts.
- Tests MUST be prepared according to [Testing][testing] without requiring a full project skeleton for every small script.

### Packages and Shared Entities

- Regular packages MUST use the native __init__.py mechanism as required by their import contracts.
- Namespace packages MUST be used only when their shared namespace semantics are intentional.
- Package initialization MUST remain lightweight and predictable.
- Public re-exports MUST represent the supported interface rather than expose all implementation details.
- A package MUST NOT import optional expensive or platform-specific dependencies solely to assemble an unrelated convenience interface.
- Shared types MUST have one authoritative definition.
- Package modules MUST NOT be named to unintentionally shadow standard library or declared dependency modules.
- Local project names, import package names and distribution names MUST be distinguished.
- Private package modules and helpers MUST use conventions described in [Naming][naming].
- A file MUST NOT use an ambiguous name such as types.py at a location where it can shadow the standard library module.
- Python import packages MUST NOT use hyphenated module names merely to match distribution naming.
- Independent components of a multi-project repository MUST NOT be imported by modifying sys.path ad hoc.

## File Organization

### File Responsibilities

| File             | Responsibility                                                                |
| ---------------- | ----------------------------------------------------------------------------- |
| `.py`            | Python implementation, script, package initializer or test.                   |
| `.pyi`           | Static interface declaration when separate stubs are required.                |
| `__init__.py`    | Regular package initialization and supported exports.                         |
| `__main__.py`    | Package execution through the native module entry point.                      |
| `py.typed`       | Type information marker for applicable typed distributions.                   |
| `pyproject.toml` | Applicable Python project metadata, build backend and tool configuration.     |
| `*.pyw`          | Windows GUI entry point only when the no-console launch contract requires it. |
| `test_*.py`      | Tests following the established discovery contract.                           |

- A source file MUST have one cohesive responsibility.
- Authored source MUST use the native extension corresponding to its responsibility.
- Generated wrappers, bytecode, stubs and third-party source MUST remain distinguishable from maintained implementation.
- Empty marker files required by native tools MUST NOT be given artificial implementations or file headers.
- Native filenames required by Python or third-party integration MUST retain their prescribed names.
- Separate stubs MUST NOT be created when inline annotations adequately provide the required type contract.
- Required stub signatures MUST match the actual supported runtime API.

### File Header

A substantial independent source file MUST identify its responsibility through a concise module docstring or, when additional navigation is useful, a LuaHub file header. A separate header MUST NOT be required merely to repeat a sufficient module docstring.

| Element     | Responsibility                                                                                      |
| ----------- | --------------------------------------------------------------------------------------------------- |
| Role        | MODULE, SCRIPT, CLASS, TYPES, CONSTANTS, CONFIGURATION, TEST or another established responsibility. |
| Name        | Primary entity or file identity.                                                                    |
| Description | Concise purpose and boundary.                                                                       |
| PUBLIC      | Supported external entities and contracts when present.                                             |
| PRIVATE     | Significant internal entities when present.                                                         |

- When used, an extended LuaHub header MUST use Python line comments and remain within the PEP 8 comment width. The compact colon frame is optional.
- A shebang and source encoding declaration MUST remain at their required positions; license notices MUST retain prescribed placement.
- The header MUST use the established language of project comments.
- Public entities MUST be listed with concise signatures or identifying names.
- Significant private entities MUST be listed when their responsibilities merit independent identification.
- Public and private descriptions MUST correspond to the actual interface.
- Trivial local callbacks, variables and intermediate expressions MUST NOT be listed.
- The header MUST NOT contain change history, duplicated full docstrings or unnecessary metadata.
- A module docstring, where needed, MUST remain the first executable statement so that runtime documentation tools recognize it.
- The header MUST remain a source comment rather than an executable string expression with no documentation responsibility.
- Minimal integration files with no independent implementation MUST NOT acquire decorative headers solely for formal compliance.

The visual frame is:

```text
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
```

### Section Order

| Order | Section              | Responsibility                                                           |
| ----: | -------------------- | ------------------------------------------------------------------------ |
|     1 | Header               | Optional concise source comments and required notices.                   |
|     2 | Module documentation | Module docstring.                                                        |
|     3 | Future imports       | Required language-feature declarations.                                  |
|     4 | Module metadata      | __all__ and other module-level double-underscore metadata, when present. |
|     5 | Imports              | Standard library, third-party and local dependencies.                    |
|     6 | Local declarations   | Types, constants, configuration and necessary local state.               |
|     7 | Implementation       | Classes, functions and supporting entities.                              |
|     8 | Execution            | Protected entry-point invocation when applicable.                        |

- Non-applicable sections MUST be omitted.
- The order MUST preserve actual definition dependencies, Python grammar and import behavior.
- Module-level double-underscore metadata MUST follow PEP 8 placement; computed metadata requiring imported values MUST preserve its actual evaluation dependencies.
- Module, class and function docstrings MUST be positioned according to Python semantics.
- Required execution order MUST take precedence over a preferred declaration arrangement.

### Import Groups

| Order | Group            | Responsibility                                 |
| ----: | ---------------- | ---------------------------------------------- |
|     1 | Standard Library | Python standard library.                       |
|     2 | Third Party      | External dependencies.                         |
|     3 | Local            | Application- or library-specific dependencies. |

- Imports MUST follow the official PEP 8 grouping and ordering conventions, with a blank line between groups.
- Future imports MUST retain their language-required position before ordinary imports.
- Optional LuaHub group comments MUST NOT subdivide imports into a competing order or replace the blank separation.
- Runtime imports required for annotation introspection MUST NOT be hidden in a type-only block.
- Type-only imports MUST be placed in an appropriate TYPE_CHECKING block when necessary and safe.
- Independent plain imports MUST remain separate statements unless a single from-import expression naturally groups names.
- Wildcard imports MUST NOT be used in ordinary maintained implementation; documented native re-export mechanisms remain governed by their actual contract.
- Absolute imports MUST be preferred; explicit relative imports are appropriate for cohesive package-local dependencies.
- Sorting or grouping MUST NOT change intentional side-effect order.
- Import aliases MUST be established conventions or resolve a real conflict; arbitrary abbreviations MUST NOT obscure origin.

### Semantic Separators

- An optional LuaHub comment separator MUST be limited to substantial independent areas where it materially improves navigation; standard PEP 8 blank lines are sufficient for ordinary code.

```text
# ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::
```

- Separators MUST NOT be placed between every short function or related declaration.
- Empty sections MUST NOT be represented by markers.
- The header, import groups and separators MUST retain consistent formatting.
- A separator MUST NOT interrupt decorators, docstrings, continued expressions or native syntax.

### Public Interface

- Public names MUST be intentional and documented.
- Explicit `__all__` MUST be used for curated package exports or modules where the public export list otherwise requires clarification.
- Trivial private modules MUST NOT introduce an export list solely for formality.
- `__all__` MUST contain actual supported names and MUST NOT be treated as an access-control mechanism.
- Module-private names MUST begin with an underscore when they are not public contracts.
- Re-exports MUST preserve identity and supported semantics where required.
- Existing import paths MUST remain stable unless an authorized compatibility change requires otherwise.

## Formatting

### Source Format

| Parameter                | Requirement                                                                                              |
| ------------------------ | -------------------------------------------------------------------------------------------------------- |
| Encoding                 | UTF-8 without BOM by default.                                                                            |
| Line endings             | LF; required external contracts take precedence.                                                         |
| Block indentation        | Four spaces per level, according to PEP 8.                                                               |
| Continuation indentation | PEP 8 vertical alignment or a distinguishable hanging indent.                                            |
| Maximum line length      | 79 characters for code; 72 for prose in comments and docstrings.                                         |
| Quotes                   | Double quotes by default; single quotes when they avoid escaping or preserve an external representation. |
| Docstrings               | Triple double quotes.                                                                                    |
| Final newline            | Required in nonempty authored text files.                                                                |
| Trailing whitespace      | Prohibited outside significant literal content.                                                          |
| Statement terminators    | No redundant semicolons.                                                                                 |

- Python source MUST use the four-space indentation recommended by PEP 8. Other LuaHub language indentation conventions MUST NOT override Python style.
- Longer code lines up to 99 characters MUST be used only under an explicitly established project-wide convention permitted by PEP 8; comment and docstring prose MUST retain the 72-character limit.
- Python grammar, semantic correctness and mandatory external integration conventions MUST take precedence over visual formatting.
- Tabs MUST NOT be combined with spaces for indentation.
- Existing third-party, generated or externally standardized files MUST NOT be reformatted solely for LuaHub compliance.
- Whitespace-sensitive strings, multiline literals and resource data MUST retain their intended contents.
- Encoding declarations MUST be used only where needed; an encoding declaration MUST correspond to actual bytes.
- Source text MUST NOT be normalized in a way that changes identifiers, paths, literal values or protocol data.

### Spacious Code

- Spacious Code in Python MUST remain subordinate to [PEP 8][pep8] and [PEP 257][pep257].
- Two blank lines MUST separate top-level functions and classes.
- One blank line MUST separate methods within a class.
- A function or method body MUST begin normally after its declaration, without a decorative leading blank line.
- A docstring MUST be the first statement of its defining body; class docstrings MUST be separated from their first method by a blank line.
- Blank lines inside functions MUST be used sparingly to distinguish meaningful logical steps.
- Nested control-flow bodies MUST NOT be surrounded by mandatory decorative blank lines.
- A semantic separator MUST NOT be inserted solely to reproduce a convention from other languages.
- One independent statement MUST occupy one logical line.
- Empty blocks, protocol stubs and simple interface declarations MUST remain compact while preserving valid syntax.
- Blank lines MUST NOT be inserted inside short literal collections solely for vertical expansion.
- The visual convention MUST NOT produce invalid indentation, detach decorators or obscure a compound statement.

### Declaration Formatting

- Function signatures MUST remain on one line when readable.
- Long signatures MUST place independent parameters on separate lines using parentheses and a trailing comma where valid.
- Wrapped calls and collection literals MUST use implicit continuation rather than unnecessary backslashes.
- Closing delimiters MUST align with the appropriate opening expression or declaration indentation.
- Multiline compound headers MUST distinguish continued conditions from the following body.
- Independent arguments MUST NOT be combined on one line merely to reduce height.
- Function annotations MUST use standard spacing around arrows, colons and annotated default assignments.
- Unannotated keyword arguments MUST use native compact assignment syntax.
- Arithmetic and comparison operators MUST use readable spacing.
- Slice notation MUST follow its actual expression structure rather than general colon-spacing rules.
- F-strings and comprehensions MUST remain readable; complex nested expressions MUST be decomposed when they obscure behavior.
- One-line compound statements MUST NOT replace normal control-flow blocks.
- A formatter-induced rewrite MUST NOT change observable behavior or suppress a user-authored constraint.

### Automatic Formatting

- Formatting tools MUST preserve the project's PEP 8-based style, four-space indentation and established line length.
- Standard Python formatters and linters MUST take precedence over unnecessary custom formatting logic when configured for the adopted conventions.
- Linting, import sorting and formatting MUST be distinguished and configured according to actual capabilities.
- Formatter and linter configuration MUST agree with the adopted PEP 8 conventions.
- Formatting suppressions MUST remain limited to justified exceptions such as compatibility, significant literal content or generated code.
- Editor configuration MUST use four spaces and preserve source encoding without requiring a custom formatter.
- Automatic tools MUST NOT rewrite generated, vendor or signed source outside their assigned scope.
- Tool configuration MUST NOT claim enforcement of requirements unsupported by the selected tool.

## Naming

| Entity                       | Convention                                                             |
| ---------------------------- | ---------------------------------------------------------------------- |
| Module and package           | snake_case                                                             |
| Function and method          | snake_case                                                             |
| Parameter and local variable | snake_case                                                             |
| Public class                 | PascalCase                                                             |
| Exception class              | PascalCase, with Error suffix for error conditions                     |
| Type alias                   | PascalCase                                                             |
| Type variable                | Meaningful PascalCase or conventional T, K, V                          |
| Constant                     | UPPER_SNAKE_CASE                                                       |
| Enum member                  | UPPER_SNAKE_CASE unless an external contract requires another spelling |
| Private entity               | _leading_underscore                                                    |
| Special method               | Exact native double-underscore name                                    |
| Test function                | test_behavior or established framework equivalent                      |
| Environment variable         | Existing identifier or project-prefixed UPPER_SNAKE_CASE               |

- Native Python naming MUST take precedence over camelCase or PascalCase function naming imported from other LuaHub language standards.
- Names MUST describe the role rather than implementation type.
- Boolean names MUST express an identifiable condition.
- Collection names MUST indicate plural values or their indexed responsibility.
- A property and method MUST NOT share an ambiguous responsibility.
- Names MUST NOT unintentionally shadow builtins, imported modules or existing public bindings.
- A trailing underscore MUST be used when a necessary name conflicts with a reserved keyword.
- Single leading underscores MUST indicate nonpublic implementation rather than imply enforced privacy.
- Double leading underscores MUST be limited to deliberate name-mangling needs in classes.
- Custom double-underscore protocol names MUST NOT be invented.
- External API, serialization, ABI and framework-mandated names MUST retain their native spelling.
- Existing stable public names MUST NOT be changed solely for stylistic consistency without considering compatibility.

## Execution and Scope

### Module Execution

- Importing a reusable module MUST NOT initiate unrelated network requests, installations, user interactions, background work or application startup.
- Module-level initialization MUST remain limited to definitions and necessary safe initialization.
- Expensive or optional initialization MUST be explicit or lazy when required by actual use.
- Script execution MUST use a protected entry point, commonly `if __name__ == "__main__":`.
- Importing an executable script for tests MUST NOT perform its external operation.
- Entry-point functions MUST map their documented results to process exit behavior.
- Reusable modules MUST NOT call sys.exit or terminate the interpreter to report ordinary failures.
- Package entry points MUST use the native execution contract selected by the project.
- Global interpreter modification, signal handler installation and event-loop policy changes MUST remain within an authorized owner.
- Definition-time evaluation of defaults, annotations and decorators MUST be considered where it can cause side effects or dependencies.
- Annotation evaluation behavior MUST correspond to the supported Python versions.
- Native import resolution MUST take precedence over ad hoc runtime search-path manipulation.

### Scope and Bindings

- Local state MUST have the smallest necessary scope.
- Values MUST be passed explicitly rather than obtained through hidden mutable global bindings.
- Global and nonlocal statements MUST be limited to justified ownership or closure behavior.
- Rebinding a name MUST NOT be confused with modifying the referenced object.
- Closures MUST account for binding lifetime and late binding of loop variables.
- Mutable closure state MUST have a clear owner and synchronization contract when shared.
- Module-global caches MUST have a lifetime, capacity and invalidation policy where required.
- Variables MUST be initialized before use across applicable execution paths.
- A comprehension scope MUST NOT be assumed equivalent to an enclosing loop scope where language semantics differ.
- Environment variables and process-global settings MUST NOT be modified by reusable logic without an explicit contract.

## Variables and Constants

- A variable MUST use a meaningful name and preserve a coherent conceptual type.
- Constants MUST use a single authoritative definition.
- UPPER_SNAKE_CASE MUST distinguish intended constants from ordinary variables; it MUST NOT be represented as runtime immutability.
- Final annotations MUST be used where a static non-reassignment contract adds value.
- Immutable values MUST be preferred for fixed shared configuration.
- Mutable default containers MUST NOT be shared accidentally among calls, objects or test fixtures.
- Sentinel values MUST distinguish omitted, absent and explicitly null values where those have different semantics.
- A missing result MUST NOT be represented by a magic numeric or text value when None or an explicit result contract is more suitable.
- Temporary variables MUST represent meaningful intermediate values rather than mechanically restate expressions.
- Independent computed values MUST remain local unless they require shared ownership.
- Repeated literal values MUST be extracted when they express a common maintained rule, not merely because the same number or word occurs twice.
- Secret configuration MUST comply with [Security][security].

## Type System

### Annotations

- Public functions, methods, constructors and meaningful public attributes MUST have explicit type annotations.
- Independent private functions MUST have annotations when their contracts are not trivial callbacks or directly inferable local behavior.
- Function return types MUST be explicit, including None for functions without a value result.
- Public collections MUST specify meaningful element, key and value types.
- Local variables MUST use inference when their type is obvious; annotations MUST be added when needed for clarity or static analysis.
- Modern built-in collection generics and union syntax MUST be used when supported by the declared Python version.
- Legacy typing spellings MUST remain only when required by compatibility or actual typing semantics.
- Annotation complexity MUST correspond to the contract and MUST NOT introduce unjustified generic machinery.
- Runtime introspection of annotations MUST account for forward references, deferred evaluation and absent optional dependencies.
- A static annotation MUST NOT be represented as runtime validation or a guarantee of actual object shape.
- A public type contract MUST describe behavior supported by the implementation rather than an unnecessarily concrete internal type.

### Unknown and Dynamic Data

- Untrusted or not-yet-established values MUST be treated as unknown data, using object or another appropriate boundary type.
- Any MUST be limited to unavoidable dynamic boundaries or established generic behavior and MUST NOT bypass routine type verification.
- Dynamic values MUST be validated and narrowed before use as trusted typed entities.
- A cast MUST NOT be used as evidence that runtime validation occurred.
- Type suppression comments MUST be local, justified and limited to the specific diagnostic where the tool supports it.
- Boundary validation MUST verify nested structure, required keys, ranges and semantic invariants when relevant.
- Bool MUST be distinguished from integer data when a contract excludes Boolean values.
- Numeric values represented by external strings MUST be parsed only under an explicit conversion contract.
- Missing fields, None and optional fields MUST remain distinguishable where their meanings differ.
- Deserialized data MUST NOT be declared as a trusted TypedDict or dataclass merely through an annotation.

### Optional Values and Unions

- A nullable type MUST explicitly include None when absence is accepted.
- Nullable results MUST have documented meaning and handling requirements.
- Explicit None checks MUST take precedence over truthiness where false, zero or empty data are legitimate values.
- Type narrowing MUST reflect runtime conditions that actually establish the narrowed type.
- Distinct result shapes MUST use an appropriate discriminant when consumers need to select among them.
- Exhaustiveness checks MUST be applied where a finite set of alternatives represents a public contract.
- Optional parameters MUST have values consistent with their declared types.
- A missing callable or resource MUST NOT be invoked without first establishing its presence.
- A union MUST NOT be introduced solely to accommodate inconsistent implementation returns.

### Shared Types and Generics

- Type aliases MUST be defined where they have authoritative ownership.
- A private type MUST remain local to its owning module unless independently shared.
- Type aliases MUST communicate a meaningful domain or reusable contract.
- Generic type parameters MUST preserve relationships between inputs and outputs.
- Type variables MUST use bounds or constraints when operations require them.
- Container variance and mutability MUST be considered when choosing a public type.
- Protocols MUST express real behavioral requirements and MUST NOT duplicate concrete implementation classes without benefit.
- Runtime-checkable protocols MUST NOT be treated as full runtime signature or value validators.
- Generic abstractions MUST NOT be introduced without at least an established polymorphic need.
- Version-dependent typing syntax MUST follow [Compatibility][compatibility].

### Records and Enumerations

- Simple immutable or mutable data records MUST use appropriate native tuples, mappings or dataclasses.
- Named record fields MUST be used where positional order would obscure meaning.
- TypedDict MUST be used for dictionary-shaped static contracts when preserving the dictionary interface is required.
- Dataclass MUST be used for cohesive structured values when its generated methods support the contract.
- Dataclass mutable defaults MUST use default_factory when independent instances require independent containers.
- Frozen dataclasses MUST NOT be represented as deeply immutable when they contain mutable objects.
- Dataclass equality, hashing and ordering MUST correspond to the intended value semantics.
- Enum values MUST remain stable when used in configuration, persistence or protocol contracts.
- Enum ordering and automatically assigned values MUST NOT be assumed to provide a stable external representation.
- IntEnum or StrEnum MUST be selected only when their interoperability semantics are necessary.
- External enumeration data MUST be validated before conversion.

## Functions

### Function Design

- A function MUST implement a cohesive operation with a clear input and result contract.
- Pure functions MUST take precedence for calculations and transformations without external effects.
- A function MUST NOT mix unrelated IO, presentation and domain operations unless it represents their intentional orchestration.
- Significant side effects MUST be observable from the function name or documentation.
- A function returning a value MUST return the intended type on every applicable path.
- None MUST NOT be returned implicitly on a path that violates a nonnullable return contract.
- Early guards MUST be used when they simplify nested conditions without hiding necessary cleanup.
- Functions MUST NOT duplicate control-flow branches with equivalent behavior.
- Independent operations MUST be extracted when they provide a useful responsibility, not merely to decrease length.
- A function's error and cancellation contracts MUST remain consistent across supported callers.

### Parameters

- Required inputs MUST use explicit parameters.
- Parameters with distinct semantics MUST have names that prevent accidental interchange.
- Keyword-only parameters MUST be used when optional flags, modes or similarly typed values would otherwise be ambiguous.
- Positional-only parameters MUST be limited to native compatibility or deliberately positional contracts.
- Parameter defaults MUST be safe, stable and evaluated with Python's definition-time semantics in mind.
- Mutable data defaults MUST NOT be used when callers require independent state.
- Variadic arguments MUST be used only for an intentional forwarding or variable-cardinality contract.
- Argument unpacking MUST preserve actual expected names, arity and value types.
- A forwarded mapping MUST NOT inject unsupported or unsafe keyword parameters.
- Input mutation MUST be explicitly part of the function contract; otherwise caller-owned inputs MUST remain unaffected.
- Input validation MUST occur at the appropriate trust boundary, before corresponding external effects.

### Return Values

- A value-returning function MUST expose a predictable result type and cardinality.
- Multiple related results MUST use a named record when positional tuple members would be unclear.
- Returned mutable state MUST NOT grant unintended modification of internal invariants.
- Returning a view, iterator or borrowed resource MUST define lifetime and mutation semantics.
- Sentinel values, exceptions and unsuccessful result records MUST have distinguishable meanings.
- A function MUST NOT return a mixture of error messages and successful machine-readable values without a declared discriminated contract.
- Asynchronous functions MUST expose awaitable result semantics rather than hide scheduling behavior.
- Generator functions MUST document that work can occur during iteration rather than initial invocation.

### Lambdas and Callbacks

- Lambda expressions MUST remain single concise expressions.
- Complex or reusable callbacks MUST use named functions.
- Callback signatures MUST match the receiving API.
- Callback closures MUST capture each value intentionally, including values created within loops.
- Callback error propagation, execution thread and lifetime MUST be considered when the receiving API controls invocation.
- A callback MUST NOT retain large or sensitive objects longer than its intended lifetime.
- Callback registrations MUST have a release mechanism when ownership requires it.
- Asynchronous callbacks MUST NOT be passed to synchronous APIs that discard returned coroutines.

### Decorators

- Decorators MUST have an established cross-cutting or transformation responsibility.
- A decorator MUST preserve or deliberately redefine the decorated callable's signature, metadata and return behavior.
- functools.wraps or an equivalent supported mechanism MUST preserve metadata for general function wrappers.
- Typed decorators MUST model the callable relationship when it matters to consumers.
- Async wrappers MUST preserve asynchronous behavior and cancellation.
- Decorator order MUST reflect actual composition semantics.
- Definition-time decorator side effects MUST remain within explicit initialization contracts.
- Decorators MUST NOT conceal network calls, privilege changes or destructive operations behind apparent pure functions.
- Framework-specific decorators MUST remain within the owning integration boundary.

## Classes and Objects

### Class Organization

- Classes MUST be introduced when identity, state, invariants, lifecycle or polymorphic behavior justifies them.
- Stateless related operations MUST remain module-level functions unless a class serves an actual contract.
- A class MUST have one coherent responsibility.
- Public attributes, properties and methods MUST be documented according to their respective contracts.
- Internal attributes and methods MUST use nonpublic naming.
- Class members MUST distinguish class-level shared state from per-instance state.
- Member order MUST keep associated properties and behavior together while retaining definition dependencies.
- Independent internal classes MUST remain with their owning module unless their responsibilities justify separation.
- Generic OOP design requirements MUST follow the applicable OOP standard without duplicating them here.

### Initialization and State

- __init__ MUST establish valid initial instance state.
- Initialization failure MUST NOT leave external resources acquired without cleanup.
- Constructors MUST NOT perform unrelated network, installation or background work.
- Alternative constructors MUST use class methods when they establish meaningful construction contracts.
- A class MUST NOT store shared mutable class attributes as unintended instance defaults.
- Instance attributes MUST have predictable existence after successful initialization.
- Mutations MUST preserve established invariants.
- A property setter MUST validate required invariant conditions before committing a change.
- Lazy properties MUST have defined initialization, invalidation and concurrency behavior when applicable.
- Cached values MUST NOT become a second authoritative state source.
- __slots__ MUST be used only when its attribute layout or measured resource characteristics justify the restriction.
- Caller-owned mutable inputs MUST be retained, copied or transferred according to an explicit contract.

### Methods and Properties

- Instance methods MUST be used for behavior requiring instance state.
- Class methods MUST be used for behavior requiring the class identity or class-level construction.
- Static methods MUST be used only when organization within the class has an actual responsibility.
- Methods MUST use self and cls according to their native conventions.
- Properties MUST represent attribute-like access rather than conceal expensive or externally mutating operations.
- A read-only property MUST NOT imply deep immutability of returned values.
- Significant operations with failure or external effects MUST be explicit methods.
- Getter and setter pairs MUST NOT be introduced mechanically for every attribute.
- Special methods MUST satisfy the corresponding data model behavior.
- Equality and hashing MUST remain consistent across supported object comparisons.
- Mutable objects used as dictionary keys MUST NOT change their effective hash or equality semantics while indexed.
- __repr__ MUST NOT expose secrets or perform unrelated external operations.

### Inheritance and Polymorphism

- Inheritance MUST represent a legitimate specialization and preserve supported base-class contracts.
- Composition MUST take precedence over inheritance used solely for code reuse.
- Abstract base classes and protocols MUST serve actual behavioral contracts.
- Overridden methods MUST retain compatible signatures, return semantics and exception expectations.
- Cooperative multiple inheritance MUST respect the method resolution order and compatible super calls where used.
- Base-class initialization MUST follow its documented construction contract.
- Private name mangling MUST NOT be circumvented as a normal integration mechanism.
- Mixins MUST have documented requirements and limited behavior.
- Metaclasses and custom descriptors MUST be introduced only for a requirement that simpler mechanisms cannot satisfy.
- Dynamic monkey patching MUST NOT replace ordinary dependency or interface design.

## Ownership and Lifetime

### Object References

- The owner of a mutable record, collection or resource MUST be identifiable where independent mutation is possible.
- Assigning an object MUST NOT be assumed to create an independent copy.
- Shallow copying MUST NOT be represented as recursively isolating nested objects.
- Deep copying MUST be used only when the data contract requires independent nested state and the object graph supports it.
- Shared object identity MUST be preserved when references represent the same conceptual owner.
- Borrowed values MUST remain valid for the required use interval.
- Weak references MUST NOT substitute for an explicit resource-release contract.
- Cyclic object references MUST be considered when they affect memory retention or finalization.
- Python garbage collection MUST NOT be relied on for timely external resource release.
- __del__ MUST NOT be the primary mechanism for closing files, locks, sockets or transactions.

### Context Managers

- Files, connections, locks and other managed resources MUST use context managers when their APIs provide appropriate support.
- Custom context managers MUST acquire and release exactly the resources they own.
- Failed entry MUST clean up any resources successfully acquired before the failure.
- Exit behavior MUST preserve original exceptions unless suppression is explicitly part of the contract.
- contextlib.ExitStack MUST be used when dynamically composed resources require coordinated cleanup and it simplifies implementation.
- Async resources MUST use asynchronous context management when acquisition or release requires awaiting.
- Cleanup MUST execute for normal completion, exceptions and applicable cancellation.
- Resources borrowed from callers MUST NOT be closed without an ownership transfer contract.
- A context manager MUST NOT silently commit a partially completed transaction if failure requires rollback.
- Cleanup failures MUST retain meaningful original failure context.

### Resource Boundaries

- External resource acquisition MUST occur as late as practical and release as early as the contract permits.
- Objects exposing close or shutdown operations MUST define repeated-call behavior when relevant.
- Long-lived resource managers MUST have explicit startup and shutdown ownership.
- Temporary files MUST have unique names, controlled access and cleanup responsibilities.
- Iterators and generators retaining open resources MUST expose a bounded consumption or explicit closing contract.
- Callback subscriptions, tasks and process handles MUST be released by their owner.
- Finalizers and weakref callbacks MUST NOT be treated as guaranteed shutdown execution.

## Operators and Control Flow

- Identity comparison MUST use is or is not for None and other identity-based sentinels.
- Equality MUST use comparison semantics appropriate to the values.
- Object truthiness MUST be used only when equivalent to the intended test.
- Comparison chaining MUST preserve intended evaluation and side effects.
- Negation, mixed Boolean operators and complex comparisons MUST use grouping where readability requires it.
- Conditions MUST NOT hide unrelated side effects.
- Assignment expressions MUST remain local and readable; they MUST NOT replace clearer sequential statements.
- If statements MUST represent distinct conditions without redundant Boolean comparisons.
- Match statements MUST be used only when structural pattern matching clarifies the contract.
- Match patterns MUST account for capture bindings, guards and fall-through behavior.
- Finite alternatives MUST account for unsupported or unexpected values when received from external data.
- Loops MUST use the collection or iterator protocol appropriate to their operation.
- Enumerate, zip and membership tests MUST take precedence over unnecessary manual index bookkeeping.
- Zip MUST account for unequal input lengths when truncation would violate the contract.
- Break, continue and early return MUST preserve required cleanup and result semantics.
- Loop else clauses MUST be used only when their no-break semantics are appropriate and evident.
- An infinite loop MUST have a documented termination, cancellation or service-lifetime boundary.
- Assertions MUST express internal invariants and test conditions, not required security, input validation or authorization checks.
- Code correctness MUST NOT depend on assertions being enabled.

## Collections and Iteration

### Collections

- Lists MUST be used for ordered mutable sequences where appropriate.
- Tuples MUST be used for fixed structural or immutable sequence contracts where appropriate.
- Dictionaries MUST be used for key-addressed data.
- Sets MUST be used for uniqueness or membership without an ordering contract.
- Specialized collections MUST be introduced for their actual semantics, such as deque for efficient operations at both ends.
- Public interfaces MUST require no more collection capabilities than they consume.
- A collection MUST NOT be mutated during iteration when this invalidates traversal semantics.
- A returned iterator MUST NOT be assumed to support repeated traversal.
- Dictionary iteration order MUST NOT substitute for explicit sorting when a canonical external order is required.
- Sets MUST NOT be relied on for stable serialized ordering.
- Key equality and hashing MUST be consistent with actual lookup needs.
- Collection values MUST NOT be copied repeatedly without an independent lifetime or mutation requirement.
- Large collections received at trust boundaries MUST be bounded when resource consumption is material.

### Comprehensions and Generators

- Comprehensions MUST represent straightforward transformations or filters.
- Nested comprehensions MUST remain readable; complex branching MUST use named operations or explicit loops.
- Comprehensions MUST NOT be used solely to execute side effects.
- Generators MUST be used for lazy or streaming processing when buffering all items is unnecessary.
- Generator consumption MUST account for delayed exceptions and partial results.
- Generator state MUST NOT be reused after exhaustion unless explicitly recreated.
- Yield from MUST be used only when delegating the appropriate iteration and generator behavior.
- Generator expressions MUST NOT reference mutable external state unintentionally after its value changes.
- A stream requiring multiple passes MUST be materialized or regenerated according to its resource contract.
- Exhaustion and empty input MUST be distinguished from unexpected failure.

### Algorithms

- Native builtins and standard library algorithms MUST take precedence over unnecessary custom implementations.
- Sorting MUST define a key, direction and stable tie behavior when important to the contract.
- In-place sorting and creation of a sorted copy MUST be distinguished.
- Membership-heavy workloads MUST select an appropriate indexed representation when justified.
- Repeated full scans MUST be avoided when measured or evidently necessary workload bounds require indexing.
- Recursive operations MUST establish a base case and account for recursion limits and untrusted nesting.
- Algorithms MUST preserve duplicate, missing and ordering semantics required by the domain.
- Optimization MUST NOT change output determinism or equality semantics unintentionally.

## Strings and Text

- Unicode strings and bytes MUST remain distinct.
- Encoding and decoding MUST occur at defined IO or protocol boundaries.
- Text files MUST use explicit encoding where the external contract requires deterministic behavior.
- Implicit platform-default encodings MUST NOT be used for portable structured formats.
- F-strings MUST be used for straightforward interpolation where supported.
- Parameterized logging MUST preserve lazy formatting behavior where appropriate.
- SQL, shell, HTML, XML and other structured contexts MUST use appropriate parameterization or escaping rather than ordinary interpolation.
- Repeated construction of substantial strings MUST use an appropriate accumulator or streaming writer.
- String normalization and case folding MUST be performed only when the target comparison contract requires them.
- Case-insensitive comparisons MUST account for actual Unicode or external identifier rules.
- Regular expressions MUST have a clear responsibility and bounded input where untrusted content can cause excessive execution.
- A regular expression MUST NOT replace a suitable parser for a structured format.
- User-facing text, localization and machine-readable protocol tokens MUST have separate ownership when required.
- Locale-dependent formatting MUST NOT be used for canonical data unless explicitly part of the format.

## Numeric Operations and Time

- Numeric types MUST match the required representation, precision and domain.
- Integer division, floor division and modulo MUST account for negative operands where relevant.
- Floating-point comparisons MUST follow the domain's tolerance and special-value requirements.
- NaN and infinity MUST be rejected where data or operations require finite values.
- Decimal MUST be considered for exact decimal-domain computations; float-to-Decimal conversion MUST account for the original binary representation.
- Rounding rules MUST be explicit where externally observable.
- Python's arbitrary-precision integers MUST NOT be assumed to imply unlimited safe resource consumption.
- Numeric values passed to native APIs MUST satisfy their required widths and ranges.
- Bool MUST NOT be accepted as an ordinary numeric input when the domain excludes it.
- Random selection MUST distinguish reproducible pseudorandom behavior from security-sensitive randomness.
- Secrets or security tokens MUST use a cryptographically suitable standard mechanism.
- Wall-clock timestamps MUST use explicit timezone semantics when representing instants.
- UTC MUST be used for cross-system timestamps unless another established protocol requires a different representation.
- Elapsed-time measurements and deadlines MUST use an appropriate monotonic clock.
- Local calendar calculations MUST account for timezone and daylight-saving transitions when applicable.
- Datetime serialization MUST preserve the required offset, precision and format.
- A naive timestamp MUST NOT be interpreted as UTC without an explicit established contract.

## Errors and Exceptions

### Error Contracts

- Operations MUST define expected failure conditions and whether they raise, return an unsuccessful value or produce a partial result.
- Exception types MUST represent the actual failure category.
- Standard exceptions MUST take precedence over new exception classes when they satisfy the contract.
- Domain exceptions MUST have a meaningful stable responsibility.
- Exceptions MUST NOT be used for ordinary Boolean decisions unless the underlying API defines that interaction pattern.
- Input errors MUST be detected before related state-changing effects.
- An operation MUST NOT report success when mandatory work remains incomplete.
- Unknown failure details MUST NOT be fabricated.
- A missing file, unavailable permission and malformed data MUST remain distinct failure conditions where they require different handling.
- An exception MUST NOT be converted to an empty result solely to simplify a caller's interface.

### Handling and Propagation

- Try blocks MUST cover the operations whose failures require common handling.
- Exception handlers MUST target the narrowest appropriate exception category.
- A broad Exception boundary MUST be limited to intentional orchestration or reporting boundaries.
- BaseException MUST NOT be caught to suppress interpreter exit, keyboard interruption or cancellation.
- A bare except MUST NOT conceal unrelated failures.
- A bare raise MUST propagate the active exception when no transformation is required.
- Exception chaining MUST preserve causal context when translating a lower-level failure.
- Suppressing contextual exception chaining MUST have an established presentation or abstraction reason.
- Empty except blocks MUST NOT silently discard unexpected failures.
- A handled exception MUST have a clear recovery, fallback, partial-result or reporting contract.
- Else and finally clauses MUST be used according to actual execution semantics.
- A return in finally MUST NOT suppress an active exception or override an unrelated result.
- Cleanup failures MUST NOT conceal the original error without meaningful context.

### Interaction Boundaries

- Internal functions MUST propagate failures according to their contract rather than independently log and swallow them.
- External entry points MUST map known failures to appropriate user-facing messages and process results.
- Unexpected failures MUST retain sufficient diagnostic context at the responsible boundary.
- A public library MUST NOT configure global logging or terminate its consumer's process to report ordinary failure.
- CLI tools MUST distinguish diagnostic output from machine-readable success output.
- UI and network adapters MUST translate internal diagnostics into the external contract without exposing secrets or implementation internals.
- HTTP status, exit codes and error records MUST be interpreted according to their documented source.
- Retried operations MUST distinguish transient and permanent failures.
- Retries MUST be bounded and MUST NOT repeat non-idempotent operations without an established safe retry contract.
- Partial results MUST be marked as partial where consumers could otherwise assume completeness.

## Filesystem and Data

### Paths

- pathlib or another appropriate native path interface MUST be used for filesystem operations.
- Paths MUST be derived from explicit context or an established resource owner.
- Relative paths MUST have a defined resolution base.
- A script MUST NOT assume its working directory is its source directory.
- Package resources MUST use supported resource access mechanisms when the distribution may not expose ordinary filesystem paths.
- Filesystem paths, URLs and internal resource identifiers MUST remain distinct contracts.
- Path components derived from untrusted input MUST be validated before use.
- A path MUST NOT be treated as safe solely because its string form starts with a permitted prefix.
- Containment checks MUST use boundary-aware path semantics and account for symlinks, junctions and reparse points where relevant.
- Lexical normalization MUST NOT be represented as complete protection from concurrent path substitution.
- Filesystem identity and access MUST be verified at the relevant operation under its threat model.
- Glob expansion MUST be intentional and limited to the appropriate root.
- File and directory existence checks MUST NOT substitute for actual operation error handling.
- Recursive deletion MUST verify its authorized root, target and applicable link behavior.
- Source, persistent user data and unrelated directories MUST NOT become unrestricted cleanup targets.

### File IO

- Text and binary streams MUST be opened using the corresponding mode.
- Encoding, newline and error handling MUST match the data contract.
- File-reading operations MUST use context management where applicable.
- Large or untrusted files MUST be read using appropriate size limits or streaming processing.
- A file size observed before opening MUST NOT be treated as a guaranteed upper bound under concurrent modification.
- A partially read or truncated document MUST NOT be interpreted as a complete valid result.
- File writes MUST distinguish creation, replacement and appending.
- Existing files MUST NOT be overwritten when the operation authorizes only creation.
- Permissions MUST be preserved or intentionally set when they affect the operation contract.
- External archives MUST be extracted with path, link and resource-limit safeguards.
- Temporary artifacts MUST remain in an operation-owned location.
- Cleanup MUST NOT remove unrelated files based on broad name patterns.

### Persistent Updates

- Candidate content MUST be prepared and validated before replacing authoritative data when the contract requires preservation on failure.
- Atomic replacement MUST use an appropriate supported mechanism on the relevant filesystem.
- Temporary replacement files MUST be staged on the destination filesystem when same-filesystem replacement is required.
- Atomic visibility MUST NOT be represented as complete crash-durability or multi-file transactional safety.
- Durability requirements MUST account for necessary flushing, filesystem metadata and platform behavior.
- Concurrency MUST be coordinated when competing updates can overwrite each other's valid changes.
- Locks MUST have an owner, acquisition behavior and release policy.
- Backups and recovery MUST follow the established data retention and recovery contract.
- Failed persistence MUST NOT be reported as a successful state update.
- Multi-file changes MUST define their commit and recovery boundaries.

### Serialization and Configuration

- JSON, TOML, CSV, XML and other structured data MUST be handled by appropriate parsers.
- Configuration MUST remain declarative when executable behavior is not required.
- Untrusted input MUST NOT be evaluated as Python source.
- JSON data MUST be validated for required fields, types and semantic constraints after parsing.
- Duplicate JSON keys, nonfinite numbers and unknown fields MUST be handled according to the declared JSON contract.
- Serializer defaults MUST NOT silently produce a representation forbidden by the target format.
- CSV processing MUST establish encoding, delimiter, header and newline behavior.
- XML parsing MUST account for applicable entity, expansion and external-resource security constraints.
- Configuration defaults and overrides MUST have an explicit precedence and authoritative owner.
- Missing configuration MUST be distinguished from corrupt configuration.
- Unknown or future persisted schema versions MUST NOT be silently overwritten if compatibility is not established.
- Data migration MUST preserve or recover existing information according to its explicit contract.
- Environment variables MUST be parsed and validated rather than treated as implicitly typed values.
- A resource file MUST NOT act as a second authoritative copy of editable configuration without a generation contract.

## Concurrency and Asynchrony

### Execution Model

- Sequential implementation MUST take precedence unless concurrency or asynchronous IO has an established need.
- Threads, processes and asynchronous tasks MUST be selected according to workload, isolation, platform and runtime constraints.
- IO concurrency MUST NOT be represented as automatic CPU parallelism.
- CPython's GIL MUST NOT be treated as a guarantee of application-level thread safety.
- Free-threaded or alternative interpreter behavior MUST be considered when part of the supported runtime contract.
- Shared mutable state MUST have explicit synchronization and ownership.
- Blocking operations MUST NOT run directly on a responsible event loop when they jeopardize responsiveness.
- Concurrent work MUST have bounded scheduling, queue sizes or backpressure when resource usage is material.
- Output ordering MUST be restored explicitly when required by the consumer.
- Concurrency MUST NOT be introduced solely to follow a generalized architectural pattern.

### Threads and Processes

- Thread and executor lifetimes MUST be managed by the operation or service that starts them.
- Worker exceptions MUST be observed and handled according to the result contract.
- Future objects MUST be awaited or inspected where their outcomes are required.
- Thread shutdown MUST define how outstanding work is cancelled, drained or completed.
- Daemon threads MUST NOT be relied on to guarantee resource cleanup.
- Process start methods MUST account for supported platforms and runtime versions.
- Multiprocessing entry points MUST protect startup from repeated import-time execution.
- Child-process inputs and results MUST be compatible with the selected serialization mechanism.
- Process-shared state MUST use a synchronization mechanism appropriate to the process model.
- A process pool MUST NOT be created at import time.
- Worker counts MUST reflect available resources and actual workload.
- Process termination MUST be limited to owned or explicitly authorized process identities.

### Synchronization

- Locks MUST protect specific shared invariants, not arbitrary unrelated code.
- Critical sections MUST remain as small as correctness permits.
- Lock acquisition order MUST avoid predictable deadlock conditions.
- Condition waits MUST recheck the protected predicate as required by the primitive.
- Shared data MUST NOT be accessed outside its established synchronization contract.
- Thread synchronization and asyncio synchronization primitives MUST NOT be treated as interchangeable.
- Asyncio locks and queues MUST be used within their supported event-loop context.
- Blocking locks MUST NOT be held across await when this can block progress or deadlock the loop.
- Timeouts and cancellation MUST leave shared synchronization state consistent.
- Thread-safe operations MUST NOT be assumed to make a surrounding multi-step operation atomic.

### Async Functions and Tasks

- Async functions MUST be introduced when their callers and dependencies support asynchronous behavior.
- Coroutines MUST be awaited, scheduled under an owner or explicitly disposed when not used.
- The event loop MUST be created by an appropriate top-level owner; a library MUST NOT unconditionally invoke asyncio.run.
- Independent concurrent tasks MUST have defined lifecycle and result collection.
- Structured task ownership, such as TaskGroup on supported versions, MUST take precedence when it matches the failure and completion contract.
- Unowned fire-and-forget tasks MUST NOT be created when their outcome or resource use matters.
- Background tasks MUST retain appropriate strong references and cleanup behavior.
- Blocking synchronous IO MUST be moved to a suitable execution mechanism when required.
- Offloading work MUST NOT be assumed to make a synchronous operation cancellable.
- Timeouts MUST establish their scope and effect on underlying work.
- Cancellation MUST be propagated after necessary cleanup unless deliberate suppression is part of the contract.
- Task-group failure MUST account for sibling cancellation and grouped exceptions.
- Async iterators and generators MUST release their resources during early termination when required.
- Async context managers MUST follow [Ownership and Lifetime][ownership-and-lifetime].

## External Operations

### Native Processes

- subprocess MUST take precedence over shell command-string execution for ordinary external commands.
- Executables MUST be resolved from approved locations or a trusted discovery contract.
- Arguments MUST be supplied as an explicit sequence where supported.
- Untrusted values MUST NOT be interpolated into shell command strings.
- shell=True MUST be limited to a necessary authorized shell operation with appropriately constrained input.
- Windows batch and shell-specific argument interpretation MUST be considered even when using a process API.
- Executable identity, working directory and environment MUST be explicit when they affect correctness.
- Exit codes MUST be interpreted according to the executable's documented result contract.
- check=True MUST be used when a command uses zero for success and nonzero for failure and the caller requires immediate propagation.
- A nonzero informational exit status MUST NOT be treated as failure when its native contract says otherwise.
- Timeouts MUST account for child and descendant process cleanup where relevant.
- stdout and stderr MUST be handled according to their actual meaning and expected encoding.
- Output capture MUST be bounded for large or untrusted processes.
- Reading process pipes MUST avoid deadlock.
- A successful exit MUST NOT alone be treated as proof of required file or installed-state correctness.
- Process launch MUST NOT implicitly elevate privileges, install dependencies or modify machine trust without authorization.

### Network and External Services

- Network calls MUST have explicit destination and authentication contracts.
- Timeouts MUST cover relevant connection and response boundaries.
- Successful transport MUST NOT substitute for response validation.
- External input MUST be validated before it affects trusted application state.
- TLS certificate verification MUST NOT be disabled to bypass an endpoint configuration failure.
- Retry behavior MUST comply with [Errors and Exceptions][errors-and-exceptions].
- Connection and session ownership MUST follow [Ownership and Lifetime][ownership-and-lifetime].
- External services MUST NOT receive credentials, local files or project data beyond the operation's authorized scope.
- Pagination, rate limits and response-size limits MUST be considered for unbounded remote data.
- External dependency-specific types and exceptions MUST remain in an integration boundary when portability or contract isolation requires it.

## Dependencies and Packaging

### Environments

- The interpreter and environment used by a project MUST be identifiable.
- Isolated virtual environments MUST be used for project-local dependencies when an existing managed environment does not provide equivalent isolation.
- Standalone tools requiring only the standard library MUST NOT acquire an unnecessary package management system.
- Package installation MUST target the intended interpreter rather than an ambiguous unrelated pip executable.
- Virtual environment internals MUST NOT become authored application assets or be committed as source.
- Global interpreter state and unrelated installed packages MUST NOT be modified as an incidental project operation.
- Native dependencies MUST match interpreter version, architecture and platform requirements.
- Test, development and production dependency roles MUST be distinguishable when their environment contracts differ.

### Dependency Management

- Third-party packages MUST be introduced only for an established requirement.
- Direct dependencies MUST be declared through the project's authoritative mechanism.
- Dependency constraints MUST reflect actual compatibility and deployment needs.
- Applications requiring reproducible environments MUST retain a resolved dependency representation using the established tool when appropriate.
- Reusable libraries MUST NOT impose unnecessarily restrictive transitive dependency pins on their consumers.
- Optional dependencies MUST be distinguishable from mandatory dependencies.
- An optional dependency MUST fail with an actionable diagnostic when its requested feature is unavailable.
- ImportError MUST NOT be broadly suppressed when the actual failure is an internal broken dependency.
- Dependency versions, licenses and provenance MUST be considered before introducing distribution requirements.
- Automatic installation or upgrades MUST NOT occur merely because a module is imported.
- Unapproved package indexes and dependency sources MUST NOT be introduced silently.
- Dependency files MUST NOT contain embedded credentials.

### Distribution Contracts

- Installable projects MUST use the established modern Python packaging contract, normally pyproject.toml.
- Build backend and metadata MUST follow the actual selected distribution mechanism.
- Build requirements MUST remain distinguishable from runtime and development requirements.
- requires-python MUST match the supported syntax and library dependencies.
- Public console entry points MUST map to actual importable callable targets.
- Import package names and distribution names MUST NOT be assumed identical.
- A distribution exposing inline type information MUST include the appropriate py.typed marker when its typing contract requires it.
- Source distributions and wheels MUST include intended resources and exclude secrets, local environments and unrelated build artifacts.
- Local tests MUST NOT rely on accidental import paths that differ from the installed distribution contract when installation compatibility is required.
- Metadata versions MUST come from their authoritative project owner.
- Generated package metadata MUST NOT be maintained as an independent competing source of truth.
- Binary extensions MUST document their supported ABI, platform and interpreter contracts.
- Building a package MUST NOT implicitly publish it or modify unrelated environments.
- This standard MUST NOT prescribe one build backend, package manager or product release workflow.

## Diagnostics

- Reusable modules MUST use a module-specific logger when operational logging is needed.
- Logging handler configuration MUST belong to the executable or application owner.
- Logs MUST use severity levels corresponding to the actual event.
- Exceptions MUST be logged with traceback where useful at the responsible error boundary.
- A failure MUST NOT be repeatedly logged at every internal layer without a distinct diagnostic purpose.
- Sensitive values MUST be redacted before logging or formatting diagnostics.
- Diagnostic output MUST NOT pollute structured command results.
- Interactive console output MUST remain distinct from machine-readable output.
- Verbose progress output MUST NOT be required for operation correctness.
- Diagnostic files MUST have an appropriate retention and access contract.
- Performance instrumentation MUST be bounded and MUST NOT silently change production behavior.
- Debug-only behavior MUST NOT be used as a necessary correctness or security mechanism.

## Security

- External input MUST remain untrusted until validated for its specific use.
- eval, exec and dynamic code compilation MUST NOT be used to parse ordinary configuration or external data.
- Pickle, marshal and equivalent execution-capable formats MUST NOT load untrusted content.
- Dynamic imports MUST resolve only approved modules when selectors originate outside trusted code.
- Python assertions MUST NOT implement authorization or mandatory validation.
- SQL operations MUST use appropriate parameter binding for data values.
- SQL identifiers and other non-parameterizable syntax MUST come from validated allowlists or safe identifier APIs.
- HTML, XML, shell and template output MUST use context-appropriate escaping or trusted rendering mechanisms.
- File operations MUST comply with [Filesystem and Data][filesystem-and-data].
- External process and network operations MUST comply with [External Operations][external-operations].
- Credentials, tokens and signing material MUST come from approved protected inputs or storage.
- Secret values MUST NOT appear in authored source, examples, public logs or distributable packages.
- Security-sensitive randomness MUST use a cryptographically suitable generator.
- Authentication and integrity checks MUST use suitable algorithms and APIs rather than custom cryptographic constructions.
- A checksum MUST NOT be represented as proof of an authorized publisher.
- Privilege elevation MUST be explicit and limited to authorized operations.
- Dependency acquisition MUST preserve the intended trust boundary.
- Untrusted data processing MUST have appropriate limits on sizes, nesting, computation and external resource access.
- Security controls MUST NOT be disabled to simplify a test or make an incompatible environment appear operational.

## Performance

- Performance requirements MUST correspond to actual expected workloads.
- Clear correct code MUST take precedence over speculative micro-optimization.
- Optimization MUST preserve observable behavior, error semantics and data ownership.
- Algorithmic and IO improvements MUST take precedence over superficial syntax changes where relevant.
- Bounded streaming MUST be used when buffering complete input violates real resource constraints.
- Large repeated copies MUST be avoided when safe views, iterators or established ownership suffice.
- Cache policy MUST define keys, invalidation, bounds and thread behavior when relevant.
- Cache entries MUST NOT outlive authoritative state without an explicit staleness contract.
- Lazy evaluation MUST NOT conceal expensive or failure-prone behavior from a public contract.
- Performance claims MUST identify measurement conditions and actual evidence.
- Tests and profiling MUST NOT be presented as executed without authorization and execution evidence.
- Interpreter-specific optimizations MUST preserve declared compatibility.

## Documentation

### Docstrings

- Public modules, exported functions and classes, and public methods MUST provide discoverable docstrings consistent with PEP 257.
- Nontrivial private functions MUST document non-obvious intent, preconditions and side effects.
- Docstrings MUST use triple double quotes and a concise first summary line.
- Multiline docstrings MUST separate their summary from further details with a blank line.
- Parameter, result, failure and side-effect documentation MUST describe actual semantics rather than merely restate annotations.
- The project MUST use one consistent docstring section convention when detailed sections are necessary.
- When no project docstring convention exists, Args, Returns, Yields, Raises and Notes sections form an acceptable LuaHub convention. An adopted convention MUST remain consistent with PEP 257; these section names MUST NOT be described as official PEP requirements.
- Sections without substantive information MUST be omitted.
- A generator MUST document yielded values and deferred execution when relevant.
- An async function MUST document cancellation and resource behavior when they affect consumers.
- Docstring examples MUST use valid names, supported syntax and actual public contracts.
- Mandatory compatibility constraints MUST remain visible where consumers need them.
- Runtime docstrings MUST NOT be replaced with inert string expressions.

### Comments

- Comments MUST use the established project comment language.
- Comments MUST explain intent, constraints or non-obvious decisions.
- Comments MUST NOT restate every obvious instruction or duplicate complete docstrings.
- Temporary workarounds MUST identify their actual constraint and removal condition when known.
- Commented-out obsolete implementations MUST NOT remain as an alternative source of truth.
- TODO comments MUST NOT substitute for required implementation or task documentation.
- Optional extended file headers MUST follow [File Header][file-header].
- Comments about security, compatibility or performance MUST match actual behavior and evidence.

### Interface Documentation

- Public interfaces MUST document supported inputs, output types, errors and significant effects.
- Script usage MUST include supported interpreter and external requirements where applicable.
- A machine-readable CLI contract MUST identify output and exit behavior.
- A module accepting mutable data MUST document whether it retains, modifies or copies that data where significant.
- Generated resources and persistent state MUST have documented ownership and update behavior.
- Commands, modules and components MUST be registered according to applicable project systems.
- Documentation MUST be updated when a corresponding contract changes.
- Documentation MUST NOT claim installation, execution, test success or publishing without evidence.

## Testing

### Test Design

- New and changed behavior MUST have verification appropriate to its contract.
- Tests MUST use the established verification framework; unittest or another existing framework MUST take precedence over unjustified framework introduction.
- Unit tests MUST target cohesive behavior through its meaningful interfaces.
- Integration tests MUST distinguish real external dependencies and environmental assumptions.
- Tests MUST cover relevant success, invalid input, failures and boundary conditions.
- Empty, singleton, large and duplicate data cases MUST be included when they affect behavior.
- Error tests MUST verify the actual failure contract rather than only the absence of success.
- Static annotations MUST NOT substitute for tests of runtime data validation.
- Tests MUST avoid depending on unrelated execution order or mutable module state.
- Deterministic fixtures MUST take precedence over arbitrary external data.
- Assertions MUST verify meaningful outcomes rather than internal implementation details without a contract reason.
- Tests MUST preserve actual public import and packaging semantics when relevant.
- Test files and functions MUST follow the established discovery convention.

### Isolation and Fixtures

- Tests MUST isolate temporary files, configuration, environment variables and mutable state.
- Fixtures MUST have clear setup and cleanup behavior.
- Temporary directories MUST be owned by the test and MUST NOT overwrite real user or release data.
- Time and random behavior MUST be controlled where necessary for reproducibility.
- Mocks and fakes MUST replace explicit dependency boundaries rather than indiscriminately patch internal logic.
- Patches MUST be applied where the dependency is looked up according to Python binding semantics.
- Mock behavior MUST reflect relevant real contracts.
- A mocked interaction MUST NOT be presented as proof of real installation, network, filesystem or process integration.
- Parallel tests MUST isolate shared resources.
- Test secrets MUST be synthetic or approved test credentials.
- Integration scenarios able to change external state MUST remain separately identifiable and authorized.
- Cleanup MUST run even after a failing assertion.

### Async and Compatibility Tests

- Asynchronous tests MUST await completion and observe failure of owned tasks.
- Cancellation and timeout paths MUST be verified when they are part of the behavior contract.
- Time-dependent asynchronous tests MUST NOT rely on arbitrary sleep durations where synchronization is available.
- Concurrent tests MUST include relevant shared-state and shutdown behavior.
- Platform-specific tests MUST identify the required environment.
- Supported minimum-version claims MUST have applicable compatibility verification.
- Tests exercising packaging MUST distinguish the source environment from the installed artifact.
- Test execution MUST follow the authorized project workflow.
- Static analysis, linting, type checking and test execution MUST remain distinguishable.
- An unexecuted or skipped check MUST NOT be reported as passed.
- A failing check MUST NOT be hidden by deleting the corresponding test or disabling unrelated rules.

## Implementation Stability

- Existing public APIs, import paths, error types and externally observable data contracts MUST remain stable unless an authorized change requires otherwise.
- Existing project architecture and dependency strategy MUST NOT be replaced to satisfy superficial preferences.
- New code MUST use appropriate native syntax without forcing unrelated modernization.
- Refactoring MUST preserve behavior, state transitions and ownership unless their modification is requested.
- Breaking changes MUST identify affected consumers and required migration.
- Deprecation MUST have a meaningful compatibility period or explicit migration decision where required.
- Generated, vendor and externally formatted sources MUST remain outside unrelated formatting changes.
- Static type-checking exclusions MUST be justified and limited.
- New warnings MUST NOT be concealed through broad global suppression.
- The implementation MUST NOT introduce unused future-oriented abstractions.
- Verification status MUST distinguish static review, syntax checks, analysis, test execution and external acceptance.
- A requested source change MUST NOT implicitly authorize installing tools, running tests, building artifacts or deploying software.

## Procedures

### Create a Standalone Script

Prerequisite: operation purpose, supported interpreter, input and output contracts, target resources and implementation authorization are defined.

1. Examine existing tools providing equivalent behavior.
2. Select a single script unless independent responsibilities already justify separation.
3. Establish entry-point parameters, exit behavior and operation-specific dependencies.
4. Implement reusable logic and protected execution according to [Standalone Scripts][standalone-scripts].
5. Document side effects, resource boundaries and expected failures.
6. Prepare applicable verification without expanding the project structure unnecessarily.
7. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: an independent import-safe Python tool with a predictable execution contract.

### Create a Program Module

Prerequisite: module responsibility, supported environment, required interface and implementation authorization are defined.

1. Identify existing shared types, constants and functions.
2. Select a source file or package according to [Python Source Organization][python-source-organization].
3. Define public names, local contracts and required dependencies.
4. Implement internal entities and public behavior with explicit ownership.
5. Provide necessary annotations, documentation and tests.
6. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: a cohesive module with a documented interface and no unjustified infrastructure.

### Create a Data Boundary

Prerequisite: source data, trusted result type, failure behavior and implementation authorization are defined.

1. Identify the authoritative data contract and format.
2. Establish parser, resource limits and runtime validation.
3. Distinguish dynamic input from validated typed data.
4. Implement required transformation, persistence and recovery behavior.
5. Prepare valid, malformed and boundary-value verification.
6. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: a defined conversion boundary preserving required data and rejecting invalid input.

### Create an Asynchronous Operation

Prerequisite: asynchronous execution requirement, ownership, cancellation contract and implementation authorization are defined.

1. Identify the event loop or worker owner and supported execution model.
2. Define input, result, error, timeout and cancellation behavior.
3. Implement bounded task lifetime and resource management.
4. Verify that blocking operations do not violate the execution model.
5. Prepare completion, failure and cancellation tests.
6. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: an operation with explicit scheduling, ownership and cleanup semantics.

### Modify a Python Entity

Prerequisite: current contracts, requested change, supported environment and implementation authorization are defined.

1. Identify affected consumers, dependencies and interfaces.
2. Determine which existing behavior and compatibility requirements must remain unchanged.
3. Apply the smallest cohesive change.
4. Update affected types, documentation, tests and relevant metadata.
5. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: an updated entity preserving unaffected behavior and reporting actual verification status.

## Validation Criteria

| Criterion                   | Condition                                                                                            |
| --------------------------- | ---------------------------------------------------------------------------------------------------- |
| Principles                  | Applicable requirements in [Principles][principles] are satisfied.                                   |
| Compatibility               | Applicable requirements in [Compatibility][compatibility] are satisfied.                             |
| Python Source Organization  | Applicable requirements in [Python Source Organization][python-source-organization] are satisfied.   |
| File Organization           | Applicable requirements in [File Organization][file-organization] are satisfied.                     |
| Formatting                  | Applicable requirements in [Formatting][formatting] are satisfied.                                   |
| Naming                      | Applicable requirements in [Naming][naming] are satisfied.                                           |
| Execution and Scope         | Applicable requirements in [Execution and Scope][execution-and-scope] are satisfied.                 |
| Variables and Constants     | Applicable requirements in [Variables and Constants][variables-and-constants] are satisfied.         |
| Type System                 | Applicable requirements in [Type System][type-system] are satisfied.                                 |
| Functions                   | Applicable requirements in [Functions][functions] are satisfied.                                     |
| Classes and Objects         | Applicable requirements in [Classes and Objects][classes-and-objects] are satisfied.                 |
| Ownership and Lifetime      | Applicable requirements in [Ownership and Lifetime][ownership-and-lifetime] are satisfied.           |
| Operators and Control Flow  | Applicable requirements in [Operators and Control Flow][operators-and-control-flow] are satisfied.   |
| Collections and Iteration   | Applicable requirements in [Collections and Iteration][collections-and-iteration] are satisfied.     |
| Strings and Text            | Applicable requirements in [Strings and Text][strings-and-text] are satisfied.                       |
| Numeric Operations and Time | Applicable requirements in [Numeric Operations and Time][numeric-operations-and-time] are satisfied. |
| Errors and Exceptions       | Applicable requirements in [Errors and Exceptions][errors-and-exceptions] are satisfied.             |
| Filesystem and Data         | Applicable requirements in [Filesystem and Data][filesystem-and-data] are satisfied.                 |
| Concurrency and Asynchrony  | Applicable requirements in [Concurrency and Asynchrony][concurrency-and-asynchrony] are satisfied.   |
| External Operations         | Applicable requirements in [External Operations][external-operations] are satisfied.                 |
| Dependencies and Packaging  | Applicable requirements in [Dependencies and Packaging][dependencies-and-packaging] are satisfied.   |
| Diagnostics                 | Applicable requirements in [Diagnostics][diagnostics] are satisfied.                                 |
| Security                    | Applicable requirements in [Security][security] are satisfied.                                       |
| Performance                 | Applicable requirements in [Performance][performance] are satisfied.                                 |
| Documentation               | Applicable requirements in [Documentation][documentation] are satisfied.                             |
| Testing                     | Applicable requirements in [Testing][testing] are satisfied.                                         |
| Implementation Stability    | Applicable requirements in [Implementation Stability][implementation-stability] are satisfied.       |

- An unsatisfied applicable mandatory requirement MUST be recorded as a validation error.
- Validation MUST remain within the established authorization and execution scope.
- Unexecuted tests, analyzers, builds and acceptance checks MUST NOT be reported as passed.
- Static document inspection MUST NOT be represented as evidence of runtime correctness.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[python-source-organization]: #python-source-organization
[program-modules]: #program-modules
[standalone-scripts]: #standalone-scripts
[packages-and-shared-entities]: #packages-and-shared-entities
[file-organization]: #file-organization
[file-responsibilities]: #file-responsibilities
[file-header]: #file-header
[section-order]: #section-order
[import-groups]: #import-groups
[semantic-separators]: #semantic-separators
[public-interface]: #public-interface
[formatting]: #formatting
[source-format]: #source-format
[spacious-code]: #spacious-code
[declaration-formatting]: #declaration-formatting
[automatic-formatting]: #automatic-formatting
[naming]: #naming
[execution-and-scope]: #execution-and-scope
[module-execution]: #module-execution
[scope-and-bindings]: #scope-and-bindings
[variables-and-constants]: #variables-and-constants
[type-system]: #type-system
[annotations]: #annotations
[unknown-and-dynamic-data]: #unknown-and-dynamic-data
[optional-values-and-unions]: #optional-values-and-unions
[shared-types-and-generics]: #shared-types-and-generics
[records-and-enumerations]: #records-and-enumerations
[functions]: #functions
[function-design]: #function-design
[parameters]: #parameters
[return-values]: #return-values
[lambdas-and-callbacks]: #lambdas-and-callbacks
[decorators]: #decorators
[classes-and-objects]: #classes-and-objects
[class-organization]: #class-organization
[initialization-and-state]: #initialization-and-state
[methods-and-properties]: #methods-and-properties
[inheritance-and-polymorphism]: #inheritance-and-polymorphism
[ownership-and-lifetime]: #ownership-and-lifetime
[object-references]: #object-references
[context-managers]: #context-managers
[resource-boundaries]: #resource-boundaries
[operators-and-control-flow]: #operators-and-control-flow
[collections-and-iteration]: #collections-and-iteration
[collections]: #collections
[comprehensions-and-generators]: #comprehensions-and-generators
[algorithms]: #algorithms
[strings-and-text]: #strings-and-text
[numeric-operations-and-time]: #numeric-operations-and-time
[errors-and-exceptions]: #errors-and-exceptions
[error-contracts]: #error-contracts
[handling-and-propagation]: #handling-and-propagation
[interaction-boundaries]: #interaction-boundaries
[filesystem-and-data]: #filesystem-and-data
[paths]: #paths
[file-io]: #file-io
[persistent-updates]: #persistent-updates
[serialization-and-configuration]: #serialization-and-configuration
[concurrency-and-asynchrony]: #concurrency-and-asynchrony
[execution-model]: #execution-model
[threads-and-processes]: #threads-and-processes
[synchronization]: #synchronization
[async-functions-and-tasks]: #async-functions-and-tasks
[external-operations]: #external-operations
[native-processes]: #native-processes
[network-and-external-services]: #network-and-external-services
[dependencies-and-packaging]: #dependencies-and-packaging
[environments]: #environments
[dependency-management]: #dependency-management
[distribution-contracts]: #distribution-contracts
[diagnostics]: #diagnostics
[security]: #security
[performance]: #performance
[documentation]: #documentation
[docstrings]: #docstrings
[comments]: #comments
[interface-documentation]: #interface-documentation
[testing]: #testing
[test-design]: #test-design
[isolation-and-fixtures]: #isolation-and-fixtures
[async-and-compatibility-tests]: #async-and-compatibility-tests
[implementation-stability]: #implementation-stability
[procedures]: #procedures
[create-a-standalone-script]: #create-a-standalone-script
[create-a-program-module]: #create-a-program-module
[create-a-data-boundary]: #create-a-data-boundary
[create-an-asynchronous-operation]: #create-an-asynchronous-operation
[modify-a-python-entity]: #modify-a-python-entity
[validation-criteria]: #validation-criteria
[templates-class-tmp-py]: ./templates/class.tmp.py
[templates-editorconfig-tmp-ini]: ./templates/editorconfig.tmp.ini
[templates-module-tmp-py]: ./templates/module.tmp.py
[templates-pyproject-tmp-toml]: ./templates/pyproject.tmp.toml
[templates-script-tmp-py]: ./templates/script.tmp.py
[templates-test-tmp-py]: ./templates/test.tmp.py
[examples-async-test-exm-py]: ./examples/async-test.exm.py
[examples-async-exm-py]: ./examples/async.exm.py
[examples-atomic-write-exm-py]: ./examples/atomic-write.exm.py
[examples-class-exm-py]: ./examples/class.exm.py
[examples-cli-exm-py]: ./examples/cli.exm.py
[examples-config-exm-py]: ./examples/config.exm.py
[examples-constants-exm-py]: ./examples/constants.exm.py
[examples-context-manager-exm-py]: ./examples/context-manager.exm.py
[examples-decorator-exm-py]: ./examples/decorator.exm.py
[examples-editorconfig-exm-ini]: ./examples/editorconfig.exm.ini
[examples-generic-exm-py]: ./examples/generic.exm.py
[examples-iterator-exm-py]: ./examples/iterator.exm.py
[examples-json-validation-exm-py]: ./examples/json-validation.exm.py
[examples-logging-exm-py]: ./examples/logging.exm.py
[examples-module-exm-py]: ./examples/module.exm.py
[examples-native-process-exm-py]: ./examples/native-process.exm.py
[examples-package-init-exm-py]: ./examples/package-init.exm.py
[examples-package-main-exm-py]: ./examples/package-main.exm.py
[examples-path-exm-py]: ./examples/path.exm.py
[examples-protocol-exm-py]: ./examples/protocol.exm.py
[examples-pyproject-exm-toml]: ./examples/pyproject.exm.toml
[examples-sql-exm-py]: ./examples/sql.exm.py
[examples-test-exm-py]: ./examples/test.exm.py
[examples-threading-exm-py]: ./examples/threading.exm.py
[examples-types-exm-py]: ./examples/types.exm.py
[python-reference]: https://docs.python.org/3/reference/
[stdlib-reference]: https://docs.python.org/3/library/
[pep8]: https://peps.python.org/pep-0008/
[pep257]: https://peps.python.org/pep-0257/
[pep484]: https://peps.python.org/pep-0484/
[typing-reference]: https://docs.python.org/3/library/typing.html
[packaging-reference]: https://packaging.python.org/en/latest/
[data-model-reference]: https://docs.python.org/3/reference/datamodel.html
[import-reference]: https://docs.python.org/3/reference/import.html
[asyncio-reference]: https://docs.python.org/3/library/asyncio-task.html
