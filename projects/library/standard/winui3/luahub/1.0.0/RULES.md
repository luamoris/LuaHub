---
version: "1.0.0"
language: en
---

# WinUI 3

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [UI Organization][ui-organization]
   - [Local Entity Structure][local-entity-structure]
   - [Presentation and Logic][presentation-and-logic]
- [XAML Organization][xaml-organization]
   - [File Format][file-format]
   - [Spacious XAML][spacious-xaml]
   - [Attribute Organization][attribute-organization]
   - [Compiled and Runtime XAML][compiled-and-runtime-xaml]
- [Controls and Composition][controls-and-composition]
   - [Control Selection][control-selection]
   - [Control Templates and Styles][control-templates-and-styles]
   - [Visual States and Motion][visual-states-and-motion]
- [Properties and Data Binding][properties-and-data-binding]
   - [Dependency Properties][dependency-properties]
   - [Binding Contracts][binding-contracts]
   - [Converters and Commands][converters-and-commands]
- [Layout and Adaptive UI][layout-and-adaptive-ui]
- [Themes and Resources][themes-and-resources]
   - [Resource Ownership][resource-ownership]
   - [Theme Resolution][theme-resolution]
   - [Dictionary Composition][dictionary-composition]
- [Windowing and Navigation][windowing-and-navigation]
   - [Windows and Native Integration][windows-and-native-integration]
   - [Navigation and Transient UI][navigation-and-transient-ui]
- [Lifecycle][lifecycle]
   - [Initialization and Attachment][initialization-and-attachment]
   - [Events and Cleanup][events-and-cleanup]
- [Threading and Asynchrony][threading-and-asynchrony]
   - [UI Thread Access][ui-thread-access]
   - [C++/WinRT][cwinrt]
   - [C#][c]
   - [Operation Ownership][operation-ownership]
- [Input and Interaction][input-and-interaction]
- [Accessibility][accessibility]
- [Assets and Localization][assets-and-localization]
- [Deployment and Integration][deployment-and-integration]
- [Security][security]
- [Performance and Diagnostics][performance-and-diagnostics]
- [Documentation and Testing][documentation-and-testing]
- [Implementation Stability][implementation-stability]
- [Procedures][procedures]
   - [Create a Visual Entity][create-a-visual-entity]
   - [Modify a Visual Entity][modify-a-visual-entity]
   - [Extend a Theme][extend-a-theme]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                | Definition                                                                       |
| ------------------- | -------------------------------------------------------------------------------- |
| WinUI 3             | Windows App SDK user interface framework using Microsoft.UI.Xaml.                |
| Windows App SDK     | Windows desktop application development libraries and runtime infrastructure.    |
| XAML                | Declarative markup for UI objects and resources.                                 |
| Compiled XAML       | Markup processed by the XAML build toolchain with generated connection code.     |
| Runtime XAML        | Markup parsed into objects during execution.                                     |
| Code-behind         | Implementation associated with a XAML document.                                  |
| UserControl         | A reusable composite visual element.                                             |
| Templated Control   | A control whose visual representation is supplied through a control template.    |
| Dependency Property | A property managed by the XAML property system.                                  |
| Attached Property   | A property exposed through an owner and set on another object.                   |
| Binding             | A declared relationship between a source value and a target property.            |
| Resource Dictionary | A keyed collection of reusable XAML resources.                                   |
| Semantic Token      | A named resource representing a visual purpose rather than an arbitrary literal. |
| Visual State        | A named presentation state of an element or control.                             |
| XamlRoot            | The context associated with a XAML content tree.                                 |
| DispatcherQueue     | A queue dispatching work on its associated thread.                               |
| AppWindow           | Windows App SDK abstraction for a native application window.                     |
| HWND                | Native Win32 window handle.                                                      |
| Effective Pixel     | XAML layout unit accounting for display scaling.                                 |
| UI Automation       | Windows accessibility infrastructure exposing semantic elements and operations.  |
| MRT Core            | Windows App SDK resource management infrastructure.                              |
| PRI                 | Package resource index produced by the resource build tools.                     |

## Principles

| Principle                | Requirement                                                                                                      |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Native First             | Supported native controls and public APIs MUST take precedence over unjustified custom implementations.          |
| Responsibility           | Visual composition, control behavior and independent application operations MUST have distinct responsibilities. |
| Explicit Contracts       | Properties, events, bindings and public control operations MUST have defined contracts.                          |
| Composition              | Reusable visual elements MUST use the simplest composition satisfying their requirements.                        |
| Single Source of Truth   | Shared resources and state MUST have authoritative owners.                                                       |
| Theme Integrity          | Visual resources MUST comply with [Themes and Resources][themes-and-resources].                                  |
| Lifecycle Integrity      | UI objects and resources MUST comply with [Lifecycle][lifecycle].                                                |
| Thread Affinity          | UI access MUST comply with [Threading and Asynchrony][threading-and-asynchrony].                                 |
| Accessibility            | User interfaces MUST comply with [Accessibility][accessibility].                                                 |
| Adaptability             | Layout MUST account for available space, scaling and content variation.                                          |
| Portability of Contracts | Independent product logic MUST NOT depend on specific visual implementations without necessity.                  |
| Predictability           | State transitions and initialization MUST preserve established behavior.                                         |
| Minimal Complexity       | Additional wrappers, framework layers and generated mechanisms MUST have established purposes.                   |
| Stability                | Changes MUST preserve unaffected behavior and supported environments.                                            |

## Compatibility

- Projects MUST identify supported Windows versions, Windows App SDK versions, language projections, toolchains, processor architectures and deployment modes.
- Production implementations MUST use supported SDK releases; preview capabilities MUST NOT be introduced without explicit approval.
- API availability MUST be verified against both the selected SDK and target OS. Required optional capabilities MUST have defined fallback or unsupported-environment behavior.
- C++/WinRT and C# MUST be supported as alternative implementation languages; a project MUST NOT require both solely for compliance with this standard.
- Microsoft.UI.Xaml and Windows App SDK contracts MUST take precedence over superficially similar WPF, WinUI 2 or UWP APIs.
- Existing WinRT types in Windows namespaces MUST be used where their actual contracts apply.
- SDK upgrades and migration of existing UI implementations MUST remain within approved scope.
- Generated files MUST NOT be manually edited to repair authored source contracts.
- Framework-required filenames, metadata, project item types and generated declarations MUST retain their prescribed formats.

| Reference       | Documentation                                   |
| --------------- | ----------------------------------------------- |
| Platform        | [Windows App SDK][sdk-reference]                |
| Controls        | [Templated Controls][controls-reference]        |
| Property System | [Dependency Properties][properties-reference]   |
| Binding         | [Data Binding][binding-reference]               |
| Resources       | [Resource Dictionaries][resources-reference]    |
| Themes          | [Theme Resources][themes-reference]             |
| Windowing       | [Windowing Overview][windowing-reference]       |
| Threading       | [DispatcherQueue][dispatcher-reference]         |
| Coroutines      | [C++/WinRT Asynchrony][coroutines-reference]    |
| Localization    | [MRT Core Localization][localization-reference] |
| Deployment      | [Deployment Overview][deployment-reference]     |

## Resources

| Resource | File                                             |
| -------- | ------------------------------------------------ |
| Template | [component.tmp.xaml][component-tmp-xaml]         |
| Template | [component.tmp.xaml.cpp][component-tmp-xaml-cpp] |
| Template | [component.tmp.xaml.cs][component-tmp-xaml-cs]   |
| Template | [component.tmp.xaml.h][component-tmp-xaml-h]     |
| Template | [dictionary.tmp.xaml][dictionary-tmp-xaml]       |
| Example  | [adaptive.exm.xaml][adaptive-exm-xaml]           |
| Example  | [architecture.exm.txt][architecture-exm-txt]     |
| Example  | [async.exm.cpp][async-exm-cpp]                   |
| Example  | [binding.exm.xaml][binding-exm-xaml]             |
| Example  | [component.exm.idl][component-exm-idl]           |
| Example  | [component.exm.xaml][component-exm-xaml]         |
| Example  | [component.exm.xaml.cpp][component-exm-xaml-cpp] |
| Example  | [component.exm.xaml.cs][component-exm-xaml-cs]   |
| Example  | [component.exm.xaml.h][component-exm-xaml-h]     |
| Example  | [lifecycle.exm.cpp][lifecycle-exm-cpp]           |
| Example  | [localization.exm.resw][localization-exm-resw]   |
| Example  | [runtime.exm.cpp][runtime-exm-cpp]               |
| Example  | [styles.exm.xaml][styles-exm-xaml]               |
| Example  | [template.exm.xaml][template-exm-xaml]           |
| Example  | [theme.exm.xaml][theme-exm-xaml]                 |
| Example  | [tokens.exm.xaml][tokens-exm-xaml]               |

- Templates MUST be completed according to the actual entity contract.
- Examples MUST be adapted to project namespaces, resource paths, projection conventions, SDK versions and build metadata before use.
- Related example files illustrate a single control in alternative language projections; C# and C++ variants MUST NOT be compiled into the same runtime class.
- Focused examples MUST NOT be treated as complete buildable applications.

## UI Organization

### Local Entity Structure

- Each independent visual entity MUST have a cohesive implementation location within the established project structure.
- Compiled XAML, authored code-behind and required IDL declarations MUST belong to the same entity.
- Independent visual entities MUST use PascalCase names except where framework contracts prescribe other names.
- View, Window, Dialog, Flyout, Provider and other responsibility suffixes MUST be used when they clarify actual roles; ordinary controls MUST NOT receive mandatory suffixes without purpose.
- A composite control MUST keep private supporting components and local contracts with its implementation.
- View-specific sections MUST remain with their owning view; independent reusable controls MUST have independent locations.
- Generated projection files and compiled markup MUST remain in tool-managed output locations.
- Project-wide directory layout, build profiles and release artifact organization MUST follow the established project architecture rather than this standard.

| Entity                           | Typical authored files                                                                                   |
| -------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Compiled C++/WinRT control       | `InfoCard.xaml`, `InfoCard.xaml.h`, `InfoCard.xaml.cpp`, `InfoCard.idl` when required by the projection. |
| Compiled C# control              | `InfoCard.xaml`, `InfoCard.xaml.cs`.                                                                     |
| Runtime XAML C++ control wrapper | `InfoCard.xaml`, `InfoCard.hpp`, `InfoCard.cpp` when independently loaded.                               |
| Resource dictionary              | `ThemeResources.xaml`; code-behind only when required.                                                   |
| Templated control                | Control implementation, required projection declarations and associated style/template resources.        |

### Presentation and Logic

- Code-behind MUST be limited to view composition, UI state, event adaptation, interaction and lifecycle responsibilities unless additional logic belongs directly to the control contract.
- Independent product operations, persistence, network operations and platform integration MUST reside with their established owners.
- UI entities MUST consume defined public contracts instead of internal subsystem implementation details.
- Shared state MUST have explicit ownership and update mechanisms.
- View models, controllers, commands and dependency injection MUST be introduced only when they provide necessary responsibilities.
- MVVM MUST NOT be imposed on every control or project.
- UI-independent operations MUST remain testable without constructing a window when their contracts permit it.

## XAML Organization

### File Format

| Parameter            | Requirement                                   |
| -------------------- | --------------------------------------------- |
| Encoding             | UTF-8 without BOM unless required by tooling. |
| Line Endings         | LF.                                           |
| Indentation          | Three spaces per nesting level.               |
| Quotes               | Double quotes for attributes.                 |
| Self-closing Element | `<Element/>` for a single-line element.       |
| Final Newline        | One terminating newline.                      |

- XML declarations, when present, MUST precede comments and markup.
- Independent authored XAML files MUST contain a concise file header identifying their role, name and purpose.
- File headers MUST use XML comments and the project comment language; comment content MUST comply with XML restrictions.
- File headers MUST use the visual frame below, enclosing the role and name on one line and a concise description on a separate line.

```text
:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
```

- Framework-generated and third-party markup MUST NOT be reformatted solely for compliance.
- Significant text whitespace and markup extension syntax MUST be preserved.
- Namespaces MUST correspond to actual type resolution requirements; unused namespaces MUST NOT be retained without justification.
- The root element MUST declare required XML namespaces and framework directives.
- XAML names MUST be unique within their applicable namescope.

### Spacious XAML

| Area                                           | Blank Lines |
| ---------------------------------------------- | ----------: |
| Between the file header and root element       |           2 |
| At the inner boundaries of a complex container |           1 |
| Between independent visual sections            |           1 |
| Between independent property-element groups    |           1 |
| Between related homogeneous elements           |           0 |
| Inside a simple text element                   |           0 |
| Inside an attribute list                       |           0 |

- Spacing MUST apply at every nesting level without changing significant text content.
- Simple elements and related short property values MUST retain compact organization.
- Empty elements MUST NOT contain decorative blank lines.
- When multiple spacing rules apply, the largest applicable interval MUST be used without accumulation.
- Containers MUST NOT be introduced solely to achieve visual separation in source code.

### Attribute Organization

| Attribute Count | Format                     |
| --------------: | -------------------------- |
|     0 through 5 | Single line when readable. |
|       6 or more | One attribute per line.    |

| Order | Group                                                            |
| ----: | ---------------------------------------------------------------- |
|     1 | Namespace declarations.                                          |
|     2 | `x:Class`, `x:Name`, `x:Key`, `x:Uid` and other XAML directives. |
|     3 | Attached layout properties.                                      |
|     4 | Dimensions and constraints.                                      |
|     5 | Margin, padding and spacing.                                     |
|     6 | Alignment and flow.                                              |
|     7 | Style and template references.                                   |
|     8 | Appearance and typography.                                       |
|     9 | Content, values and data sources.                                |
|    10 | Functional states and behavior.                                  |
|    11 | Automation and accessibility.                                    |
|    12 | Event handlers.                                                  |

- Attribute counts MUST include namespace declarations and attached properties.
- Complex values MUST be wrapped when necessary without altering their semantics.
- Multiline closing `>` or `/>` MUST occupy its own line at the opening element indentation.
- Binding expressions MUST be positioned according to the target property's semantic responsibility.
- Attribute placement MUST preserve framework requirements and initialization semantics.
- Equivalent property-element representations MUST be selected when they clarify complex values or are required by the property contract.
- Attributes MUST NOT be duplicated or sorted exclusively alphabetically.

### Compiled and Runtime XAML

- Compiled XAML MUST be the baseline for new visual entities when the build environment supports it.
- `x:Class`, named elements, generated bindings and event connections MUST correspond to authored implementation declarations.
- Initialization MUST use the generated mechanism appropriate to the language projection.
- Runtime XAML MUST be limited to established runtime composition or embedding needs.
- Runtime markup MUST use only constructs supported by its actual parser, namespace context and object graph.
- Runtime XAML MUST NOT assume generated fields, compiled `x:Bind`, generated event connections or compiled code-behind are available.
- `XamlReader.Load` MUST NOT be used with untrusted markup. Runtime theme application MUST use supported resource or programmatic mechanisms rather than assuming `ThemeResource` works inside loaded strings.
- Named runtime elements MUST be resolved within their actual namescope, checked for expected types and handled when absent.
- Runtime event subscriptions MUST be owned and released by the corresponding wrapper.
- Existing runtime XAML MUST NOT be migrated to compiled XAML without authorization.

## Controls and Composition

### Control Selection

| Mechanism         | Responsibility                                                           |
| ----------------- | ------------------------------------------------------------------------ |
| Native control    | Established interaction, presentation and accessibility behavior.        |
| UserControl       | Reusable composition of related visual elements.                         |
| Templated Control | Reusable behavior with independently replaceable presentation.           |
| Page              | Navigation-oriented screen when the navigation contract requires it.     |
| Window            | Native desktop window and its content lifecycle.                         |
| ContentDialog     | Modal interaction associated with a XAML content root.                   |
| Flyout            | Contextual, transient interaction associated with an appropriate anchor. |

- Standard controls MUST be used when their public contracts satisfy requirements.
- UserControl MUST be selected for reusable compositions that do not require independent template replacement.
- Custom templated controls MUST have a defined behavioral contract and default template.
- Control inheritance MUST be justified by actual behavior or extension requirements.
- Ordinary layout composition MUST NOT be replaced by custom controls solely to group markup.
- Reusable components MUST expose meaningful properties, events or operations rather than their internal visual elements.
- Event and property names required by WinRT projections MUST preserve prescribed naming.
- Public control APIs MUST document mutability, units, ownership, lifecycle and thread requirements when significant.

### Control Templates and Styles

- Styles MUST target compatible control types and use stable semantic keys when explicit selection is required.
- Implicit styles MUST have intentional scope and MUST NOT unintentionally alter unrelated controls.
- ControlTemplate, DataTemplate and ItemsPanelTemplate MUST be selected according to their respective presentation responsibilities.
- Default custom control templates MUST be discoverable through the framework's resource and style lookup mechanisms, including `Themes/Generic.xaml` where applicable.
- `DefaultStyleKey`, template target type and projected runtime type MUST correspond.
- `TemplateBinding` MUST be used for compatible one-way template property relationships; other binding requirements MUST use supported mechanisms.
- Template parts MUST have documented names, expected types and required or optional status.
- `OnApplyTemplate` MUST account for repeated template application, detach obsolete part subscriptions and handle absent optional parts.
- Customization MUST preserve necessary focus, disabled, pointer, selection, checked and automation behavior of the original control.
- Framework templates MUST NOT be copied wholesale unless supported styling mechanisms are insufficient.
- Private framework visual trees and undocumented implementation interfaces MUST NOT be treated as stable extension contracts.

### Visual States and Motion

- Independent visual state dimensions MUST use corresponding VisualStateGroups when state management is required.
- State names MUST reflect actual behavioral conditions and preserve native control state contracts where applicable.
- `VisualStateManager` operations MUST use the correct control or element state mechanism and handle unsuccessful transitions when significant.
- Visual states MUST account for state precedence, default values and restoration of previous property values.
- Storyboards, transitions and composition animations MUST have defined ownership and completion behavior.
- Composition APIs MUST be used only where their capabilities are required and supported.
- Essential interaction MUST remain available when animation is disabled or interrupted.
- Reduced-motion preferences MUST be respected; animation MUST NOT be the sole representation of important information.
- Animations MUST NOT create unbounded work, retain closed windows or mutate unsupported framework internals.

## Properties and Data Binding

### Dependency Properties

- Dependency properties MUST be introduced when XAML property-system capabilities such as binding, styling, animation or value precedence are required.
- Ordinary language properties MUST be used when property-system behavior is unnecessary.
- Registered name, owner type, property type, wrapper and metadata MUST describe the same contract.
- Defaults MUST be compatible with the registered property type and MUST NOT accidentally share mutable state between instances.
- Registration MUST occur before dependent property access and follow the selected projection's initialization requirements.
- Public wrappers MUST access the property system through `GetValue` and `SetValue`; essential change behavior MUST reside in property-system callbacks rather than only in wrapper setters.
- Property changes MUST account for value precedence, local values, bindings, style setters, animation and clearing of local values.
- Change callbacks MUST preserve invariants and prevent unintended recursive updates.
- Attached properties MUST provide compatible static accessors and define valid target objects.
- Read-only property behavior MUST use mechanisms supported by WinUI 3; WPF-only registration APIs MUST NOT be assumed available.
- Control internals MUST NOT overwrite a consumer's binding or local value without an established contract.

### Binding Contracts

| Mechanism         | Purpose                                                                                |
| ----------------- | -------------------------------------------------------------------------------------- |
| `Binding`         | Runtime binding with source resolution through DataContext or another declared source. |
| `x:Bind`          | Compiled binding with source and types established by the compiled markup context.     |
| `TemplateBinding` | Optimized one-way relationship to a templated parent property.                         |
| `OneTime`         | Initial value transfer without ongoing change tracking.                                |
| `OneWay`          | Source-to-target updates.                                                              |
| `TwoWay`          | Source-to-target and target-to-source updates according to the property contract.      |

- Binding source, target, type, mode and update timing MUST correspond to actual requirements.
- `x:Bind` defaults to OneTime and `Binding` defaults to OneWay; implementations MUST explicitly select the mode when omission would obscure required behavior.
- Compiled bindings MUST use members visible to the selected compiler and projection; typed data templates MUST declare the required data type.
- `DataContext` MUST have a defined owner and inheritance scope.
- Reusable controls MUST NOT replace inherited DataContext solely to bind to their own properties when explicit sources suffice.
- `TwoWay` bindings MUST target writable properties and define validation and update behavior.
- Change notification MUST use supported mechanisms such as `INotifyPropertyChanged`, observable collections or dependency properties according to the source contract.
- C++/WinRT binding sources MUST expose necessary projected properties or supported runtime binding contracts.
- Collection changes and item changes MUST be distinguished; both notification mechanisms MUST be provided when required.
- Async-loaded OneTime values MUST have an established refresh mechanism or use an appropriate observable binding mode.
- Missing sources, null values, conversion failures and fallback behavior MUST be handled according to actual contracts.
- Binding diagnostics MUST NOT be suppressed as a substitute for correcting incorrect paths or types.

### Converters and Commands

- Value converters MUST implement necessary presentation transformations, not independent product operations.
- Conversion inputs and outputs MUST preserve declared type, null and failure semantics.
- `ConvertBack` MUST be implemented only for supported reverse conversion contracts; unsupported directions MUST use appropriate failure behavior.
- Commands MUST expose meaningful execution and availability semantics when command binding is required.
- Changes in command availability MUST notify consumers through the supported command mechanism.
- Event handlers MUST remain the simpler alternative when command infrastructure has no additional purpose.
- Converters and commands MUST NOT introduce hidden network, storage or unrelated state side effects.

## Layout and Adaptive UI

- XAML dimensions MUST be interpreted as effective pixels unless a specific API defines another unit.
- Layout MUST account for resizing, DPI changes, text scaling, localization, right-to-left flow and multiple monitors.
- `Grid` MUST be used when proportional or coordinated rows and columns are required; stack layouts MUST be used for suitable sequential content.
- Absolute positioning MUST be limited to interfaces whose behavior genuinely requires coordinates.
- Auto and star sizing, minimum and maximum constraints, alignment and scrolling MUST be chosen according to actual content requirements.
- Fixed dimensions MUST NOT clip essential content at supported scaling or localization settings.
- Responsive states MUST use actual available space and appropriate triggers or measured layout logic.
- Breakpoints MUST be determined by UI requirements; web CSS breakpoint values MUST NOT be imposed on WinUI layouts.
- `AdaptiveTrigger` and other state triggers MUST be used only within their supported sizing and state scopes.
- Scroll containers MUST have defined orientation, sizing and focus behavior.
- Nested scroll containers MUST NOT interfere with intended input, measurement or virtualization behavior.
- Repeated data presentation MUST use suitable list or repeater controls when ordinary composition is insufficient.
- `ItemsRepeater` MUST NOT be assumed to provide selection, keyboard navigation or scrolling contracts that it does not supply itself.
- Virtualization MUST preserve item identity, recycled element cleanup and required focus behavior.

## Themes and Resources

### Resource Ownership

- Shared visual values MUST have one authoritative source in the established theme or resource area.
- Global resource dictionaries MUST provide shared resources; local resources MUST remain with their owning visual entity.
- `ThemeResources.xaml` or an established equivalent MUST provide a defined theme integration point when shared custom theme resources exist.
- Dictionaries MUST be subdivided only when distinct responsibilities or reuse justify separation.
- UI entities MUST consume semantic tokens instead of repeating global colors, brushes, dimensions or typography literals.
- Cross-technology theme values MUST have one authoritative representation or a defined generation mapping when WinUI coexists with native rendering.
- Generated resource dictionaries MUST remain distinguishable from authored sources.

| Resource Group         | Responsibility                                          |
| ---------------------- | ------------------------------------------------------- |
| Surfaces               | Backgrounds and visual layers.                          |
| Text                   | Primary, secondary and disabled text.                   |
| Borders                | Separators, outlines and focus boundaries.              |
| Accents                | Brand and interactive emphasis.                         |
| Status                 | Success, warning, error and informational presentation. |
| Interaction            | Pointer, pressed, selected and disabled states.         |
| Typography             | Font families, sizes, weights and line metrics.         |
| Spacing and Dimensions | Shared layout distances and control sizes.              |
| Geometry               | Corner radii and other shared shape parameters.         |
| Motion                 | Shared durations and transitions when required.         |

### Theme Resolution

- Light, Dark and HighContrast resource behavior MUST be defined for custom semantic resources according to their actual usage.
- System theme preference MUST be distinguished from explicit Light and Dark selections.
- High contrast MUST preserve system accessibility colors and MUST NOT be replaced by an ordinary dark palette.
- `ResourceDictionary.ThemeDictionaries` keys MUST use supported theme names and fallback behavior.
- Theme-dependent consumers MUST use `ThemeResource` where dynamic resolution is required and supported.
- `StaticResource` MUST be used for resources whose resolved values do not require dynamic theme lookup.
- References within theme dictionaries MUST account for the framework's lookup rules, including system-dependent high-contrast resources.
- Runtime changes MUST use supported theme properties and resource lookup mechanisms; immutable application-level theme settings MUST NOT be treated as freely mutable runtime controls.
- Per-window or per-root theme overrides MUST preserve correct effective theme behavior.
- Theme changes MUST update all applicable custom visuals, including native surfaces when present.

### Dictionary Composition

- `XamlControlsResources` MUST be included when required by the selected WinUI control configuration and merged before corresponding application overrides.
- Resource references MUST resolve in the required scopes and declaration order.
- Merged dictionary ordering MUST preserve dependencies and intentional overrides.
- Duplicate resource keys MUST NOT obscure the authoritative definition; intentional overrides MUST have defined scope.
- Resource keys MUST use meaningful PascalCase names consistent with their types and purposes.
- Reusable UIElement instances MUST NOT be shared between multiple visual parents through dictionary entries; templates or factories MUST be used when distinct elements are required.
- Dictionary source URIs MUST correspond to actual build item and package resource locations.
- Resource loading failures MUST have defined diagnostic and recovery behavior.

## Windowing and Navigation

### Windows and Native Integration

- Each Window MUST have a defined owner, creation mechanism, activation behavior and closure contract.
- The application MUST retain window references for their required lifetimes and release them when no longer needed.
- `Window`, `AppWindow` and HWND MUST be used according to their respective XAML, window-management and native contracts.
- Interop handles MUST be obtained through supported mechanisms; borrowed handles MUST NOT be destroyed by non-owners.
- Window position and size operations MUST distinguish physical screen coordinates from XAML effective pixels.
- Saved placements MUST account for monitor availability, work areas, DPI and invalid historical coordinates.
- Presenters MUST be selected according to actual window modes and supported capabilities.
- Custom title bars MUST preserve drag regions, caption controls, system menu access, keyboard operation and scaling.
- Native message hooks and subclass procedures MUST have defined lifetimes and MUST be removed before associated resources become invalid.
- Window instances MUST NOT be assumed interchangeable with visual elements or treated as a global current window.
- Multi-window operations MUST identify their actual target window, XamlRoot and dispatcher.

### Navigation and Transient UI

- Navigation MUST use the simplest mechanism satisfying screen identity, history and state requirements.
- Frame, Page and NavigationView MUST be used according to their actual contracts when selected.
- Navigation state MUST have one authoritative owner; navigation controls MUST remain synchronized with the selected destination.
- Navigation arguments MUST have defined types and lifetimes.
- Back navigation, cancellation, repeated navigation and page caching MUST preserve required state and resource behavior.
- Dialogs MUST use the XamlRoot associated with their actual hosting content when required by WinUI 3.
- Concurrent modal requests MUST be coordinated according to framework restrictions and user interaction requirements.
- Flyouts and popups MUST have defined anchors, dismissal and focus restoration behavior.
- Transient UI MUST NOT outlive its owning window or relevant visual context.

## Lifecycle

### Initialization and Attachment

- Constructors MUST establish valid object state before exposing it to consumers.
- Generated initialization MUST complete before named elements or generated binding connections are accessed.
- `Loaded` and `Unloaded` MUST be treated as repeatable visual attachment events, not as guaranteed construction or destruction events.
- Attachment-dependent work MUST support repeated attachment and detachment without duplicate subscriptions.
- Template application MUST comply with [Control Templates and Styles][control-templates-and-styles].
- Resource acquisition MUST have a corresponding release mechanism at the appropriate lifecycle boundary.
- UI state restoration MUST occur only when required source data and visual context are available.

### Events and Cleanup

- Event subscriptions MUST have identifiable owners and release conditions.
- C++/WinRT event tokens, revokers and weak references MUST be selected according to publisher and subscriber lifetimes.
- Automatic revocation MUST NOT be assumed supported by every event source; explicit revocation MUST be used when required.
- C# subscriptions to longer-lived publishers MUST be removed when their owners cease to need them.
- Timers, observers, native hooks, collection subscriptions and queued work MUST be stopped or invalidated when their ownership ends.
- Cleanup MUST be idempotent where repeated lifecycle notifications are possible.
- Callback execution already in progress MUST be accounted for even after subscription removal.
- Strong references MUST NOT create unintended retention cycles.
- Window closure MUST terminate or transfer responsibility for associated work and resources.

## Threading and Asynchrony

### UI Thread Access

- Thread-affine XAML objects MUST be accessed on their owning UI thread except for explicitly supported operations.
- Dispatch MUST target the queue associated with the actual UI owner.
- `DispatcherQueue.HasThreadAccess` or an equivalent supported check MUST be used when execution context is uncertain and access requires it.
- `TryEnqueue` results MUST be checked when queued work is necessary; rejection during shutdown MUST have defined handling.
- Enqueued callbacks MUST check relevant object validity and operation identity before applying results.
- Work on background threads MUST NOT directly mutate thread-affine UI objects or collections observed by UI consumers without supported synchronization.
- Synchronous waits on UI threads MUST NOT block operations requiring that same thread to complete.
- Applications MUST NOT shut down framework-owned dispatch queues independently of their established lifecycle.

### C++/WinRT

- Coroutines MUST define completion, failure and cancellation behavior according to their return contracts.
- Apartment transitions MUST use supported mechanisms and preserve the required thread context.
- Background operations MUST return to the correct UI dispatcher before accessing thread-affine objects.
- Coroutine parameters and captures MUST have sufficient lifetimes across suspension points; borrowed references MUST NOT be retained without a proven lifetime.
- `get_strong()` MUST be used only when keeping the implementation alive is required; `get_weak()` and checked weak references MUST be used when completion must not retain an obsolete owner.
- Weak resolution MUST occur before using the corresponding object and at an appropriate point after suspension or dispatch.
- `winrt::fire_and_forget` entry points MUST handle failures internally according to their non-awaitable contract.
- HRESULT failures MUST be translated or handled at defined responsibility boundaries.
- Projected WinRT objects MUST NOT be treated as universally agile.

### C#

- Awaitable operations MUST return Task, Task<T> or another supported contract appropriate to their use.
- `async void` MUST be limited to required event-handler or framework callback contracts with explicit failure handling.
- CancellationToken ownership and propagation MUST correspond to operation lifetimes.
- Continuation context MUST be established before UI access; code MUST NOT assume every awaited operation resumes on a UI thread.
- Dispatcher callbacks MUST have defined completion and failure handling when their results are needed by callers.
- Blocking `.Result` or `.Wait()` MUST NOT be used on the UI thread when they can block responsiveness or completion.

### Operation Ownership

- Long-running operations MUST define owner, initiation, completion, cancellation and error handling.
- Repeated operations MUST use cancellation, generation identifiers or another mechanism to reject obsolete results when ordering matters.
- Cancellation MUST NOT be assumed to stop all already queued callbacks.
- Pending, empty, successful and failed states MUST be represented when relevant to the interaction.
- Queues, timers and background tasks MUST have bounded resource usage and shutdown behavior.
- Exceptions MUST NOT escape callbacks whose contracts prohibit propagation.

## Input and Interaction

- Pointer, keyboard, touch and pen interactions MUST use supported public input events and control contracts.
- Routed events MUST preserve intended routing and handled-state behavior.
- Pointer capture MUST have a defined purpose and release behavior, including capture loss and cancellation.
- Drag and drop MUST validate transferred data and preserve correct source, target and cancellation semantics.
- Keyboard accelerators MUST have defined scope and conflict handling.
- Focus navigation MUST preserve logical ordering and actual control availability.
- Standard control behavior MUST NOT be overridden solely to reproduce a custom visual appearance.
- Cursor changes MUST use supported contracts appropriate to the selected SDK.
- System-wide hotkeys, hooks and native input operations MUST remain within their established platform integration responsibilities.
- Essential operations MUST NOT depend exclusively on hovering, dragging or a particular pointer device when accessible alternatives are required.

## Accessibility

- Interactive controls MUST expose meaningful accessible names and applicable UI Automation roles, states, values and operations.
- Native controls MUST retain supported automation patterns and keyboard behavior.
- Custom controls MUST provide appropriate AutomationPeer implementations when inherited automation contracts are insufficient.
- AutomationProperties MUST supplement actual semantics rather than conceal incorrect control behavior.
- Focus indicators MUST remain visible and distinguishable in supported themes.
- Dialogs MUST establish suitable initial focus, keyboard interaction, dismissal and focus restoration.
- Dynamic status and validation feedback MUST use supported accessible notifications when required.
- Text scaling, contrast themes, color-independent status representation and reduced motion MUST be respected.
- Localization MUST include accessible names, help text and other user-visible automation strings.
- Disabled, hidden and removed elements MUST preserve correct focus and automation behavior.
- Accessibility verification MUST account for keyboard-only interaction, Narrator and applicable UI Automation clients.
- Visual similarity to a native control MUST NOT be treated as evidence of equivalent accessibility.

## Assets and Localization

- Source images, fonts, icons, strings and other assets MUST reside in established resource locations.
- URI schemes, package-relative paths, resource identifiers and build actions MUST correspond to the actual deployment environment.
- Image dimensions and decode sizes MUST account for display scale and memory requirements.
- Icons MUST retain suitable contrast, scaling and accessible descriptions where meaningful.
- Font availability, redistribution rights and fallback behavior MUST be established.
- User-visible strings MUST use the project's localization mechanism when localization is required.
- MRT Core `.resw` resources MUST use stable keys and valid supported language tags.
- `x:Uid` identifiers and resource property suffixes MUST correspond to actual XAML properties and applicable namescopes.
- Programmatic resource retrieval MUST use the appropriate resource manager, map and context for the selected deployment.
- Generated PRI files MUST remain build outputs and MUST NOT replace authoritative source resources.
- Supported languages and package resource declarations MUST remain consistent where applicable.
- Missing translations, default language and fallback behavior MUST have defined handling.
- Runtime language changes MUST have a defined refresh or reconstruction strategy; changes to a resource context MUST NOT be assumed to automatically update all existing UI.
- Formatting of dates, numbers and pluralized messages MUST follow the selected locale and content contract.
- Right-to-left presentation MUST account for FlowDirection, directional icons and mixed-direction text.

## Deployment and Integration

- The selected Windows App SDK runtime and packaging configuration MUST be documented and consistent with supported capabilities.
- Packaging identity and runtime dependency strategy MUST be treated as separate configuration dimensions.
- Packaged, packaged-with-external-location and unpackaged applications MUST account for their actual identity, activation and resource lookup contracts.
- Framework-dependent deployment MUST provide required framework dependencies and initialization according to the selected application model.
- Self-contained deployment MUST include required runtime components and define servicing responsibility; it MUST NOT be assumed to eliminate every external dependency.
- Bootstrap initialization MUST occur before dependent APIs when required; framework-owned initialization MUST NOT be duplicated.
- Activation, single-instance redirection, file and protocol associations MUST use supported mechanisms and handle relevant failure cases.
- Runtime architecture, Windows version, package identity and required capabilities MUST be checked against the selected deployment mode.
- Private and production configurations MUST preserve established differences in identity, privileges, diagnostics and commerce behavior.
- Test-only capabilities MUST NOT enter production artifacts unintentionally.
- Signing and distribution MUST follow the established packaging process; private signing keys MUST NOT be distributed.
- Installed application behavior MUST NOT be inferred solely from successful execution in a development environment.

## Security

- External data MUST be validated before it affects UI, native calls, resource loading or protected operations.
- Untrusted text MUST remain data and MUST NOT be interpreted as executable XAML or code.
- File and URI operations MUST enforce their intended access boundaries and validate external destinations.
- Native handle and interop operations MUST use correct ownership and access contracts.
- Authorization MUST be enforced by responsible operations rather than hidden or disabled controls alone.
- Application privileges and manifest capabilities MUST be limited to actual requirements.
- WebView2 integration MUST restrict navigation, host-object exposure, web messaging and external content according to its trust boundary.
- Clipboard, drag-and-drop, file picker and activation inputs MUST be treated as external data.
- Sensitive content MUST NOT be exposed through logs, diagnostic UI, automation properties or distributed resources without authorization.
- Error presentation MUST NOT expose private implementation details unnecessarily.

## Performance and Diagnostics

- Optimization MUST correspond to actual startup, responsiveness, memory and rendering requirements.
- Startup MUST avoid unrelated synchronous I/O and unnecessary construction of inactive screens.
- Expensive work MUST remain off the UI thread when its contract permits background execution.
- UI updates MUST account for update frequency, layout invalidation and collection notification cost.
- Reusable resources MUST be shared when their ownership and thread contracts permit it.
- Large collections MUST use appropriate virtualization when required by measured or established workloads.
- Image decoding and caching MUST account for actual presentation sizes and bounded memory usage.
- Animation and composition work MUST preserve responsiveness and release resources when no longer needed.
- Diagnostics MUST distinguish startup, first meaningful presentation, interaction latency and background completion when these metrics are relevant.
- Measurements MUST identify runtime version, build configuration, hardware or display conditions and applicable instrumentation limitations.
- Diagnostic work MUST NOT materially distort measured behavior without disclosure.
- Custom caching, pooling and low-level rendering MUST NOT be introduced without an established need.
- Performance improvements MUST NOT be claimed without actual measurements.

## Documentation and Testing

- Public control properties, events, methods and template parts MUST have documented contracts.
- Code-behind documentation MUST use the established project comment language and the selected language's documentation syntax.
- Generated declarations MUST NOT receive manually maintained duplicate documentation.
- Significant resource keys, state names, binding sources and lifecycle constraints MUST be documented when consumers depend on them.
- New and modified entities MUST receive necessary verification resources according to approved task scope.
- Tests MUST distinguish pure logic, control behavior, UI automation and installed application scenarios.
- Control verification MUST cover applicable property changes, binding updates, template reapplication, repeated attachment and detachment, and resource cleanup.
- Visual verification MUST cover relevant themes, resizing, DPI, text scale, localization and focus states.
- Async verification MUST cover cancellation, stale results, dispatcher rejection and window closure when applicable.
- Installed verification MUST cover selected deployment modes, activation, resource resolution and production isolation.
- UI tests MUST coordinate shared desktop state when concurrent tests would interfere.
- Tests, builds, linters and analysis tools MUST NOT be executed without explicit authorization.
- Unexecuted checks MUST NOT be reported as successful.

## Implementation Stability

- Changes MUST remain within the approved task scope.
- Existing projection, deployment model and resource lookup contracts MUST be preserved unless modification is authorized.
- Changes to resource keys, binding paths, template parts and control properties MUST account for consumers.
- Changes to window lifetimes and asynchronous operations MUST account for queued callbacks, native resources and cancellation.
- Unaffected XAML, native controls and generated resources MUST NOT be reorganized or reformatted without justification and authorization.
- Framework migrations and architectural changes MUST NOT be introduced as incidental fixes.
- Affected documentation and verification resources MUST be updated when contracts change.

## Procedures

### Create a Visual Entity

Prerequisite: the visual purpose, projection, target SDK, established project structure and implementation authorization are defined.

1. Examine existing controls, resources and public contracts according to [UI Organization][ui-organization].
2. Select a control mechanism according to [Controls and Composition][controls-and-composition].
3. Define properties, events, bindings and state ownership according to [Properties and Data Binding][properties-and-data-binding].
4. Create authored markup and required implementation files according to [XAML Organization][xaml-organization].
5. Integrate layout, theme and accessibility behavior according to the applicable requirements.
6. Establish attachment, cleanup and asynchronous operation contracts according to [Lifecycle][lifecycle] and [Threading and Asynchrony][threading-and-asynchrony].
7. Prepare documentation and applicable verification resources according to [Documentation and Testing][documentation-and-testing].
8. Assess compliance with [Validation Criteria][validation-criteria] within established permissions.

Result: a cohesive visual entity with defined contracts, resource ownership and lifecycle behavior.

### Modify a Visual Entity

Prerequisite: the affected entity, existing consumers, requested changes and modification authorization are defined.

1. Examine affected markup, implementation, bindings, resources and lifecycle contracts.
2. Determine necessary changes according to [Implementation Stability][implementation-stability].
3. Apply the smallest changes satisfying the requested behavior.
4. Update affected contracts, styles, documentation and verification resources.
5. Assess preservation of unaffected presentation, accessibility and lifecycle behavior.
6. Assess compliance with [Validation Criteria][validation-criteria] within established permissions.

Result: an updated entity satisfying the requested changes without unintended contract modifications.

### Extend a Theme

Prerequisite: the visual requirement, existing resource ownership, supported themes and modification authorization are defined.

1. Examine existing semantic resources according to [Themes and Resources][themes-and-resources].
2. Reuse an existing token when its meaning matches the requirement.
3. Define new resources only when a distinct visual purpose exists.
4. Establish theme variants, fallback and dictionary dependency order.
5. Update consumers and any established generation mappings.
6. Prepare applicable theme, contrast and resource resolution checks.
7. Assess compliance with [Validation Criteria][validation-criteria] within established permissions.

Result: an authoritative semantic resource extension with defined resolution behavior.

## Validation Criteria

| Criterion     | Condition                                                                                                         |
| ------------- | ----------------------------------------------------------------------------------------------------------------- |
| Principles    | Applicable [Principles][principles] are satisfied.                                                                |
| Compatibility | SDK, OS and projection contracts comply with [Compatibility][compatibility].                                      |
| Organization  | Entity ownership complies with [UI Organization][ui-organization].                                                |
| XAML          | Markup complies with [XAML Organization][xaml-organization].                                                      |
| Controls      | Public contracts and templates comply with [Controls and Composition][controls-and-composition].                  |
| Binding       | Property registration and binding sources comply with [Properties and Data Binding][properties-and-data-binding]. |
| Layout        | Supported content and display conditions comply with [Layout and Adaptive UI][layout-and-adaptive-ui].            |
| Theme         | Resource keys, lookup and variants comply with [Themes and Resources][themes-and-resources].                      |
| Windows       | Window ownership, navigation and transient UI comply with [Windowing and Navigation][windowing-and-navigation].   |
| Lifecycle     | Attachment and cleanup comply with [Lifecycle][lifecycle].                                                        |
| Threading     | UI access and asynchronous operations comply with [Threading and Asynchrony][threading-and-asynchrony].           |
| Input         | Interaction complies with [Input and Interaction][input-and-interaction].                                         |
| Accessibility | Semantic and interaction requirements comply with [Accessibility][accessibility].                                 |
| Localization  | Resources and language behavior comply with [Assets and Localization][assets-and-localization].                   |
| Deployment    | Runtime and packaging contracts comply with [Deployment and Integration][deployment-and-integration].             |
| Security      | Boundaries comply with [Security][security].                                                                      |
| Performance   | Resource use and evidence comply with [Performance and Diagnostics][performance-and-diagnostics].                 |
| Verification  | Documentation and checks comply with [Documentation and Testing][documentation-and-testing].                      |
| Stability     | Modifications comply with [Implementation Stability][implementation-stability].                                   |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Successful compilation or rendering MUST NOT be presented as proof of functional correctness, accessibility or deployment compatibility.
- Verification results MUST distinguish executed checks, unexecuted checks and unresolved limitations.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[ui-organization]: #ui-organization
[local-entity-structure]: #local-entity-structure
[presentation-and-logic]: #presentation-and-logic
[xaml-organization]: #xaml-organization
[file-format]: #file-format
[spacious-xaml]: #spacious-xaml
[attribute-organization]: #attribute-organization
[compiled-and-runtime-xaml]: #compiled-and-runtime-xaml
[controls-and-composition]: #controls-and-composition
[control-selection]: #control-selection
[control-templates-and-styles]: #control-templates-and-styles
[visual-states-and-motion]: #visual-states-and-motion
[properties-and-data-binding]: #properties-and-data-binding
[dependency-properties]: #dependency-properties
[binding-contracts]: #binding-contracts
[converters-and-commands]: #converters-and-commands
[layout-and-adaptive-ui]: #layout-and-adaptive-ui
[themes-and-resources]: #themes-and-resources
[resource-ownership]: #resource-ownership
[theme-resolution]: #theme-resolution
[dictionary-composition]: #dictionary-composition
[windowing-and-navigation]: #windowing-and-navigation
[windows-and-native-integration]: #windows-and-native-integration
[navigation-and-transient-ui]: #navigation-and-transient-ui
[lifecycle]: #lifecycle
[initialization-and-attachment]: #initialization-and-attachment
[events-and-cleanup]: #events-and-cleanup
[threading-and-asynchrony]: #threading-and-asynchrony
[ui-thread-access]: #ui-thread-access
[cwinrt]: #cwinrt
[c]: #c
[operation-ownership]: #operation-ownership
[input-and-interaction]: #input-and-interaction
[accessibility]: #accessibility
[assets-and-localization]: #assets-and-localization
[deployment-and-integration]: #deployment-and-integration
[security]: #security
[performance-and-diagnostics]: #performance-and-diagnostics
[documentation-and-testing]: #documentation-and-testing
[implementation-stability]: #implementation-stability
[procedures]: #procedures
[create-a-visual-entity]: #create-a-visual-entity
[modify-a-visual-entity]: #modify-a-visual-entity
[extend-a-theme]: #extend-a-theme
[validation-criteria]: #validation-criteria
[component-tmp-xaml]: ./templates/component.tmp.xaml
[component-tmp-xaml-cpp]: ./templates/component.tmp.xaml.cpp
[component-tmp-xaml-cs]: ./templates/component.tmp.xaml.cs
[component-tmp-xaml-h]: ./templates/component.tmp.xaml.h
[dictionary-tmp-xaml]: ./templates/dictionary.tmp.xaml
[adaptive-exm-xaml]: ./examples/adaptive.exm.xaml
[architecture-exm-txt]: ./examples/architecture.exm.txt
[async-exm-cpp]: ./examples/async.exm.cpp
[binding-exm-xaml]: ./examples/binding.exm.xaml
[component-exm-idl]: ./examples/component.exm.idl
[component-exm-xaml]: ./examples/component.exm.xaml
[component-exm-xaml-cpp]: ./examples/component.exm.xaml.cpp
[component-exm-xaml-cs]: ./examples/component.exm.xaml.cs
[component-exm-xaml-h]: ./examples/component.exm.xaml.h
[lifecycle-exm-cpp]: ./examples/lifecycle.exm.cpp
[localization-exm-resw]: ./examples/localization.exm.resw
[runtime-exm-cpp]: ./examples/runtime.exm.cpp
[styles-exm-xaml]: ./examples/styles.exm.xaml
[template-exm-xaml]: ./examples/template.exm.xaml
[theme-exm-xaml]: ./examples/theme.exm.xaml
[tokens-exm-xaml]: ./examples/tokens.exm.xaml
[sdk-reference]: https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/
[controls-reference]: https://learn.microsoft.com/en-us/windows/apps/winui/winui3/xaml-templated-controls-cppwinrt-winui-3
[properties-reference]: https://learn.microsoft.com/en-us/windows/apps/develop/platform/xaml/custom-dependency-properties
[binding-reference]: https://learn.microsoft.com/en-us/windows/apps/develop/data-binding/data-binding-in-depth
[resources-reference]: https://learn.microsoft.com/en-us/windows/apps/develop/platform/xaml/xaml-resource-dictionary
[themes-reference]: https://learn.microsoft.com/en-us/windows/apps/develop/platform/xaml/xaml-theme-resources
[windowing-reference]: https://learn.microsoft.com/en-us/windows/apps/develop/ui/windowing-overview
[dispatcher-reference]: https://learn.microsoft.com/en-us/windows/apps/develop/dispatcherqueue
[coroutines-reference]: https://learn.microsoft.com/en-us/windows/apps/develop/cpp-winrt/concurrency-2
[localization-reference]: https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/mrtcore/localize-strings
[deployment-reference]: https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/deploy-overview
