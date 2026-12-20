---
version: "1.0.0"
language: en
---

# React UI Library Architecture

## Table of Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility and References][compatibility-and-references]
- [Project Structure][project-structure]
- [Component Organization][component-organization]
   - [Functional Categories][functional-categories]
   - [Component Files][component-files]
   - [Dependency Direction][dependency-direction]
- [Component API][component-api]
   - [Props][props]
   - [State Ownership][state-ownership]
   - [References and Composition][references-and-composition]
- [Public API and Exports][public-api-and-exports]
- [Modules and Shared Source][modules-and-shared-source]
- [Assets and CSS Organization][assets-and-css-organization]
   - [Shared Styles][shared-styles]
   - [Scoped Styles][scoped-styles]
   - [Visual Assets][visual-assets]
- [Themes and CSS Variables][themes-and-css-variables]
- [Style Delivery and Consumer Customization][style-delivery-and-consumer-customization]
- [Accessibility][accessibility]
   - [Semantics][semantics]
   - [Keyboard and Focus][keyboard-and-focus]
   - [Visual Accessibility][visual-accessibility]
- [Rendering and Runtime Interoperability][rendering-and-runtime-interoperability]
   - [React Lifecycle][react-lifecycle]
   - [SSR and Hydration][ssr-and-hydration]
   - [React Server Components][react-server-components]
- [Overlays and Complex Interactions][overlays-and-complex-interactions]
- [React Dependencies and Security][react-dependencies-and-security]
   - [Host Dependencies][host-dependencies]
   - [Security and Privacy][security-and-privacy]
- [Build and Distribution][build-and-distribution]
   - [Build Outputs][build-outputs]
   - [Package Manifest and Public Types][package-manifest-and-public-types]
- [Tree Shaking][tree-shaking]
- [Testing][testing]
   - [Test Organization][test-organization]
   - [Component Verification][component-verification]
   - [Visual Verification][visual-verification]
   - [Package Verification][package-verification]
- [Optional Development Tools][optional-development-tools]
- [Developer Commands and Scripts][developer-commands-and-scripts]
- [Versioning and Consumer Documentation][versioning-and-consumer-documentation]
- [Example and Template Resources][example-and-template-resources]
- [Procedures][procedures]
   - [Introduce a UI Library][introduce-a-ui-library]
   - [Add a Public Component][add-a-public-component]
   - [Prepare a UI Package][prepare-a-ui-package]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                   | Definition                                                                                                      |
| ---------------------- | --------------------------------------------------------------------------------------------------------------- |
| UI Library             | Reusable React interface functionality distributed for consumption by applications or other libraries.          |
| Component              | A React unit responsible for a reusable interface, behavior or composition contract.                            |
| Subcomponent           | An implementation component owned by another component.                                                         |
| Public API             | The documented components, props, hooks, types, style entry points and supported behavior exposed to consumers. |
| Props                  | Inputs through which a consumer configures a component.                                                         |
| Controlled Component   | A component whose relevant state is determined by its consumer.                                                 |
| Uncontrolled Component | A component managing its relevant state internally according to an initial-value contract.                      |
| Hook                   | Reusable React behavior following the Rules of Hooks.                                                           |
| Module                 | An independently identifiable functional capability not intrinsically tied to one visual component.             |
| Asset                  | A static style, icon, image, font or other visual resource used by the library.                                 |
| Design Token           | A named design value expressed through the library's CSS variable contract when shared styling is required.     |
| Theme                  | A collection of values assigned to CSS custom properties within an intentional scope.                           |
| Headless Component     | A component providing behavior or composition without its own visual styling.                                   |
| Peer Dependency        | A dependency supplied compatibly by the consumer's host environment.                                            |
| Tree Shaking           | Elimination of unused code by a compatible build tool.                                                          |
| SSR                    | Rendering React output on a server for subsequent delivery to a consumer.                                       |
| Hydration              | React attachment to compatible server-generated markup.                                                         |
| RSC                    | React Server Components, when supported by the consumer framework and the library contract.                     |
| Story                  | A reproducible component use or visual state for development and verification.                                  |
| Package Artifact       | An npm-installable archive containing the actual distributed files.                                             |

## Principles

- React UI libraries MUST use Component-Based Architecture with identifiable component ownership and an explicit public API.
- The npm library architecture MUST govern reusable package, build, distribution, type and versioning requirements.
- The React standard MUST govern React component syntax, hooks, naming, formatting and source conventions.
- JavaScript and TypeScript MUST remain supported implementation choices; public interfaces MUST provide accurate TypeScript-compatible declarations.
- Reusable components MUST remain independent of a particular website, route, application or product state.
- Components, functional modules, shared implementation and assets MUST have distinct responsibilities.
- Component styles MUST be isolated from unrelated consumer interface elements.
- Themes MUST be implemented through scoped CSS custom properties when configurable themes are required.
- Accessibility, predictable state, interoperability and public compatibility MUST be considered from the beginning.
- A library MUST NOT be coupled unnecessarily to a specific React application framework or build tool.
- Dependencies, additional layers and abstractions MUST address actual requirements.

## Compatibility and References

| Reference                                             | Responsibility                                                       |
| ----------------------------------------------------- | -------------------------------------------------------------------- |
| [React reference][react-reference]                    | Supported React APIs and component behavior.                         |
| [Rules of React][react-rules]                         | Render purity, hook usage and React constraints.                     |
| [Sharing state][react-state]                          | State ownership and controlled/uncontrolled component behavior.      |
| [React useId][react-id]                               | Stable accessibility identifier generation.                          |
| [React hydrateRoot][react-hydration]                  | Client attachment and hydration compatibility.                       |
| [React use client directive][react-client]            | Client boundaries when supporting React Server Components.           |
| [WAI-ARIA Authoring Practices Guide][aria-apg]        | Accessible widget patterns and keyboard interactions.                |
| [CSS custom properties][css-vars]                     | CSS variable definitions and cascade behavior.                       |
| [npm package manifest][npm-package]                   | Package metadata, exports, peers and distribution.                   |
| [Webpack tree shaking guidance][webpack-tree-shaking] | Side-effect metadata and style preservation for compatible bundlers. |

- JavaScript, TypeScript, React, CSS, HTML, security, testing and documentation standards MUST govern their respective responsibilities.
- Official React, browser, compiler and selected bundler behavior MUST take precedence over incompatible local conventions.
- Supported React versions, runtime environments, public entry points and relevant rendering capabilities MUST be established.
- The declared consumer contract MUST distinguish ordinary client rendering, SSR compatibility and RSC compatibility.
- React DOM requirements MUST be declared when the library's actual functionality requires them.
- Next.js, Vite, Create React App and other application tools MUST NOT be required merely because the package contains React components.
- Headless, styled and mixed interface libraries MUST remain possible according to actual project needs.
- A browser-specific library MUST NOT advertise universal server execution merely because JavaScript modules can be imported.
- New unconstrained packages MUST prefer ESM; additional module formats MUST be justified by supported consumer requirements.
- Official tooling-required file structures MUST be respected without imposing the corresponding tool on all projects.

## Project Structure

The following model establishes canonical responsibilities. Optional directories and generated outputs exist only when actual content requires them.

```text
project/
├── src/
│   ├── components/
│   ├── modules/
│   ├── assets/
│   │   ├── styles/
│   │   ├── icons/
│   │   ├── images/
│   │   └── fonts/
│   ├── shared/
│   │   ├── hooks/
│   │   ├── types/
│   │   ├── constants/
│   │   ├── configs/
│   │   ├── utils/
│   │   ├── libs/
│   │   └── errors/
│   └── index.ts
├── resources/
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── visual/
│   └── package/
├── commands/
│   └── COMMANDS.md
├── scripts/
│   └── SCRIPTS.md
├── build/
│   ├── dist/
│   └── packages/
├── package.json
├── package-lock.json
├── tsconfig.json
├── README.md
├── LICENSE
└── .gitignore
```

| Location                     | Responsibility                                                             |
| ---------------------------- | -------------------------------------------------------------------------- |
| `src/`                         | Authored implementation and public interfaces.                             |
| `src/components/`              | Reusable React components and their owned private helpers and styles.      |
| `src/modules/`                 | Independently owned functional capabilities.                               |
| `src/assets/`                  | Source visual resources shared or consumed within the library.             |
| `src/assets/styles/`           | Shared CSS, design variables, themes and other library-wide styles.        |
| `src/shared/`                  | Reusable hooks, types, constants, configuration and common implementation. |
| `src/index.ts` or `src/index.js` | Primary public API entry point.                                            |
| `resources/`                   | Non-visual library-owned static resources when needed.                     |
| `tests/`                       | Verification organized by test responsibility.                             |
| `commands/`                    | Public developer operations and their documentation.                       |
| `scripts/`                     | Supporting scripts and implementation tools.                               |
| `build/dist/`                  | Generated runtime JavaScript, declarations and distributed visual assets.  |
| `build/packages/`              | Locally generated npm package archives.                                    |

- Authored components MUST reside under `src/components/` and have identifiable ownership.
- Shared visual assets MUST reside under `src/assets/` according to actual content.
- Shared stylesheet files, design tokens and theme variable definitions MUST reside under `src/assets/styles/`.
- A separate `src/theme/`, `src/styles/` or mandatory `assets/theme/` hierarchy MUST NOT be introduced for ordinary CSS-variable themes.
- Component-owned styles MUST remain adjacent to their owner rather than be moved into assets/styles/.
- Assets can include icons, images, fonts, animations and other actual visual resources or categories.
- Non-visual resources, such as a package-owned schema or template, MUST remain separate when their actual role requires `resources/`.
- Optional directories MUST be created only for existing relevant content.
- JavaScript projects MUST use appropriate .js or .jsx source names and MUST NOT require `tsconfig.json` without a tooling need.
- TypeScript projects MUST use appropriate .ts or .tsx source names and compiler configuration.
- Project-level `views/`, `pages/`, `public/`, `examples/` and `docs/` directories MUST NOT be mandated by this architecture.
- Documentation locations MUST follow the project's documentation rules and configuration.
- A Storybook configuration, development sandbox or additional tool-required directory MUST exist only when the actual workflow warrants it.
- Additional files and directories MUST remain possible under explicit ownership.
- Generated output MUST remain separate from authored source and resources.

## Component Organization

### Functional Categories

- Components MUST be grouped by functional responsibility under `src/components/` from the beginning where actual components exist.
- Categories MUST reflect actual interface responsibilities, such as controls, layout, feedback or overlays, rather than a compulsory catalog.
- Components MUST have their own identifiable ownership directory.
- Category nesting MUST remain extensible and correspond to the real functional hierarchy.
- Empty component categories MUST NOT be created to anticipate speculative features.
- Component filenames and directory names MUST follow the established React naming conventions.
- Related smaller presentation units MUST remain near their owning component until actual reuse warrants promotion.
- A reusable public component MUST NOT depend on a particular page, route or product's private interface.
- Components MUST NOT be duplicated solely to represent visual variants of the same semantic operation.

### Component Files

- A styled component MUST have its component source file and its owned CSS stylesheet at minimum.
- Main component and stylesheet names MUST follow the applicable React standard, normally Component.tsx or Component.jsx and ComponentStyle.css.
- Private collaborating components MUST remain in the owning component directory.
- Styles for private subcomponents MUST remain in the owner's stylesheet unless the established public boundary changes.
- A genuinely headless component MUST NOT be required to create an empty stylesheet.
- Local props, internal types, helpers and hooks MUST remain near their owner when not reused.
- Additional local source files MUST express real implementation ownership rather than a fixed mandatory file count.
- Publicly exposed types MUST remain discoverable through the package interface regardless of their source location.
- Test code MUST follow the architecture's test locations and ownership rules.
- Reusable subcomponents MUST become independent modules or public components only when a consumer-facing contract is deliberately established.

### Dependency Direction

- Components MUST use modules and shared resources through their actual supported interfaces.
- Functional modules MUST NOT depend on presentation components unless the module's actual responsibility is UI-specific and explicitly established.
- Shared code MUST remain independent of higher-level component groups where possible.
- Internal imports MUST NOT traverse the public root barrel merely to reach sibling implementation.
- Component dependencies MUST NOT form circular initialization or render relationships.
- Cross-component coordination MUST have an identifiable owner rather than duplicate global state.
- Dependencies on private consumer application context, route definitions or data stores MUST NOT be introduced.

## Component API

### Props

- Public props MUST be typed, documented and consistent with the component's semantic purpose.
- Props MUST preserve meaningful distinctions between omitted, default, empty, null and false values.
- Required props MUST correspond to real input requirements.
- Default behavior MUST be predictable and compatible with the public contract.
- Props MUST NOT introduce an arbitrary collection of options that the component does not actually support.
- Variant, size and other option names MUST remain consistent across related components when their meanings agree.
- Customization interfaces MUST expose actual supported extension points rather than unrestricted implementation details.
- A component designed for composition MUST accept children or a defined slot mechanism where necessary.
- `className`, applicable native attributes and style overrides MUST be supported where the component's public contract needs them.
- Native event, ARIA, data and form attributes MUST preserve their intended behavior when forwarded.
- Internal props MUST NOT be blindly spread onto native DOM elements where unsupported or unsafe.
- Consumer callbacks and event handlers MUST be composed intentionally; a component MUST NOT silently overwrite required user behavior.
- Public callback payloads, timing and success conditions MUST be identifiable.

### State Ownership

- State MUST have one identifiable source of truth for each controlled value.
- Controlled components MUST derive controlled state from the agreed prop and request changes using the documented callback.
- Uncontrolled components MUST initialize and maintain internal state according to their default-value contract.
- A component MUST NOT switch silently between controlled and uncontrolled modes during its lifecycle.
- Controlled values MUST NOT be copied into competing internal state without a justified synchronization contract.
- State transitions, disabled behavior and pending operations MUST follow the actual component contract.
- State depending on a consumer application store MUST be supplied through props or an explicitly configured provider rather than an implicit global store.
- Internal state MUST remain scoped to the intended component instance.
- Shared state and providers MUST be introduced only when actual coordination requires them.
- The library MUST NOT require every component to support both controlled and uncontrolled variants.

### References and Composition

- Ref support MUST follow the supported React version contract.
- Public refs MUST expose the documented element or deliberately defined imperative handle rather than arbitrary implementation internals.
- A component MUST NOT apply a newer ref API to an older declared React version that does not support it.
- Ref forwarding, focus and imperative methods MUST preserve actual lifecycle behavior.
- Composition MUST preserve semantics, keyboard interaction and ownership of event handlers.
- Polymorphic element replacement, as-child mechanisms or slot APIs MUST be introduced only for actual requirements.
- Polymorphic APIs MUST preserve relevant HTML validity, type inference and accessibility.
- An optional compositional subcomponent MUST NOT require undocumented ordering or hidden global registration.

## Public API and Exports

- The primary entry point MUST be `src/index.ts` or `src/index.js` unless a documented tooling contract requires another location.
- The root entry point MUST explicitly expose supported components, hooks, functions and public types.
- New public APIs MUST prefer explicit named exports where they support selective component consumption.
- Internal default exports MUST remain compatible with the React source standard and can be re-exported under public names.
- Private subcomponents, implementation types and helper functions MUST NOT become public accidentally through wildcard exports.
- Public CSS or asset entry points MUST be registered and documented when direct consumer imports are supported.
- Public component categories MUST NOT automatically become package subpath exports.
- Additional subpath entry points MUST serve actual customization, selective consumption or runtime requirements.
- Root and subpath exports MUST reference actual distribution artifacts and accurate declarations.
- Public exports MUST remain independent of private source paths.
- A package MUST NOT expose application routes, a development demo or a Storybook instance as an ordinary library API by accident.
- Changes to supported component names, props, public CSS interfaces, subpaths or behavior MUST be evaluated under the npm library compatibility policy.

## Modules and Shared Source

- `modules/` MUST own coherent non-component capabilities required by the library.
- Modules MUST NOT be created merely to wrap simple React components or existing browser APIs.
- Shared hooks MUST follow the Rules of Hooks, expose predictable behavior and retain clear lifecycle ownership.
- Component-local hooks MUST remain with their component unless actual reuse warrants sharing.
- Shared types MUST describe reusable contracts rather than duplicate module-local types.
- Constants and configuration MUST distinguish stable defaults from mutable consumer inputs.
- Utility functions MUST be focused reusable implementation resources.
- Shared error handling MUST NOT hide actual failure conditions.
- Shared state mechanisms MUST NOT enforce a specific third-party state-management library without a real requirement.
- Public hooks and modules MUST be exported deliberately and verified against supported React environments.
- Pure functionality MUST remain independent of React rendering where that dependency is unnecessary.

## Assets and CSS Organization

### Shared Styles

- Common authored styles MUST reside in `src/assets/styles/`.
- Shared CSS files can include root or token variables, theme overrides, font definitions, animations, icons and other real styling responsibilities.
- Files MUST follow established CSS standard naming and formatting; a fixed catalog of style files MUST NOT be required.
- The CSS style organization MUST remain flat when a small set of files is sufficient.
- Additional subdirectories under `styles/` MUST exist only if actual complexity warrants them.
- Component-specific selectors MUST remain in the owning component stylesheet.
- Shared styling MUST NOT duplicate component-specific CSS or introduce a second source of truth for a token.
- Vanilla CSS, BEM and CSS custom properties MUST remain the preferred unconstrained implementation.
- CSS preprocessors and third-party styling frameworks MUST NOT be mandated.
- A tool-specific stylesheet convention MUST preserve the applicable source constraints and isolation requirements.

### Scoped Styles

- Reusable component CSS MUST NOT unintentionally modify unrelated consumer elements.
- Each library MUST establish a consistent namespace or equivalent isolation strategy for public component classes and custom properties where required.
- Class naming MUST follow the established CSS and BEM conventions.
- Identically named consumer classes MUST NOT unintentionally acquire library component styles.
- Global element selectors, global resets and modifications of `html` or `body` MUST NOT be applied merely by importing an ordinary component.
- A deliberate optional global stylesheet MUST have an explicit opt-in contract when genuinely required.
- CSS specificity, cascade ordering and inheritance MUST be controlled according to actual styling responsibilities.
- Excessive selector specificity and unnecessary `!important` declarations MUST NOT be used to defeat consumer customization.
- Consumer-provided class names and styles MUST retain their documented precedence.
- Styles MUST NOT depend on unrelated consumer markup, application layout or undocumented parent classes.
- Scoped classes, namespaced variables and local selectors MUST be preferred over unpredictable global overrides.

### Visual Assets

- Shared icons, fonts, images, animation data and other visual inputs MUST reside in their appropriate assets categories.
- An icon used only by one component MUST retain identifiable ownership without unnecessary cross-library sharing.
- Static assets MUST have appropriate ownership, provenance, licensing and redistribution rights.
- Required icon references, image paths and font URLs MUST resolve in the distributed package and supported consumer toolchain.
- Font loading and global font-family changes MUST remain explicit and consumer-controlled.
- A library MUST NOT automatically request unrelated external visual resources.
- Decorative visuals MUST NOT convey essential state without a semantic or accessible alternative.
- Assets MUST NOT contain user-specific private data, temporary screenshots or irrelevant application content.
- Generated or optimized assets MUST preserve their authoritative source and licensing requirements.

## Themes and CSS Variables

- Themes MUST use CSS custom properties rather than require a JavaScript theme provider solely to change visual token values.
- Shared design variables MUST be declared in stylesheet files under assets/styles/.
- Theme-specific overrides MUST remain in stylesheet files under assets/styles/ and follow the CSS standard.
- A separate mandatory theme directory, provider, theme engine or state library MUST NOT be introduced.
- Variable names MUST be consistent and namespaced sufficiently to avoid unintended collisions with consumer styles.
- Shared token values MUST have a single authoritative location.
- Components MUST consume the relevant variables where shared styling or consumer customization is intended.
- Component-local variables MUST remain near their owning styles when they do not represent shared theme values.
- Default variable values MUST preserve the intended appearance when no consumer overrides are supplied.
- Public CSS variables and permitted value formats MUST have a predictable customization contract.
- Theme overrides MUST be scoped to the intended library surface or consumer-selected scope.
- A library MUST NOT overwrite the entire consumer application's theme by default.
- Light, dark, high-contrast and additional themes MUST be included only when the actual design requires them.
- Different theme instances MUST remain possible when the documented component contract supports them.
- Theme changes MUST NOT require replacing component implementations solely to change style values.
- Theme selection rules MUST account for inheritance, portals and supported system preferences where relevant.
- CSS variable changes affecting documented appearance or customization MUST be treated as public compatibility changes where appropriate.

## Style Delivery and Consumer Customization

- Styled components MUST preserve their required CSS in the actual distributed package.
- Importing component styles alongside their source component MUST remain the preferred authoring approach when compatible with the build.
- The distributed style-loading contract MUST be explicitly documented.
- Automatic stylesheet loading MUST be used only when supported by the selected consumer and distribution toolchain.
- When a build extracts stylesheet files, a public CSS export and explicit import MUST be provided if required for correct styling.
- Consumers MUST NOT be required to import identical stylesheet content twice to obtain normal appearance.
- CSS entry points MUST resolve to distributed files rather than development-only paths.
- Style delivery MUST preserve necessary token definitions and cascade order.
- A package supporting selective style imports MUST identify dependencies between component CSS and shared variables.
- Optional base, theme or reset styles MUST NOT silently become global mandatory overrides.
- Runtime style injection MUST NOT be introduced solely to avoid understanding package asset delivery.
- A library claiming SSR compatibility MUST distinguish source CSS imports from runtime Node.js import requirements.
- Browser-specific loading behavior, bundler handling and import errors MUST be tested according to the supported consumer contract.

## Accessibility

### Semantics

- Components MUST use appropriate semantic HTML elements for their actual interface behavior.
- Native elements MUST be preferred where their existing semantics and keyboard behavior satisfy the contract.
- ARIA attributes and roles MUST follow the applicable element and widget pattern.
- Components MUST NOT add incorrect redundant roles merely to appear accessible.
- Interactive components MUST have accessible names through their supported content or labeling APIs.
- Form inputs MUST support appropriate labels, instructions, error messages and relevant relationships.
- Required, invalid, expanded, selected, disabled and other accessible states MUST reflect actual behavior.
- Generated identifiers MUST preserve valid relationships and account for multiple instances.
- React useId or another supported stable identifier mechanism MUST be used where appropriate; it MUST NOT be used as a list data key.
- Icons and decorative content MUST be hidden from assistive technology where they convey no additional meaning.
- Essential state MUST NOT be communicated only by color, hover or visual decoration.

### Keyboard and Focus

- Interactive components MUST support applicable keyboard operation.
- Custom widgets MUST implement the keyboard behavior required by their actual semantic pattern; ARIA alone MUST NOT be represented as providing it.
- Focus indicators MUST remain visible and appropriate to the target theme.
- Focus order MUST follow the intended logical interaction.
- Focus management in dialogs, popovers and other overlays MUST follow the actual pattern and user interaction contract.
- Focus return, Escape behavior and keyboard escape from nonmodal interaction MUST be handled where applicable.
- A component MUST NOT trap keyboard focus unintentionally.
- Disabled and read-only semantics MUST be distinguishable.
- Pointer interaction MUST NOT be the only means of activating an essential control.
- Accessible interaction MUST remain intact across reasonable consumer styling and composition.

### Visual Accessibility

- Supported themes and component states MUST consider contrast, legibility and visible focus.
- Motion MUST respect applicable reduced-motion preferences when the animation can affect usability.
- Components MUST account for relevant zoom, text resizing, long labels and forced-color or high-contrast environments.
- Fixed visual assumptions MUST NOT cause necessary content or focus indicators to become inaccessible under supported conditions.
- Error, status and feedback messages MUST provide appropriate accessible communication.
- Accessible component behavior MUST NOT be represented as guaranteeing accessibility of every consuming application.
- Automated checks and visual inspection MUST NOT replace necessary keyboard and assistive-technology verification where applicable.

## Rendering and Runtime Interoperability

### React Lifecycle

- Components and hooks MUST follow React's rendering, state and effect rules.
- Render-time operations MUST remain pure according to the component's contract.
- State, props and context values MUST NOT be mutated as an incidental effect of rendering.
- Subscriptions, listeners, timers, observers and other owned effects MUST be cleaned up when their lifecycle ends.
- Effects MUST depend on actual reactive inputs and MUST NOT be used solely to duplicate derivable values.
- Renderers MUST handle consumer updates, repeated mounts and supported development behavior without unintended accumulated effects.
- A library MUST NOT initialize a global React root merely because a component was imported.
- Document and window access MUST occur within valid runtime and lifecycle boundaries.

### SSR and Hydration

- The library MUST establish whether its public components support SSR.
- For SSR-compatible entry points, server import and initial rendering MUST NOT require unavailable browser globals.
- Initial server and client output MUST preserve hydration compatibility for the same supported inputs.
- Non-deterministic values, time, randomness, environment-dependent formatting and generated identifiers MUST be handled intentionally where they affect initial markup.
- Client-only effects, measurements and browser interactions MUST be deferred to the appropriate phase.
- A hydration warning suppression MUST NOT be used to conceal general incompatible output.
- Browser-only components MUST identify any consumer-side boundary or rendering restriction.
- CSS asset handling in SSR MUST be verified with the declared tooling.
- Server rendering success alone MUST NOT be represented as verified client hydration.

### React Server Components

- RSC compatibility MUST be claimed only when the supported package and consumer behavior have been verified.
- A client boundary MUST be declared with the supported use client directive when needed by the RSC contract.
- The build process MUST preserve required client directives in the actual distributed entry modules.
- Safe noninteractive entry points MUST NOT be converted into client boundaries indiscriminately when server use is deliberately supported.
- Cross-boundary props MUST follow the supported serialization contract.
- Client-only hooks and browser APIs MUST NOT be imported into a declared server-only path.
- Next.js-specific APIs MUST NOT become unconditional dependencies of a reusable React UI library.
- RSC, SSR and ordinary browser rendering MUST remain distinct compatibility claims.

## Overlays and Complex Interactions

- Components using portals MUST identify an appropriate host or consumer-controlled placement mechanism.
- Overlay positioning MUST consider clipping, stacking context and supported viewport behavior.
- A library MUST NOT impose a global arbitrary maximum z-index on every consumer.
- Escape handling, outside interaction and focus behavior MUST follow the relevant component contract.
- Modal and nonmodal interactions MUST remain distinguishable.
- Scroll locking, document-level listeners and portal containers MUST have clear ownership and cleanup.
- Concurrent overlay instances MUST NOT unintentionally overwrite one another's shared state.
- Drag, resize and other complex behavior MUST support applicable alternate interaction methods or document relevant limitations.
- Components MUST NOT require a particular application layout or a pre-existing global DOM node unless the public contract explicitly establishes it.
- Complex interactions MUST have verification cases for meaningful boundary conditions.

## React Dependencies and Security

### Host Dependencies

- React MUST be declared as a compatible peer dependency for ordinary host-consumed React component packages.
- React DOM MUST be declared as a compatible peer dependency when required by library runtime functionality.
- Development and test versions of React and relevant types MUST be available through appropriate development dependencies.
- Declared peer ranges MUST represent verified supported React releases rather than arbitrary broad compatibility.
- React, React DOM and applicable runtime subpaths MUST be externalized from normal library bundles where required to preserve host compatibility.
- An ordinary package MUST NOT bundle an independent React runtime that causes host identity or hook incompatibility.
- Consumer-required host providers MUST be explicitly documented rather than discovered through private globals.
- Other runtime dependencies MUST be categorized and selected according to actual npm package requirements.
- The architecture MUST NOT require React Router, Next.js, Redux, a styling framework or other application infrastructure.
- License and security requirements MUST cover actual selected dependency versions and bundled resources.

### Security and Privacy

- Untrusted text and data MUST be rendered through appropriate safe React and browser interfaces.
- Raw HTML insertion MUST be used only with a deliberate trusted or correctly sanitized content contract.
- User-supplied URLs and other security-relevant attributes MUST be validated where the component's purpose requires it.
- Consumer data MUST NOT be sent to unrelated network services or telemetry without authorization.
- Importing a library MUST NOT initiate arbitrary network or persistent effects.
- External resources MUST follow the library's trust, privacy and asset-loading contract.
- Errors and diagnostics MUST NOT expose confidential props, credentials or sensitive consumer state.
- Consumer-supplied callbacks MUST NOT be treated as authorization for unrelated application operations.
- Authentication, backend storage and private application state MUST remain the consumer's responsibility unless the library explicitly provides such a documented capability.

## Build and Distribution

### Build Outputs

- Generated runtime code, public declarations and required CSS/assets MUST reside in `build/dist/` when a build is required.
- npm package archives MUST reside in `build/packages/`.
- Directly distributable JavaScript MUST NOT be compiled merely to imitate a TypeScript workflow, but JSX MUST be transformed when the declared runtime cannot execute it directly.
- TypeScript declarations MUST describe the actual runtime public interfaces.
- Source CSS import paths, extracted styles, asset URLs and declaration targets MUST remain correct within the distribution.
- A build MUST preserve required module format, client directives and lifecycle behavior.
- Package-level generated outputs MUST NOT be written into authored source directories.
- Generated visual-test outputs and local development artifacts MUST remain outside the distributable package unless explicitly required.
- A failed build MUST NOT leave stale artifacts presented as the newly verified package.
- Separate non-npm release artifacts MUST be introduced only if actual distribution requirements justify them.

### Package Manifest and Public Types

- `package.json` MUST define the actual package identity, version, licensing, format and supported exports.
- Public JavaScript, component, hook, declarations and stylesheet targets MUST refer to actual files included in distribution.
- The package MUST declare accurate public types for JavaScript and TypeScript implementations.
- Published type declarations MUST reflect the supported React versions and component props, ref and callback contracts.
- Public declarations MUST NOT depend on undeclared consumer type packages or omitted private files.
- Package inclusion rules MUST include required CSS, assets, JavaScript and declarations.
- Tests, stories, unrelated development configuration, temporary outputs and earlier archives MUST NOT be distributed without an established consumer requirement.
- Package source and metadata MUST NOT include credentials or confidential project files.
- Private development starters MUST prevent accidental public publication when applicable.
- A library MUST NOT register a CLI `bin` entry unless it actually provides a separately defined executable interface.

## Tree Shaking

- Libraries MUST be organized to support selective consumption and removal of unused component code where the target build tool permits it.
- Public ESM exports and module dependencies MUST preserve the actual selective consumption boundaries.
- Unused components MUST NOT be instantiated or registered globally at import time merely because they are part of the library.
- Shared modules MUST NOT automatically import every component where no actual dependency exists.
- Heavy optional functionality MUST NOT become part of the root import graph without an established need.
- `sideEffects` metadata MUST truthfully describe runtime effects and required CSS imports.
- A package MUST NOT declare `sideEffects: false` indiscriminately when required stylesheet imports or other side effects exist.
- CSS files and genuine registration modules MUST be preserved by compatible build tooling according to actual package behavior.
- A single explicitly imported shared CSS file can intentionally contain styles for multiple components; this distinction MUST be documented when selective CSS loading is not supported.
- JavaScript tree-shaking success MUST NOT be confused with elimination of unused stylesheet rules.
- Bundle size and unused-code removal claims MUST be verified against a representative compatible consumer build.
- Tree-shaking optimizations MUST NOT remove required styling, theme variables, accessibility behavior or supported client boundaries.

## Testing

### Test Organization

- Applicable testing requirements MUST govern test preparation, authorization and reporting.
- Tests MUST reside under `tests/` and be categorized by their actual responsibilities.
- Unit tests MUST verify relevant reusable functions, component behavior and hooks.
- Integration tests MUST verify meaningful interaction, composition and shared-state boundaries.
- Visual tests MUST address actual visual requirements, states and regression risks.
- Package tests MUST verify the actual assembled and installed distribution.
- Optional empty test categories MUST NOT be created merely to mirror the project tree.
- Test fixtures MUST be isolated from confidential or production consumer data.

### Component Verification

- Public components MUST be verified against relevant default, variant, disabled, error, loading and other supported states.
- Controlled and uncontrolled contracts MUST be tested where they are exposed.
- Callback payloads, event composition and relevant native attribute forwarding MUST be verified.
- Keyboard, focus and accessible naming behavior MUST receive appropriate verification.
- Multiple component instances MUST be verified where identifier, state or CSS isolation may be affected.
- Hooks and effects MUST be tested for relevant update and cleanup behavior.
- Tests MUST assert meaningful consumer-visible behavior rather than rely only on incidental implementation details.
- Snapshot output MUST NOT be considered sufficient evidence for interaction or accessibility behavior.
- SSR, hydration and RSC checks MUST match the capabilities actually claimed by the package.
- Unverified environments or unsupported combinations MUST be identified honestly.

### Visual Verification

- Visual checks MUST cover the actual component variants, themes, viewport or sizing constraints and state transitions where relevant.
- Storybook or a compatible alternative MUST remain optional tooling for isolated visual development, demonstration and verification.
- Stories MUST reflect real public component APIs and supported states.
- Visual scenarios MUST NOT require access to production credentials, private content or unrelated applications.
- Reference screenshots MUST have identifiable rendering conditions and be updated intentionally.
- Theme and CSS isolation MUST be verified with representative consumer markup.
- Running a Storybook preview alone MUST NOT be represented as completed visual regression, accessibility or interaction testing.
- Actual visual regression claims MUST be supported by appropriate comparison evidence.

### Package Verification

- Tests MUST verify the installed package name and declared public entry points independently of the source tree.
- Package archives MUST be inspected for JavaScript, declarations, CSS and assets used by the ordinary consumer.
- React peer compatibility and module resolution MUST be checked in representative declared consumer setups.
- TypeScript consumer checks MUST use published declarations rather than only local source aliases.
- Style delivery MUST be tested in the declared consumer model.
- Browser tests MUST verify actual rendering where browser compatibility is claimed.
- Tree-shaking claims MUST use actual compatible consumer builds.
- A server import check MUST NOT be represented as a browser test or full SSR compatibility proof.
- Package verification MUST NOT publish artifacts or modify unrelated consumer projects.
- Checks blocked by missing tools, dependencies, supported runtimes or browser capabilities MUST be reported accurately.

## Optional Development Tools

| Tool                                     | Responsibility                                                |
| ---------------------------------------- | ------------------------------------------------------------- |
| [Storybook][storybook]                   | Isolated component development, stories and visual scenarios. |
| [React Testing Library][testing-library] | Consumer-facing component interaction and DOM verification.   |
| [Vitest][vitest]                         | Test execution and unit/integration verification.             |
| [Playwright][playwright]                 | Browser, interaction and visual verification.                 |
| [TypeScript][typescript]                 | Compilation and public declaration generation.                |
| [Vite library mode][vite-library]        | Optional library build workflow.                              |

- Listed tools MUST remain optional implementation choices rather than architecture requirements.
- Storybook MUST be recommended where an isolated visual component catalog is useful, not required for every library.
- Built-in or alternative verified tools MUST remain acceptable.
- Tool selection MUST consider actual supported versions, interoperability, maintenance, licensing and project needs.
- A project MUST NOT require every testing tool in the table for each verification task.
- Build and testing tools MUST remain development dependencies unless real runtime behavior requires otherwise.
- Tool-specific config directories, generated files and stories MUST be introduced only where the corresponding workflow is used.
- Selected visual tooling MUST NOT change the library's runtime API or distribution contract merely for its own convenience.

## Developer Commands and Scripts

- Public developer operations MUST be provided through the project's root `commands/` interface and described in `commands/COMMANDS.md`.
- npm scripts MUST provide or delegate to the corresponding build, test and package operations consistently.
- Supporting implementation scripts MUST reside under `scripts/` when distinct script files are needed.
- `scripts/SCRIPTS.md` MUST describe existing script responsibilities and usage.
- Development preview, unit tests, visual checks, build, packaging and publication MUST remain distinguishable operations.
- A preview, build or ordinary test MUST NOT publish packages, increment release versions or modify unrelated projects without authorization.
- Scripts MUST be grouped by real categories when their responsibilities or growth warrant it.
- Cleanup MUST operate on identified generated project outputs rather than user data.
- Developer tools MUST NOT be included in the public runtime package without an established consumer requirement.

## Versioning and Consumer Documentation

- The npm library architecture MUST govern Semantic Versioning, package verification and publication.
- Public compatibility MUST account for component exports, props, callbacks, ref contracts, types, supported runtime versions and documented CSS customization points.
- Significant changes to semantic markup, keyboard interaction, focus behavior or default rendering MUST be assessed against the public contract.
- An intentional visual change MUST be evaluated according to the library's documented appearance and customization guarantees.
- A private class or implementation refactoring MUST NOT automatically be treated as a breaking change when no public contract changes.
- Deprecating a component or customization option MUST follow the applicable versioning and release policy.
- Publication MUST use an authorized registered package identity, version, registry, access and distribution tag.
- `README.md` MUST identify the package purpose, installation, supported React versions, basic import and style-loading contract.
- The actual documentation structure MUST follow the separate project documentation rules.
- A `docs/` directory or project `examples/` directory MUST NOT be imposed by this architecture.
- Public component usage, controlled state, accessibility requirements, CSS variables and supported rendering behavior MUST remain discoverable through configured documentation.
- Source documentation, declarations and consumer instructions MUST NOT conflict.

## Example and Template Resources

The following resources are part of this LuaHub rule set. They are illustrative architecture examples and reusable templates, not a mandatory `examples/` directory in an adopted project. The TypeScript starter illustrates a Vite-built package with extracted CSS and an explicit style export; the JavaScript example demonstrates a component with co-located CSS. Adapt identity, dependency ranges, assets and compatibility claims to the actual project.

| Resource | File                                                                                                                                     |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Example  | [javascript/Button.exm.jsx][examples-javascript-button-exm-jsx]                                                                          |
| Example  | [javascript/ButtonStyle.exm.css][examples-javascript-buttonstyle-exm-css]                                                                |
| Example  | [javascript/README.exm.md][examples-javascript-readme-exm-md]                                                                            |
| Example  | [style-delivery.exm.md][examples-style-delivery-exm-md]                                                                                  |
| Example  | [visual/Button.stories.exm.tsx][examples-visual-button-stories-exm-tsx]                                                                  |
| Example  | [visual/README.exm.md][examples-visual-readme-exm-md]                                                                                    |
| Template | [component-contract.tmp.md][templates-component-contract-tmp-md]                                                                         |
| Template | [typescript/README.tmp.md][templates-typescript-readme-tmp-md]                                                                           |
| Template | [typescript/commands/COMMANDS.tmp.md][templates-typescript-commands-commands-tmp-md]                                                     |
| Template | [typescript/gitignore.tmp.txt][templates-typescript-gitignore-tmp-txt]                                                                   |
| Template | [typescript/package.tmp.json][templates-typescript-package-tmp-json]                                                                     |
| Template | [typescript/scripts/SCRIPTS.tmp.md][templates-typescript-scripts-scripts-tmp-md]                                                         |
| Template | [typescript/scripts/pack.tmp.mjs][templates-typescript-scripts-pack-tmp-mjs]                                                             |
| Template | [typescript/src/assets/styles/root.tmp.css][templates-typescript-src-assets-styles-root-tmp-css]                                         |
| Template | [typescript/src/assets/styles/themes.tmp.css][templates-typescript-src-assets-styles-themes-tmp-css]                                     |
| Template | [typescript/src/build.tmp.ts][templates-typescript-src-build-tmp-ts]                                                                     |
| Template | [typescript/src/components/controls/Button/Button.tmp.tsx][templates-typescript-src-components-controls-button-button-tmp-tsx]           |
| Template | [typescript/src/components/controls/Button/ButtonStyle.tmp.css][templates-typescript-src-components-controls-button-buttonstyle-tmp-css] |
| Template | [typescript/src/index.tmp.ts][templates-typescript-src-index-tmp-ts]                                                                     |
| Template | [typescript/tests/integration/Button.test.tmp.tsx][templates-typescript-tests-integration-button-test-tmp-tsx]                           |
| Template | [typescript/tests/package/consumer.test.tmp.mjs][templates-typescript-tests-package-consumer-test-tmp-mjs]                               |
| Template | [typescript/tests/package/consumer.tmp.tsx][templates-typescript-tests-package-consumer-tmp-tsx]                                         |
| Template | [typescript/tsconfig.tmp.json][templates-typescript-tsconfig-tmp-json]                                                                   |
| Template | [typescript/vite.config.tmp.ts][templates-typescript-vite-config-tmp-ts]                                                                 |

## Procedures

### Introduce a UI Library

Prerequisites: the library purpose, supported React versions, consumer environments and language are known.

1. Establish package identity and public interface requirements.
2. Assign reusable components to meaningful categories and define owned source and styles.
3. Identify shared visual assets, optional CSS tokens and actual theme scope.
4. Implement props, accessible interactions and relevant runtime boundaries.
5. Establish package exports, declarations, style delivery, developer commands and tests.
6. Verify installed consumer behavior and record any checks not executed.

Result: a reusable UI library with explicit component, visual and npm distribution contracts.

### Add a Public Component

Prerequisites: the actual component responsibility and supported consumer behavior are established.

1. Select the owning component category and stable public name.
2. Define props, state, events, accessible behavior and style customization.
3. Implement the component and co-located styling where needed.
4. Reuse shared CSS variables, hooks and modules only where justified.
5. Add explicit public exports, declaration support and relevant verification.
6. Update configured consumer information and evaluate compatibility effects.

Result: a reusable component integrated through a deliberate public interface.

### Prepare a UI Package

Prerequisites: the intended source revision, package identity, supported runtime and verification requirements are established.

1. Build the actual runtime JavaScript, public declarations and required CSS/assets.
2. Create and inspect the local package archive.
3. Verify installed public exports, React peer behavior, types and style delivery.
4. Verify the advertised runtime and rendering contracts, recording unexecuted checks.
5. Publish the approved artifact only when separately authorized.

Result: a verified local UI package or an accurately reported authorized release outcome.

## Validation Criteria

| Requirement                                                                            | Verification condition                                                                                  |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [Principles][principles]                                                               | Component ownership, package responsibilities, accessibility and explicit public API are established.   |
| [Compatibility and References][compatibility-and-references]                           | Declared React versions, runtimes and rendering support match the actual implementation.                |
| [Project Structure][project-structure]                                                 | Source, component ownership, assets/styles, tests and build outputs have distinct responsibilities.     |
| [Component Organization][component-organization]                                       | Component categories and owned files represent meaningful functional boundaries.                        |
| [Component API][component-api]                                                         | Props, state, callbacks, refs and native contracts are predictable and verified.                        |
| [Public API and Exports][public-api-and-exports]                                       | Explicit exports and declarations correspond to supported consumer interfaces.                          |
| [Modules and Shared Source][modules-and-shared-source]                                 | Functional modules and shared resources reflect real reuse and dependency direction.                    |
| [Assets and CSS Organization][assets-and-css-organization]                             | Shared visual resources and component styles remain isolated and distributable.                         |
| [Themes and CSS Variables][themes-and-css-variables]                                   | Namespaced shared tokens and scoped overrides avoid unnecessary theme machinery.                        |
| [Style Delivery and Consumer Customization][style-delivery-and-consumer-customization] | Actual style assets, import contracts, cascade and consumer overrides agree.                            |
| [Accessibility][accessibility]                                                         | Actual semantics, naming, keyboard interaction and focus behavior are verified.                         |
| [Rendering and Runtime Interoperability][rendering-and-runtime-interoperability]       | Claimed rendering, hydration and client boundaries are supported by evidence.                           |
| [Overlays and Complex Interactions][overlays-and-complex-interactions]                 | Applicable focus, positioning, dismissal and interaction lifecycle contracts are verified.              |
| [React Dependencies and Security][react-dependencies-and-security]                     | React peers remain external and dependencies, input and effects respect consumer trust boundaries.      |
| [Build and Distribution][build-and-distribution]                                       | Distributed JS, CSS, assets, declarations and metadata match the supported interfaces.                  |
| [Tree Shaking][tree-shaking]                                                           | Optimization claims and side-effect metadata preserve necessary behavior and styles.                    |
| [Testing][testing]                                                                     | Relevant component, visual and installed-package checks are established with accurate execution status. |
| [Optional Development Tools][optional-development-tools]                               | Selected tools solve actual development requirements without mandatory unnecessary dependencies.        |
| [Developer Commands and Scripts][developer-commands-and-scripts]                       | Developer-facing commands and support scripts are documented and preserve authorization boundaries.     |
| [Versioning and Consumer Documentation][versioning-and-consumer-documentation]         | Public component and CSS compatibility, publication and consumer instructions are consistent.           |

<!-- LINKS -->

[examples-javascript-button-exm-jsx]: ./examples/javascript/Button.exm.jsx
[examples-javascript-buttonstyle-exm-css]: ./examples/javascript/ButtonStyle.exm.css
[examples-javascript-readme-exm-md]: ./examples/javascript/README.exm.md
[examples-style-delivery-exm-md]: ./examples/style-delivery.exm.md
[examples-visual-button-stories-exm-tsx]: ./examples/visual/Button.stories.exm.tsx
[examples-visual-readme-exm-md]: ./examples/visual/README.exm.md
[templates-component-contract-tmp-md]: ./templates/component-contract.tmp.md
[templates-typescript-readme-tmp-md]: ./templates/typescript/README.tmp.md
[templates-typescript-commands-commands-tmp-md]: ./templates/typescript/commands/COMMANDS.tmp.md
[templates-typescript-gitignore-tmp-txt]: ./templates/typescript/gitignore.tmp.txt
[templates-typescript-package-tmp-json]: ./templates/typescript/package.tmp.json
[templates-typescript-scripts-scripts-tmp-md]: ./templates/typescript/scripts/SCRIPTS.tmp.md
[templates-typescript-scripts-pack-tmp-mjs]: ./templates/typescript/scripts/pack.tmp.mjs
[templates-typescript-src-assets-styles-root-tmp-css]: ./templates/typescript/src/assets/styles/root.tmp.css
[templates-typescript-src-assets-styles-themes-tmp-css]: ./templates/typescript/src/assets/styles/themes.tmp.css
[templates-typescript-src-build-tmp-ts]: ./templates/typescript/src/build.tmp.ts
[templates-typescript-src-components-controls-button-button-tmp-tsx]: ./templates/typescript/src/components/controls/Button/Button.tmp.tsx
[templates-typescript-src-components-controls-button-buttonstyle-tmp-css]: ./templates/typescript/src/components/controls/Button/ButtonStyle.tmp.css
[templates-typescript-src-index-tmp-ts]: ./templates/typescript/src/index.tmp.ts
[templates-typescript-tests-integration-button-test-tmp-tsx]: ./templates/typescript/tests/integration/Button.test.tmp.tsx
[templates-typescript-tests-package-consumer-test-tmp-mjs]: ./templates/typescript/tests/package/consumer.test.tmp.mjs
[templates-typescript-tests-package-consumer-tmp-tsx]: ./templates/typescript/tests/package/consumer.tmp.tsx
[templates-typescript-tsconfig-tmp-json]: ./templates/typescript/tsconfig.tmp.json
[templates-typescript-vite-config-tmp-ts]: ./templates/typescript/vite.config.tmp.ts
[terminology]: #terminology
[principles]: #principles
[compatibility-and-references]: #compatibility-and-references
[project-structure]: #project-structure
[component-organization]: #component-organization
[functional-categories]: #functional-categories
[component-files]: #component-files
[dependency-direction]: #dependency-direction
[component-api]: #component-api
[props]: #props
[state-ownership]: #state-ownership
[references-and-composition]: #references-and-composition
[public-api-and-exports]: #public-api-and-exports
[modules-and-shared-source]: #modules-and-shared-source
[assets-and-css-organization]: #assets-and-css-organization
[shared-styles]: #shared-styles
[scoped-styles]: #scoped-styles
[visual-assets]: #visual-assets
[themes-and-css-variables]: #themes-and-css-variables
[style-delivery-and-consumer-customization]: #style-delivery-and-consumer-customization
[accessibility]: #accessibility
[semantics]: #semantics
[keyboard-and-focus]: #keyboard-and-focus
[visual-accessibility]: #visual-accessibility
[rendering-and-runtime-interoperability]: #rendering-and-runtime-interoperability
[react-lifecycle]: #react-lifecycle
[ssr-and-hydration]: #ssr-and-hydration
[react-server-components]: #react-server-components
[overlays-and-complex-interactions]: #overlays-and-complex-interactions
[react-dependencies-and-security]: #react-dependencies-and-security
[host-dependencies]: #host-dependencies
[security-and-privacy]: #security-and-privacy
[build-and-distribution]: #build-and-distribution
[build-outputs]: #build-outputs
[package-manifest-and-public-types]: #package-manifest-and-public-types
[tree-shaking]: #tree-shaking
[testing]: #testing
[test-organization]: #test-organization
[component-verification]: #component-verification
[visual-verification]: #visual-verification
[package-verification]: #package-verification
[optional-development-tools]: #optional-development-tools
[developer-commands-and-scripts]: #developer-commands-and-scripts
[versioning-and-consumer-documentation]: #versioning-and-consumer-documentation
[example-and-template-resources]: #example-and-template-resources
[procedures]: #procedures
[introduce-a-ui-library]: #introduce-a-ui-library
[add-a-public-component]: #add-a-public-component
[prepare-a-ui-package]: #prepare-a-ui-package
[validation-criteria]: #validation-criteria
[react-reference]: https://react.dev/reference/react
[react-rules]: https://react.dev/reference/rules
[react-state]: https://react.dev/learn/sharing-state-between-components
[react-id]: https://react.dev/reference/react/useId
[react-hydration]: https://react.dev/reference/react-dom/client/hydrateRoot
[react-client]: https://react.dev/reference/rsc/use-client
[aria-apg]: https://www.w3.org/WAI/ARIA/apg/
[css-vars]: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties
[npm-package]: https://docs.npmjs.com/files/package.json/
[webpack-tree-shaking]: https://webpack.js.org/guides/tree-shaking/
[storybook]: https://storybook.js.org/docs
[testing-library]: https://testing-library.com/docs/react-testing-library/intro/
[vitest]: https://vitest.dev/
[playwright]: https://playwright.dev/
[typescript]: https://www.typescriptlang.org/docs/
[vite-library]: https://vite.dev/guide/build.html#library-mode
