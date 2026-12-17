---
version: "1.0.0"
language: en
---

# React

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
- [Formatting][formatting]
   - [Source Format][source-format]
   - [Spacious Code][spacious-code]
   - [Spacious JSX][spacious-jsx]
   - [JSX Attributes][jsx-attributes]
- [Components][components]
   - [Component Categories][component-categories]
   - [Component Structure][component-structure]
   - [Internal Subcomponents][subcomponents]
   - [Props][props]
   - [Composition][composition]
   - [Render Purity][render-purity]
- [Naming][naming]
- [State Management][state]
- [Hooks][hooks]
- [Effects and Lifecycle][effects]
- [Refs][refs]
- [Context and Providers][context]
- [Event Handling][events]
- [Forms][forms]
- [Conditional Rendering][conditional-rendering]
- [Lists and Keys][lists-and-keys]
- [Styling][styling]
- [Asynchronous Operations][async]
- [Error Handling][error-handling]
- [Rendering Environments][rendering-environments]
- [Accessibility][accessibility]
- [Security][security]
- [Performance][performance]
- [Documentation][documentation]
- [Testing][testing]
- [Implementation Stability][stability]
- [Procedures][procedures]
   - [Create a Component][create-component]
   - [Modify a Component][modify-component]
   - [Create a Module][create-module]
- [Validation Criteria][validation]

## Terminology

| Term                   | Definition                                                                                |
| ---------------------- | ----------------------------------------------------------------------------------------- |
| React                  | A library for building user interfaces.                                                   |
| Component              | An independent program entity defining part of a user interface.                          |
| Subcomponent           | An internal component belonging to another visual entity.                                 |
| JSX                    | A JavaScript syntax extension for describing interface elements.                          |
| TSX                    | JSX used within TypeScript source files.                                                  |
| Spacious JSX           | JSX with visual separation between independent semantic areas.                            |
| Props                  | Component input properties.                                                               |
| State                  | Information managed through mechanisms whose updates can trigger interface rendering.     |
| Derived Value          | A value calculated from existing data.                                                    |
| Hook                   | A function using React mechanisms for state, synchronization or other capabilities.       |
| Effect                 | A mechanism synchronizing a component with an external system.                            |
| Ref                    | A reference to a value or imperative interface preserved between renders.                 |
| Context                | A mechanism providing data to a corresponding component subtree.                          |
| Provider               | An entity supplying a context value.                                                      |
| Store                  | An independent mechanism for storing and managing shared state.                           |
| View                   | The primary visual implementation of a page or independent screen.                        |
| Layout                 | A shared arrangement of visual areas.                                                     |
| Module                 | An independent program entity implementing application or supporting logic.               |
| Module Facade          | An object providing a cohesive public module interface.                                   |
| Render                 | Calculation of interface presentation from input data.                                    |
| Commit                 | Application of necessary React changes to the target presentation.                        |
| Hydration              | Attachment of React behavior to previously generated server markup.                       |
| Controlled Component   | A component whose corresponding state is managed by an external owner.                    |
| Uncontrolled Component | A component whose corresponding state is managed internally or through native mechanisms. |
| Portal                 | A mechanism rendering content into a different DOM node.                                  |
| File Header            | An extended comment describing the purpose and contents of a file.                        |
| BEM                    | A methodology for naming CSS blocks, elements and modifiers.                              |

## Principles

| Principle                | Requirement                                                                                                    |
| ------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Component Independence   | Components MUST preserve their responsibility boundaries.                                                      |
| Single Responsibility    | Each independent entity MUST have one cohesive responsibility.                                                 |
| Composition              | Interfaces MUST use composition instead of unjustified component complexity.                                   |
| Pure Rendering           | Rendering MUST comply with [Render Purity][render-purity].                                                     |
| Predictable State        | State MUST have a defined owner and predictable update mechanisms.                                             |
| Single Source of Truth   | Each state and shared contract MUST have one authoritative source.                                             |
| Unidirectional Data Flow | Data and notifications MUST follow predictable directions.                                                     |
| Explicit Props           | Component inputs MUST have explicitly defined contracts.                                                       |
| Hook Integrity           | Hooks MUST comply with [Hooks][hooks].                                                                         |
| Lifecycle Management     | Managed resources MUST have defined lifecycles.                                                                |
| Separation of Concerns   | Presentation, application logic, data and styling MUST preserve defined responsibility boundaries.             |
| Spacious JSX             | Markup MUST comply with [Spacious JSX][spacious-jsx].                                                          |
| Accessibility            | Interfaces MUST comply with [Accessibility][accessibility].                                                    |
| Reusability              | Shared entities MUST be reused when their responsibilities and contracts correspond.                           |
| Native First             | Native React, language and browser capabilities MUST take precedence over unjustified alternatives.            |
| Performance              | Optimization MUST correspond to actual performance requirements.                                               |
| Scalability              | Implementation MUST support expansion without unjustified complexity.                                          |
| Maintainability          | Implementation MUST support localized and predictable changes.                                                 |
| Framework Independence   | React entities MUST remain independent of framework-specific infrastructure unless their contracts require it. |
| Consistency              | Naming, typing, formatting and implementation contracts MUST be consistent.                                    |

## Compatibility

- Implementation MUST comply with the official requirements of the supported React version.
- React APIs and related library APIs MUST be used according to their actual availability.
- React capabilities MUST account for supported execution and rendering environments.
- React types MUST correspond to the supported library version and its actual contracts.
- Framework-specific capabilities MUST be used only in compatible execution environments.
- This standard MUST NOT prescribe project root structure, routing, build tools, deployment or application directory layout.
- Framework-required filenames, exports, directives and locations MUST take precedence over general file conventions when necessary.
- Experimental capabilities MUST NOT be introduced without an established architectural decision.
- Obsolete APIs MUST NOT be used for new implementations without compatibility requirements.
- Third-party libraries, build tools, routers and state management systems MUST NOT be introduced without an established need.

| Standard      | Reference                              |
| ------------- | -------------------------------------- |
| React         | [React Documentation][react-reference] |
| React Rules   | [Rules of React][react-rules]          |
| Accessibility | [WCAG 2.2][wcag]                       |
| BEM           | [BEM Naming][bem-reference]            |

## Resources

| Resource | File                                         |
| -------- | -------------------------------------------- |
| Template | [component.tmp.tsx][component-template]      |
| Template | [component.tmp.css][style-template]          |
| Template | [hook.tmp.ts][hook-template]                 |
| Template | [provider.tmp.tsx][provider-template]        |
| Example  | [component.exm.tsx][component-example]       |
| Example  | [subcomponent.exm.tsx][subcomponent-example] |
| Example  | [component.exm.css][style-example]           |
| Example  | [controlled.exm.tsx][controlled-example]     |
| Example  | [hook.exm.ts][hook-example]                  |
| Example  | [context.exm.ts][context-example]            |
| Example  | [provider.exm.tsx][provider-example]         |
| Example  | [use-context.exm.ts][use-context-example]    |
| Example  | [module.exm.ts][module-example]              |
| Example  | [form.exm.tsx][form-example]                 |

Templates MUST be completed according to the actual responsibility of the created entity.

Illustrative names, values, dependencies, resources and paths MUST be adapted to the actual project architecture before use.

Focused examples illustrate individual contracts rather than complete application structures. Their resource filenames MUST be replaced with actual entity filenames when used in projects.

## File Organization

Independent authored React source files MUST have predictable organization.

| Order | Section          | Purpose                                     |
| ----: | ---------------- | ------------------------------------------- |
|     1 | File Header      | Description of file purpose and contents.   |
|     2 | Imports          | Inclusion of dependencies.                  |
|     3 | Local Contracts  | Local types, interfaces and Props.          |
|     4 | Implementation   | Implementation of program entities.         |
|     5 | Public Interface | Facade or assembly of the public interface. |
|     6 | Exports          | Export of public entities.                  |

- Sections MUST retain their established relative order.
- Non-applicable sections MUST be omitted.
- Independent entities MUST reside according to their responsibilities and the established project structure.
- Required initialization sequences MUST be preserved.
- Each file MUST have one cohesive responsibility.
- Files MUST NOT be separated solely to reduce line counts.

### File Header

Each independent authored JS, JSX, TS and TSX file MUST begin with an extended multi-line comment.

| Element     | Contents                            |
| ----------- | ----------------------------------- |
| Role        | Primary file responsibility.        |
| Name        | Name of the primary entity.         |
| Description | Concise description of its purpose. |
| PUBLIC      | Public entities and contracts.      |
| PRIVATE     | Significant internal entities.      |

- The role, name and description MUST always be present.
- `PUBLIC` and `PRIVATE` sections MUST be present when corresponding entities exist.
- Functions, components, hooks and methods MUST be listed with actual signatures and concise descriptions.
- Significant internal handlers MUST be listed when they represent independent parts of entity behavior.
- Entity visibility MUST correspond to actual accessibility.
- File headers MUST use the established project comment language.
- File headers MUST be updated when their described contents change.
- Mandatory runtime directives, license comments and shebang declarations MUST retain their prescribed positions.
- Local variables, simple callbacks and intermediate operations MUST NOT be listed.
- File headers MUST NOT contain change history or complete copies of entity documentation.

The file header MUST use the following visual frame.

```text
:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
```

### Import Groups

Imports MUST be grouped according to their semantic purposes.

| Order | Marker        | Purpose                                    |
| ----: | ------------- | ------------------------------------------ |
|     1 | STANDARD      | Standard runtime libraries.                |
|     2 | EXTERNAL      | Third-party dependencies, including React. |
|     3 | TYPES         | Type-only dependencies.                    |
|     4 | CONSTANTS     | Independent constants.                     |
|     5 | CONFIGURATION | Configuration.                             |
|     6 | MODULES       | Application modules.                       |
|     7 | UTILITIES     | Supporting functions and libraries.        |
|     8 | CONTEXTS      | Contexts.                                  |
|     9 | PROVIDERS     | Providers.                                 |
|    10 | COMPONENTS    | Visual components.                         |
|    11 | HOOKS         | Custom React hooks.                        |
|    12 | RESOURCES     | Declarative data and static resources.     |
|    13 | STYLES        | CSS files.                                 |

Marker format:

```typescript
// ########## EXTERNAL
```

- Each non-empty group MUST have its corresponding marker.
- Groups MUST retain their established relative order.
- Required initialization and side-effect execution order MUST take precedence over import sorting.
- Each import MUST belong to one group according to its primary purpose.
- React runtime imports MUST belong to the `EXTERNAL` group.
- In TypeScript, React type imports MUST use explicit type-only syntax and reside consistently alongside corresponding React imports or within the `TYPES` group.
- In TypeScript, other type-only dependencies MUST use `import type` or an equivalent explicit mechanism.
- Import paths MUST comply with module resolution requirements of the target environment.
- Path aliases MUST follow the established project configuration.
- Group spacing MUST comply with [Spacious Code][spacious-code].
- Empty groups and unjustified duplicate imports MUST NOT be created.
- Unused imports MUST NOT be retained without an established need.

### Semantic Separators

Independent import, local contract, implementation, public interface and export sections MUST be separated by the following single-line comment.

```typescript
/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */
```

- Separators MUST be used between existing independent sections.
- Separator spacing MUST comply with [Spacious Code][spacious-code].
- The file header MUST be separated from the next section by the established spacing without an additional separator.
- Separators MUST NOT be used between ordinary statements.
- Separators MUST NOT create empty sections.

### Public Interface

- Public components, modules, hooks and other entities MUST have defined contracts.
- Exports MUST reside in the final file section.
- Primary components and independent modules MUST use exports corresponding to their established public interfaces.
- Module facades MUST reside in a separate section before exports.
- Facades MUST be used when they provide cohesive interfaces for multiple related operations.
- Named exports MUST be used for multiple independent public contracts. A single named primary entity MUST use the established export convention.
- Default exports MUST be used when required by framework contracts. Anonymous default component exports MUST NOT replace named primary entities without necessity.
- In TypeScript, type-only exports MUST use `export type` or an equivalent explicit mechanism.
- Internal entities MUST NOT be exported without a functional requirement.
- Internal subcomponent exports MUST NOT automatically become part of the public interface of their containing directory.
- Facades MUST NOT be created solely to introduce an additional organizational layer.
- Independent modules MUST keep their internal operations, local types, configuration and constants with their corresponding owners.
- Public module consumers MUST use established exports instead of importing private implementation files.
- Modules implementing independent application logic MUST NOT depend on specific visual presentation without an established need.

## Formatting

### Source Format

| Parameter           | Requirement                                         |
| ------------------- | --------------------------------------------------- |
| Encoding            | UTF-8 without BOM.                                  |
| Line Endings        | LF.                                                 |
| Final Newline       | One terminating newline.                            |
| Indentation         | Three spaces per nesting level.                     |
| Tabs                | Tabs are not used for formatting.                   |
| Trailing Whitespace | No insignificant trailing whitespace.               |
| Quotes              | Double quotes.                                      |
| Semicolons          | Terminating semicolons for applicable statements.   |
| Trailing Commas     | No trailing commas except where required by syntax. |
| Opening Brace       | On the corresponding declaration line.              |
| Statements          | One independent statement per line.                 |

- Authored source files MUST comply with the established format.
- Independent arrow functions MUST use parentheses around parameters and explicit function bodies.
- Conditions and loops MUST use braces.
- Typed parameters and return values MUST use consistent formatting.
- Properties of multi-line objects and structural types MUST occupy separate lines.
- Long declarations and expressions MUST be wrapped according to their semantic structure.
- Formatting MUST NOT alter program semantics or significant JSX whitespace.
- Automatic formatters MUST preserve established formatting conventions.
- Third-party and generated resources MUST NOT be reformatted solely to satisfy authored source formatting requirements.

### Spacious Code

| Area                                                            | Number of Blank Lines |
| --------------------------------------------------------------- | --------------------: |
| After the file header                                           |                     2 |
| Between import groups                                           |                     2 |
| Before a semantic separator                                     |                     2 |
| After a semantic separator                                      |                     2 |
| Between independent functions and handlers                      |                     2 |
| At the beginning and end of a non-empty function body           |                     1 |
| At the beginning and end of a multi-line control structure body |                     1 |
| Inside a control structure body containing one simple statement |                     0 |
| At the beginning and end of a multi-line structural type body   |                     1 |
| Between documented fields                                       |                     1 |
| Between independent semantic actions                            |                     1 |
| Between independent declaration groups                          |                     1 |
| Between documentation and its corresponding declaration         |                     0 |
| Between related short statements                                |                     0 |
| Between homogeneous undocumented fields                         |                     0 |

- Spacing requirements MUST apply at every nesting level.
- Non-empty independent function bodies MUST preserve internal blank lines even when they contain only one statement.
- Documentation and its corresponding declaration MUST be treated as one semantic group.
- Related state declarations, refs and other entities MUST retain meaningful grouping.
- When multiple spacing requirements apply to the same boundary, the largest applicable interval MUST be used without accumulation, except where an explicit spacing exception applies.
- Empty blocks MUST NOT contain decorative blank lines.
- Blank lines MUST NOT be inserted mechanically between every statement.

### Spacious JSX

| Area                                                             | Number of Blank Lines |
| ---------------------------------------------------------------- | --------------------: |
| After `return (` for multi-line JSX                              |                     1 |
| Before the closing `);` of multi-line JSX                        |                     1 |
| At the beginning and end of a complex JSX container              |                     1 |
| Between independent semantic blocks                              |                     1 |
| At the beginning and end of a complex conditional JSX fragment   |                     1 |
| At the beginning and end of a multi-line collection JSX fragment |                     1 |
| Inside a simple text element                                     |                     0 |
| Between related homogeneous elements                             |                     0 |
| Inside an attribute list                                         |                     0 |

- JSX MUST have predictable and readable nesting.
- Complex containers MUST preserve spacing around their internal contents.
- Independent interface areas MUST remain visually separated.
- Simple text elements MUST retain compact organization.
- Components and elements without children MUST use self-closing syntax.
- Single-line self-closing tags MUST use the `<Component/>` format without an additional space before closing.
- Multi-line self-closing tags MUST place `/>` on a separate line with the corresponding tag indentation.
- Fragments MUST be used when an additional DOM container is unnecessary.
- Significant whitespace between text and inline elements MUST be preserved.
- JSX MUST NOT contain unjustified nested containers.
- Complex program logic MUST NOT reside directly within markup when it impairs readability.

### JSX Attributes

| Attribute Count | Format                  |
| --------------: | ----------------------- |
|     0 through 5 | Single line.            |
|       6 or more | One attribute per line. |

- Attribute counts MUST include ordinary Props and spread expressions.
- Multi-line attribute lists MUST use one attribute per line.
- Complex values MUST be wrapped according to their semantic structure regardless of attribute count when necessary for readability.
- Attributes MUST follow a consistent semantic order.

| Order | Group                              |
| ----: | ---------------------------------- |
|     1 | `key`, `ref`                       |
|     2 | `id`, `className`                  |
|     3 | Element type and purpose.          |
|     4 | Primary values and data.           |
|     5 | Configuration and visual variants. |
|     6 | Functional states.                 |
|     7 | Accessibility attributes.          |
|     8 | Custom `data-*` attributes.        |
|     9 | Event handlers.                    |
|    10 | Dynamic styles.                    |

- Custom component attributes MUST be grouped according to their actual purposes.
- Boolean Props with a value of `true` MUST use shorthand syntax when it preserves an unambiguous contract.
- Spread expression and explicit attribute order MUST preserve intended value override behavior.
- Attributes MUST NOT be duplicated.
- Attributes MUST NOT be sorted exclusively in alphabetical order.

## Components

### Component Categories

| Category            | Responsibility                                              |
| ------------------- | ----------------------------------------------------------- |
| UI Component        | An independent user interface element.                      |
| Composite Component | Composition of related visual elements.                     |
| Feature Component   | Interface of an independent application feature.            |
| View                | Primary implementation of a page or screen.                 |
| Layout              | Shared arrangement of visual areas.                         |
| Provider            | Provision of context or shared state.                       |
| Portal              | Organization of rendering within a different DOM container. |

- Components MUST have defined responsibilities.
- Categories MUST correspond to actual component purposes.
- Categories MUST NOT require mandatory creation of corresponding directories.
- Components MUST NOT receive additional architectural layers solely because they belong to a particular category.

### Component Structure

Each independent visual component MUST have its own directory, primary implementation file and separate CSS stylesheet unless the established architecture or framework contract requires another organization. These conventions apply to local entity organization rather than project-wide directory layout.

```text
InfoCard/
├── InfoCard.tsx
└── InfoCardStyle.css
```

- The primary component MUST use a name corresponding to its directory.
- The stylesheet MUST use the primary component name followed by the `Style` suffix.
- The primary component MUST import its own stylesheet unless the established rendering or distribution environment requires another import location.
- Each implementation file MUST contain one primary React component.
- Additional files MUST be created when independent internal responsibilities exist.
- Internal types and supporting operations MUST reside according to their actual purposes.
- Independent function components MUST use named arrow function declarations.
- TSX components MUST have explicit input and return type contracts.
- `JSX.Element` MUST be used as the primary return type for components returning JSX elements, using the JSX namespace provided by the supported React type configuration.
- Components with other permitted results MUST use types corresponding to their actual contracts, including `null`, `ReactNode` or supported asynchronous results.
- React types MUST correspond to the supported React version and JSX configuration.
- Multi-line JSX MUST use an explicit `return (...)` statement.
- `React.FC` MUST NOT be used without an established need.
- Class components MUST NOT be used for new implementations without corresponding React or environment requirements.
- Non-visual entities MUST NOT receive CSS files solely because they use React.
- Framework-required route adapters and composition-only wrappers MUST NOT receive additional directories or empty stylesheets solely to imitate independent visual components.

Internal component implementation organization:

| Order | Area                                     |
| ----: | ---------------------------------------- |
|     1 | Context and custom hooks.                |
|     2 | State.                                   |
|     3 | Refs.                                    |
|     4 | Derived values.                          |
|     5 | Event handlers and supporting functions. |
|     6 | Effects.                                 |
|     7 | Conditional returns.                     |
|     8 | JSX return.                              |

- Internal areas MUST have predictable placement.
- Their order MUST account for declaration dependencies and hook invocation rules.
- Required initialization sequences MUST take precedence over formal area placement.
- Non-applicable areas MUST be omitted.
- Internal areas MUST NOT receive mandatory decorative markers.

### Internal Subcomponents

```text
Faq/
├── Faq.tsx
├── FaqItem.tsx
└── FaqStyle.css
```

- Internal subcomponents MUST belong to a defined primary component.
- Independent internal subcomponents MUST reside in separate files within their corresponding directory.
- Internal subcomponents MUST use the shared stylesheet of the primary component.
- The shared stylesheet MUST be imported by the primary component or the established style entry point when required by the environment.
- Internal subcomponents MUST have explicit input contracts.
- Internal subcomponents MUST NOT be used directly by external consumers.
- Separate stylesheets MUST NOT be created for each internal subcomponent.
- A subcomponent MUST receive an independent directory when it acquires an independent reusable responsibility.

### Props

- Props MUST define actual component input contracts.
- Props types MUST use the component name followed by the `Props` suffix.
- Local Props types MUST reside before their corresponding component implementations.
- Significant Props fields MUST have individual documentation.
- Required and optional properties MUST correspond to actual contracts.
- Optional parameters MUST have defined behavior when values are absent.
- Default values MUST use appropriate parameter mechanisms.
- Callback Props MUST use the `on` prefix.
- Input data MUST be treated as readonly within the component.
- Props types MUST be exported only when they belong to a public contract.
- Prop spreading MUST have a defined contract and predictable behavior.
- Arbitrary input values MUST NOT be forwarded to native elements without accounting for supported attributes.
- Props MUST NOT be directly mutated.
- Props types MUST NOT be moved into separate files solely for formal separation.

Type placement:

| Purpose                                           | Location                                                |
| ------------------------------------------------- | ------------------------------------------------------- |
| Primary component Props                           | Corresponding component file.                           |
| Internal subcomponent Props                       | Corresponding subcomponent file.                        |
| Independent component types                       | `ComponentTypes.ts` within the corresponding directory. |
| Shared types of related internal components       | Local type file.                                        |
| Types shared across independent application areas | Established shared type location.                       |

### Composition

- Interfaces MUST use composition of related components.
- The `children` contract MUST be used when a component provides an area for arbitrary nested content.
- The type of `children` MUST correspond to permitted content.
- `ReactNode` MUST be used for arbitrary permitted React content.
- Narrower types MUST be used only when corresponding contract restrictions exist.
- Composition variants MUST have predictable responsibility boundaries.
- Complex components MUST be separated when internal areas have independent visual or behavioral responsibilities.
- Components MUST NOT be defined within other component bodies without an established need.
- Unjustified numbers of Props switches MUST NOT replace clearer composition.
- Additional wrappers MUST NOT be introduced without visual, semantic or functional necessity.

### Render Purity

- Ordinary render results MUST be determined by corresponding Props, State, Context and other supported React data sources.
- Rendering MUST preserve correctness during repeated execution.
- Props, State and Context MUST be treated as immutable snapshots of the corresponding render.
- Local calculations MUST remain free of unjustified external side effects.
- User actions MUST be processed through corresponding event handlers.
- Synchronization with external systems MUST use established React mechanisms.
- Special rendering operations MUST comply with official React contracts.
- Ordinary rendering MUST NOT write to external storage.
- Ordinary rendering MUST NOT create uncontrolled timers, subscriptions or network operations with side effects.
- Components MUST NOT directly modify React-managed DOM during rendering.
- Components MUST NOT modify external state during ordinary rendering.
- Side effects MUST NOT be concealed within derived values or memoization functions.

## Naming

| Entity              | Format                | Example             |
| ------------------- | --------------------- | ------------------- |
| Component           | PascalCase            | `InfoCard`          |
| Component Directory | PascalCase            | `InfoCard/`         |
| Component File      | PascalCase            | `InfoCard.tsx`      |
| Component Style     | PascalCase + Style    | `InfoCardStyle.css` |
| Subcomponent        | PascalCase            | `FaqItem`           |
| Props               | ComponentName + Props | `InfoCardProps`     |
| View                | PascalCase + View     | `HomeView`          |
| Layout              | PascalCase + Layout   | `MainLayout`        |
| Provider            | PascalCase + Provider | `ThemeProvider`     |
| Context             | PascalCase + Context  | `ThemeContext`      |
| Store               | PascalCase + Store    | `ThemeStore`        |
| Module              | PascalCase + Module   | `DocumentModule`    |
| Hook                | use + PascalCase      | `useDocuments`      |
| Event Handler       | handle + PascalCase   | `handleSelect`      |
| Callback Prop       | on + PascalCase       | `onSelect`          |
| State               | camelCase             | `isOpen`            |
| State Setter        | set + PascalCase      | `setIsOpen`         |
| Ref                 | camelCase             | `inputRef`          |
| Type                | PascalCase            | `DocumentStatus`    |
| Interface           | PascalCase            | `DocumentData`      |
| Constant            | UPPER_SNAKE_CASE      | `MAX_DOCUMENT_SIZE` |
| CSS Block           | lowercase-kebab-case  | `info-card`         |
| CSS Element         | block__element        | `info-card__title`  |
| CSS Modifier        | block--modifier       | `info-card--active` |

- Names MUST use English and reflect actual entity purposes.
- Architectural suffixes MUST correspond to entity responsibilities.
- Boolean names MUST express states or conditions unambiguously.
- Entity directory names MUST use consistent naming where applicable.
- Framework-specific filenames MUST comply with their framework requirements.
- Names defined by external contracts MUST retain their established formats.
- Ordinary components MUST NOT receive a mandatory `Component` suffix.
- Ordinary functions MUST NOT use the `use` prefix unless they are React hooks.

## State Management

State MUST reside with the simplest appropriate owner.

| Mechanism      | Purpose                                             |
| -------------- | --------------------------------------------------- |
| Derived Value  | A value calculated from existing data.              |
| Local State    | State belonging to one component.                   |
| Lifted State   | State shared by related components.                 |
| Context        | Shared data for a corresponding component subtree.  |
| External Store | An independent external state management mechanism. |
| Server State   | Remote data with its corresponding lifecycle.       |

- Each state MUST have one authoritative owner.
- Local state MUST remain within its corresponding responsibility boundaries.
- State shared by related components MUST reside with an appropriate common owner.
- Derived values MUST be calculated directly from existing data when independent state is unnecessary.
- State changes MUST use established React or corresponding store mechanisms.
- Updates depending on previous state MUST use functional updates or an equivalent correct mechanism.
- State objects and collections MUST be updated without directly mutating existing snapshots.
- Related state values MUST preserve consistency between permitted state combinations.
- State initialization MUST account for actual Props behavior and subsequent input changes.
- Loading, success and error states MUST have unambiguous contracts when applicable.
- State resets MUST use established identity or update mechanisms.
- Shared state MUST reside with its established owner and expose a defined access contract.
- Duplicate sources of the same state MUST NOT be created.
- Props MUST NOT be automatically copied into State without an independent purpose.
- Derived values MUST NOT be synchronized through Effects without necessity.
- Global state MUST NOT be used for data requiring only a local owner.

## Hooks

- Hooks MUST comply with the official rules of the supported React version.
- Ordinary hooks MUST be called at the top level of function components or custom hooks.
- Ordinary hook invocation order MUST remain consistent between renders.
- Special React APIs MUST comply with their own invocation rules.
- Custom hooks MUST have defined and cohesive responsibilities.
- Custom hook names MUST begin with `use`.
- Independent hooks MUST have explicit input and output contracts.
- TypeScript hooks MUST explicitly declare significant parameter and return types.
- Shared reusable hooks MUST reside in the established shared hook location.
- Local hooks MUST remain with their corresponding owning entities.
- Hooks MUST release owned resources according to their lifecycles.
- Independent custom hook invocations MUST have predictable state organization.
- Ordinary hooks MUST NOT be called within conditions, loops, nested functions or event handlers.
- Ordinary hooks MUST NOT appear after conditional early returns that violate invocation order.
- Hooks MUST NOT be created solely to wrap simple native operations without additional responsibilities.

## Effects and Lifecycle

Effects MUST be used for synchronization with external systems or other established React scenarios.

| Mechanism         | Purpose                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------- |
| `useEffect`       | Synchronization with external systems.                                                   |
| `useLayoutEffect` | Synchronization requiring execution before the corresponding visual result is displayed. |
| Cleanup           | Resource release and termination of previous synchronization.                            |

- Each effect MUST have a defined purpose.
- Effects MUST include all necessary reactive dependencies.
- Dependencies MUST correspond to the actual values used by the effect.
- Effects MUST remain correct during repeated initialization and cleanup.
- Effects MUST account for established Strict Mode checks.
- Subscriptions, timers, observers and other managed resources MUST be released when their corresponding lifecycles end.
- Asynchronous effects MUST account for cancellation, stale results and error handling.
- Effect callbacks MUST return values permitted by the React contract.
- Cleanup functions MUST terminate synchronization owned by their effects when necessary.
- `useLayoutEffect` MUST be used only when its specific behavior is required.
- Effects MUST NOT be used for ordinary derived value calculations.
- Effects MUST NOT replace user event handlers without an established need.
- `useEffect` callbacks MUST NOT be declared directly as `async`.
- Empty dependency arrays MUST NOT conceal actual reactive dependencies.
- Dependency checks MUST NOT be disabled solely to eliminate diagnostics.
- Independent synchronization processes MUST NOT be combined within one effect without a shared responsibility.

## Refs

- Refs MUST be used for values whose changes do not require independent visual state updates or for established imperative interactions.
- DOM refs MUST have corresponding types and account for element absence.
- Access to imperative interfaces MUST correspond to actual element lifecycles.
- Reading and modifying `ref.current` MUST comply with supported React scenarios.
- Callback refs MUST account for attachment, cleanup and repeated attachment.
- Ref forwarding and ref Props MUST correspond to the supported React version.
- `useImperativeHandle` MUST be used only when a defined public imperative contract exists.
- Refs MUST NOT replace State for values whose changes must update the interface.
- Refs MUST NOT bypass the React reactive model without an established need.

## Context and Providers

- Each context MUST have a defined area of responsibility.
- Contexts MUST provide cohesive data and operation contracts.
- Providers MUST have defined scopes.
- Context values MUST correspond to the actual state of their owners.
- Context access mechanisms MUST have defined behavior when a required Provider is absent.
- Independent contexts, providers and access hooks MUST reside in corresponding files when they have separate responsibilities.
- Simple local contexts MUST remain within their corresponding architectural areas.
- Shared state providers MUST have defined state ownership and access contracts.
- Root provider composition MUST follow the established application entry point and provider scope.
- Contexts MUST be separated by semantic responsibility when required for organization or performance.
- Provider values MUST account for actual identity stability requirements.
- Contexts MUST NOT combine independent states solely to create one global object.
- Separate contexts MUST NOT be created for every individual value without a functional need.
- Context MUST NOT replace sufficient direct Props passing without an established reason.

## Event Handling

- Named event handlers MUST use the `handle` prefix.
- Callback Props MUST use the `on` prefix.
- Handlers MUST have defined responsibilities.
- TypeScript handlers MUST use corresponding event types.
- User-triggered actions MUST execute through corresponding event handlers.
- Handlers MUST verify necessary preconditions.
- `preventDefault()` and `stopPropagation()` MUST be used only when necessary.
- Simple inline handlers MUST retain compact forms when they remain understandable.
- Complex operations MUST be extracted from JSX into named handlers or corresponding program entities.
- Asynchronous handlers MUST have defined error handling.
- Passed handlers MUST preserve intended native element semantics.
- Event handlers MUST NOT be invoked during rendering instead of passing the corresponding functions.
- Unjustified additional handler wrappers MUST NOT be introduced.

## Forms

- Forms MUST use corresponding native element semantics.
- Controlled inputs MUST have defined value sources and update mechanisms.
- Uncontrolled inputs MUST use established native state mechanisms.
- The selected control mode MUST remain consistent throughout the corresponding element lifecycle.
- Controlled field values MUST correspond to permitted element value types.
- Initial values MUST have defined contracts.
- Validation MUST correspond to actual data requirements.
- Form submission MUST have a defined handling mechanism.
- Repeated submissions MUST be controlled when they can cause unintended operations.
- Pending and error presentation MUST correspond to actual operation states.
- Form resets MUST preserve consistency between values and state.
- Form fields MUST have accessible names and necessary descriptions.
- Errors MUST be associated with corresponding fields or forms.
- Native form capabilities MUST be preserved unless modification is required.
- Third-party form libraries MUST NOT be introduced without an established need.
- Client-side validation MUST NOT serve as the sole verification mechanism for protected server operations.

## Conditional Rendering

- Conditional rendering MUST correspond to actual interface states.
- Simple conditions MUST use understandable conditional expressions.
- Selection between two simple alternatives MUST use an appropriate compact construct.
- Complex independent states MUST use early returns or separate visual entities when doing so improves readability.
- Early returns MUST preserve hook invocation rules.
- Multi-line conditional fragments MUST comply with [Spacious JSX][spacious-jsx].
- Conditions using `&&` MUST account for the actual expression result.
- Numeric and other falsy values MUST NOT be rendered unintentionally in place of absent JSX.
- Component hiding and removal MUST account for required state preservation, DOM behavior and accessibility.
- Components MUST NOT be mounted or unmounted solely for visual hiding when doing so violates their established lifecycles.
- Unjustified nested ternary expressions MUST NOT be introduced.

## Lists and Keys

- Dynamic collection elements MUST have stable keys.
- Keys MUST be unique among corresponding sibling elements.
- Keys MUST use stable data identifiers or another established identity mechanism.
- Keys MUST reside on the outermost returned element of each corresponding iteration.
- Component identity MUST be preserved when collection order or contents change.
- Collection indices MUST NOT be used as keys for mutable, sortable or filterable lists without an established reason.
- Random keys MUST NOT be generated during rendering.
- `useId()` MUST NOT be used to generate list keys.
- Keys MUST NOT be changed solely to force re-rendering.
- Required data identifiers MUST be passed separately from the special React `key` attribute.

## Styling

- Independent visual components MUST use `ComponentStyle.css` according to [Component Structure][component-structure].
- Internal subcomponents MUST use shared stylesheets according to [Internal Subcomponents][subcomponents].
- Independent Views and their internal sections MUST follow the same local stylesheet ownership rules as primary components and their internal subcomponents.
- Stylesheets MUST be imported according to [Component Structure][component-structure] and [Internal Subcomponents][subcomponents].
- Global styles MUST be included through the established style entry point when global styles are used.
- Permanent styling MUST reside in CSS files.
- Shared visual parameters MUST use established CSS custom properties.
- Local styles MUST preserve their responsibility boundaries.
- CSS class names MUST use BEM naming.
- Block, element and modifier names MUST use lowercase English words separated by hyphens.
- Base classes MUST be preserved when corresponding modifier classes are applied.
- Dynamic classes MUST correspond to actual states and visual variants.
- Inline styles MUST be limited to values genuinely depending on runtime behavior or other established technical requirements.
- Semantic and functional states MUST use corresponding native attributes.
- CSS-in-JS, CSS Modules and utility frameworks MUST NOT be introduced without an established architectural decision.
- Supporting class composition libraries MUST NOT be introduced without actual necessity.
- Component styles MUST NOT depend on unjustified external selectors.
- Unjustified dynamic styles MUST NOT replace permanent CSS rules.

Authored component and View stylesheets MUST begin with the following header format.

```css
/* =================================
   TITLE
==================================== */
```

The title MUST identify the corresponding visual entity in uppercase letters.

Stylesheets MUST end with one `MEDIA` section using the following structure.

```css
/* =================================
   MEDIA
==================================== */

@media (max-width: 1024px) {

}

@media (max-width: 768px) {

}

@media (max-width: 500px) {

}

@media (max-width: 425px) {

}

@media (max-width: 375px) {

}

@media (max-width: 320px) {

}

/* ============ END :) ============ */
```

- All six baseline media queries MUST exist regardless of whether corresponding overrides are necessary.
- Additional width-based media queries MUST correspond to actual requirements.
- `max-width` media queries MUST appear in descending width order.
- Non-empty CSS blocks MUST preserve one blank line at their beginning and end.
- CSS properties MUST be grouped according to their semantic purposes.
- Independent property groups MUST be separated by one blank line.
- CSS rules and comments MUST NOT appear after the final marker.

## Asynchronous Operations

- Asynchronous operations MUST have defined responsibility boundaries.
- Data retrieval, transformation and validation MUST remain separate from visual presentation when their logic is independent.
- Asynchronous operations MUST have defined initiation, completion and error handling conditions.
- Loading, success, empty, error and refreshing states MUST correspond to actual interface scenarios.
- Repeated requests MUST account for data validity and ongoing operations.
- Stale asynchronous results MUST NOT overwrite current state.
- Cancellation MUST be provided when required by operation contracts.
- Cancellation signals MUST be propagated to dependent operations supporting cancellation.
- Asynchronous operations MUST account for termination of corresponding entity lifecycles.
- Shared remote data MUST have defined owners and update mechanisms.
- Network operations MUST account for transport errors and applicable response statuses.
- External data MUST be validated according to actual contracts.
- Promise rejections MUST NOT remain without responsible error handling mechanisms.
- Third-party data retrieval and caching libraries MUST NOT be introduced without an established need.
- Asynchronous operations MUST NOT introduce unjustified duplicate sources of state.

## Error Handling

- Errors MUST be handled at the appropriate level of responsibility.
- Expected errors MUST be distinguished from unexpected failures when this affects their handling.
- User operation errors MUST have established visual representations.
- Diagnostic information MUST retain necessary context.
- Rendering errors MUST be handled through corresponding error boundaries when failure isolation is required.
- Error boundaries MUST comply with actual capabilities of the supported React version.
- Error boundaries MUST have defined fallback presentations and established recovery behavior.
- Errors from asynchronous operations and event handlers MUST use corresponding handling mechanisms.
- Error recovery MUST preserve state and resource consistency.
- Errors MUST NOT be concealed through false successful states.
- Error boundaries MUST NOT be treated as universal mechanisms for catching all application errors.
- Sensitive diagnostic information MUST NOT be disclosed to users without corresponding necessity and authorization.

## Rendering Environments

| Environment       | Purpose                                                                             |
| ----------------- | ----------------------------------------------------------------------------------- |
| CSR               | Client-side rendering.                                                              |
| SSR               | Server-side HTML generation.                                                        |
| SSG               | Static page generation.                                                             |
| Hydration         | Attachment of client-side React to previously generated markup.                     |
| Server Components | Execution of corresponding components on the server within supported architectures. |

- Implementation MUST account for the actual rendering environment.
- Server and client entities MUST preserve defined responsibility boundaries.
- Browser APIs MUST be used only within environments and phases where they are available.
- Initial client rendering MUST correspond to required server markup during hydration.
- Values depending on browser environments, time, randomness or other unstable sources MUST account for rendering consistency requirements.
- Client and server boundaries MUST comply with corresponding framework contracts.
- `"use client"` and `"use server"` directives MUST follow their actual semantics in environments supporting React Server Components and Server Functions.
- `"use client"` MUST NOT be treated as a guarantee of browser-only execution.
- `"use server"` MUST NOT be used as a marker for ordinary Server Components.
- Data passed between environments MUST comply with supported serialization contracts.
- Server-only dependencies MUST NOT enter client-executable dependency graphs.
- Server request state MUST maintain appropriate isolation.
- Framework-specific routing, metadata, data loading and deployment organization MUST follow the selected architecture and framework contracts.
- `Suspense` MUST be used with mechanisms supporting its behavior.
- Hydration mismatches MUST NOT be concealed through unjustified warning suppression.
- A specific rendering technology, React framework or build tool MUST NOT be imposed without corresponding project requirements.

## Accessibility

User-facing interfaces MUST use WCAG 2.2 Level AA as the baseline accessibility target.

| Area                | Requirement                                                           |
| ------------------- | --------------------------------------------------------------------- |
| Semantics           | Elements MUST correspond to their semantic purposes.                  |
| Keyboard            | Required actions MUST remain accessible through keyboard interaction. |
| Focus               | Visual focus MUST remain distinguishable and predictable.             |
| Accessible Name     | Interactive elements MUST have accessible names.                      |
| ARIA                | Attributes MUST correspond to actual functional states.               |
| Dynamic Content     | Significant changes MUST have accessible representations.             |
| Forms               | Fields and errors MUST have appropriate accessible relationships.     |
| Portals             | Portaled interfaces MUST preserve necessary accessibility.            |
| Dialogs             | Modal interfaces MUST provide appropriate focus management.           |
| Identifiers         | Related elements MUST have consistent unique identifiers.             |
| Reduced Motion      | Non-essential motion MUST account for user preferences.               |
| Visual Presentation | Styling MUST preserve necessary readability and contrast.             |

- Native semantic elements MUST take precedence over unjustified simulations of their behavior.
- Components MUST preserve accessibility during state changes and repeated rendering.
- Dynamic updates MUST preserve user focus unless a focus change is required.
- `useId()` MUST be used when related element identifiers require stable instance-specific uniqueness and no suitable existing identifiers are available.
- Composite interactive components MUST implement corresponding keyboard behavior.
- Modal interfaces MUST provide established initial focus placement, focus containment and focus restoration.
- Hidden areas MUST have appropriate visibility, focus and accessibility behavior.
- ARIA MUST supplement semantics rather than replace sufficient native implementations.
- Interactive capabilities MUST NOT depend exclusively on pointer hovering.
- Compliance with individual React accessibility requirements MUST NOT be presented as complete WCAG compliance without verification of the remaining interface requirements.

## Security

- External values MUST be validated according to actual contracts before use.
- Dynamic links, URLs and other attribute values MUST be handled according to their usage contexts.
- `dangerouslySetInnerHTML` MUST be used only when an established need exists and its content is trusted for the insertion context or appropriately sanitized.
- Third-party resources MUST use established trusted sources.
- Server and client dependencies MUST preserve necessary security boundaries.
- Data transferred to client applications MUST correspond to established purposes and permissions.
- Client-side storage MUST account for the sensitivity of stored data.
- Secrets and private configuration MUST NOT reside in client resources.
- Unverified data MUST NOT be interpreted as trusted executable code or HTML.
- Hidden components, client-side checks and visual restrictions MUST NOT serve as server authorization mechanisms.
- TypeScript contracts MUST NOT replace necessary runtime data validation.
- Server operations MUST NOT trust data solely because it originates from React components or established framework mechanisms.

## Performance

- Optimization MUST correspond to actual usage scenarios and established performance requirements.
- State MUST reside in locations that avoid unjustified expansion of update scope.
- Calculations MUST account for actual data volumes and execution frequency.
- `useMemo` MUST be used when memoized calculations or stable value identity are justified and the mechanism is appropriate.
- `useCallback` MUST be used when stable function identity is justified and the mechanism is appropriate.
- `memo` MUST be used when component memoization provides a justified optimization.
- Memoization mechanisms MUST preserve correct dependencies.
- Implementation correctness MUST NOT depend on preservation of memoized results.
- `lazy` and resource splitting MUST correspond to actual application loading requirements.
- `useTransition` and `useDeferredValue` MUST correspond to their purposes and actual responsiveness requirements.
- Large collections MUST use appropriate presentation mechanisms when ordinary rendering creates established performance problems.
- Managed resources MUST be released according to their lifecycles.
- React Compiler capabilities MUST be considered when configured.
- Automatically performed optimizations MUST NOT be duplicated manually without justification.
- Memoization MUST NOT be added automatically to every component, handler and derived value.
- Optimization MUST NOT compromise correctness, accessibility or maintainability.
- Unjustified caches, virtualization and additional rendering control mechanisms MUST NOT be introduced in advance.

## Documentation

- Documentation MUST use the established project comment language.
- Primary components, named hooks, public operations and significant handlers MUST have documentation comments.
- Independent types and interfaces MUST have concise descriptions of their purposes.
- Significant Props fields and other structural contract fields MUST have individual descriptions.
- Documentation MUST appear immediately above its corresponding declaration.
- Documentation MUST describe actual behavior and the semantic meaning of program contracts.

| Element       | Contents                                                |
| ------------- | ------------------------------------------------------- |
| Description   | The purpose of the entity.                              |
| Parameters    | The purpose of input parameters.                        |
| Return Value  | The meaning of the returned result.                     |
| Errors        | Established exceptions and their occurrence conditions. |
| Preconditions | Required preliminary conditions.                        |
| Side Effects  | Significant side effects.                               |
| Limitations   | Usage restrictions.                                     |
| Lifecycle     | Significant lifecycle behavior.                         |

- The entity purpose MUST always be documented.
- Each input parameter MUST be documented through a separate `@param` tag.
- Destructured Props MUST be documented according to their actual input contracts and supported tool syntax.
- Returned results MUST be documented using `@returns` when they form part of the contract.
- Significant exceptions MUST be documented using `@throws`.
- Remaining documentation elements MUST be provided according to their applicability.
- JavaScript and JSX contracts MUST include necessary JSDoc types.
- TypeScript and TSX documentation MUST NOT duplicate parameter and return types already defined by their signatures.
- Documentation MUST be updated when corresponding behavior changes.
- Obvious local operations and simple callbacks MUST NOT receive documentation solely to satisfy formal structure requirements.
- Empty and non-applicable documentation elements MUST NOT be created.

## Testing

- New and modified entities MUST receive necessary verification resources according to their contracts and approved task requirements.
- Tests MUST verify observable behavior, input contracts, state transitions and error scenarios where applicable.
- Component tests MUST account for accessibility, user interactions and rendering behavior according to their responsibilities.
- Hooks, effects and providers MUST receive necessary lifecycle, cleanup and repeated initialization checks.
- Asynchronous tests MUST account for stale results, cancellation and error handling when applicable.
- Server and client rendering MUST receive necessary boundary and hydration checks when supported by the project.
- Tests MUST use established project test locations and supported verification mechanisms.
- Tests MUST NOT depend on private implementation details without an established need.
- Tests, builds, linters and analysis tools MUST NOT be executed without explicit authorization.
- Unexecuted checks MUST NOT be reported as successful.

## Implementation Stability

- Changes MUST remain within the approved task scope.
- Unaffected visual presentation and functional behavior MUST be preserved.
- Props and public interface changes MUST account for existing consumers.
- State changes MUST account for state owners, transitions and reset conditions.
- Hook changes MUST preserve necessary invocation rules.
- Effect changes MUST account for dependencies, cleanup and repeated initialization.
- Component identity changes MUST account for preservation of corresponding state.
- Context and provider changes MUST account for corresponding consumers.
- CSS class changes MUST account for associated markup and styling.
- Architectural changes MUST account for existing dependencies and import paths.
- Content changes MUST preserve compliance with established data contracts.
- File headers, documentation and related verification resources MUST be updated when their described implementation changes.
- Refactoring MUST have an established purpose and corresponding authorization.
- Refactoring MUST preserve existing behavior unless its modification is separately approved.
- Non-obvious constraints and exceptions MUST have concise explanations.
- Unused commented-out code MUST NOT be retained without an established need.
- Unaffected entities MUST NOT be reformatted, relocated or reorganized without corresponding justification and authorization.

## Procedures

### Create a Component

Prerequisite: the component purpose, requirements, implementation scope, target environment and implementation authorization are defined.

1. Examine existing components, shared entities, visual parameters and contracts.
2. Determine component responsibility and location according to the established project structure and [Component Structure][component-structure].
3. Define necessary Props, state, dependencies and internal subcomponents.
4. Create the implementation and, when required by [Component Structure][component-structure], its corresponding stylesheet.
5. Establish necessary handlers, effects, asynchronous operations and resource release mechanisms.
6. Organize source files according to [File Organization][file-organization], [Formatting][formatting] and [Documentation][documentation].
7. Prepare necessary behavior, contract and accessibility checks.
8. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: an independent component with a defined input contract, predictable behavior and stylesheet ownership compliant with [Component Structure][component-structure].

### Modify a Component

Prerequisite: the existing component, modification requirements, task scope and modification authorization are defined.

1. Examine the component, related Props, state, styles and usage locations.
2. Determine necessary changes according to [Implementation Stability][stability].
3. Apply changes according to applicable requirements of this standard.
4. Update affected subcomponents, styles, contracts and documentation.
5. Update necessary verification resources.
6. Assess preservation of unaffected behavior, presentation, accessibility and lifecycle integrity.
7. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: an updated component preserving the integrity of unaffected contracts and behavior.

### Create a Module

Prerequisite: the module purpose, requirements, input and output contracts, task scope and implementation authorization are defined.

1. Examine existing modules and shared program entities.
2. Determine module responsibility and location according to the established project structure.
3. Define necessary dependencies, data types and public interfaces.
4. Create the implementation and necessary internal program entities.
5. Organize the public interface according to [Public Interface][public-interface].
6. Organize source files according to [File Organization][file-organization], [Formatting][formatting] and [Documentation][documentation].
7. Prepare necessary program contract and behavior checks.
8. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: an independent application module with a defined public interface and isolated internal implementation.

## Validation Criteria

| Criterion               | Condition                                                                      |
| ----------------------- | ------------------------------------------------------------------------------ |
| Principles              | All applicable [Principles][principles] are satisfied.                         |
| Compatibility           | Implementation complies with [Compatibility][compatibility].                   |
| File Organization       | Files comply with [File Organization][file-organization].                      |
| Formatting              | Source files comply with [Formatting][formatting].                             |
| Components              | Components comply with [Components][components].                               |
| Props                   | Input contracts comply with [Props][props].                                    |
| Naming                  | Names comply with [Naming][naming].                                            |
| Render Purity           | Rendering complies with [Render Purity][render-purity].                        |
| State                   | State complies with [State Management][state].                                 |
| Hooks                   | Hook invocations and implementations comply with [Hooks][hooks].               |
| Effects                 | Requirements in [Effects and Lifecycle][effects] are satisfied.                |
| Refs                    | References comply with [Refs][refs].                                           |
| Context                 | Requirements in [Context and Providers][context] are satisfied.                |
| Events                  | Handlers comply with [Event Handling][events].                                 |
| Forms                   | Forms comply with [Forms][forms].                                              |
| Conditional Rendering   | Requirements in [Conditional Rendering][conditional-rendering] are satisfied.  |
| Lists and Keys          | Collections comply with [Lists and Keys][lists-and-keys].                      |
| Styling                 | Styles comply with [Styling][styling].                                         |
| Asynchronous Operations | Requirements in [Asynchronous Operations][async] are satisfied.                |
| Error Handling          | Error handling complies with [Error Handling][error-handling].                 |
| Rendering Environments  | Implementation complies with [Rendering Environments][rendering-environments]. |
| Accessibility           | Applicable requirements in [Accessibility][accessibility] are satisfied.       |
| Security                | Requirements in [Security][security] are satisfied.                            |
| Performance             | Requirements in [Performance][performance] are satisfied.                      |
| Documentation           | Documentation complies with [Documentation][documentation].                    |
| Testing                 | Verification resources comply with [Testing][testing].                         |
| Stability               | Changes comply with [Implementation Stability][stability].                     |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Verification execution MUST comply with established permissions.
- Unexecuted checks MUST NOT be reported as successful.
- Successful compilation and builds MUST NOT be presented as proof of complete functional correctness or interface accessibility.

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
[formatting]: #formatting
[source-format]: #source-format
[spacious-code]: #spacious-code
[spacious-jsx]: #spacious-jsx
[jsx-attributes]: #jsx-attributes
[components]: #components
[component-categories]: #component-categories
[component-structure]: #component-structure
[subcomponents]: #internal-subcomponents
[props]: #props
[composition]: #composition
[render-purity]: #render-purity
[naming]: #naming
[state]: #state-management
[hooks]: #hooks
[effects]: #effects-and-lifecycle
[refs]: #refs
[context]: #context-and-providers
[events]: #event-handling
[forms]: #forms
[conditional-rendering]: #conditional-rendering
[lists-and-keys]: #lists-and-keys
[styling]: #styling
[async]: #asynchronous-operations
[error-handling]: #error-handling
[rendering-environments]: #rendering-environments
[accessibility]: #accessibility
[security]: #security
[performance]: #performance
[documentation]: #documentation
[testing]: #testing
[stability]: #implementation-stability
[procedures]: #procedures
[create-component]: #create-a-component
[modify-component]: #modify-a-component
[create-module]: #create-a-module
[validation]: #validation-criteria
[component-template]: ./templates/component.tmp.tsx
[style-template]: ./templates/component.tmp.css
[hook-template]: ./templates/hook.tmp.ts
[provider-template]: ./templates/provider.tmp.tsx
[component-example]: ./examples/component.exm.tsx
[subcomponent-example]: ./examples/subcomponent.exm.tsx
[style-example]: ./examples/component.exm.css
[controlled-example]: ./examples/controlled.exm.tsx
[hook-example]: ./examples/hook.exm.ts
[context-example]: ./examples/context.exm.ts
[provider-example]: ./examples/provider.exm.tsx
[use-context-example]: ./examples/use-context.exm.ts
[module-example]: ./examples/module.exm.ts
[form-example]: ./examples/form.exm.tsx
[react-reference]: https://react.dev/reference/react
[react-rules]: https://react.dev/reference/rules
[wcag]: https://www.w3.org/TR/WCAG22/
[bem-reference]: https://getbem.com/naming/
