---
version: "1.0.0"
language: en
---

# TypeScript

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [Compiler Configuration][compiler-configuration]
- [File Organization][file-organization]
   - [File Responsibility][file-responsibility]
   - [File Header][file-header]
   - [Import Groups][import-groups]
   - [Semantic Separators][separators]
   - [Public Interface][public-interface]
- [TypeScript Formatting][formatting]
   - [File Format][file-format]
   - [Syntax][syntax]
   - [Spacious Code][spacious-code]
- [Naming][naming]
- [Variables and Constants][variables]
- [Functions][functions]
- [Type System][type-system]
   - [Explicit Types and Inference][type-inference]
   - [Interfaces and Type Aliases][interfaces-and-types]
   - [Special Types][special-types]
   - [Optional and Nullable Values][optional-values]
   - [Union and Intersection Types][union-types]
   - [Generics][generics]
   - [Utility Types][utility-types]
   - [Enumerations][enumerations]
   - [Readonly and Const Assertions][readonly]
   - [Contract Satisfaction][satisfies]
- [Type Safety][type-safety]
   - [Type Assertions][type-assertions]
   - [Type Narrowing][type-narrowing]
   - [Runtime Validation][runtime-validation]
   - [Diagnostic Suppression][diagnostic-suppression]
- [Documentation][documentation]
   - [Function Documentation][function-documentation]
   - [Type and Field Documentation][type-documentation]
   - [Constant Documentation][constant-documentation]
- [Modules][modules]
- [Classes][classes]
- [Operators and Control Flow][control-flow]
- [Objects and Collections][collections]
- [Asynchronous Code][async]
- [Error Handling][error-handling]
- [DOM and Events][dom]
- [Resource Management][resource-management]
- [Security][security]
- [Performance][performance]
- [Code Stability][stability]
- [Procedures][procedures]
   - [Create TypeScript Code][create-code]
   - [Modify TypeScript Code][modify-code]
- [Validation Criteria][validation]

## Terminology

| Term                   | Definition                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| TypeScript             | A programming language extending JavaScript with a static type system.                           |
| Static Typing          | Verification of type relationships before program execution.                                     |
| Type Safety            | Prevention of operations that violate established type contracts.                                |
| Type Inference         | Determination of types from declarations, expressions and contextual information.                |
| Type Annotation        | An explicit declaration of a value or entity type.                                               |
| Type Contract          | Defined types, permitted values and relationships governing program interaction.                 |
| Interface              | A named structural contract describing an object or callable entity.                             |
| Type Alias             | A named representation of a type expression.                                                     |
| Generic                | A type or entity parameterized by one or more types.                                             |
| Type Assertion         | An instruction informing the compiler of an expected type without performing runtime validation. |
| Type Narrowing         | Refinement of a type according to available information and control flow.                        |
| Type Guard             | A runtime condition or function used to establish a more specific type.                          |
| Runtime Validation     | Verification of actual values during program execution.                                          |
| Discriminated Union    | A union whose alternatives are distinguished through a shared discriminator property.            |
| Utility Type           | A reusable type transformation provided by TypeScript or an established implementation.          |
| Module                 | An independent program unit with a defined responsibility and interface.                         |
| Module Facade          | An object providing a cohesive public module interface.                                          |
| Public Interface       | Program entities accessible to external consumers.                                               |
| File Header            | An extended comment describing the purpose and contents of a file.                               |
| Spacious Code          | Code with visual separation between independent semantic blocks.                                 |
| Diagnostic Suppression | An explicit mechanism preventing the reporting of compiler diagnostics.                          |
| Resource Lifecycle     | The sequence of resource creation, usage and release.                                            |

## Principles

| Principle             | Requirement                                                                                              |
| --------------------- | -------------------------------------------------------------------------------------------------------- |
| Strict Typing         | Compiler configuration MUST comply with [Compiler Configuration][compiler-configuration].                |
| Type Safety           | Type usage MUST comply with [Type Safety][type-safety].                                                  |
| Explicit Contracts    | Significant program contracts MUST have unambiguous types.                                               |
| Type Inference        | Explicit annotations and inferred types MUST comply with [Explicit Types and Inference][type-inference]. |
| Type Reusability      | Shared type contracts MUST have one authoritative definition.                                            |
| Type Simplicity       | Types MUST use the least complexity necessary to express their contracts.                                |
| Runtime Safety        | External values MUST comply with [Runtime Validation][runtime-validation].                               |
| Correctness           | Implementation MUST satisfy established requirements.                                                    |
| Spacious Code         | Formatting MUST comply with [Spacious Code][spacious-code].                                              |
| Single Responsibility | Each independent entity MUST have one cohesive responsibility.                                           |
| Encapsulation         | Internal implementation MUST remain isolated from external consumers.                                    |
| Controlled Mutability | Data modifications MUST comply with established contracts.                                               |
| Asynchronous Safety   | Asynchronous operations MUST have predictable behavior.                                                  |
| Resource Management   | Managed resources MUST have defined ownership and lifecycles.                                            |
| Native First          | Native language and runtime capabilities MUST take precedence over unjustified alternatives.             |
| Scalability           | Implementation MUST support expansion without unjustified complexity.                                    |
| Maintainability       | Code MUST support localized and predictable changes.                                                     |
| Compatibility         | Implementation MUST account for supported environments.                                                  |
| Consistency           | Organization, naming, typing and formatting MUST be consistent.                                          |

## Compatibility

- TypeScript syntax and compiler options MUST correspond to the supported TypeScript version.
- Runtime behavior MUST comply with the applicable ECMAScript specification.
- Language features and runtime APIs MUST account for supported execution environments.
- Browser, Node.js and other runtime APIs MUST be used according to their actual availability.
- Type declarations MUST correspond to the actual runtime implementation.
- Compiler transformations MUST preserve intended program behavior.
- Experimental features MUST NOT be introduced without an established architectural decision.
- Transpilation, polyfills and third-party dependencies MUST NOT be introduced without an established need.

| Standard               | Reference                                  |
| ---------------------- | ------------------------------------------ |
| TypeScript             | [TypeScript Handbook][typescript-handbook] |
| Compiler Configuration | [TSConfig Reference][tsconfig-reference]   |
| ECMAScript             | [ECMAScript Specification][ecmascript]     |
| Documentation          | [JSDoc Documentation][jsdoc-reference]     |

## Resources

| Resource | File                                    |
| -------- | --------------------------------------- |
| Template | [module.tmp.ts][module-template]        |
| Example  | [module.exm.ts][module-example]         |
| Example  | [types.exm.ts][types-example]           |
| Example  | [interfaces.exm.ts][interfaces-example] |
| Example  | [constants.exm.ts][constants-example]   |
| Example  | [config.exm.ts][config-example]         |
| Example  | [class.exm.ts][class-example]           |
| Example  | [async.exm.ts][async-example]           |
| Example  | [dom.exm.ts][dom-example]               |
| Example  | [tsconfig.exm.json][tsconfig-example]   |

- The document parser example MUST be treated as a structure validator, not a complete LuaHub JSON validator: its native JSON parser does not detect duplicate object keys.
- Before passing text to this parser, an authoritative producer or input boundary MUST guarantee unique object keys. Arbitrary external JSON MUST instead pass through an established duplicate-aware parser.
- The loader example MUST use a controlled endpoint satisfying that unique-key contract and MUST enforce response size limits while reading, before accumulating the complete response.

Templates MUST be completed according to the actual responsibility of the created file.

Illustrative values, dependencies, compiler options and resources MUST be adapted to actual project requirements before use.

## Compiler Configuration

New TypeScript projects MUST use the following compiler options when supported by the established TypeScript version.

| Option                       | Value  | Purpose                                                                           |
| ---------------------------- | ------ | --------------------------------------------------------------------------------- |
| `strict`                     | `true` | Enable strict type checking.                                                      |
| `noUncheckedIndexedAccess`   | `true` | Account for potentially missing indexed values.                                   |
| `exactOptionalPropertyTypes` | `true` | Distinguish absent optional properties from explicitly assigned undefined values. |
| `noImplicitReturns`          | `true` | Detect inconsistent return paths.                                                 |
| `noFallthroughCasesInSwitch` | `true` | Detect unintended switch fallthrough.                                             |
| `noImplicitOverride`         | `true` | Require explicit override declarations.                                           |
| `noUnusedLocals`             | `true` | Detect unused local declarations.                                                 |
| `noUnusedParameters`         | `true` | Detect unused function parameters.                                                |

The `strict` option MUST retain its applicable strictness checks, including the following.

| Option                         | Purpose                                                 |
| ------------------------------ | ------------------------------------------------------- |
| `noImplicitAny`                | Prevent unintended implicit any types.                  |
| `strictNullChecks`             | Distinguish nullish values from other types.            |
| `strictFunctionTypes`          | Apply stricter function parameter compatibility checks. |
| `strictPropertyInitialization` | Verify class property initialization.                   |
| `strictBindCallApply`          | Verify arguments supplied through bind, call and apply. |
| `useUnknownInCatchVariables`   | Treat caught values as unknown.                         |

- Strictness options MUST NOT be disabled without an established and documented compatibility requirement.
- `verbatimModuleSyntax` MUST be enabled when compatible with the established module and build configuration.
- `target`, `module`, `moduleResolution`, `lib` and output options MUST correspond to the target environment and build architecture.
- Compiler options MUST reflect actual project requirements rather than unrelated example configurations.
- Type declaration dependencies MUST correspond to the runtime APIs and library versions used by the project.
- Declaration generation MUST be configured when required by the distribution contract.
- Type checking MUST NOT be replaced solely by transpilation.
- Compiler options MUST NOT be changed to conceal implementation errors.
- Existing projects MUST NOT undergo unrelated compiler configuration migrations without authorization.
- Compiler execution MUST comply with established permissions.

## File Organization

### File Responsibility

Each independent TypeScript file MUST have one defined and cohesive responsibility.

| File Pattern     | Responsibility                                                   |
| ---------------- | ---------------------------------------------------------------- |
| `*Module.ts`     | Program logic and module operations.                             |
| `*Types.ts`      | Independent type aliases and type transformations.               |
| `*Interfaces.ts` | Independent interfaces and structural contracts.                 |
| `*Constants.ts`  | Independent constant parameters.                                 |
| `*Config.ts`     | Configuration.                                                   |
| `*Class.ts`      | Class implementation when this naming convention is appropriate. |
| `*.d.ts`         | Ambient declarations and declaration contracts.                  |

- Independent types, interfaces, constants, configuration and implementations MUST reside in files with their corresponding responsibilities.
- Files MUST be created only when their corresponding responsibilities exist.
- Local implementation-specific declarations MUST remain within their corresponding implementation unless separate placement is justified.
- Reusable types and interfaces MUST have one authoritative definition.
- Declaration files MUST accurately describe their associated runtime contracts.
- Independent responsibilities MUST NOT be combined without an established need.
- Files MUST NOT be separated solely to reduce line counts.

Authored TypeScript files MUST use the following relative section order.

| Order | Section        | Purpose                                   |
| ----: | -------------- | ----------------------------------------- |
|     1 | File Header    | Description of file purpose and contents. |
|     2 | Imports        | Inclusion of dependencies.                |
|     3 | Implementation | Declarations and implementations.         |
|     4 | Exports        | Definition of the public interface.       |

- Non-applicable sections MUST be omitted.
- Implementation entities MUST follow a clear and predictable order.
- Required declaration and initialization sequences MUST be preserved.

### File Header

Each independent authored TypeScript file MUST begin with an extended multi-line comment.

| Element     | Contents                                |
| ----------- | --------------------------------------- |
| Role        | The primary file responsibility.        |
| Name        | The name of the primary entity or file. |
| Description | A concise description of its purpose.   |
| PUBLIC      | Public program entities.                |
| PRIVATE     | Internal program entities.              |

- The role, name and description MUST always be present.
- `PUBLIC` and `PRIVATE` sections MUST be present when corresponding entities exist.
- Functions and methods MUST be listed with actual signatures and concise descriptions.
- Other independent named entities MUST be listed with concise descriptions.
- Type signatures MUST reflect the actual TypeScript declarations.
- Entity visibility MUST correspond to actual external accessibility.
- Protected class members MUST be identified according to their actual visibility.
- File headers MUST use the established project comment language.
- File headers MUST be updated when their described contents change.
- Local variables, anonymous callbacks and intermediate operations MUST NOT be listed.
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
|     3 | TYPES         | Type-only dependencies.      |
|     4 | CONSTANTS     | Independent constants.       |
|     5 | CONFIGURATION | Configuration.               |
|     6 | MODULES       | Internal program modules.    |
|     7 | UTILITIES     | Supporting program entities. |
|     8 | RESOURCES     | Other supported resources.   |

Marker format:

```typescript
// ########## TYPES
```

- Each non-empty group MUST have its corresponding marker.
- Groups MUST retain their established relative order unless required initialization or execution order determines otherwise.
- Each import MUST belong to one group according to its primary purpose.
- Type-only imports MUST use `import type` or an equivalent explicit type-only import specifier.
- Runtime entities MUST remain runtime imports when their values are required during execution.
- Imports within each group MUST follow a predictable order.
- Group spacing MUST comply with [Spacious Code][spacious-code].
- Empty groups, unused imports and unjustified duplicate imports MUST NOT be created.

### Semantic Separators

Independent import, implementation and public interface sections MUST be separated by the following single-line comment.

```typescript
/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */
```

- Separators MUST be used only between existing independent sections.
- Separator spacing MUST comply with [Spacious Code][spacious-code].
- The file header MUST be separated from the next section by the established spacing without an additional separator.
- Separators MUST NOT be used between ordinary statements or create empty sections.

### Public Interface

- Public entities MUST have explicitly defined contracts.
- Exports MUST reside in the final file section.
- Exported entity implementations MUST remain within the implementation section.
- Type-only exports MUST use `export type` or an equivalent explicit type-only export specifier.
- Runtime exports MUST preserve the required runtime entities.
- Module facades MUST be used when they provide cohesive independent interfaces.
- Named exports MUST be used when individual entities represent independent public contracts.
- Internal entities MUST NOT be exported without a functional requirement.
- Facades MUST NOT be created solely to introduce an additional organizational layer.
- Public interface changes MUST comply with [Code Stability][stability].

## TypeScript Formatting

### File Format

| Parameter           | Requirement                                                        |
| ------------------- | ------------------------------------------------------------------ |
| Encoding            | UTF-8 without BOM.                                                 |
| Line Endings        | LF.                                                                |
| Final Newline       | One terminating newline.                                           |
| Indentation         | Three spaces per nesting level.                                    |
| Tabs                | Tabs are not used for formatting.                                  |
| Trailing Whitespace | No insignificant trailing whitespace.                              |
| Quotes              | Double quotes.                                                     |
| Semicolons          | Terminating semicolons for applicable statements and type members. |
| Trailing Commas     | Trailing commas are not used unless required by syntax.            |

- Authored source files MUST comply with the established format.
- Template literals MUST use backticks when required by their purpose.
- Significant string characters MUST be preserved.
- Formatting MUST NOT alter program behavior or type semantics.
- Automatic formatters MUST preserve established formatting conventions.

### Syntax

- Opening braces MUST appear on the line of the corresponding declaration or control structure.
- Closing braces MUST use the indentation of the corresponding block.
- Each independent statement MUST occupy a separate line.
- Conditions and loops MUST use braces even when their bodies contain one statement.
- Arrow function parameters MUST use parentheses regardless of parameter count.
- Type annotation separators MUST use one space after the colon.
- Operators MUST use spacing appropriate to their syntactic roles.
- Separator commas MUST be followed by a space or newline.
- Multi-line declarations MUST use consistent indentation.
- Properties of multi-line objects and structural types MUST occupy separate lines.
- Interface members MUST use terminating semicolons.
- Long union and intersection types MUST be wrapped according to their semantic structure.
- Multi-line union and intersection alternatives MUST use leading `|` or `&` operators.
- Long generic declarations MUST be organized according to their semantic structure.
- Related short expressions MUST remain on one line when readable.
- Compound `if/else` and `try/catch/finally` structures MUST remain continuous.
- Essential operations MUST NOT be concealed in obscure expressions solely to shorten the code.
- Arbitrary line length limits MUST NOT be introduced without project requirements.

### Spacious Code

| Area                                                                | Number of Blank Lines |
| ------------------------------------------------------------------- | --------------------: |
| After the file header                                               |                     2 |
| Between import groups                                               |                     2 |
| Before a semantic separator                                         |                     2 |
| After a semantic separator                                          |                     2 |
| Between independent functions and methods                           |                     2 |
| At the beginning and end of a non-empty function body               |                     1 |
| At the beginning and end of a non-empty method body                 |                     1 |
| At the beginning and end of a non-empty class body                  |                     1 |
| At the beginning and end of a multi-line interface body             |                     1 |
| At the beginning and end of a multi-line structural type body       |                     1 |
| At the beginning and end of a multi-line control structure body     |                     1 |
| Inside a control structure body containing one simple statement     |                     0 |
| Between independent semantic actions                                |                     1 |
| Between a control structure and an adjacent independent action      |                     1 |
| Between independent object property groups                          |                     1 |
| Between documented independent constants                            |                     1 |
| Between documented fields                                           |                     1 |
| Between independent type declarations                               |                     1 |
| Between documentation and its corresponding declaration             |                     0 |
| Between related short statements                                    |                     0 |
| Between homogeneous undocumented properties and collection elements |                     0 |

- Spacing requirements MUST apply at every nesting level.
- Non-empty function, method and class bodies MUST preserve internal blank lines even when they contain only one statement or declaration.
- The single-statement exception MUST apply only to conditions, loops and equivalent control structures.
- Documentation and its corresponding declaration MUST be treated as one semantic group.
- Related statements and type members MUST remain together.
- Simple objects and collections MUST retain compact organization.
- Complex objects and collections MUST use spacing between independent semantic groups.
- When multiple spacing requirements apply to the same boundary, the largest applicable interval MUST be used without accumulation, except where an explicit spacing exception applies.
- Empty blocks MUST NOT contain decorative blank lines.
- Blank lines MUST NOT be inserted mechanically between every statement.

## Naming

| Entity                | Format           | Example                 |
| --------------------- | ---------------- | ----------------------- |
| Variable              | camelCase        | `documentName`          |
| Function              | camelCase        | `parseDocument`         |
| Method                | camelCase        | `getContent`            |
| Parameter             | camelCase        | `filePath`              |
| Property              | camelCase        | `createdAt`             |
| Class                 | PascalCase       | `DocumentParser`        |
| Interface             | PascalCase       | `DocumentData`          |
| Type Alias            | PascalCase       | `DocumentStatus`        |
| Generic Parameter     | PascalCase       | `T`, `TValue`           |
| Enum                  | PascalCase       | `DocumentStatus`        |
| Enum Member           | PascalCase       | `Published`             |
| Module Facade         | PascalCase       | `DocumentModule`        |
| Independent Constant  | UPPER_SNAKE_CASE | `MAX_DOCUMENT_SIZE`     |
| Private Class Member  | camelCase        | `document`              |
| Native Private Member | #camelCase       | `#document`             |
| Module File           | PascalCase       | `DocumentModule.ts`     |
| Types File            | PascalCase       | `DocumentTypes.ts`      |
| Interfaces File       | PascalCase       | `DocumentInterfaces.ts` |
| Constants File        | PascalCase       | `DocumentConstants.ts`  |
| Configuration File    | PascalCase       | `DocumentConfig.ts`     |
| Entrypoint            | Established name | `index.ts`              |

- Entity names MUST use English and reflect their actual purposes.
- Function and method names MUST reflect the actions performed.
- Boolean names MUST express their corresponding conditions unambiguously.
- Collection names MUST indicate the multiplicity of their contents.
- Generic parameter names MUST reflect their roles when a single-letter name is insufficient.
- Identical concepts MUST use consistent names within the same semantic context.
- Names defined by external contracts and runtime requirements MUST preserve their established formats.
- Interface and type names MUST NOT use mandatory `I` or `T` prefixes solely to identify their declaration syntax.
- Local immutable bindings MUST NOT automatically use independent constant naming conventions.
- Unjustified abbreviations, ambiguous designations and misleading names MUST NOT be used.

## Variables and Constants

- `const` MUST be used for bindings that do not require reassignment.
- `let` MUST be used when reassignment is necessary.
- `var` MUST NOT be used for new implementations without an established compatibility constraint.
- Variables MUST have the minimum necessary scope.
- Each variable MUST be declared separately.
- Declarations MUST maintain a clear relationship with their corresponding usage.
- Independent constants MUST reside in files with their corresponding responsibilities.
- Shared constraints, default values and reusable parameters MUST have one authoritative source.
- Mutable state MUST have a defined owner.
- Variable types MUST comply with [Explicit Types and Inference][type-inference].
- Object and collection mutations MUST comply with their established contracts.
- `const` MUST NOT be treated as a mechanism providing deep object immutability.
- Global variables MUST NOT be created without an established need.
- Unexplained fixed values MUST NOT replace necessary named parameters.

## Functions

Arrow functions MUST be the primary declaration mechanism for independent functions in functional modules when their semantics correspond to the implementation purpose.

- Independent arrow functions MUST use named `const` bindings.
- Independent functions MUST use explicit bodies with braces.
- Independent function parameters and return types MUST be explicitly declared.
- Ordinary function declarations MUST be used when their specific behavior is required.
- Generators, constructors and functions requiring their own dynamic `this` MUST use the corresponding syntax.
- Simple callbacks MUST retain compact forms when they provide clear implementations.
- Callback types MUST be inferred when their contextual contracts are unambiguous.
- Optional parameters and default values MUST comply with the function contract.
- Rest parameters MUST take precedence over `arguments` when they provide the required behavior.
- Returned values MUST comply with declared return types.
- Function overloads MUST represent meaningful differences in accepted parameters or returned types.
- Overload implementations MUST support all declared overload contracts.
- Significant side effects MUST be predictable and documented.
- Independent logic MUST be extracted when doing so improves understanding, reuse or maintainability.
- The `this` context MUST be used according to actual function semantics.
- Functions MUST NOT be separated solely to satisfy arbitrary line or parameter count restrictions.
- Unjustified function nesting and overloads MUST NOT be introduced.

## Type System

### Explicit Types and Inference

Type annotations MUST express necessary program contracts without duplicating unambiguous inferred information.

| Entity                                | Explicit Annotation                                                              |
| ------------------------------------- | -------------------------------------------------------------------------------- |
| Independent Function Parameters       | Required.                                                                        |
| Independent Function Return Type      | Required.                                                                        |
| Public Method Parameters              | Required.                                                                        |
| Public Method Return Type             | Required.                                                                        |
| Significant Class Fields              | Required.                                                                        |
| Interface and Structural Type Members | Required.                                                                        |
| Public Constant                       | Required when its explicit type defines the intended contract.                   |
| Empty Collection                      | Required when its element type is not established by context.                    |
| Nullable State                        | Required when initialization alone cannot establish the complete permitted type. |
| External Data                         | Required when its incoming type is unknown or insufficiently constrained.        |
| Local Variable                        | Required when inference is insufficient.                                         |
| Simple Contextual Callback            | Not required when its type is unambiguous.                                       |

- Explicit annotations MUST represent actual permitted values and states.
- Public contracts MUST remain independent of unintended implementation-specific inference.
- Local variables with unambiguous inferred types MUST NOT receive redundant annotations.
- Inferred literal types MUST be preserved when their specificity is required.
- Explicit annotations MUST NOT unnecessarily widen specific types.
- Types MUST NOT conceal the possibility of missing or invalid values.

### Interfaces and Type Aliases

Interfaces MUST be preferred for named object structures and structural contracts.

Type aliases MUST be used for type expressions that cannot be represented directly by interfaces or whose purpose is better expressed by aliases.

| Purpose                        | Preferred Construct |
| ------------------------------ | ------------------- |
| Object Structure               | `interface`         |
| Class Contract                 | `interface`         |
| Extensible Structural Contract | `interface`         |
| Union                          | `type`              |
| Intersection                   | `type`              |
| Tuple                          | `type`              |
| Literal Type                   | `type`              |
| Function Signature             | `type`              |
| Conditional Type               | `type`              |
| Mapped Type                    | `type`              |

- Interfaces and aliases MUST have defined semantic purposes.
- Shared contracts MUST be reused rather than independently reconstructed.
- Object contracts MUST define their required and optional properties.
- Interfaces MUST NOT use accidental declaration merging as an implementation mechanism.
- Declaration merging MUST be used only when it represents an established extension contract.
- Type aliases MUST NOT introduce meaningless alternative names for existing types.
- Recursive types MUST have a corresponding recursive data or contract structure.

### Special Types

| Type       | Requirement                                                                                          |
| ---------- | ---------------------------------------------------------------------------------------------------- |
| `any`      | MUST NOT be used without an established and documented exception.                                    |
| `unknown`  | MUST represent values whose types are not yet established.                                           |
| `never`    | MUST represent impossible values or control paths when applicable.                                   |
| `void`     | MUST represent functions whose results are not part of a usable return contract.                     |
| `object`   | MUST be limited to contracts requiring non-primitive values without a more specific known structure. |
| `{}`       | MUST NOT be used as a general object structure type.                                                 |
| `Function` | MUST NOT replace a known callable signature.                                                         |

- Concrete known types MUST take precedence over unnecessarily broad types.
- `unknown` values MUST be narrowed or validated before operations requiring specific types.
- Wrapper object types such as `String`, `Number` and `Boolean` MUST NOT replace corresponding primitive types without a specific requirement.
- Explicit `any` exceptions MUST remain limited to the smallest necessary scope.
- Values originating from untyped interfaces MUST NOT propagate uncontrolled `any` types through the implementation.
- Special types MUST NOT be used to conceal unresolved type incompatibilities.

### Optional and Nullable Values

| Declaration              | Meaning                                                          |
| ------------------------ | ---------------------------------------------------------------- |
| `value: T`               | Required property containing a value of type T.                  |
| `value?: T`              | Property that is permitted to be absent.                         |
| `value: T \| undefined`  | Required property whose value is permitted to be undefined.      |
| `value: T \| null`       | Required property whose value is permitted to be null.           |
| `value?: T \| undefined` | Property that is permitted to be absent or explicitly undefined. |

- Optional properties MUST represent actual optional presence.
- Nullable types MUST represent states where null is explicitly permitted.
- Required values MUST NOT be made optional solely to avoid compiler errors.
- Optional, undefined and nullable states MUST remain distinguishable according to their contracts.
- Access to potentially missing values MUST use appropriate narrowing or fallback behavior.
- Indexed access MUST account for potentially absent collection elements and object properties.
- Defaults MUST preserve valid falsy values when required by the contract.
- Serialization and external data contracts MUST account for differences between omitted properties, undefined and null.
- Nullish values MUST NOT be substituted mechanically for one another.

### Union and Intersection Types

- Union types MUST represent actual permitted alternatives.
- Literal unions MUST be used for finite sets of permitted values when runtime enumeration objects are unnecessary.
- Discriminated unions MUST be preferred for mutually exclusive structured states when a discriminator provides an unambiguous contract.
- Each discriminated union alternative MUST define the properties required by its corresponding state.
- Exhaustive handling MUST be established for finite alternatives when every alternative requires processing.
- `never` MUST be used for compile-time exhaustiveness verification when an explicit exhaustiveness check is required.
- Intersection types MUST combine compatible requirements.
- Mutually incompatible intersections MUST NOT be introduced.
- Broad optional-property structures MUST NOT replace meaningful mutually exclusive contracts when they permit invalid state combinations.
- Type unions MUST NOT contain redundant alternatives that provide no additional contract information.

### Generics

- Generics MUST represent meaningful relationships between types.
- Generic parameters MUST have clear purposes.
- Constraints MUST use `extends` when necessary to define supported operations or relationships.
- Generic defaults MUST correspond to actual contract defaults.
- Generic return types MUST preserve the established relationships with input types.
- Reusable generic contracts MUST have one authoritative definition.
- Generics MUST NOT replace a sufficient concrete type without a corresponding benefit.
- Generic parameters MUST NOT be introduced solely to make declarations appear reusable.
- Complex recursive, conditional and mapped types MUST NOT be introduced without an established functional requirement.

### Utility Types

Native TypeScript utility types MUST take precedence over equivalent custom transformations when they provide the required contract.

| Utility          | Purpose                                        |
| ---------------- | ---------------------------------------------- |
| `Partial<T>`     | Make properties optional.                      |
| `Required<T>`    | Make properties required.                      |
| `Readonly<T>`    | Provide a shallow readonly representation.     |
| `Pick<T, K>`     | Select specified properties.                   |
| `Omit<T, K>`     | Exclude specified properties.                  |
| `Record<K, T>`   | Define a key-value object contract.            |
| `Exclude<T, U>`  | Exclude assignable union alternatives.         |
| `Extract<T, U>`  | Select assignable union alternatives.          |
| `NonNullable<T>` | Exclude null and undefined.                    |
| `ReturnType<T>`  | Derive the return type of a callable type.     |
| `Parameters<T>`  | Derive the parameter tuple of a callable type. |
| `Awaited<T>`     | Derive the recursively awaited type.           |

- Derived types MUST preserve their intended relationship with their source contracts.
- Utility types MUST NOT conceal important domain differences between otherwise similar structures.
- Complex compositions MUST be replaced by clearer named contracts when doing so improves readability without duplicating authoritative definitions.
- Utility types MUST NOT be recreated without an established difference in required behavior.

### Enumerations

- Literal unions MUST take precedence when only a finite compile-time value set is required.
- Constant objects combined with derived literal types MUST be preferred when both runtime values and a corresponding type contract are required.
- Constant objects representing finite values MUST preserve the necessary literal types.
- Enums MUST be used only when their runtime representation or specific enum behavior is required.
- Enum member values MUST remain stable when used in persistent data or public contracts.
- Numeric enum values MUST be explicit when their numeric representation forms part of an external contract.
- Published ambient const enums MUST NOT be introduced without accounting for consumer compiler compatibility.
- Independent runtime values and their corresponding type definitions MUST NOT become conflicting sources of truth.

### Readonly and Const Assertions

- `readonly` MUST be used when a property is not intended to be reassigned through its declared contract.
- Readonly array and collection types MUST be used for input contracts that prohibit mutation through the provided reference.
- `Readonly<T>` MUST be used when its shallow readonly semantics provide the required contract.
- `as const` MUST be used when literal expressions need preserved literal types and readonly inference.
- Runtime immutability MUST use appropriate runtime mechanisms when required.
- Readonly contracts MUST NOT be removed solely to simplify implementation.
- `readonly`, `Readonly<T>` and `as const` MUST NOT be treated as guarantees of deep runtime immutability.
- Deep readonly abstractions MUST NOT be introduced without an established need.

### Contract Satisfaction

- `satisfies` MUST be preferred when a value needs verification against a type contract while retaining its more specific inferred type.
- Configuration objects, value mappings and similar declarations MUST use `satisfies` when these semantics are required.
- Explicit annotations MUST remain appropriate when an intentionally widened or fixed public type is required.
- `satisfies` MUST NOT be treated as runtime validation or data transformation.
- Contract satisfaction MUST NOT replace verification of external data.

## Type Safety

### Type Assertions

- Type assertions MUST have an established basis demonstrating compatibility between the actual value and asserted type.
- Existing narrowing and accurate type contracts MUST take precedence over assertions.
- Assertions involving external values MUST occur only after sufficient runtime validation.
- Non-null assertions using `!` MUST have an established basis confirming value availability.
- Definite assignment assertions MUST be limited to cases where initialization is guaranteed through mechanisms not represented by compiler analysis.
- Double assertions through `unknown` or `any` MUST NOT be used without an established and documented exceptional requirement.
- Assertions MUST NOT conceal missing properties, incompatible types or unresolved nullish values.
- Type assertions MUST NOT be treated as runtime conversions or checks.

### Type Narrowing

- Values MUST be narrowed according to actual runtime conditions.
- Narrowing mechanisms MUST correspond to the values being examined.
- Discriminator properties MUST be used for discriminated union narrowing.
- Type predicates MUST verify all necessary conditions of their declared predicates.
- Assertion functions MUST terminate through an appropriate exception or equivalent non-returning mechanism when their asserted conditions are not satisfied.
- Narrowing MUST remain valid across subsequent mutations and asynchronous operations.
- Type guards MUST NOT claim contracts that are not established by their checks.
- Truthiness checks MUST NOT discard valid falsy values when those values are permitted.

### Runtime Validation

External and insufficiently trusted values MUST be validated before being treated as established application types.

| Mechanism          | Purpose                                                            |
| ------------------ | ------------------------------------------------------------------ |
| `typeof`           | Verification of applicable primitive types.                        |
| `instanceof`       | Verification of applicable instance relationships.                 |
| `in`               | Verification of property presence, including inherited properties. |
| `Object.hasOwn()`  | Verification of own property presence.                             |
| `Array.isArray()`  | Verification of array values.                                      |
| Type Predicate     | Verification of reusable structural contracts.                     |
| Assertion Function | Verification that terminates when a required contract is violated. |
| JSON Schema        | Verification of applicable JSON data contracts.                    |

- Incoming values with unknown structures MUST initially use `unknown` or another appropriately constrained untrusted type.
- Validation MUST account for required properties, optional properties, permitted types and meaningful constraints.
- Nested values MUST be validated according to their corresponding contracts.
- Property ownership MUST be verified when inherited properties are not permitted.
- Validation MUST reject values that violate required structural or domain constraints.
- Validation errors MUST have defined handling behavior.
- Validated values MUST preserve the established runtime contract throughout subsequent processing.
- Third-party validation libraries MUST be introduced only when justified by actual requirements.
- Static types, generic parameters, assertions and compiler success MUST NOT replace runtime validation.

### Diagnostic Suppression

- Compiler diagnostics MUST be resolved through correct implementation or accurate type contracts.
- Diagnostic suppressions MUST have concise explanations of their purpose and necessity.
- `@ts-expect-error` MUST be preferred for intentionally expected diagnostics when supported.
- Intentional negative type checks MUST identify the expected contract violation.
- Suppressions MUST remain limited to the smallest necessary scope.
- Suppressions that no longer serve their documented purposes MUST be removed.
- `@ts-ignore` MUST NOT be used without an established exceptional requirement.
- `@ts-nocheck` MUST NOT be used to conceal implementation errors.
- Compiler configuration MUST NOT be weakened solely to eliminate valid diagnostics.

## Documentation

Documentation MUST describe program contracts that are not fully expressed by TypeScript declarations.

- Comments MUST use the established project comment language.
- Documentation MUST appear immediately above its corresponding declaration.
- Documentation MUST describe actual behavior, constraints and responsibilities.
- Documentation MUST be updated when its described implementation changes.
- JSDoc MUST use syntax supported by the established project tools.
- Type annotations MUST NOT be duplicated in JSDoc parameter and return descriptions when TypeScript signatures already define those types.
- Obvious statements MUST NOT receive redundant explanatory comments.

### Function Documentation

Every named module-level function and every method with a meaningful contract MUST have a documentation comment.

| Element       | Contents                                                |
| ------------- | ------------------------------------------------------- |
| Description   | The purpose of the function or method.                  |
| Parameters    | The purpose of each input parameter.                    |
| Return Value  | The meaning of the returned result.                     |
| Errors        | Established exceptions and their occurrence conditions. |
| Preconditions | Required preliminary conditions.                        |
| Side Effects  | Significant side effects.                               |
| Limitations   | Usage restrictions.                                     |
| Lifecycle     | Significant execution and resource release behavior.    |

- The entity purpose MUST always be documented.
- Each input parameter MUST be documented through a separate `@param` tag.
- Returned values MUST be documented using `@returns` when they form part of the contract.
- Exceptions MUST be documented using `@throws` when they are a significant part of the contract.
- Remaining documentation elements MUST be provided according to their applicability.
- Generic parameter documentation MUST be provided when its semantic purpose is not evident from the declaration.
- Asynchronous documentation MUST describe meaningful completion, rejection and cancellation behavior.
- Obvious local callbacks MUST NOT receive redundant documentation.
- Empty and non-applicable documentation elements MUST NOT be created.

### Type and Field Documentation

- Independent types and interfaces MUST have concise descriptions of their purposes.
- Significant fields MUST have individual documentation immediately above their declarations.
- Field documentation MUST describe semantic meaning and applicable constraints.
- Units, special values, optional behavior and relationships MUST be documented when significant.
- Complex generic and derived types MUST explain their intended type relationships when these are not evident from their declarations.
- Documentation MUST NOT repeat obvious type information without providing additional meaning.
- One field description MUST NOT ambiguously describe multiple unrelated fields.

### Constant Documentation

- Independent constants MUST have documentation immediately above their declarations.
- Documentation MUST define the purpose of each value.
- Units, constraints and reasons for selected values MUST be specified when significant.
- Obvious local immutable values MUST NOT be documented solely because they use `const`.

## Modules

- ESM MUST be the primary module system for new implementations.
- CommonJS MUST be used only when required by the runtime or established architecture.
- Import paths and file extensions MUST comply with the module resolution rules of the target environment and compiler configuration.
- Dependencies MUST have explicit purposes.
- Imports and exports MUST comply with [Import Groups][import-groups] and [Public Interface][public-interface].
- Modules MUST preserve their responsibility boundaries.
- Interactions between modules MUST occur through defined public interfaces.
- Dynamic imports MUST have an established purpose.
- Initialization side effects MUST have predictable behavior.
- Runtime imports MUST NOT be introduced for type-only dependencies.
- Unjustified circular dependencies MUST NOT be created.
- Wildcard exports using `export *` MUST NOT be used without an established need.
- Intermediate export files and additional facades MUST NOT be created solely for structural organization.
- Module systems MUST NOT be mixed without compatibility requirements.
- Module syntax MUST account for actual compiler emission and runtime behavior.

## Classes

Classes MUST be used when an entity requires corresponding organization of state, lifecycle, identity or behavior.

| Order | Area               |
| ----: | ------------------ |
|     1 | Static fields.     |
|     2 | Instance fields.   |
|     3 | Constructor.       |
|     4 | Public methods.    |
|     5 | Protected methods. |
|     6 | Private methods.   |

- Class members MUST follow a predictable organization.
- Required field and static initialization sequences MUST be preserved.
- Members MUST explicitly declare `public`, `protected` or `private` accessibility where these modifiers are applicable.
- Native private members using `#` MUST use their corresponding native syntax without incompatible TypeScript accessibility modifiers.
- Native private members MUST be used when runtime-enforced privacy is required and supported.
- TypeScript accessibility modifiers MUST NOT be treated as runtime-enforced security boundaries.
- Significant class fields MUST have explicit types.
- Class state MUST have the minimum necessary accessibility.
- Fields MUST use `readonly` when their contracts prohibit reassignment.
- Constructors MUST establish the necessary initial instance state.
- Public and protected methods MUST have explicit parameter and return types.
- Classes MUST use `implements` when implementing an established interface contract.
- Overridden members MUST use `override` when applicable.
- Abstract classes and inheritance MUST have established functional purposes.
- Composition MUST take precedence over unjustified inheritance hierarchies.
- Instance lifecycles MUST account for their owned resources.
- Classes MUST NOT be created solely to group functions without a need for corresponding object organization.
- Internal state MUST NOT become public solely to simplify external access.

## Operators and Control Flow

| Construct        | Purpose                                                              |
| ---------------- | -------------------------------------------------------------------- |
| `===`, `!==`     | Strict comparison.                                                   |
| `?.`             | Safe access when the corresponding value is permitted to be nullish. |
| `??`             | Selection of a fallback value for null or undefined.                 |
| `\|\|`           | Selection of a fallback value accounting for all falsy values.       |
| `&&`             | Conditional evaluation according to logical semantics.               |
| Ternary Operator | Compact selection between simple expressions.                        |
| Early Return     | Termination of execution under defined conditions.                   |
| `switch`         | Selection between established alternatives.                          |

- Strict comparison operators MUST take precedence.
- Implicit type conversions MUST NOT be used when they make results ambiguous.
- Loose comparisons MUST NOT be used without an established reason.
- Fallback operators MUST be selected according to actual value contracts.
- Optional chaining MUST be used only where absence of the corresponding value is permitted.
- Required data MUST be checked explicitly when its absence constitutes an error.
- Preconditions MUST be verified before dependent operations.
- Early returns MUST be used when they eliminate unnecessary nesting without compromising correctness.
- Loop termination conditions MUST be unambiguous.
- Switch branches MUST have defined termination behavior.
- Exhaustive control flow MUST comply with applicable requirements in [Union and Intersection Types][union-types].
- Ternary operators MUST be limited to understandable selections between simple expressions.
- Unjustified nested ternary expressions MUST NOT be introduced.
- Essential operations MUST NOT be concealed within obscure logical expressions.

## Objects and Collections

- Objects and arrays MUST use corresponding literals when they provide the required behavior.
- Data structures MUST comply with established type contracts.
- Homogeneous structures MUST preserve consistent property organization.
- Destructuring MUST be used when it improves understanding or eliminates unnecessary repetition.
- Spread and rest syntax MUST account for their actual semantics.
- Shallow copying MUST NOT be treated as deep copying.
- Deep copy mechanisms MUST account for actual data types and purposes.
- JSON serialization MUST NOT be used as a universal copying mechanism for arbitrary objects.
- `Map` MUST be used when its key-value collection semantics are required.
- `Set` MUST be used when unique-value collection semantics are required.
- Dynamic object keys MUST have appropriate key contracts.
- Indexed access MUST comply with [Optional and Nullable Values][optional-values].
- Input object and collection mutations MUST comply with their corresponding contracts.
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

- Iteration mechanisms MUST provide required termination behavior and execution order.
- Collection transformations MUST preserve or intentionally transform their element types.
- Filters used for narrowing MUST establish the resulting element contract.
- `map()` MUST NOT be used solely for side effects.
- `reduce()` MUST NOT replace a clearer implementation without a corresponding benefit.
- Transformation chains MUST remain readable.
- Mutating collection methods MUST be used only when modification of the original collection is permitted.
- Unjustified repeated passes over the same data MUST NOT be introduced.

## Asynchronous Code

Asynchronous operations MUST have defined execution, completion and error handling contracts.

| Mechanism              | Purpose                                                             |
| ---------------------- | ------------------------------------------------------------------- |
| `async/await`          | Readable sequences of asynchronous operations.                      |
| `Promise.all()`        | Retrieval of results from independent operations required together. |
| `Promise.allSettled()` | Retrieval of settlement states for supplied operations.             |
| `Promise.race()`       | Retrieval of the first settlement.                                  |
| `Promise.any()`        | Retrieval of the first fulfilled result.                            |
| `AbortController`      | Cancellation of operations supporting the corresponding signal.     |

- `async/await` MUST take precedence when it provides a more understandable execution sequence.
- Independent asynchronous functions MUST explicitly declare their corresponding `Promise<T>` return types.
- Promise chains MUST preserve predictable execution and error handling.
- Dependent operations MUST execute in the required sequence.
- Independent operations MUST execute concurrently when concurrency is necessary and permitted.
- Concurrent operation counts MUST account for available resources and runtime constraints.
- Promise rejections MUST be handled or propagated to the responsible caller.
- Background asynchronous operations MUST have defined error handling mechanisms.
- Timeouts and cancellation MUST be provided when required by operation contracts.
- Cancellation signals MUST be propagated to dependent operations when those operations support cancellation.
- Concurrent modifications of shared state MUST have predictable coordination.
- Stale asynchronous results MUST NOT overwrite current state.
- Asynchronous `new Promise()` executors MUST NOT be used.
- `forEach(async ...)` MUST NOT be used to await completion of all asynchronous operations.
- Promise wrappers MUST NOT be created for operations already providing the necessary Promise contract.
- `Promise.race()` MUST NOT be treated as a mechanism that automatically cancels remaining operations.
- Unbounded concurrency MUST NOT be introduced without accounting for actual constraints.

## Error Handling

- Errors MUST be handled at the appropriate level of responsibility.
- Exceptions MUST use `Error` or appropriate derived classes.
- Error types MUST correspond to their actual purposes.
- Error messages MUST provide necessary diagnostic context.
- Significant original causes MUST be preserved when errors are transformed.
- Caught values MUST be treated as unknown until their types are established.
- Error properties MUST NOT be accessed through unchecked assumptions about caught values.
- `finally` MUST be used for necessary cleanup that is independent of the execution result.
- Error recovery MUST preserve state and resource consistency.
- Expected errors MUST be distinguished from unexpected failures when this affects their handling.
- Structured error results MUST represent mutually consistent success and failure states.
- Network operation verification MUST account for transport errors and applicable response statuses.
- Errors MUST be propagated when the current entity cannot handle them correctly.
- `try/catch` MUST NOT be introduced without corresponding error handling responsibility.
- Empty error handlers MUST NOT be created without an established reason.
- Errors MUST NOT be concealed through false successful results.
- Sensitive data MUST NOT be included in diagnostic messages accessible to unauthorized parties.

## DOM and Events

This section applies to TypeScript code interacting with the browser DOM.

- DOM access MUST occur after necessary document initialization.
- Element availability MUST be verified according to the corresponding operation contract.
- DOM element types MUST correspond to their actual element interfaces.
- Generic DOM queries and assertions MUST NOT be treated as runtime verification of element types.
- Element-specific operations MUST use appropriately narrowed or established element types.
- Event handlers MUST use corresponding event contracts.
- Behavior bindings MUST remain consistent with their corresponding markup.
- Event handlers MUST use `addEventListener()` or an equivalent established mechanism.
- Event delegation MUST be used when it provides necessary handling of dynamic collections or eliminates unjustified subscriptions.
- Event listener options MUST correspond to required event behavior.
- `preventDefault()` and `stopPropagation()` MUST be used only when necessary.
- Ordinary text content MUST be updated through safe text mechanisms.
- Dynamic markup construction MUST account for the trustworthiness of source data.
- Visual states MUST use corresponding classes, attributes and custom CSS properties.
- Functional states and accessibility attributes MUST remain consistent.
- DOM updates MUST preserve necessary element state and user focus.
- Native element functionality MUST be preserved unless modification is required.
- Unprocessed external data MUST NOT be passed to HTML insertion mechanisms.
- DOM elements MUST NOT be recreated without justification.
- TypeScript MUST NOT replace available declarative HTML and CSS capabilities without a functional requirement.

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
- Ownership MUST correspond to program entity responsibilities.
- Resource handles MUST use types appropriate to their runtime environments.
- Resource availability MUST be represented accurately when handles can be absent or released.
- Resources MUST be released when their lifecycles end.
- Errors and cancellation MUST account for necessary resource release.
- Reinitialization MUST have defined behavior.
- Termination of entity usage MUST terminate unnecessary background operations owned by that entity.
- Long-lived references to data and DOM elements MUST be retained only when necessary.
- Reinitialization MUST NOT introduce unjustified duplicate listeners, timers or subscriptions.
- Released resources MUST NOT be reused without an established restoration mechanism.
- Unjustified global collections and unbounded data accumulation MUST NOT be introduced.

## Security

- External values MUST comply with [Runtime Validation][runtime-validation].
- Dynamic object keys MUST be handled with consideration of prototype modification risks.
- Copying and merging external objects MUST prevent unauthorized structure and prototype modifications.
- Dynamically loaded modules MUST use established trusted sources.
- Client-side storage MUST account for data purpose and sensitivity.
- Cryptographic operations MUST use appropriate established runtime mechanisms.
- Client-side code MUST NOT contain secrets granting access to protected resources.
- `eval()`, `new Function()` and equivalent mechanisms MUST NOT execute unverified data.
- Unverified data MUST NOT be interpreted as trusted HTML markup or program code.
- `Math.random()` MUST NOT generate values requiring cryptographic randomness.
- Type declarations and accessibility modifiers MUST NOT be treated as authorization mechanisms.
- Client-side validation MUST NOT be the sole mechanism protecting server resources.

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
- Type-level computations MUST avoid unjustified compiler and editor performance costs.
- Runtime constructs generated from TypeScript syntax MUST account for their actual runtime costs.
- Resources MUST be released according to [Resource Management][resource-management].
- Native language capabilities MUST take precedence over unjustified third-party dependencies.
- Optimization MUST preserve correctness, maintainability and established behavior.
- Premature optimization MUST NOT complicate implementation without an established need.
- Unjustified caches, background processes and concurrent execution mechanisms MUST NOT be introduced.

## Code Stability

- Changes MUST remain within the approved task scope.
- Unaffected runtime behavior and type contracts MUST be preserved.
- Public interface changes MUST account for existing consumers.
- Changes to types, interfaces and generic contracts MUST account for affected usage locations.
- Type changes MUST NOT conceal unintended runtime behavior changes.
- Compiler configuration changes MUST account for affected builds, declarations and runtime compatibility.
- Asynchronous behavior changes MUST account for execution order, cancellation and error handling.
- Lifecycle changes MUST account for resource ownership and release mechanisms.
- File headers, documentation, declarations and related verification resources MUST be updated when their described implementation changes.
- Refactoring MUST have an established purpose and corresponding authorization.
- Refactoring MUST preserve existing behavior unless its modification is separately approved.
- Non-obvious constraints and exceptions MUST have concise explanations.
- Unused commented-out code MUST NOT be retained without an established need.
- Unaffected code MUST NOT be reformatted or reorganized without corresponding justification and authorization.
- Generated declarations, third-party code and minified resources MUST NOT be modified solely to satisfy authored source formatting requirements.

## Procedures

### Create TypeScript Code

Prerequisite: the implementation purpose, requirements, task scope, target environment and implementation authorization are defined.

1. Examine existing implementations, compiler configuration, contracts and architectural boundaries.
2. Determine file and entity responsibilities according to [File Organization][file-organization].
3. Define necessary data structures, type contracts, dependencies and public interfaces.
4. Implement the functionality according to applicable requirements of this standard.
5. Establish necessary runtime validation, error handling, asynchronous behavior and resource management.
6. Organize code and documentation according to [TypeScript Formatting][formatting] and [Documentation][documentation].
7. Prepare necessary verification resources, including relevant type and runtime checks.
8. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: a correctly typed, documented and maintainable implementation with explicit contracts and predictable runtime behavior.

### Modify TypeScript Code

Prerequisite: the existing implementation, modification requirements, task scope and modification authorization are defined.

1. Examine affected implementations, type contracts, compiler settings, dependencies and usage locations.
2. Determine necessary changes according to [Code Stability][stability].
3. Apply changes according to applicable requirements of this standard.
4. Update affected types, interfaces, file headers, documentation and verification resources.
5. Assess preservation of unaffected type contracts, runtime behavior, error handling and resource lifecycles.
6. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: an updated implementation satisfying task requirements while preserving the integrity of unaffected type contracts and runtime behavior.

## Validation Criteria

| Criterion              | Condition                                                                        |
| ---------------------- | -------------------------------------------------------------------------------- |
| Principles             | All applicable [Principles][principles] are satisfied.                           |
| Compatibility          | Implementation complies with [Compatibility][compatibility].                     |
| Compiler Configuration | Configuration complies with [Compiler Configuration][compiler-configuration].    |
| File Organization      | Files comply with [File Organization][file-organization].                        |
| File Header            | File headers reflect actual contents and comply with [File Header][file-header]. |
| Formatting             | Code complies with [TypeScript Formatting][formatting].                          |
| Naming                 | Names comply with [Naming][naming].                                              |
| Variables              | Declarations comply with [Variables and Constants][variables].                   |
| Functions              | Functions comply with [Functions][functions].                                    |
| Type System            | Types comply with [Type System][type-system].                                    |
| Type Safety            | Requirements in [Type Safety][type-safety] are satisfied.                        |
| Runtime Validation     | External values comply with [Runtime Validation][runtime-validation].            |
| Documentation          | Documentation complies with [Documentation][documentation].                      |
| Modules                | Modules comply with [Modules][modules].                                          |
| Classes                | Classes comply with [Classes][classes].                                          |
| Control Flow           | Execution complies with [Operators and Control Flow][control-flow].              |
| Collections            | Data structures comply with [Objects and Collections][collections].              |
| Asynchronous Code      | Requirements in [Asynchronous Code][async] are satisfied.                        |
| Error Handling         | Requirements in [Error Handling][error-handling] are satisfied.                  |
| DOM and Events         | Applicable requirements in [DOM and Events][dom] are satisfied.                  |
| Resource Management    | Resources comply with [Resource Management][resource-management].                |
| Security               | Requirements in [Security][security] are satisfied.                              |
| Performance            | Requirements in [Performance][performance] are satisfied.                        |
| Stability              | Changes comply with [Code Stability][stability].                                 |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Verification execution MUST comply with established permissions.
- Unexecuted checks MUST NOT be reported as successful.
- Successful compilation and type checking MUST NOT be presented as proof of complete runtime correctness.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[compiler-configuration]: #compiler-configuration
[file-organization]: #file-organization
[file-responsibility]: #file-responsibility
[file-header]: #file-header
[import-groups]: #import-groups
[separators]: #semantic-separators
[public-interface]: #public-interface
[formatting]: #typescript-formatting
[file-format]: #file-format
[syntax]: #syntax
[spacious-code]: #spacious-code
[naming]: #naming
[variables]: #variables-and-constants
[functions]: #functions
[type-system]: #type-system
[type-inference]: #explicit-types-and-inference
[interfaces-and-types]: #interfaces-and-type-aliases
[special-types]: #special-types
[optional-values]: #optional-and-nullable-values
[union-types]: #union-and-intersection-types
[generics]: #generics
[utility-types]: #utility-types
[enumerations]: #enumerations
[readonly]: #readonly-and-const-assertions
[satisfies]: #contract-satisfaction
[type-safety]: #type-safety
[type-assertions]: #type-assertions
[type-narrowing]: #type-narrowing
[runtime-validation]: #runtime-validation
[diagnostic-suppression]: #diagnostic-suppression
[documentation]: #documentation
[function-documentation]: #function-documentation
[type-documentation]: #type-and-field-documentation
[constant-documentation]: #constant-documentation
[modules]: #modules
[classes]: #classes
[control-flow]: #operators-and-control-flow
[collections]: #objects-and-collections
[async]: #asynchronous-code
[error-handling]: #error-handling
[dom]: #dom-and-events
[resource-management]: #resource-management
[security]: #security
[performance]: #performance
[stability]: #code-stability
[procedures]: #procedures
[create-code]: #create-typescript-code
[modify-code]: #modify-typescript-code
[validation]: #validation-criteria
[module-template]: ./templates/module.tmp.ts
[module-example]: ./examples/module.exm.ts
[types-example]: ./examples/types.exm.ts
[interfaces-example]: ./examples/interfaces.exm.ts
[constants-example]: ./examples/constants.exm.ts
[config-example]: ./examples/config.exm.ts
[class-example]: ./examples/class.exm.ts
[async-example]: ./examples/async.exm.ts
[dom-example]: ./examples/dom.exm.ts
[tsconfig-example]: ./examples/tsconfig.exm.json
[typescript-handbook]: https://www.typescriptlang.org/docs/handbook/intro.html
[tsconfig-reference]: https://www.typescriptlang.org/tsconfig/
[ecmascript]: https://tc39.es/ecma262/
[jsdoc-reference]: https://jsdoc.app/
