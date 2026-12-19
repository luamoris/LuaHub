---
version: "1.0.0"
language: en
---

# JavaScript

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [File Organization][file-organization]
   - [File Header][file-header]
   - [Import Groups][import-groups]
   - [Semantic Separators][separators]
   - [Public Interface][public-interface]
- [JavaScript Formatting][formatting]
   - [File Format][file-format]
   - [Syntax][syntax]
   - [Spacious Code][spacious-code]
- [Naming][naming]
- [Variables and Constants][variables]
- [Functions][functions]
- [Modules][modules]
- [JSDoc and Type Contracts][jsdoc]
   - [Function Documentation][function-documentation]
   - [Data Types][data-types]
   - [Constant Documentation][constant-documentation]
- [Operators and Control Flow][control-flow]
- [Objects and Collections][collections]
- [Classes][classes]
- [Asynchronous Code][async]
- [Error Handling][error-handling]
- [DOM and Events][dom]
- [Resource Management][resource-management]
- [Security][security]
- [Performance][performance]
- [Code Stability][stability]
- [Procedures][procedures]
   - [Create JavaScript Code][create-code]
   - [Modify JavaScript Code][modify-code]
- [Validation Criteria][validation]

## Terminology

| Term               | Definition                                                                     |
| ------------------ | ------------------------------------------------------------------------------ |
| ECMAScript         | The standardized specification of the JavaScript language.                     |
| Runtime            | An environment in which JavaScript code executes.                              |
| Module             | An independent program unit with a defined responsibility and interface.       |
| ESM                | The standardized ECMAScript module system.                                     |
| Entity             | An independent program element with a defined purpose.                         |
| File Header        | An extended comment describing the purpose and contents of a file.             |
| Semantic Block     | A group of logically related statements or declarations.                       |
| Spacious Code      | Code with visual separation between independent semantic blocks.               |
| Public Interface   | Module entities accessible to external consumers.                              |
| Module Facade      | An object providing a cohesive public module interface.                        |
| Contract           | Defined conditions governing interaction between program entities.             |
| JSDoc              | A format for documenting JavaScript code and describing data types.            |
| Type Inference     | Determination of data types from existing declarations and operations.         |
| Scope              | The area in which a program declaration is accessible.                         |
| Mutation           | Modification of existing state or data contents.                               |
| Side Effect        | A state change or interaction with the environment beyond the returned result. |
| Promise            | An object representing the eventual result of an asynchronous operation.       |
| Resource Lifecycle | The sequence of resource creation, usage and release.                          |

## Principles

| Principle             | Requirement                                                                          |
| --------------------- | ------------------------------------------------------------------------------------ |
| Modern JavaScript     | Implementation MUST use appropriate standardized JavaScript capabilities.            |
| Spacious Code         | Formatting MUST comply with [Spacious Code][spacious-code].                          |
| Explicit Behavior     | Entity behavior MUST be unambiguous.                                                 |
| Correctness           | Implementation MUST satisfy established requirements.                                |
| Type Awareness        | Data contracts MUST comply with [JSDoc and Type Contracts][jsdoc].                   |
| Single Responsibility | Each independent entity MUST have one cohesive responsibility.                       |
| Module Independence   | Modules MUST preserve defined responsibility boundaries.                             |
| Encapsulation         | Internal implementation MUST remain isolated from external consumers.                |
| Controlled Mutability | Data modifications MUST comply with established contracts.                           |
| Asynchronous Safety   | Asynchronous operations MUST have predictable behavior.                              |
| Resource Management   | Resources MUST have a defined lifecycle.                                             |
| Native First          | Standard JavaScript capabilities MUST take precedence over unjustified alternatives. |
| Scalability           | Implementation MUST support expansion without unjustified complexity.                |
| Maintainability       | Code MUST support localized and predictable changes.                                 |
| Compatibility         | Implementation MUST account for supported environments.                              |
| Performance           | Resource usage MUST correspond to actual requirements.                               |
| Consistency           | Organization, naming and formatting MUST be consistent.                              |

## Compatibility

- JavaScript code MUST comply with the applicable official ECMAScript specification.
- Language features MUST account for supported runtimes.
- Browser, Node.js and other runtime APIs MUST be used according to their actual availability.
- New language features MUST have the necessary runtime support or an established transformation mechanism.
- Experimental features MUST NOT be used without an established architectural decision.
- Obsolete mechanisms MUST NOT be used for new implementations without necessity.
- Transpilation, polyfills and third-party libraries MUST NOT be introduced without an established need.

| Standard   | Reference                              |
| ---------- | -------------------------------------- |
| ECMAScript | [ECMAScript Specification][ecmascript] |
| JavaScript | [MDN JavaScript][mdn-javascript]       |
| JSDoc      | [JSDoc Documentation][jsdoc-reference] |

## Resources

| Resource | File                                  |
| -------- | ------------------------------------- |
| Template | [module.tmp.js][module-template]      |
| Example  | [module.exm.js][module-example]       |
| Example  | [constants.exm.js][constants-example] |
| Example  | [types.exm.js][types-example]         |
| Example  | [class.exm.js][class-example]         |
| Example  | [async.exm.js][async-example]         |
| Example  | [dom.exm.js][dom-example]             |

- The document parser example MUST be treated as a structure validator, not a complete LuaHub JSON validator: its native JSON parser does not detect duplicate object keys.
- Before passing text to this parser, an authoritative producer or input boundary MUST guarantee unique object keys. Arbitrary external JSON MUST instead pass through an established duplicate-aware parser.
- The loader example MUST use a controlled endpoint satisfying that unique-key contract and MUST enforce response size limits while reading, before accumulating the complete response.

Templates MUST be completed according to the actual responsibility of the created file.

Illustrative values, dependencies and resources MUST be adapted to actual project requirements before use.

## File Organization

Each independent JavaScript file MUST have one defined and cohesive area of responsibility.

| Order | Section        | Purpose                                       |
| ----: | -------------- | --------------------------------------------- |
|     1 | File Header    | Description of the file purpose and contents. |
|     2 | Imports        | Inclusion of dependencies.                    |
|     3 | Implementation | Implementation of program entities.           |
|     4 | Exports        | Definition of the public interface.           |

- Sections MUST retain their established relative order.
- Non-applicable sections MUST be omitted.
- Independent constants, types, configuration and modules MUST reside in files with their corresponding responsibilities.
- Local supporting declarations MUST remain within their corresponding implementation unless separate placement is justified.
- Entities within the implementation section MUST follow a clear and predictable order.
- Required initialization sequences MUST be preserved.
- Independent responsibilities MUST NOT be combined within one file without necessity.
- Files MUST NOT be separated solely to reduce line counts.

### File Header

Each independent authored JavaScript file MUST begin with a file header using a multi-line comment.

| Element     | Contents                                |
| ----------- | --------------------------------------- |
| Role        | The responsibility of the file.         |
| Name        | The name of the primary entity or file. |
| Description | A concise description of its purpose.   |
| PUBLIC      | Public program entities.                |
| PRIVATE     | Internal program entities.              |

- The role, name and description MUST be present in every file header.
- `PUBLIC` and `PRIVATE` sections MUST be present when corresponding entities exist.
- Functions and methods MUST be listed with their signatures and concise descriptions.
- Signatures MUST reflect actual parameters and return types according to JSDoc contracts.
- Other independent named entities MUST be listed with concise descriptions.
- Entity visibility MUST correspond to actual accessibility.
- File headers MUST use the established project comment language.
- File headers MUST be updated when their described contents change.
- Local variables, anonymous functions and intermediate operations MUST NOT be listed.
- File headers MUST NOT contain change history or complete copies of entity documentation.
- Mandatory runtime directives, license comments and shebang declarations MUST retain their prescribed positions.

The file header MUST use the following visual frame.

```text
:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
```

### Import Groups

Imports MUST be grouped according to their semantic purpose.

| Order | Marker        | Purpose                      |
| ----: | ------------- | ---------------------------- |
|     1 | STANDARD      | Standard runtime libraries.  |
|     2 | EXTERNAL      | Third-party dependencies.    |
|     3 | CONSTANTS     | Independent constants.       |
|     4 | CONFIGURATION | Configuration.               |
|     5 | MODULES       | Internal program modules.    |
|     6 | UTILITIES     | Supporting program entities. |
|     7 | RESOURCES     | Other supported resources.   |

Marker format:

```javascript
// ########## STANDARD
```

- Each non-empty group MUST have its corresponding marker.
- Groups MUST retain their established relative order unless required initialization or execution order determines otherwise.
- Each import MUST belong to one group according to its primary purpose.
- Imports within each group MUST follow a predictable order.
- Group spacing MUST comply with [Spacious Code][spacious-code].
- Empty groups and duplicate imports MUST NOT be created.
- Unused imports MUST NOT be retained without an established need.

### Semantic Separators

The import, implementation and public interface sections MUST be separated by the following single-line comment.

```javascript
/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */
```

- Separators MUST be used between existing independent sections.
- Separator spacing MUST comply with [Spacious Code][spacious-code].
- The file header MUST be separated from the next section by the established spacing without an additional separator.
- Separators MUST NOT be used between ordinary statements or create empty sections.

### Public Interface

- Public entities MUST have explicitly defined contracts.
- Exports MUST reside in the final file section.
- Exported entity implementations MUST remain within the implementation section.
- A module facade MUST be used when it provides a cohesive independent interface.
- Named exports MUST be used when individual entities represent independent public contracts.
- Internal entities MUST NOT be exported without a functional requirement.
- Facades MUST NOT be created solely to introduce an additional organizational layer.
- Public interface changes MUST comply with [Code Stability][stability].

## JavaScript Formatting

### File Format

| Parameter           | Requirement                                       |
| ------------------- | ------------------------------------------------- |
| Encoding            | UTF-8 without BOM.                                |
| Line Endings        | LF.                                               |
| Final Newline       | One terminating newline.                          |
| Indentation         | Three spaces per nesting level.                   |
| Tabs                | Tabs are not used for formatting.                 |
| Trailing Whitespace | No insignificant trailing whitespace.             |
| Quotes              | Double quotes.                                    |
| Semicolons          | Terminating semicolons for applicable statements. |
| Trailing Commas     | Trailing commas are not used.                     |

- Authored source files MUST comply with the established format.
- Template literals MUST use backticks when required by their purpose.
- Significant string characters MUST be preserved.
- Formatting MUST NOT alter actual program behavior.
- Automatic formatters MUST preserve established formatting conventions.

### Syntax

- Opening braces MUST appear on the line of the corresponding declaration or control structure.
- Closing braces MUST use the indentation of the corresponding block.
- Each independent statement MUST occupy a separate line.
- Conditions and loops MUST use braces even when their bodies contain one statement.
- Arrow function parameters MUST use parentheses regardless of parameter count.
- Operators MUST use spacing appropriate to their syntactic roles.
- Separator commas MUST be followed by a space or newline.
- Multi-line declarations MUST use consistent indentation.
- Properties of multi-line objects MUST occupy separate lines.
- Long expressions, conditions and declarations MUST be wrapped according to their semantic structure.
- Related short expressions MUST remain on one line when readable.
- Compound `if/else` and `try/catch/finally` structures MUST remain continuous.
- Essential operations MUST NOT be combined into obscure expressions solely to shorten the code.
- Arbitrary line length limits MUST NOT be introduced without project requirements.

### Spacious Code

| Area                                                            | Number of Blank Lines |
| --------------------------------------------------------------- | --------------------: |
| After the file header                                           |                     2 |
| Between import groups                                           |                     2 |
| Before a semantic separator                                     |                     2 |
| After a semantic separator                                      |                     2 |
| Between independent functions and methods                       |                     2 |
| At the beginning and end of a non-empty function body           |                     1 |
| At the beginning and end of a non-empty method body             |                     1 |
| At the beginning and end of a non-empty class body              |                     1 |
| At the beginning and end of a multi-line control structure body |                     1 |
| Inside a control structure body containing one simple statement |                     0 |
| Between independent semantic actions                            |                     1 |
| Between a control structure and an adjacent independent action  |                     1 |
| Before each standalone `if` statement                            |                     1 |
| Between independent object property groups                      |                     1 |
| Between documented independent constants                        |                     1 |
| Between documented fields                                       |                     1 |
| Between documentation and its corresponding declaration         |                     0 |
| Between related short statements                                |                     0 |
| Between homogeneous properties and collection elements          |                     0 |

- Spacing requirements MUST apply at every nesting level.
- Each standalone `if` statement MUST have at least one preceding blank line, including after a directly related declaration or call and at the beginning of a block body. This requirement MUST take precedence over compact single-statement block spacing.
- `else if` continuations MUST remain part of a continuous conditional chain; a blank line MUST NOT separate `else` from its associated `if`.
- Non-empty function, method and class bodies MUST preserve internal blank lines even when they contain only one statement or declaration.
- The single-statement exception MUST apply only to conditions, loops and equivalent control structures.
- A documentation comment and its corresponding declaration MUST be treated as one semantic group.
- Related statements MUST remain together.
- Simple objects and collections MUST retain compact organization.
- Complex objects and collections MUST use spacing between independent semantic groups.
- When multiple spacing requirements apply to the same boundary, the largest applicable interval MUST be used without accumulation, except where an explicit spacing exception applies.
- Empty blocks MUST NOT contain decorative blank lines.
- Blank lines MUST NOT be inserted mechanically between every statement.

## Naming

| Entity               | Format           | Example                |
| -------------------- | ---------------- | ---------------------- |
| Variable             | camelCase        | `documentName`         |
| Function             | camelCase        | `parseDocument`        |
| Method               | camelCase        | `getContent`           |
| Parameter            | camelCase        | `filePath`             |
| Class                | PascalCase       | `DocumentParser`       |
| Module Facade        | PascalCase       | `DocumentModule`       |
| Standalone Constant  | UPPER_SNAKE_CASE | `MAX_FILE_SIZE`        |
| JSDoc Type           | PascalCase       | `DocumentData`         |
| Private Class Member | #camelCase       | `#document`            |
| Module File          | PascalCase       | `DocumentModule.js`    |
| Constants File       | PascalCase       | `DocumentConstants.js` |
| Types File           | PascalCase       | `DocumentTypes.js`     |
| Configuration File   | PascalCase       | `DocumentConfig.js`    |
| Entrypoint           | Established name | `index.js`             |

- Entity names MUST use English.
- Names MUST reflect the actual purposes of their entities.
- Function and method names MUST reflect the actions performed.
- Boolean names MUST express their corresponding states or conditions unambiguously.
- Collection names MUST indicate the multiplicity of their contents.
- File names MUST correspond to their primary responsibilities.
- Identical concepts MUST use consistent names within the same semantic context.
- Names defined by external contracts and runtime requirements MUST preserve their established formats.
- Local immutable bindings MUST NOT automatically use standalone constant naming conventions.
- Unjustified abbreviations, ambiguous designations and misleading names MUST NOT be used.

## Variables and Constants

- `const` MUST be used for bindings that do not require reassignment.
- `let` MUST be used when reassignment is necessary.
- `var` MUST NOT be used for new implementations without an established compatibility constraint.
- Variables MUST have the minimum necessary scope.
- Each variable MUST be declared separately.
- Declarations MUST maintain a clear relationship with their corresponding usage.
- Independent constant parameters MUST reside in files with their corresponding responsibilities.
- Shared constraints, default values and reusable parameters MUST have one authoritative source.
- Mutable state MUST have a defined owner.
- Object and collection mutations MUST comply with established contracts.
- `const` MUST NOT be treated as a mechanism providing deep object immutability.
- Global variables MUST NOT be created without an established need.
- Unexplained fixed values MUST NOT replace necessary named parameters.

## Functions

Arrow functions MUST be the primary declaration mechanism for independent functions in functional modules when their semantics correspond to the implementation purpose.

- Independent arrow functions MUST use named `const` bindings.
- Independent functions MUST use explicit bodies with braces.
- Ordinary function declarations MUST be used when their specific behavior is required.
- Generators, constructors and functions requiring their own dynamic `this` MUST use the corresponding syntax.
- Simple callback functions MUST retain compact forms when they provide clear implementations.
- Parameters MUST have unambiguous purposes.
- Optional parameters MUST have defined behavior when values are absent.
- Default parameter values MUST comply with the function contract.
- Rest parameters MUST take precedence over `arguments` when they provide the required behavior.
- Returned values MUST comply with defined contracts.
- Significant side effects MUST be predictable and documented.
- Independent logic MUST be extracted into separate functions when doing so improves understanding, reuse or maintainability.
- The `this` context MUST be used according to actual function semantics.
- Functions MUST NOT be separated solely to satisfy arbitrary line or parameter count restrictions.
- Unjustified function nesting MUST NOT be introduced.

## Modules

- ESM MUST be the primary module system for new implementations.
- CommonJS MUST be used only when required by the runtime or established architecture.
- Import paths MUST comply with the module resolution rules of the target environment.
- File extensions MUST be specified according to the target environment requirements.
- Dependencies MUST have explicit purposes.
- Imports MUST comply with [Import Groups][import-groups].
- Exports MUST comply with [Public Interface][public-interface].
- Modules MUST preserve their responsibility boundaries.
- Interactions between modules MUST occur through defined public interfaces.
- Dynamic imports MUST have an established purpose.
- Initialization side effects MUST have predictable behavior.
- Unjustified circular dependencies MUST NOT be created.
- Wildcard exports using `export *` MUST NOT be used without an established need.
- Intermediate export files and additional facades MUST NOT be created solely for structural organization.
- Module systems MUST NOT be mixed without compatibility requirements.

## JSDoc and Type Contracts

Significant program contracts MUST be documented using JSDoc.

| Tag           | Purpose                          |
| ------------- | -------------------------------- |
| `@param`      | Parameter type and purpose.      |
| `@returns`    | Returned value type and purpose. |
| `@throws`     | Established exceptions.          |
| `@typedef`    | Independent data type.           |
| `@property`   | Data structure field.            |
| `@type`       | Value type.                      |
| `@callback`   | Callback function contract.      |
| `@template`   | Generic type parameter.          |
| `@deprecated` | Deprecated program contract.     |

- Documentation MUST use JSDoc syntax supported by the established project tools.
- Types MUST represent actual permitted values and data states.
- Optional and nullable parameters MUST be documented explicitly according to their contracts.
- Special values, constraints and units MUST be documented when significant to the contract.
- Documentation MUST use the established project comment language.
- Documentation MUST appear immediately above its corresponding declaration.
- Documentation MUST be updated when its described contracts change.
- Excessively broad types MUST NOT replace known specific types without an established need.
- JSDoc MUST NOT be treated as a replacement for necessary runtime data validation.

### Function Documentation

Every named module-level function and every method with a meaningful contract MUST have a documentation comment.

| Element       | Contents                                                |
| ------------- | ------------------------------------------------------- |
| Description   | The purpose of the function or method.                  |
| Parameters    | The type and purpose of each parameter.                 |
| Return Value  | The type and purpose of the returned result.            |
| Errors        | Established exceptions and their occurrence conditions. |
| Preconditions | Required preliminary conditions.                        |
| Side Effects  | Significant side effects.                               |
| Limitations   | Usage restrictions.                                     |
| Lifecycle     | Significant execution and resource release behavior.    |

- The entity purpose MUST always be documented.
- Each input parameter MUST be documented through a separate `@param` tag.
- Returned values MUST be documented using `@returns` when they form part of the contract.
- Asynchronous results MUST use the corresponding Promise type.
- Exceptions MUST be documented using `@throws` when they are a significant part of the contract.
- Remaining documentation elements MUST be provided according to their applicability.
- Documentation MUST describe actual implementation behavior.
- Obvious local callback functions MUST NOT be documented solely to satisfy formal structure requirements.
- Empty and non-applicable documentation elements MUST NOT be created.

### Data Types

- Independent reusable types MUST use `@typedef` or another supported JSDoc mechanism.
- Type files MUST have an independent responsibility.
- Types shared by multiple modules MUST have one authoritative definition.
- Local types MUST remain within their corresponding modules unless separate placement is justified.
- Significant data structure fields MUST have documented types and purposes.
- Optional fields and permitted special values MUST be defined explicitly.
- Callback contracts MUST use `@callback` when they require independent definitions.
- Generic types MUST have an established purpose.
- External types MUST be referenced using mechanisms supported by the established analysis tools.
- Local values MUST receive explicit type annotations when type inference is insufficient to determine their contracts unambiguously.
- JavaScript type checking MUST follow the established project configuration when such a mechanism is provided.
- Unjustified diagnostic suppressions MUST NOT be used to conceal type inconsistencies.

### Constant Documentation

- Independent constants MUST have documentation immediately above their declarations.
- Documentation MUST define the purpose of each value.
- Units, constraints and reasons for selected values MUST be specified when significant.
- Types MUST be defined explicitly when they cannot be inferred unambiguously from declarations.
- Obvious local immutable values MUST NOT be documented solely because they use `const`.

## Operators and Control Flow

| Construct        | Purpose                                                              |
| ---------------- | -------------------------------------------------------------------- |
| `===`, `!==`     | Strict comparison.                                                   |
| `?.`             | Safe access when the corresponding value is permitted to be nullish. |
| `??`             | Selection of a fallback value for `null` or `undefined`.             |
| `\|\|`           | Selection of a fallback value accounting for all falsy values.       |
| `&&`             | Conditional evaluation according to logical semantics.               |
| Ternary Operator | Compact selection between simple expressions.                        |
| Early Return     | Termination of execution under defined conditions.                   |
| `switch`         | Selection between established alternatives.                          |

- Strict comparison operators MUST take precedence.
- Loose comparisons MUST NOT be used without an established reason.
- Implicit type conversions MUST NOT be used when they make results ambiguous.
- `??` and `||` MUST be selected according to actual value contracts.
- Optional chaining MUST be used only where absence of the corresponding value is permitted.
- Required data MUST be checked explicitly when its absence constitutes an error.
- Preconditions MUST be verified before dependent operations.
- Early returns MUST be used when they eliminate unnecessary nesting without compromising correctness.
- Loop termination conditions MUST be unambiguous.
- `switch` branches MUST have defined termination behavior or intentional fallthrough.
- Ternary operators MUST be limited to understandable selections between simple expressions.
- Unjustified nested ternary expressions MUST NOT be introduced.
- Essential operations MUST NOT be concealed within obscure logical expressions.

## Objects and Collections

- Objects and arrays MUST use corresponding literals when they provide the required behavior.
- Data structures MUST comply with established contracts.
- Object property names MUST be consistent.
- Homogeneous structures MUST preserve consistent property organization.
- Destructuring MUST be used when it improves understanding or eliminates unnecessary repetition.
- Spread and rest syntax MUST account for their actual semantics.
- Shallow copying MUST NOT be treated as deep copying.
- Deep copy mechanisms MUST account for actual data types and purposes.
- JSON serialization MUST NOT be used as a universal copying mechanism for arbitrary objects.
- `Map` MUST be used when its key-value collection semantics are required.
- `Set` MUST be used when unique-value collection semantics are required.
- Dynamic keys MUST comply with applicable requirements in [Security][security].
- Mutation of input objects and collections MUST comply with the corresponding entity contract.
- Missing values, empty collections, `null`, `undefined`, `false` and numeric zero MUST be distinguished according to their actual meanings.
- Large data structures MUST NOT be copied without justification.

Collection processing mechanisms MUST be selected according to the actual operation.

| Mechanism          | Purpose                                            |
| ------------------ | -------------------------------------------------- |
| `for`              | Iteration with explicit index control.             |
| `for...of`         | Iteration over values.                             |
| `Object.keys()`    | Retrieval of own enumerable string keys.           |
| `Object.values()`  | Retrieval of corresponding property values.        |
| `Object.entries()` | Retrieval of corresponding key-value pairs.        |
| `map()`            | Collection transformation.                         |
| `filter()`         | Element selection.                                 |
| `find()`           | Retrieval of the first matching element.           |
| `some()`           | Verification that a matching element exists.       |
| `every()`          | Verification of all elements.                      |
| `reduce()`         | Sequential accumulation of a result.               |
| `forEach()`        | Execution of an operation for collection elements. |

- Iteration mechanisms MUST provide the required behavior, including termination capabilities and execution order.
- `map()` MUST NOT be used solely for side effects.
- `reduce()` MUST NOT replace a more understandable implementation without a corresponding benefit.
- Unjustified repeated passes over the same data MUST NOT be introduced.
- Transformation chains MUST remain readable.
- Mutating collection methods MUST be used only when modification of the original collection is permitted.

## Classes

Classes MUST be used when an entity requires corresponding organization of state, lifecycle, identity or behavior.

| Order | Area              |
| ----: | ----------------- |
|     1 | Static fields.    |
|     2 | Instance fields.  |
|     3 | Constructor.      |
|     4 | Public methods.   |
|     5 | Internal methods. |

- Class members MUST follow a predictable organization.
- Field initialization order MUST comply with JavaScript semantics.
- Declaration order MUST NOT be changed when doing so alters actual initialization or class behavior.
- Internal state MUST have the minimum necessary accessibility.
- Native private fields and methods using `#` MUST be used when corresponding privacy and runtime support are required.
- Constructors MUST establish the necessary initial instance state.
- Public methods MUST have defined contracts.
- Methods MUST use syntax appropriate to their behavior and `this` context.
- Inheritance MUST have an established functional purpose.
- Composition MUST take precedence over unjustified inheritance hierarchies.
- Instance lifecycles MUST account for their owned resources.
- Classes MUST NOT be created solely to group functions without a need for corresponding object organization.
- Internal state MUST NOT become public solely to simplify external access.

## Asynchronous Code

Asynchronous operations MUST have defined execution, completion and error handling conditions.

| Mechanism              | Purpose                                                             |
| ---------------------- | ------------------------------------------------------------------- |
| `async/await`          | Readable sequences of asynchronous operations.                      |
| `Promise.all()`        | Retrieval of results from independent operations required together. |
| `Promise.allSettled()` | Retrieval of settlement states for all supplied operations.         |
| `Promise.race()`       | Retrieval of the first settled result or rejection.                 |
| `Promise.any()`        | Retrieval of the first fulfilled result.                            |
| `AbortController`      | Cancellation of operations supporting the corresponding signal.     |

- `async/await` MUST take precedence when it provides a more understandable execution sequence.
- Promise chains MUST preserve predictable execution and error handling.
- Asynchronous functions MUST provide defined result contracts.
- Dependent operations MUST execute in the required sequence.
- Independent operations MUST execute concurrently when concurrency is necessary and permitted.
- Concurrent operation counts MUST account for available resources and runtime constraints.
- Promise rejections MUST be handled or propagated to the responsible caller.
- Background asynchronous operations MUST have defined error handling mechanisms.
- Timeouts and cancellation MUST be provided when required by operation contracts.
- Stale asynchronous results MUST NOT overwrite current state.
- Concurrent modifications of shared state MUST have predictable coordination.
- Asynchronous `new Promise()` executors MUST NOT be used.
- `forEach(async ...)` MUST NOT be used as a mechanism for awaiting completion of all asynchronous operations.
- Promise wrappers MUST NOT be created for operations already providing the necessary Promise contract.
- `Promise.race()` MUST NOT be treated as a mechanism that automatically cancels remaining operations.
- Unbounded concurrency MUST NOT be introduced without accounting for actual constraints.

## Error Handling

- Errors MUST be handled at the appropriate level of responsibility.
- Exceptions MUST be created using `Error` or appropriate derived classes.
- Error types MUST correspond to their actual purposes.
- Error messages MUST provide the necessary diagnostic context.
- Significant original causes MUST be preserved when errors are transformed.
- Caught values MUST account for JavaScript allowing arbitrary thrown values.
- `finally` MUST be used for necessary cleanup that is independent of the execution result.
- Error recovery MUST preserve state and resource consistency.
- Expected errors MUST be distinguished from unexpected failures when this affects their handling.
- Network operation result verification MUST account for transport errors and applicable response statuses.
- Errors MUST be propagated to the responsible caller when the current entity cannot handle them correctly.
- `try/catch` MUST NOT be introduced without corresponding error handling responsibility.
- Empty error handlers MUST NOT be created without an established reason.
- Errors MUST NOT be concealed through false successful results.
- Sensitive data MUST NOT be included in diagnostic messages accessible to unauthorized parties.

## DOM and Events

This section applies to JavaScript code interacting with the browser DOM.

- DOM access MUST occur after the necessary document initialization.
- Element availability MUST be verified according to the corresponding operation contract.
- Selectors MUST have defined purposes.
- Behavior bindings MUST remain consistent with their corresponding markup.
- Event handlers MUST use `addEventListener()` or an equivalent established mechanism.
- Event delegation MUST be used when it provides necessary handling of dynamic collections or eliminates unjustified subscriptions.
- Event listener options MUST correspond to required event behavior.
- `preventDefault()` and `stopPropagation()` MUST be used only when necessary.
- Ordinary text content MUST be updated using safe text mechanisms.
- Dynamic markup construction MUST account for the trustworthiness of source data.
- Visual states MUST use corresponding classes, attributes and custom CSS properties.
- Functional states and accessibility attributes MUST remain consistent.
- DOM updates MUST preserve necessary element state and user focus.
- Native element functionality MUST be preserved unless modification is required.
- Unprocessed external data MUST NOT be passed to HTML insertion mechanisms.
- DOM elements MUST NOT be recreated without justification.
- JavaScript MUST NOT replace available declarative HTML and CSS capabilities without a functional requirement.

## Resource Management

Each managed resource MUST have a defined owner and lifecycle.

| Resource        | Release Mechanism                                               |
| --------------- | --------------------------------------------------------------- |
| Event Listener  | `removeEventListener()` or an applicable cancellation signal.   |
| Timeout         | `clearTimeout()`.                                               |
| Interval        | `clearInterval()`.                                              |
| Animation Frame | `cancelAnimationFrame()`.                                       |
| Observer        | `disconnect()` or termination of the corresponding observation. |
| Fetch Request   | `AbortController` when cancellation is required.                |
| WebSocket       | `close()`.                                                      |
| Worker          | `terminate()` or an established termination mechanism.          |
| Object URL      | `URL.revokeObjectURL()`.                                        |
| Subscription    | An established unsubscription mechanism.                        |
| File or Stream  | An established closing or release mechanism.                    |

- Resources MUST be created according to actual requirements.
- Resource ownership MUST correspond to program entity responsibilities.
- Resources MUST be released when their lifecycles end.
- Operation errors and cancellation MUST account for necessary resource release.
- Reinitialization MUST have defined behavior.
- Termination of entity usage MUST terminate unnecessary background operations owned by that entity.
- Long-lived references to data and DOM elements MUST be retained only when necessary.
- Reinitialization MUST NOT introduce unjustified duplicate listeners, timers or subscriptions.
- Released resources MUST NOT be reused without an established restoration mechanism.
- Unjustified global collections and unbounded data accumulation MUST NOT be introduced.

## Security

- External data MUST be validated according to actual contracts before use.
- Dynamic object keys MUST be handled with consideration of prototype modification risks.
- Copying and merging external objects MUST prevent unauthorized structure and prototype modifications.
- Dynamically loaded modules MUST use established trusted sources.
- Network requests MUST use appropriate data and error handling mechanisms.
- Client-side storage MUST account for data purpose and sensitivity.
- Cryptographic operations MUST use appropriate established runtime mechanisms.
- Client-side code MUST NOT contain secrets granting access to protected resources.
- `eval()`, `new Function()` and equivalent mechanisms MUST NOT execute unverified data.
- Unverified data MUST NOT be interpreted as trusted HTML markup or program code.
- `Math.random()` MUST NOT generate values requiring cryptographic randomness.
- Client-side validation MUST NOT be the sole mechanism protecting server resources.
- Type checking and JSDoc MUST NOT replace necessary runtime data validation.

## Performance

- Algorithms MUST account for actual data volumes and usage scenarios.
- Data structures MUST correspond to the nature of performed operations.
- Repeated computations MUST be eliminated when they create unjustified workloads.
- DOM modifications MUST account for layout recalculation and rendering costs.
- Frequent resource-intensive handlers MUST use appropriate execution frequency controls when necessary.
- Asynchronous concurrency MUST account for runtime constraints.
- Resource-intensive computations MUST account for the need to preserve interface responsiveness.
- Workers MUST be used when corresponding requirements and runtime support exist.
- Caching and memoization MUST have defined purposes and data validity conditions.
- Resources MUST be released according to [Resource Management][resource-management].
- Standard language capabilities MUST take precedence over unjustified third-party dependencies.
- Optimization MUST preserve correctness, maintainability and established behavior.
- Premature optimization MUST NOT complicate implementation without an established need.
- Unjustified caches, background processes and concurrent execution mechanisms MUST NOT be introduced.

## Code Stability

- Changes MUST remain within the approved task scope.
- Unaffected program behavior MUST be preserved.
- Public interface changes MUST account for existing consumers.
- Type and contract changes MUST account for affected usage locations.
- Asynchronous behavior changes MUST account for execution order, cancellation and error handling.
- Lifecycle changes MUST account for resource ownership and release mechanisms.
- File headers, JSDoc, comments and related verification resources MUST be updated when their described implementation changes.
- Refactoring MUST have an established purpose and corresponding authorization.
- Refactoring MUST preserve established behavior unless its modification is separately approved.
- Non-obvious constraints and exceptions MUST have concise explanations.
- Obvious statements MUST NOT receive redundant comments.
- Unused commented-out code MUST NOT be retained without an established need.
- Unaffected code MUST NOT be reformatted or reorganized without corresponding justification and authorization.
- Third-party, generated and minified resources MUST NOT be modified solely to satisfy authored source formatting requirements.

## Procedures

### Create JavaScript Code

Prerequisite: the implementation purpose, requirements, task scope and implementation authorization are defined.

1. Examine existing implementations, architectural boundaries, contracts and target environment capabilities.
2. Determine file and entity responsibilities according to [File Organization][file-organization].
3. Identify necessary dependencies, data types and public interfaces.
4. Implement the functionality according to applicable requirements of this standard.
5. Define necessary error handling, asynchronous operation behavior and resource management.
6. Organize code and documentation according to [JavaScript Formatting][formatting] and [JSDoc and Type Contracts][jsdoc].
7. Prepare necessary verification resources according to task requirements.
8. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: a correct, documented and maintainable implementation with defined contracts and predictable behavior.

### Modify JavaScript Code

Prerequisite: the existing implementation, modification requirements, task scope and modification authorization are defined.

1. Examine affected implementations, contracts, dependencies and usage locations.
2. Determine necessary changes according to [Code Stability][stability].
3. Apply changes according to applicable requirements of this standard.
4. Update affected file headers, documentation, contracts and verification resources.
5. Assess preservation of unaffected behavior, error handling and resource lifecycles.
6. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: an updated implementation satisfying task requirements while preserving the integrity of unaffected code.

## Validation Criteria

| Criterion           | Condition                                                                        |
| ------------------- | -------------------------------------------------------------------------------- |
| Principles          | All applicable [Principles][principles] are satisfied.                           |
| Compatibility       | Implementation complies with [Compatibility][compatibility].                     |
| File Organization   | Organization complies with [File Organization][file-organization].               |
| File Header         | File headers reflect actual contents and comply with [File Header][file-header]. |
| Formatting          | Code complies with [JavaScript Formatting][formatting].                          |
| Naming              | Names comply with [Naming][naming].                                              |
| Variables           | Declarations comply with [Variables and Constants][variables].                   |
| Functions           | Functions comply with [Functions][functions].                                    |
| Modules             | Modules comply with [Modules][modules].                                          |
| Type Contracts      | Documentation and types comply with [JSDoc and Type Contracts][jsdoc].           |
| Control Flow        | Execution complies with [Operators and Control Flow][control-flow].              |
| Collections         | Data structures comply with [Objects and Collections][collections].              |
| Classes             | Classes comply with [Classes][classes].                                          |
| Asynchronous Code   | Requirements in [Asynchronous Code][async] are satisfied.                        |
| Error Handling      | Requirements in [Error Handling][error-handling] are satisfied.                  |
| DOM and Events      | Applicable requirements in [DOM and Events][dom] are satisfied.                  |
| Resource Management | Resources comply with [Resource Management][resource-management].                |
| Security            | Requirements in [Security][security] are satisfied.                              |
| Performance         | Requirements in [Performance][performance] are satisfied.                        |
| Stability           | Changes comply with [Code Stability][stability].                                 |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Verification execution MUST comply with established permissions.
- Unexecuted checks MUST NOT be reported as successful.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[file-organization]: #file-organization
[file-header]: #file-header
[import-groups]: #import-groups
[separators]: #semantic-separators
[public-interface]: #public-interface
[formatting]: #javascript-formatting
[file-format]: #file-format
[syntax]: #syntax
[spacious-code]: #spacious-code
[naming]: #naming
[variables]: #variables-and-constants
[functions]: #functions
[modules]: #modules
[jsdoc]: #jsdoc-and-type-contracts
[function-documentation]: #function-documentation
[data-types]: #data-types
[constant-documentation]: #constant-documentation
[control-flow]: #operators-and-control-flow
[collections]: #objects-and-collections
[classes]: #classes
[async]: #asynchronous-code
[error-handling]: #error-handling
[dom]: #dom-and-events
[resource-management]: #resource-management
[security]: #security
[performance]: #performance
[stability]: #code-stability
[procedures]: #procedures
[create-code]: #create-javascript-code
[modify-code]: #modify-javascript-code
[validation]: #validation-criteria
[module-template]: ./templates/module.tmp.js
[module-example]: ./examples/module.exm.js
[constants-example]: ./examples/constants.exm.js
[types-example]: ./examples/types.exm.js
[class-example]: ./examples/class.exm.js
[async-example]: ./examples/async.exm.js
[dom-example]: ./examples/dom.exm.js
[ecmascript]: https://tc39.es/ecma262/
[mdn-javascript]: https://developer.mozilla.org/en-US/docs/Web/JavaScript
[jsdoc-reference]: https://jsdoc.app/
