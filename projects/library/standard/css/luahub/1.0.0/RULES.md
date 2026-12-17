---
version: "1.0.0"
language: en
---

# CSS

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [Stylesheet Architecture][architecture]
   - [Global Stylesheets][global-stylesheets]
   - [Style Entry Point][entry-point]
   - [File Responsibility][file-responsibility]
- [Stylesheet Organization][file-organization]
   - [Headers and Sections][headers]
   - [Final Section][final-section]
- [CSS Formatting][formatting]
   - [Spacious CSS][spacious-css]
   - [Declarations][declarations]
   - [Property Organization][property-order]
- [Global Styles][global-styles]
   - [Fonts][fonts]
   - [Root][root]
   - [Themes][themes]
   - [Icons][icons]
   - [Animation][animation]
   - [Normalize][normalize]
   - [Wrapper][wrapper]
   - [Scrollbars][scrollbars]
   - [App][app]
   - [Additional Global Styles][additional-styles]
- [Selectors and Cascade][selectors]
- [Custom Properties][custom-properties]
- [Colors and Units][colors-and-units]
- [Responsive Design][responsive-design]
- [Interaction States][interaction-states]
- [Accessibility][accessibility]
- [Performance][performance]
- [Style Stability][stability]
- [Procedures][procedures]
   - [Create Styles][create-styles]
   - [Modify Styles][modify-styles]
- [Validation Criteria][validation]

## Terminology

| Term              | Definition                                                                                   |
| ----------------- | -------------------------------------------------------------------------------------------- |
| CSS               | A language describing the visual presentation of documents and interfaces.                   |
| Stylesheet        | A file or resource containing CSS rules.                                                     |
| Selector          | An expression identifying elements to which a rule applies.                                  |
| Declaration       | A CSS property and its assigned value.                                                       |
| Cascade           | The mechanism determining applicable CSS declarations.                                       |
| Specificity       | The weight of a selector considered when resolving declaration conflicts.                    |
| Custom Property   | A user-defined CSS property used to store and distribute values.                             |
| Design Token      | A named design system parameter.                                                             |
| Theme             | A consistent collection of visual presentation parameters.                                   |
| Normalize         | Normalization of the initial presentation of HTML elements.                                  |
| Wrapper           | The outer shell of a page or application.                                                    |
| Breakpoint        | A threshold defining conditions for responsive presentation.                                 |
| Media Query       | A condition controlling style application based on presentation environment characteristics. |
| Container Query   | A condition controlling style application based on container characteristics.                |
| Interaction State | A visual state associated with interaction or functional element state.                      |
| Spacious CSS      | CSS with visual separation between semantic groups and areas.                                |

## Principles

| Principle              | Requirement                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| Spacious CSS           | Formatting MUST comply with [Spacious CSS][spacious-css].                                   |
| Single Responsibility  | Each file MUST have one defined responsibility.                                             |
| Component Independence | Independent styles MUST preserve their responsibility boundaries.                           |
| Predictable Cascade    | The cascade MUST have predictable behavior.                                                 |
| Low Specificity        | Selectors MUST use the minimum necessary specificity.                                       |
| Centralized Tokens     | Shared parameters MUST be organized according to [Custom Properties][custom-properties].    |
| Theme Independence     | Theme parameters MUST remain separate from the primary style implementation.                |
| Responsiveness         | Styles MUST comply with [Responsive Design][responsive-design].                             |
| Input Adaptability     | Interaction states MUST account for actual input capabilities.                              |
| Accessibility          | Styles MUST comply with [Accessibility][accessibility].                                     |
| Scalability            | Style architecture MUST support expansion without unjustified complexity.                   |
| Maintainability        | Styles MUST support localized and predictable changes.                                      |
| Native First           | Native CSS capabilities MUST take precedence over unnecessary programmatic implementations. |
| Performance            | Styles MUST comply with [Performance][performance].                                         |
| Consistency            | Formatting, naming and style organization MUST be consistent.                               |

## Compatibility

CSS MUST comply with applicable Code, KISS and Security requirements. CSS-specific formatting, file headers and section organization defined in this standard MUST take precedence over general Code conventions for those areas.

- CSS MUST comply with applicable current official CSS specifications.
- CSS features MUST account for supported browsers and execution environments.
- Browser prefixes and fallback declarations MUST correspond to actual compatibility requirements.
- Feature queries, CSS Nesting, Cascade Layers and Container Queries MUST have a defined purpose and necessary browser support.
- Obsolete mechanisms MUST NOT be used for new implementations without an established need.
- Preprocessors, CSS frameworks and alternative styling systems MUST NOT be introduced without an established architectural decision.

| Standard      | Reference                |
| ------------- | ------------------------ |
| CSS           | [W3C CSS][w3c-css]       |
| Accessibility | [WCAG 2.2][wcag]         |
| CSS Reference | [MDN CSS][mdn-css]       |
| BEM           | [BEM Naming][bem-naming] |

## Resources

| Resource | File                                      |
| -------- | ----------------------------------------- |
| Template | [stylesheet.tmp.css][stylesheet-template] |
| Template | [_style.tmp.css][entry-template]          |
| Example  | [_style.exm.css][entry-example]           |
| Example  | [fonts.exm.css][fonts-example]            |
| Example  | [root.exm.css][root-example]              |
| Example  | [themes.exm.css][themes-example]          |
| Example  | [icons.exm.css][icons-example]            |
| Example  | [animation.exm.css][animation-example]    |
| Example  | [normalize.exm.css][normalize-example]    |
| Example  | [wrapper.exm.css][wrapper-example]        |
| Example  | [scrollbars.exm.css][scrollbars-example]  |
| Example  | [app.exm.css][app-example]                |
| Example  | [buttons.exm.css][buttons-example]        |
| Example  | [component.exm.css][component-example]    |

Templates MUST be completed according to the stylesheet responsibility.

Illustrative resource paths and values in examples MUST be adapted to actual project resources and requirements before use.

## Stylesheet Architecture

### Global Stylesheets

Projects using a global CSS system MUST follow this stylesheet organization.

| File             | Required | Responsibility                                         |
| ---------------- | -------- | ------------------------------------------------------ |
| `_style.css`     | Yes      | Global style entry point.                              |
| `fonts.css`      | No       | Font initialization.                                   |
| `root.css`       | Yes      | Global custom properties and design system parameters. |
| `themes.css`     | No       | Theme parameter overrides.                             |
| `icons.css`      | No       | Shared icon system.                                    |
| `animation.css`  | Yes      | Animation definitions.                                 |
| `normalize.css`  | Yes      | Normalization of initial presentation.                 |
| `wrapper.css`    | Yes      | Outer application shell.                               |
| `scrollbars.css` | No       | Global scrollbar presentation.                         |
| `app.css`        | No       | Internal application layout.                           |

- Required files MUST exist within the global stylesheet system.
- Optional files MUST be created only when their corresponding responsibilities exist.
- Additional global files MUST comply with [Additional Global Styles][additional-styles].
- Standalone stylesheet libraries, embedded resources and isolated components MUST NOT introduce the complete global structure unless required by their purpose.
- File locations MUST correspond to the established project architecture.

### Style Entry Point

Global stylesheets MUST be included through `_style.css`.

| Order | File                          |
| ----: | ----------------------------- |
|     1 | `fonts.css`                   |
|     2 | `root.css`                    |
|     3 | `themes.css`                  |
|     4 | `icons.css`                   |
|     5 | `animation.css`               |
|     6 | `normalize.css`               |
|     7 | Additional global stylesheets |
|     8 | `wrapper.css`                 |
|     9 | `scrollbars.css`              |
|    10 | `app.css`                     |

- Imports MUST use `@import` unless the build system provides an equivalent stylesheet inclusion mechanism.
- Each import MUST have a concise comment identifying the responsibility of the included file.
- Imports MUST retain their established relative order.
- All `@import` declarations MUST occupy a syntactically valid position before ordinary CSS rules.
- Additional stylesheets MUST be included according to their dependencies and required cascade order.
- Nonexistent optional files MUST NOT be imported.
- Cyclic imports and unjustified duplicate inclusions MUST NOT be created.
- `_style.css` MUST NOT contain independent component style implementations.
- Production optimization MUST preserve the intended inclusion order and source organization.

### File Responsibility

- Each stylesheet MUST have one defined and cohesive responsibility.
- Independent component styles MUST reside in separate files.
- Shared styles MUST have a defined implementation location.
- Local styles MUST remain within their corresponding areas of responsibility.
- Global and local declarations MUST NOT be combined without an established need.
- Files MUST NOT be separated solely to reduce line counts.

## Stylesheet Organization

### Headers and Sections

Each authored CSS file MUST begin with a three-line header using the following format.

```css
/* =================================
   TITLE
==================================== */
```

- The header MUST contain the primary stylesheet responsibility in uppercase letters.
- The title MUST correspond to the actual file contents.
- Additional major semantic sections MUST use the same header format.
- Section titles MUST be meaningful and consistent.
- Duplicate headers and empty semantic sections MUST NOT be created, except for the required final section.
- Mandatory syntactic declarations MUST retain their prescribed positions.

### Final Section

Each authored CSS file MUST end with one `MEDIA` section containing the following baseline media queries and a final marker.

| Order | Condition                    |
| ----: | ---------------------------- |
|     1 | `@media (max-width: 1024px)` |
|     2 | `@media (max-width: 768px)`  |
|     3 | `@media (max-width: 500px)`  |
|     4 | `@media (max-width: 425px)`  |
|     5 | `@media (max-width: 375px)`  |
|     6 | `@media (max-width: 320px)`  |

Final marker:

```css
/* ============ END :) ============ */
```

- The `MEDIA` section MUST use the header format defined in [Headers and Sections][headers].
- All six baseline media queries MUST exist regardless of whether responsive overrides are necessary.
- Empty baseline media queries MUST be preserved.
- Additional width-based media queries MUST be placed according to [Responsive Design][responsive-design].
- Each baseline media query MUST occur exactly once in the final section.
- The final marker MUST be the last substantive element of the file.
- CSS rules and comments MUST NOT appear after the final marker.
- Additional `MEDIA` sections MUST NOT be created.

The required empty baseline media queries are an intentional exception to the general prohibition of unnecessary empty structures.

## CSS Formatting

### Spacious CSS

| Area                                               | Number of Blank Lines |
| -------------------------------------------------- | --------------------: |
| After the file header                              |                     1 |
| Before an additional section header                |                     2 |
| After an additional section header                 |                     1 |
| At the beginning and end of a non-empty block      |                     1 |
| Inside an empty baseline media query               |                     1 |
| Between adjacent CSS rules                         |                     1 |
| Between semantic declaration groups                |                     1 |
| Between `@keyframes` steps                         |                     1 |
| Between related declarations                       |                     0 |
| Between an explanatory comment and its declaration |                     0 |
| Between baseline media queries                     |                     1 |
| Before the final marker                            |                     1 |

- Spacing requirements MUST apply at every nesting level.
- Blocks containing a single declaration MUST preserve internal blank lines.
- Related declarations MUST remain together.
- Spacing MUST reflect semantic grouping rather than mechanically separate every property.
- When multiple spacing requirements apply to the same boundary, the largest applicable interval MUST be used without accumulation.
- Empty blocks MUST NOT be created without necessity, except for required baseline media queries.
- Formatting MUST NOT alter significant whitespace or CSS behavior.

### Declarations

| Parameter      | Requirement                                                  |
| -------------- | ------------------------------------------------------------ |
| Encoding       | UTF-8 without BOM.                                           |
| Line Endings   | LF.                                                          |
| Final Newline  | One terminating newline.                                     |
| Indentation    | Three spaces per nesting level.                              |
| Tabs           | Tabs are not used for formatting.                            |
| Opening Brace  | On the selector or conditional rule line.                    |
| Closing Brace  | On a separate line with the corresponding block indentation. |
| Declaration    | One declaration per line.                                    |
| Colon          | One space after the declaration separator.                   |
| Semicolon      | A terminating semicolon after every declaration.             |
| Quotes         | Double quotes for quoted strings and URLs.                   |
| Selector Lists | One top-level selector per line.                             |

- Authored stylesheets MUST comply with the established format.
- Selectors, properties and keywords MUST use spelling supported by the applicable CSS specification.
- Custom property names MUST comply with [Custom Properties][custom-properties].
- Selector lists MUST be wrapped according to independent top-level selectors.
- Long values and expressions MUST be wrapped according to their semantic structure.
- Related short values MUST remain on one line when readable.
- Case-sensitive values and identifiers MUST retain their required spelling.
- Automatic formatters MUST preserve established spacing, sections and declaration order.

### Property Organization

CSS properties MUST be grouped according to their semantic purpose in the following relative order.

| Order | Group             | Properties                                                                 |
| ----: | ----------------- | -------------------------------------------------------------------------- |
|     1 | Custom Properties | `--*`                                                                      |
|     2 | Positioning       | `position`, `inset`, `top`, `right`, `bottom`, `left`, `z-index`           |
|     3 | Layout            | `display`, `flex-*`, `grid-*`, `align-*`, `justify-*`, `gap`               |
|     4 | Dimensions        | `width`, `height`, `min-*`, `max-*`, `aspect-ratio`, `box-sizing`          |
|     5 | Spacing           | `margin`, `padding`                                                        |
|     6 | Appearance        | `border`, `border-radius`, `background-*`, `box-shadow`, `outline`         |
|     7 | Typography        | `font-*`, `line-height`, `text-*`, `color`, `white-space`, `overflow-wrap` |
|     8 | Overflow          | `overflow`, `scroll-*`, `overscroll-*`, `scrollbar-*`                      |
|     9 | Interaction       | `cursor`, `pointer-events`, `user-select`, `touch-action`                  |
|    10 | Effects           | `opacity`, `visibility`, `filter`, `transform`, `mask-*`                   |
|    11 | Motion            | `transition`, `animation`, `will-change`                                   |

- Properties not listed in the table MUST be grouped according to their actual purpose.
- Non-empty groups MUST be separated according to [Spacious CSS][spacious-css].
- Related shorthand and longhand declarations MUST preserve their required order.
- Fallback declarations MUST preserve the sequence necessary for compatibility.
- Properties MUST NOT be sorted exclusively in alphabetical order.
- Property grouping MUST NOT alter the actual cascade behavior.

## Global Styles

### Fonts

The `fonts.css` file MUST be responsible for font initialization.

- Fonts MUST be hosted locally when permitted by their licenses and project architecture.
- External font services MUST be used only when supported by an established architectural decision.
- WOFF2 MUST take precedence when a suitable resource and the necessary browser support are available.
- `@font-face` declarations MUST define the necessary font families, styles, weights and sources.
- `font-display` MUST correspond to the intended font rendering strategy.
- Variable font declarations MUST use ranges actually supported by their font resources.
- `unicode-range` MUST correspond to the actual character coverage of the associated resource.
- Fallback font families MUST be defined in [Root][root].
- Fallback font metric adjustments MUST be applied when necessary to reduce layout shifts.
- Font resources MUST have the required source and license information.
- Unused font families, styles and resources MUST NOT be included.

### Root

The `root.css` file MUST define global custom properties within `:root`.

| Group      | Purpose                                                 |
| ---------- | ------------------------------------------------------- |
| TYPOGRAPHY | Font families, sizes, weights, styles and line heights. |
| SURFACES   | Backgrounds and surfaces.                               |
| TEXT       | Semantic text colors.                                   |
| BORDERS    | Border colors and parameters.                           |
| ACCENTS    | Primary and secondary accent colors.                    |
| STATUS     | Functional state colors.                                |
| SPACING    | Shared spacing values.                                  |
| GEOMETRY   | Dimensions, constraints and radii.                      |
| FOCUS      | Visual focus parameters.                                |
| ELEVATION  | Shadows and visual depth.                               |
| MOTION     | Motion durations and parameters.                        |
| LAYERS     | Shared stacking levels.                                 |
| OVERLAYS   | Overlay and backdrop parameters.                        |

- Global custom properties MUST be grouped according to their semantic purpose.
- Each group MUST have a concise uppercase comment identifying its purpose.
- Non-applicable groups MUST be omitted.
- Additional groups MUST represent independent parameter categories.
- Shared reusable values MUST be defined centrally.
- Custom properties MUST have initial values required by the base presentation.
- Responsive global parameters MUST be overridden within corresponding media queries.
- Local component parameters MUST NOT be moved into `root.css` without a shared responsibility.
- The file MUST NOT contain independent component style implementations.

### Themes

The `themes.css` file MUST define alternative theme parameters.

- Themes MUST use custom properties established in [Root][root].
- Alternative themes MUST override only values that change between themes.
- The active theme MUST be determined through an established root or container selector, or an equivalent native mechanism.
- `color-scheme` MUST correspond to the active or supported color schemes when this browser capability is used.
- `prefers-color-scheme` or an equivalent native mechanism MUST be accounted for when automatic theme selection is supported.
- Explicit user theme selections MUST take precedence over automatic theme selection.
- Themes MUST preserve the established names and semantic purposes of shared custom properties.
- Component-specific theme parameters MUST remain within their corresponding local styles.
- Primary component implementations MUST NOT be duplicated for different themes.
- The file MUST NOT become a centralized collection of unrelated local selector overrides.

### Icons

The `icons.css` file MUST define the shared icon presentation system.

- Icon implementation MUST use an established project mechanism.
- Shared sizes, colors and presentation parameters MUST have predictable configuration mechanisms.
- Icon class names MUST comply with [Selectors and Cascade][selectors].
- Icons MUST use `currentColor` when their color depends on surrounding text or control presentation.
- Models, size variants and color variants MUST use independent semantic sections when such groups exist.
- Icon resources MUST comply with applicable licensing, resource integrity and accessibility requirements.
- A specific SVG, CSS Mask, sprite or icon font implementation MUST NOT be imposed without project requirements.

### Animation

The `animation.css` file MUST contain CSS animation definitions using `@keyframes`.

- Animations MUST have meaningful and consistent names.
- Independent animation definitions MUST be separated according to [CSS Formatting][formatting].
- Non-obvious animations MUST have concise descriptions of their purposes.
- Shared duration and motion parameters MUST use custom properties from [Root][root].
- Animation application, playback, cancellation and states MUST be controlled within the corresponding style responsibility.
- Animations MUST comply with applicable requirements in [Accessibility][accessibility] and [Performance][performance].
- Local component selectors MUST NOT reside in the animation definition file.
- Unused or duplicate animation definitions MUST NOT be created without an established need.

### Normalize

The `normalize.css` file MUST establish a consistent initial presentation of HTML elements.

| Area          | Responsibility                                                     |
| ------------- | ------------------------------------------------------------------ |
| Box Model     | Predictable element sizing.                                        |
| Document      | Base `html` and `body` parameters.                                 |
| Typography    | Base font families, sizes, weights, colors and line heights.       |
| Text Elements | Consistent initial presentation of textual elements.               |
| Lists         | Established initial list presentation.                             |
| Tables        | Consistent base table properties.                                  |
| Forms         | Initial presentation of native fields and controls.                |
| Media         | Base image and multimedia properties.                              |
| Selection     | Text selection presentation.                                       |
| Focus         | Accessible visual focus presentation.                              |
| Visibility    | Correct native visibility behavior.                                |
| Compatibility | Necessary normalization of differences between supported browsers. |

- `box-sizing` MUST be applied consistently to elements and applicable pseudo-elements.
- The minimum document width MUST be `320px`.
- The minimum document width MUST be applied in `normalize.css` and its shared value defined in [Root][root].
- Base typography MUST use custom properties from [Root][root].
- Initial document margins and other necessary defaults MUST be explicitly defined.
- Native controls MUST use consistent typography where required by normalization.
- Images and multimedia MUST have safe initial sizing constraints.
- Initial list, table and text presentation MUST preserve their semantic purposes.
- Native visibility states MUST preserve their intended behavior, including `hidden="until-found"` when supported.
- Duplicate and obsolete browser resets MUST NOT be retained without necessity.
- A global forced `line-height: 1` MUST NOT be applied to every element.
- Visual focus MUST NOT be disabled without an equivalent accessible replacement.
- Local component selectors MUST NOT reside in normalization.
- Decorative animations, press effects and component transitions MUST NOT reside in normalization.
- Normalization MUST NOT impair useful native element behavior.
- Minimum document width MUST NOT prevent compliance with applicable accessibility requirements for text scaling and content reflow.

### Wrapper

The `wrapper.css` file MUST define the outer shell of a page or application.

- The wrapper MUST provide the intended organization of document space.
- Global background parameters MUST use custom properties from [Root][root].
- Wrapper dimensions MUST account for actual viewport behavior.
- Safe screen areas MUST be accounted for when required.
- Horizontal and vertical scrolling MUST correspond to the interface purpose.
- Global overflow suppression MUST NOT be used to conceal responsive layout defects.
- Local page and component layouts MUST NOT reside in the wrapper stylesheet.

### Scrollbars

The `scrollbars.css` file MUST be responsible for global scrollbar presentation.

- Shared scrollbar color and size parameters MUST use corresponding custom properties.
- Standard CSS properties MUST take precedence over browser-specific extensions.
- Browser-specific extensions MUST correspond to actual compatibility requirements.
- Styles MUST preserve scrolling and scrollbar interaction.
- Scrollbars MUST NOT be hidden globally without an established need.

### App

The `app.css` file MUST define the internal application layout within the outer wrapper.

- Shared containers, dimensions and positioning parameters MUST correspond to the application architecture.
- Global parameters MUST use custom properties from [Root][root].
- Responsive application layout MUST comply with [Responsive Design][responsive-design].
- Independent page and component styles MUST NOT reside in the shared application layout file.
- Wrapper declarations MUST NOT be duplicated.

### Additional Global Styles

Shared interface element styles MUST reside in additional specialized files when they have an independent common responsibility.

| File            | Possible Responsibility                                |
| --------------- | ------------------------------------------------------ |
| `buttons.css`   | Shared button styles, variants and interaction states. |
| `inputs.css`    | Shared input field styles.                             |
| `links.css`     | Shared link styles.                                    |
| `forms.css`     | Shared form style contracts.                           |
| `tables.css`    | Shared table styles.                                   |
| `utilities.css` | Established reusable supporting styles.                |

- Additional files MUST be created only when corresponding shared styles exist.
- Shared visual variants and states MUST remain within the responsibility of their corresponding files.
- Additional file naming and organization MUST be consistent.
- Additional files MUST be included according to [Style Entry Point][entry-point].
- Shared styles MUST NOT be duplicated across independent components.
- Unused stylesheet categories MUST NOT be created in advance.
- Global decorative effects MUST NOT become mandatory solely because a corresponding stylesheet exists.

## Selectors and Cascade

- Custom class names MUST use BEM naming.
- Block names MUST use lowercase English words separated by hyphens.
- Elements MUST use the `block__element` format.
- Modifiers MUST use the `block--modifier` or `block__element--modifier` format.
- Selectors MUST use the minimum necessary specificity.
- Independent component styles MUST remain within their corresponding responsibility boundaries.
- Global element selectors MUST reside in files with the corresponding global responsibility.
- States and modifiers MUST use appropriate classes, attributes and pseudo-classes.
- `:is()`, `:where()`, `:not()` and `:has()` MUST account for their semantic purposes and specificity behavior.
- Cascade Layers MUST have a defined order when used.
- CSS Nesting MUST preserve selector readability and predictable specificity.
- Selectors MUST NOT depend on unnecessary DOM depth.
- ID selectors MUST NOT be used as the primary styling mechanism.
- Specificity MUST NOT be artificially increased to conceal architectural conflicts.
- `!important` MUST NOT be used without an established and documented reason.
- Import and override order MUST NOT introduce unjustified dependencies between independent components.

## Custom Properties

- Shared custom properties MUST be defined according to [Root][root].
- Custom property names MUST use lowercase English words separated by hyphens.
- Names MUST reflect the semantic purpose of values rather than solely their current presentation.
- Global and local names MUST consistently identify their areas of responsibility.
- Local custom properties MUST be defined within their corresponding program or style entities.
- Theme parameters MUST be overridden according to [Themes][themes].
- Reusable design system parameters MUST have one authoritative source.
- Custom property units MUST correspond to the purposes of their values.
- `var()` fallback values MUST be provided when the corresponding custom property is permitted to be absent.
- Custom properties MUST NOT be used as ordinary values within width-based media query conditions.
- Cyclic custom property dependencies MUST NOT be created.
- One-time local values MUST NOT become global custom properties without an established need.

## Colors and Units

| Value Type         | Format                                         |
| ------------------ | ---------------------------------------------- |
| Opaque Color       | Lowercase six-digit HEX.                       |
| Translucent Color  | `rgba(r, g, b, a)`.                            |
| Transparent Color  | `transparent`.                                 |
| Current Text Color | `currentColor`.                                |
| Semantic Color     | Corresponding custom property.                 |
| Computed Color     | Supported function appropriate to its purpose. |

- Color values MUST use consistent formats.
- Shared semantic colors MUST use custom properties.
- Modern color spaces and computed colors MUST account for design system requirements and supported environments.
- Existing color values MUST NOT be converted between formats without necessity.

| Unit         | Purpose                                    |
| ------------ | ------------------------------------------ |
| `px`         | Precise geometry, borders and breakpoints. |
| `rem`        | Dimensions relative to root typography.    |
| `em`         | Dimensions relative to local typography.   |
| `%`          | Relative dimensions.                       |
| `fr`         | Grid space distribution.                   |
| `ch`         | Dimensions relative to character metrics.  |
| `dvh`, `dvw` | Dynamic viewport dimensions.               |
| `svh`, `svw` | Small viewport dimensions.                 |
| `lvh`, `lvw` | Large viewport dimensions.                 |

- Units MUST be selected according to their actual purposes.
- Zero lengths MUST omit units where supported by the corresponding syntax.
- Unitless `line-height` MUST take precedence for scalable typography.
- `min()`, `max()`, `clamp()`, `calc()` and `minmax()` MUST be used where they provide necessary flexibility without unjustified complexity.
- Units MUST NOT be converted mechanically solely for uniformity.

## Responsive Design

- Responsive styles MUST use baseline media queries according to [Final Section][final-section].
- Additional width-based media queries MUST correspond to actual layout requirements.
- `max-width` media queries MUST appear in descending width order.
- `min-width` media queries MUST follow a separate predictable order preserving the required cascade.
- Flexible dimensions, Flexbox and Grid MUST take precedence over unjustified fixed layouts.
- Responsive overrides MUST contain only declarations that change.
- Styles MUST account for intermediate viewport dimensions, not only baseline breakpoints.
- Container Queries MUST be used when adaptation depends on container dimensions and the necessary browser support exists.
- Responsive presentation MUST use CSS where the required native capabilities are available.
- Conditional rules unrelated solely to viewport width MUST reside within their corresponding semantic areas.
- Additional conditional rules MUST preserve predictable cascade behavior and the required final section.
- Responsive presentation MUST NOT be achieved through unjustified concealment of necessary content.

## Interaction States

| State            | Purpose                                                               |
| ---------------- | --------------------------------------------------------------------- |
| Default          | Initial element presentation.                                         |
| `:hover`         | Presentation during pointer hovering.                                 |
| `:active`        | Presentation during activation.                                       |
| `:focus-visible` | Visible indication of applicable focus.                               |
| `:disabled`      | Presentation of a native disabled element.                            |
| Attribute State  | Presentation of a functional state through a corresponding attribute. |
| BEM Modifier     | Presentation of a visual variant or established state.                |

- Hover effects for primary precise pointing devices MUST reside within `@media (hover: hover) and (pointer: fine)`.
- Alternative conditions using `any-hover` and `any-pointer` MUST be used when support for additional input devices is required.
- Activation feedback MUST remain available regardless of hover capability.
- `:active` styles MUST NOT be restricted to hover media queries.
- `:focus-visible` MUST provide an accessible visual focus indication.
- Disabled elements MUST NOT display misleading enabled interaction effects.
- Visual states MUST correspond to actual functional states.
- Necessary interaction MUST remain available on devices without hover capability.
- Styles MUST account for hybrid devices and different input capabilities.
- Necessary actions and information MUST NOT be available exclusively through hover.
- `hover` and `pointer` capabilities MUST NOT be used to infer specific physical device types unreliably.
- Decorative press effects MUST NOT be imposed globally on all interactive elements.

## Accessibility

User-facing interfaces MUST use WCAG 2.2 Level AA as the baseline accessibility target.

| Area               | Requirement                                                                        |
| ------------------ | ---------------------------------------------------------------------------------- |
| Contrast           | Text and meaningful visual elements MUST provide the required contrast.            |
| Focus              | Visual focus indications MUST remain distinguishable.                              |
| Text Scaling       | Text enlargement MUST preserve necessary readability and functionality.            |
| Reflow             | Content MUST adapt according to applicable reflow requirements.                    |
| Touch Targets      | Interactive areas MUST provide the required accessible size or applicable spacing. |
| Color Independence | Meaningful states MUST NOT be communicated exclusively through color.              |
| Reduced Motion     | Non-essential motion MUST account for user preferences.                            |
| Forced Colors      | Presentation MUST preserve necessary functionality in system contrast modes.       |
| Content Visibility | Styling MUST preserve access to necessary content.                                 |

- `prefers-reduced-motion` MUST be accounted for in non-essential animations, transitions and smooth scrolling.
- Motion reduction MUST preserve functional element states.
- System presentation preferences MUST be preserved unless overriding them is necessary.
- Decorative layers MUST NOT prevent interaction with controls.
- Text selection MUST NOT be disabled globally without an established need.
- Styles MUST NOT impair native semantics or the intended interaction order.
- Compliance with CSS accessibility requirements MUST NOT be presented as complete WCAG compliance without verification of the remaining interface requirements.

## Performance

- Animations MUST prioritize `transform` and `opacity` when these properties provide the required behavior.
- Transitions MUST explicitly identify the properties being changed.
- `transition: all` MUST NOT be used for new implementations without an established reason.
- `will-change` MUST be used only when justified by actual requirements.
- Resource-intensive effects MUST account for supported devices and usage scenarios.
- Non-essential continuous animations MUST NOT be introduced without a defined visual or functional purpose.
- Fonts, images and stylesheet resources MUST be included according to actual requirements.
- Unnecessary network dependencies and duplicate resource inclusions MUST NOT be created.
- Unused rules MUST be removed only after their lack of usage is established.
- Dynamically generated classes, states and external style contracts MUST be considered when determining rule usage.
- Production stylesheet optimization and minification MUST preserve source architecture and intended behavior.
- Generated, third-party and minified resources MUST NOT be reformatted solely to satisfy authored source formatting requirements.

## Style Stability

- Changes MUST remain within the approved task scope.
- Existing style contracts and unaffected presentation MUST be preserved.
- Changes to shared custom properties MUST account for affected consumers.
- Theme changes MUST account for corresponding visual states.
- Responsive changes MUST account for other applicable dimensions and conditional rules.
- Selector changes MUST account for associated markup and dynamically generated classes.
- Comments MUST correspond to the actual purpose of their declarations.
- Non-obvious compatibility constraints and exceptions MUST have concise explanations.
- Obvious properties MUST NOT receive redundant comments.
- Unused commented-out styles MUST NOT be retained without an established need.
- Unaffected styles MUST NOT be reformatted or reorganized without corresponding justification and authorization.

## Procedures

### Create Styles

Prerequisite: the stylesheet purpose, requirements, task scope and implementation authorization are defined.

1. Examine existing styles, custom properties, components and contracts.
2. Determine file responsibility according to [Stylesheet Architecture][architecture].
3. Identify necessary custom properties, selectors and shared dependencies.
4. Implement styles according to applicable requirements of this standard.
5. Define necessary responsive rules and interaction states.
6. Organize files according to [Stylesheet Organization][file-organization] and [CSS Formatting][formatting].
7. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: structured, responsive, accessible and maintainable styles with a defined responsibility.

### Modify Styles

Prerequisite: the existing styles, modification requirements, task scope and modification authorization are defined.

1. Examine affected styles, custom properties, themes, markup and dependencies.
2. Determine necessary changes according to [Style Stability][stability].
3. Apply changes according to applicable requirements of this standard.
4. Update affected declarations, states and comments.
5. Assess preservation of unaffected presentation, responsiveness, cascade behavior and accessibility.
6. Verify compliance with [Validation Criteria][validation] within established permissions.

Result: updated styles preserving the integrity of unaffected presentation and functionality.

## Validation Criteria

| Criterion             | Condition                                                                |
| --------------------- | ------------------------------------------------------------------------ |
| Principles            | All applicable [Principles][principles] are satisfied.                   |
| Compatibility         | Styles comply with [Compatibility][compatibility].                       |
| Architecture          | Organization complies with [Stylesheet Architecture][architecture].      |
| File Organization     | Files comply with [Stylesheet Organization][file-organization].          |
| Final Section         | The final section complies with [Final Section][final-section].          |
| Formatting            | Formatting complies with [CSS Formatting][formatting].                   |
| Global Styles         | Global files comply with [Global Styles][global-styles].                 |
| Selectors and Cascade | Requirements in [Selectors and Cascade][selectors] are satisfied.        |
| Custom Properties     | Custom properties comply with [Custom Properties][custom-properties].    |
| Colors and Units      | Values comply with [Colors and Units][colors-and-units].                 |
| Responsiveness        | Requirements in [Responsive Design][responsive-design] are satisfied.    |
| Interaction States    | States comply with [Interaction States][interaction-states].             |
| Accessibility         | Applicable requirements in [Accessibility][accessibility] are satisfied. |
| Performance           | Requirements in [Performance][performance] are satisfied.                |
| Stability             | Changes comply with [Style Stability][stability].                        |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Verification execution MUST comply with established permissions.
- Unexecuted checks MUST NOT be reported as successful.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[architecture]: #stylesheet-architecture
[global-stylesheets]: #global-stylesheets
[entry-point]: #style-entry-point
[file-responsibility]: #file-responsibility
[file-organization]: #stylesheet-organization
[headers]: #headers-and-sections
[final-section]: #final-section
[formatting]: #css-formatting
[spacious-css]: #spacious-css
[declarations]: #declarations
[property-order]: #property-organization
[global-styles]: #global-styles
[fonts]: #fonts
[root]: #root
[themes]: #themes
[icons]: #icons
[animation]: #animation
[normalize]: #normalize
[wrapper]: #wrapper
[scrollbars]: #scrollbars
[app]: #app
[additional-styles]: #additional-global-styles
[selectors]: #selectors-and-cascade
[custom-properties]: #custom-properties
[colors-and-units]: #colors-and-units
[responsive-design]: #responsive-design
[interaction-states]: #interaction-states
[accessibility]: #accessibility
[performance]: #performance
[stability]: #style-stability
[procedures]: #procedures
[create-styles]: #create-styles
[modify-styles]: #modify-styles
[validation]: #validation-criteria
[stylesheet-template]: ./templates/stylesheet.tmp.css
[entry-template]: ./templates/_style.tmp.css
[entry-example]: ./examples/_style.exm.css
[fonts-example]: ./examples/fonts.exm.css
[root-example]: ./examples/root.exm.css
[themes-example]: ./examples/themes.exm.css
[icons-example]: ./examples/icons.exm.css
[animation-example]: ./examples/animation.exm.css
[normalize-example]: ./examples/normalize.exm.css
[wrapper-example]: ./examples/wrapper.exm.css
[scrollbars-example]: ./examples/scrollbars.exm.css
[app-example]: ./examples/app.exm.css
[buttons-example]: ./examples/buttons.exm.css
[component-example]: ./examples/component.exm.css
[w3c-css]: https://www.w3.org/Style/CSS/
[wcag]: https://www.w3.org/TR/WCAG22/
[mdn-css]: https://developer.mozilla.org/en-US/docs/Web/CSS
[bem-naming]: https://en.bem.info/methodology/naming-convention/
