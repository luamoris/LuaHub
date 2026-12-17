---
version: "1.0.0"
language: en
---

# Qt

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [Local Entity Organization][local-entity-organization]
- [Source Organization][source-organization]
- [QML Organization][qml-organization]
   - [Spacious QML][spacious-qml]
   - [Property and Object Order][property-and-object-order]
- [Application and Event Lifecycle][application-and-event-lifecycle]
- [Object Ownership][object-ownership]
- [Meta-object and Properties][meta-object-and-properties]
- [Signals and Slots][signals-and-slots]
- [Widgets][widgets]
- [Qt Quick and QML][qt-quick-and-qml]
   - [Bindings][bindings]
   - [Layout and Rendering][layout-and-rendering]
- [Models and Views][models-and-views]
- [Threads and Events][threads-and-events]
- [Input and Interaction][input-and-interaction]
- [Themes and Resources][themes-and-resources]
- [Localization][localization]
- [Accessibility][accessibility]
- [Data and External Operations][data-and-external-operations]
- [Build Integration and Deployment][build-integration-and-deployment]
- [Licensing][licensing]
- [Security][security]
- [Performance and Diagnostics][performance-and-diagnostics]
- [Documentation and Testing][documentation-and-testing]
- [Implementation Stability][implementation-stability]
- [Procedures][procedures]
   - [Create a Visual Entity][create-a-visual-entity]
   - [Create a Worker or Model][create-a-worker-or-model]
   - [Modify an Existing Entity][modify-an-existing-entity]
- [Validation Criteria][validation-criteria]

## Terminology

| Term            | Definition                                                              |
| --------------- | ----------------------------------------------------------------------- |
| Qt              | Cross-platform application framework.                                   |
| QObject         | Identity-bearing object supporting Qt meta-object and event mechanisms. |
| Meta-object     | Runtime description of signals, slots, properties and registered types. |
| Thread Affinity | Thread associated with a QObject.                                       |
| Signal          | Typed notification of an event or state change.                         |
| Slot            | Callable operation receiving a notification.                            |
| Event Loop      | Mechanism dispatching events, queued calls and timers.                  |
| Widget          | Visual element implemented with Qt Widgets.                             |
| QML             | Declarative language for object composition and bindings.               |
| Qt Quick        | Scene-based visual framework using QML.                                 |
| Binding         | Dependency relationship computing a property value.                     |
| Delegate        | Presentation of a model item.                                           |
| Model           | Interface exposing structured data and change notifications.            |
| QRC             | Qt resource collection definition.                                      |
| TS / QM         | Translation source and compiled translation formats.                    |
| Spacious QML    | Visual separation of independent QML semantic blocks.                   |

## Principles

| Principle              | Requirement                                                                      |
| ---------------------- | -------------------------------------------------------------------------------- |
| Native First           | Supported Qt mechanisms MUST take precedence over redundant alternatives.        |
| Responsibility         | Presentation, state and independent operations MUST preserve defined boundaries. |
| Ownership              | Object lifetimes MUST comply with [Object Ownership][object-ownership].          |
| Explicit Contracts     | Properties, signals and public operations MUST define their semantics.           |
| Single Source of Truth | Shared data and resources MUST have one authoritative owner.                     |
| Responsiveness         | Event processing MUST comply with [Threads and Events][threads-and-events].      |
| Composition            | Visual entities MUST use the simplest composition satisfying their requirements. |
| Predictability         | Bindings and model changes MUST preserve their notification contracts.           |
| Portability            | Platform dependencies MUST account for supported targets.                        |
| Accessibility          | User interfaces MUST comply with [Accessibility][accessibility].                 |
| Maintainability        | Changes MUST remain localized to affected responsibilities.                      |
| Security               | Execution and data access MUST comply with [Security][security].                 |

## Compatibility

- New implementations MUST select a supported Qt 6 release and compatible compiler, ABI and target platform.
- Required modules and minimum Qt versions MUST be established before implementation.
- Widgets and Quick MUST be selected according to actual interface requirements; neither is mandatory for every application.
- Mixed Widgets and Quick implementations MUST have defined rendering, focus, ownership and performance boundaries.
- Public Qt APIs MUST take precedence over private headers and implementation details.
- Version-specific APIs MUST be guarded or excluded for unsupported targets.
- Migration from Qt 5 or between incompatible toolchains MUST require authorization.
- Qt for Python and other language bindings MUST NOT be assumed to share C++ ownership contracts.
- Project-wide architecture MUST follow the selected project organization rather than a mandatory Qt-specific root tree.

| Reference | Documentation                      |
| --------- | ---------------------------------- |
| Qt        | [Qt documentation][qt-doc]         |
| Widgets   | [Qt Widgets][qt-widgets]           |
| QML       | [QML conventions][qml-conventions] |
| Objects   | [QObject][qobject]                 |
| Threads   | [Threads and QObjects][qt-threads] |
| Build     | [CMake integration][qt-cmake]      |
| Licensing | [Qt licensing][qt-license]         |

## Resources

| Resource | File                                                    |
| -------- | ------------------------------------------------------- |
| Template | [component.tmp.qml][templates-component-tmp-qml]        |
| Template | [widget.tmp.hpp][templates-widget-tmp-hpp]              |
| Template | [widget.tmp.cpp][templates-widget-tmp-cpp]              |
| Example  | [component.exm.qml][examples-component-exm-qml]         |
| Example  | [widget.exm.hpp][examples-widget-exm-hpp]               |
| Example  | [widget.exm.cpp][examples-widget-exm-cpp]               |
| Example  | [property.exm.hpp][examples-property-exm-hpp]           |
| Example  | [model.exm.hpp][examples-model-exm-hpp]                 |
| Example  | [delegate.exm.qml][examples-delegate-exm-qml]           |
| Example  | [threading.exm.cpp][examples-threading-exm-cpp]         |
| Example  | [worker-object.exm.txt][examples-worker-object-exm-txt] |
| Example  | [widgets-cmake.exm.txt][examples-widgets-cmake-exm-txt] |
| Example  | [quick-cmake.exm.txt][examples-quick-cmake-exm-txt]     |
| Example  | [resources.exm.qrc][examples-resources-exm-qrc]         |
| Example  | [localization.exm.ts][examples-localization-exm-ts]     |
| Example  | [theme.exm.qml][examples-theme-exm-qml]                 |
| Example  | [style.exm.qss][examples-style-exm-qss]                 |
| Example  | [deployment.exm.txt][examples-deployment-exm-txt]       |
| Example  | [open.exm.svg][examples-icons-open-svg]                     |

Templates MUST be completed according to actual entity contracts.
Examples MUST be adapted to actual filenames, dependencies and target versions before use. C++ header and implementation examples use their intended project filenames in include directives.
The `.ts` translation resource is a Qt Linguist XML file, not TypeScript.
Examples are independent illustrations, not a complete buildable project.

## Local Entity Organization

- Independent visual entities MUST have defined locations and public interfaces.
- Related implementation, markup and private supporting files MUST remain together unless toolchain contracts require another location.
- Reusable components MUST remain independent of specific pages or windows unless their contracts require such dependencies.
- Independent domain operations MUST NOT require QObject inheritance solely because the UI uses Qt.
- Generated files MUST remain outside authored source responsibilities.
- Empty files and directories MUST NOT be created solely to imitate a complete component structure.

| Entity                  | Local files when applicable                         |
| ----------------------- | --------------------------------------------------- |
| Widgets component       | `InfoCard.hpp`, `InfoCard.cpp`, `InfoCard.ui`       |
| QML component           | `InfoCard.qml` and local supporting QML files       |
| C++ QML type            | `DocumentModel.hpp`, `DocumentModel.cpp`            |
| Shared visual resources | QSS files, QML theme objects, resource declarations |

- Primary component filenames MUST correspond to their actual entity names.
- QML type filenames MUST begin with an uppercase letter when exposed as QML component types.
- Native generated filenames and framework naming requirements MUST retain their prescribed forms.
- Additional files MUST represent independent responsibilities rather than arbitrary line-count limits.

## Source Organization

- Authored C++, QML, QSS and XML text MUST use UTF-8 without BOM, LF and three-space indentation unless a tool or external format requires otherwise.
- Independent C++ files MUST identify their role, name, purpose and applicable public and significant internal contracts in a file header.
- C++ includes MUST be grouped by purpose; Qt library includes MUST be distinguished from local implementation dependencies.
- C++ blocks MUST use Allman braces and one blank line at the edges of non-empty function bodies.
- Qt-provided macros, generated declarations and external identifiers MUST retain their required syntax.
- Generated moc, uic, rcc, QML cache and compiled translation outputs MUST NOT be manually edited.
- Designer-managed files MUST retain editor-compatible representations.
- Formatting MUST NOT modify significant text, resource names or executable behavior.

## QML Organization

- QML files MUST use explicit imports corresponding to actual dependencies.
- Imports MUST precede the root object; required pragmas MUST occupy their valid positions.
- Independent files MUST have a concise multiline purpose header unless generated or externally maintained.
- Object types MUST use PascalCase; IDs, custom properties, functions and signals MUST use camelCase.
- IDs MUST be meaningful within their component scope; IDs MUST NOT be treated as globally visible names.
- Strings MUST use double quotes where equivalent; embedded JavaScript statements MUST use terminating semicolons when applicable.
- Object opening braces MUST appear on the declaration line.
- Properties MUST occupy separate lines; simple scalar expressions MUST remain compact.
- Complex object values and JavaScript handlers MUST be expanded when necessary for readability.
- Independent QML object declarations MUST NOT be placed on the same line solely to save space.

### Spacious QML

| Boundary                                       | Blank lines |
| ---------------------------------------------- | ----------: |
| Between imports and root object                |           2 |
| Between independent child objects              |           1 |
| Between semantic property groups               |           1 |
| Inside edges of complex object bodies          |           1 |
| Inside edges of multiline JavaScript functions |           1 |
| Between related simple properties              |           0 |
| Inside empty objects                           |           0 |

- Spacing MUST apply at every nesting level without accumulating overlapping intervals.
- Simple compact object values MUST retain readable organization.
- Whitespace in string values and other significant content MUST be preserved.
- Decorative separators MUST NOT be inserted between ordinary properties.

### Property and Object Order

| Order | Group                                                                |
| ----: | -------------------------------------------------------------------- |
|     1 | `id` and public property declarations, aliases, required properties. |
|     2 | Signals and independent functions.                                   |
|     3 | Geometry, anchors and layout properties.                             |
|     4 | Appearance, text and configuration.                                  |
|     5 | Bindings, state-dependent values and handlers.                       |
|     6 | Child objects, states, transitions and animations.                   |

- Groups MUST be organized by purpose; non-applicable groups MUST be omitted.
- Required syntax, initialization dependencies and stacking order MUST take precedence over cosmetic organization.
- Parent and external object references MUST be explicit where implicit scope could be ambiguous.
- Required input properties MUST be declared with `required` when instantiation cannot be valid without them.
- Specific property types MUST take precedence over `var` when they express the actual contract.
- Complex data processing MUST NOT be embedded in visual property expressions without necessity.

## Application and Event Lifecycle

- Exactly one appropriate application object MUST be constructed before dependent GUI objects: QCoreApplication for non-GUI applications, QGuiApplication for Quick-only GUI applications, QApplication for Widgets.
- Application arguments and configuration needed before construction MUST be established at the required time.
- Main window creation, engine initialization and event-loop entry MUST have defined failure behavior.
- Object teardown MUST precede destruction of infrastructure on which it depends.
- QML engine creation failures and root object loading failures MUST be detected.
- Closing a window MUST NOT be assumed to destroy all associated objects.
- Application shutdown MUST account for pending work, queued calls, timers and owned resources.
- Nested event loops and manual processEvents calls MUST NOT be used as substitutes for responsive asynchronous design without a defined reentrancy contract.

## Object Ownership

- Each QObject MUST have one authoritative lifetime mechanism: parent ownership, automatic storage or another explicit owner.
- Parent-owned objects MUST NOT have competing smart-pointer owners that independently destroy them.
- Stack objects assigned parents MUST account for destruction order; parent destruction MUST NOT attempt to delete a still-live stack child.
- QObject identity types MUST NOT be copied as ordinary values.
- Borrowed QObject references MUST have valid lifetime guarantees; QPointer MUST be used when guarded non-owning observation is required.
- QPointer MUST NOT be treated as ownership or synchronization.
- QObject parentage and visual parentage MUST be distinguished for QQuickItem.
- Reparenting MUST preserve ownership, thread affinity and visual behavior.
- Destruction MUST occur through a mechanism valid for the object's affinity and pending event lifecycle.
- Deferred deletion MUST use deleteLater when required; shutdown MUST account for when deferred events can be processed.
- Objects exposed to QML MUST have a defined ownership policy consistent with QQmlEngine semantics.
- QML-created objects and dynamically created delegates MUST have defined release mechanisms.
- External resource handles MUST use release mechanisms corresponding to acquisition.
- Destruction notifications MUST NOT be used to access already destroyed derived state.

## Meta-object and Properties

- Q_OBJECT MUST be used in QObject subclasses requiring their own meta-object features.
- Q_GADGET MUST be used only for value types requiring supported meta-object capabilities without QObject identity.
- Q_PROPERTY declarations MUST match their getter, setter and notification signatures.
- Writable properties MUST preserve valid states and notify observers when their observable value changes.
- CONSTANT properties MUST remain constant for the object lifetime.
- MEMBER properties MUST account for notification behavior when modified directly.
- BINDABLE and QProperty MUST be used only with supported versions and coherent binding contracts.
- Q_ENUM and Q_FLAG MUST expose the intended enum contracts where reflection is required.
- Q_INVOKABLE MUST expose only operations intended for meta-object invocation.
- Property changes MUST avoid unnecessary notifications for unchanged values when equality is meaningful.
- Validation MUST occur before publishing changed state.
- Properties MUST NOT expose mutable internals that bypass required notifications.
- Meta-object registration MUST NOT be used as a substitute for application-level authorization.

## Signals and Slots

- Typed connect overloads MUST take precedence over string-based connections for new C++ implementations.
- Signal parameters MUST express notification data without ambiguous ownership.
- Lambda connections MUST use an appropriate context object when receiver lifetime or queued execution matters.
- Captures MUST remain valid for all possible deliveries; context lifetime MUST NOT be assumed to protect unrelated captured objects.
- Connections MUST have a defined lifetime and disconnection mechanism when shorter than the participating objects' lifetimes.
- Duplicate connections MUST be prevented when repeated attachment is possible.
- Qt::UniqueConnection MUST NOT be assumed to deduplicate arbitrary lambdas or functors.
- Connection types MUST account for emitting thread, receiver affinity and event-loop availability.
- Already queued deliveries MUST be considered when disconnecting or cancelling operations.
- Signal emission MUST occur after corresponding state changes are consistent.
- QSignalBlocker MUST be used only when suppressed notifications do not violate observer contracts.
- Signals MUST NOT be used as unrestricted global event buses without established responsibility boundaries.

## Widgets

- Native Qt widgets MUST take precedence over custom painting when their behavior satisfies requirements.
- QWidget-based reusable controls MUST expose cohesive properties, signals and operations.
- QMainWindow MUST be used when its window-specific facilities are needed; ordinary QWidget or QDialog MUST be used when sufficient.
- Layout managers MUST control adaptable geometry rather than fixed coordinates without a justified requirement.
- Size policies, size hints, minimum sizes and stretch factors MUST reflect actual content constraints.
- Designer .ui files MUST remain authoritative when used; uic-generated code MUST NOT be edited.
- setupUi MUST run before dependent generated UI members are accessed.
- Automatic connectSlotsByName behavior MUST NOT duplicate explicit connections.
- Custom paintEvent implementations MUST preserve clipping, scaling, style states and repaint behavior.
- update MUST take precedence over synchronous repaint when immediate painting is unnecessary.
- Event filters MUST return the intended consumed status and preserve base behavior where appropriate.
- Dialogs MUST define modality, ownership, result handling and lifetime; asynchronous opening MUST be preferred when nested loops would create reentrancy risks.

## Qt Quick and QML

- Reusable QML types MUST expose explicit input properties, signals and necessary methods.
- Internal IDs and implementation details MUST NOT become implicit public contracts.
- Visual components MUST use Qt Quick Controls when their supported behavior meets requirements.
- QML module URIs and resource prefixes MUST be consistent with engine loading and deployment.
- Types and singletons MUST be registered using supported QML module mechanisms when reusable typed exposure is required.
- Context properties MUST NOT be introduced when explicit typed properties or registered types sufficiently express the dependency.
- C++ application operations MUST remain outside QML when they have independent business, persistence or network responsibilities.
- QML JavaScript MUST be limited to presentation-related operations or cohesive supporting logic.
- Loader and dynamic component creation MUST account for loading errors, lifetime and stale references.
- Component.onCompleted MUST NOT assume a particular order among unrelated components.
- States and transitions MUST describe visual state changes without creating a competing authoritative application state.

### Bindings

- Declarative bindings MUST express derived values when independent mutable state is unnecessary.
- Binding dependencies MUST have correct notification mechanisms.
- Imperative assignment MUST NOT unintentionally replace a required binding.
- Binding loops MUST be eliminated by defining one authoritative value and update direction.
- Binding expressions MUST avoid expensive or externally mutating operations.
- Property aliases MUST preserve actual access and lifetime contracts.
- Binding restoration and temporary overrides MUST use supported mechanisms with defined behavior.
- Bindings MUST NOT depend on untracked mutable C++ state.

### Layout and Rendering

- Anchors, layouts and explicit geometry MUST NOT compete for control of the same dimensions.
- Implicit sizes and Layout attached properties MUST correspond to content requirements.
- Text, controls and windows MUST account for high DPI, font scaling and varying content lengths.
- ListView and GridView delegates MUST account for recycling and non-persistent delegate state.
- Delegates MUST NOT own authoritative model data.
- Scene graph resources MUST obey the render-thread and graphics-context contracts of the selected renderer.
- GUI objects MUST NOT be accessed from rendering callbacks unless explicitly permitted by the corresponding API.
- Shader and custom scene graph implementations MUST have established requirements and compatible target backends.

## Models and Views

- Qt model/view abstractions MUST be used when multiple items, views or structured model operations require them.
- QAbstractItemModel implementations MUST define row, column, index, parent, role and data contracts appropriate to their model type.
- Index validity and role support MUST be checked before accessing underlying data.
- Custom QML roles MUST have stable names and distinct role values.
- Insertions, removals and moves MUST use corresponding begin/end notifications around actual mutations.
- Existing item changes MUST emit dataChanged with correct bounds and roles.
- Model resets MUST be limited to cases requiring broad invalidation.
- Layout changes and persistent indexes MUST follow the applicable model contracts.
- Model operations MUST execute on the model's owning thread; background results MUST be transferred safely before model mutation.
- Proxy models MUST preserve correct source mapping and filtering contracts.
- Editing MUST validate values, update the authoritative data and report success accurately.
- Model notifications MUST NOT be replaced by arbitrary view refreshes.
- Selection and delegate identity MUST account for sorting, filtering, removal and reset.

## Threads and Events

- GUI objects MUST be accessed on the GUI thread unless a specific API explicitly permits another thread.
- QObject methods MUST account for object affinity and their documented thread-safety guarantees.
- QThread objects MUST NOT be assumed to live in the thread they manage.
- Worker objects moved to another thread MUST have compatible parentage and affinity.
- Worker-thread event-driven objects MUST have a functioning event loop when required.
- Queued calls MUST deliver arguments supported by the applicable metatype mechanism.
- Direct cross-thread connections MUST NOT access receiver state without a documented safe contract.
- Blocking queued connections MUST NOT be used within the same thread and MUST account for deadlocks across threads.
- Timers MUST be started and stopped in their owning thread.
- Long-running work MUST NOT block the GUI event loop.
- Cancellation MUST be cooperative where supported and account for operations that cannot be interrupted.
- Interruption requests MUST NOT be treated as immediate termination.
- Worker shutdown MUST define cancellation, completion, object deletion, event-loop exit and joining order.
- Thread owners MUST NOT be destroyed while their managed threads remain active unless the specific API guarantees safe destruction.
- QThreadPool, QtConcurrent and futures MUST account for task lifetime, cancellation support and bounded resource usage.
- Forced thread termination MUST NOT be used for ordinary shutdown.
- Callbacks MUST NOT retain unsafe references after window or application destruction.

## Input and Interaction

- Mouse, touch, keyboard and accessibility actions MUST use supported native event semantics.
- Focus order, focus indicators, tab navigation and shortcuts MUST remain predictable.
- Shortcut contexts MUST correspond to their intended scope.
- Pointer capture and drag operations MUST handle cancellation and release.
- Input validation MUST occur before irreversible operations.
- Event handlers MUST perform only necessary synchronous operations.
- Custom event handling MUST preserve default control behavior where applicable.
- Native integration MUST account for platform-specific handle lifetime and event ownership.

## Themes and Resources

- Shared colors, typography, spacing and motion values MUST have semantic names and authoritative definitions.
- Widgets MUST use supported palette, style and QSS mechanisms according to actual customization needs.
- QSS MUST NOT be assumed to support browser CSS semantics.
- QML styles MUST use supported properties, controls and theme mechanisms.
- Theme changes MUST update affected resources without duplicating independent state sources.
- QML style selection MUST occur before controls are loaded when required by the selected style mechanism.
- Custom styles MUST preserve focus, disabled, hover, pressed, selected and high-contrast behavior as applicable.
- QRC aliases and prefixes MUST be unique within their intended resource namespace.
- Resource references MUST resolve in the deployed application rather than depend on the development working directory.
- QML module-generated resources MUST NOT be manually duplicated in independent QRC files without necessity.
- Images MUST account for logical size, device pixel ratio and actual source resolution.
- Shared theme resources MUST NOT depend on individual windows.

## Localization

- User-facing text MUST use supported translation mechanisms: tr or QCoreApplication::translate in C++, qsTr or an established ID-based mechanism in QML.
- Translation contexts and IDs MUST remain stable according to the selected translation contract.
- Pluralization MUST use supported numerus mechanisms rather than concatenation of translated fragments.
- Placeholders MUST preserve their semantic meaning across translations.
- TS files MUST remain authored translation sources; QM files MUST be generated artifacts.
- QTranslator lifetime MUST cover its installation period.
- Dynamic language changes MUST update Widgets and QML using the applicable language-change and retranslation mechanisms.
- Locale-dependent number, date and time formatting MUST use appropriate QLocale contracts.
- Layout MUST account for longer translations and right-to-left languages when supported.
- Missing translations MUST have a defined fallback behavior.

## Accessibility

- Native control semantics MUST be preserved where sufficient.
- Interactive custom controls MUST expose accessible names, roles, states and actions through supported accessibility APIs.
- Accessible names MUST convey purpose rather than implementation identifiers.
- Keyboard navigation and visible focus MUST remain available for required interactions.
- Dynamic state changes MUST provide appropriate accessible notifications.
- Custom painting MUST NOT conceal interactive content from assistive technology.
- Text and controls MUST account for scaling, contrast and reduced-motion requirements.
- Accessibility verification MUST include actual supported platform assistive technology when relevant and authorized.

## Data and External Operations

- QString, QByteArray and standard C++ types MUST be selected according to text, byte and interface contracts.
- Conversion between text encodings MUST preserve required data and handle invalid input.
- Borrowed Qt string and byte views MUST remain within underlying data lifetimes.
- Implicit sharing MUST NOT be treated as a guarantee of safe concurrent mutation.
- QJson values MUST be validated for required types, ranges and version contracts.
- QSettings MUST use established organization, application and storage identities; errors MUST be handled where persistence matters.
- QStandardPaths MUST be used when platform-specific standard locations satisfy the requirements.
- Important file replacements MUST use an integrity-preserving mechanism such as QSaveFile when appropriate; commit and write results MUST be checked.
- Direct-write fallback MUST NOT be enabled when atomic replacement is required.
- QNetworkAccessManager and replies MUST obey affinity and lifetime contracts.
- Replies MUST handle errors, cancellation, status codes and release; TLS errors MUST NOT be ignored to bypass certificate validation.
- SQL connections MUST obey the selected Qt version's thread and lifetime contracts; external values MUST use parameter binding.
- Future unsupported persistent formats MUST NOT be silently overwritten.

## Build Integration and Deployment

- Qt modules MUST be declared through the selected build system's supported dependency mechanism.
- New CMake-based projects MUST use imported Qt targets and supported Qt build functions rather than hardcoded installation paths.
- Existing qmake projects MUST NOT be migrated without authorization.
- Meta-object, UI and resource generation MUST use supported moc, uic and rcc integration.
- QML modules MUST use supported registration and build integration; qt_add_qml_module MUST be used for new CMake QML modules when compatible.
- Generated qmldir, type registration and cache outputs MUST NOT have competing manually maintained definitions.
- Build outputs MUST remain isolated by applicable toolchain, architecture and configuration.
- Deployment MUST include compatible Qt libraries, platform plugins, image format plugins, QML imports and other runtime dependencies actually needed.
- Platform deployment tools MUST be used according to supported target contracts; development PATH entries MUST NOT determine production runtime resolution.
- Installed applications MUST be verified on a representative clean environment when authorized.
- Packaging, signing and product version policy MUST follow established project contracts rather than being defined by Qt alone.

## Licensing

- The selected Qt edition, module versions, linking mode and actual distribution obligations MUST be established before distribution.
- Each Qt module and bundled third-party component MUST be checked individually; LGPL availability MUST NOT be assumed for every module.
- GPL-only modules MUST NOT be included in an incompatible distribution without an appropriate licensing basis.
- LGPL distributions MUST satisfy applicable notice, source availability, replacement or relinking and other license obligations; dynamic linking alone MUST NOT be treated as complete compliance.
- Static linking MUST receive specific license review before distribution.
- Commercial-only tools and features MUST NOT be used outside their applicable entitlement.
- License notices and corresponding source obligations MUST cover the actual distributed versions.
- Distribution restrictions, signing or installation mechanisms MUST NOT prevent rights required by the applicable licenses.
- Unresolved licensing questions MUST be documented before release rather than represented as approved.

## Security

- External data, paths, URLs and messages MUST be validated before dependent operations.
- QML, JavaScript, plugins and dynamically loaded libraries MUST originate from established trusted locations.
- Untrusted text MUST NOT be executed as QML or JavaScript.
- Rich-text rendering MUST account for external resources and untrusted markup.
- Local storage and logs MUST NOT expose secrets or private information without appropriate protection.
- Network operations MUST preserve TLS verification and applicable authorization contracts.
- Resource sizes, collection growth and request rates MUST have appropriate limits.
- UI restrictions MUST NOT replace authorization in protected operations.
- Qt and third-party dependencies MUST be maintained according to applicable security support requirements.

## Performance and Diagnostics

- Optimization MUST correspond to measured or established requirements.
- GUI event processing MUST remain responsive during independent work.
- Large collections MUST use appropriate model/view or virtualized presentation mechanisms.
- Bindings, model notifications and repaint requests MUST avoid unnecessary repeated work.
- Image caches MUST have keys accounting for identity, size and scale and defined resource limits.
- Qt Quick animations MUST account for rendering backend and frame budget.
- QML Profiler, logging categories and other supported diagnostic mechanisms MUST be used when required and authorized.
- Diagnostics MUST preserve relevant operation context without exposing sensitive data.
- Optimization MUST NOT compromise object lifetime, accessibility or thread safety.
- Performance improvements MUST NOT be claimed without corresponding evidence.

## Documentation and Testing

- Public Qt entities MUST document properties, signals, slots, ownership, affinity, lifecycle and errors when applicable.
- QML component documentation MUST identify required inputs, exposed operations and significant visual behavior.
- Documentation MUST reflect actual contracts rather than duplicate obvious syntax.
- New and modified entities MUST receive necessary verification resources according to their responsibilities.
- Qt Test MUST be used when established by the project and suitable for its C++ tests; Qt Quick Test MUST be used when established and suitable for QML tests.
- Signal tests MUST verify emission counts and payloads where significant; QSignalSpy MUST account for asynchronous delivery.
- Model tests MUST cover invalid indexes, changes and notification consistency; QAbstractItemModelTester MUST be used when applicable and supported.
- UI checks MUST cover interaction, scaling, theme and localization according to requirements.
- Worker tests MUST cover cancellation, completion and shutdown.
- Tests MUST NOT rely on arbitrary sleep intervals when deterministic synchronization is available.
- Build, test, qmllint, profiler and analysis execution MUST require explicit authorization.
- Unexecuted checks MUST NOT be reported as passed.

## Implementation Stability

- Changes MUST remain within approved scope and preserve unaffected behavior.
- Changes to properties, signal signatures, QML URIs, role names and resource aliases MUST account for existing consumers.
- Ownership and threading changes MUST account for all affected lifetimes and queued operations.
- Generated files and external resources MUST NOT be modified to satisfy unrelated formatting requirements.
- Affected documentation, translation sources and verification resources MUST be updated when their contracts change.
- Refactoring and migration MUST require authorization.
- Unjustified architectural layers and dependencies MUST NOT be introduced.

## Procedures

### Create a Visual Entity

Prerequisite: requirements, UI technology, target Qt version and implementation authorization are defined.

1. Examine existing controls, resources and presentation contracts.
2. Select the simplest suitable entity and establish its local file organization.
3. Define properties, signals, ownership, layout and accessibility requirements.
4. Implement using [Widgets][widgets] or [Qt Quick and QML][qt-quick-and-qml].
5. Prepare necessary verification resources and update affected documentation.
6. Evaluate [Validation Criteria][validation-criteria] within established permissions.

Result: a cohesive visual entity with explicit contracts and predictable lifetime.

### Create a Worker or Model

Prerequisite: operation contracts, data ownership, target environment and implementation authorization are defined.

1. Inspect existing models and worker mechanisms.
2. Define ownership, affinity, input, output and notification contracts.
3. Implement operations according to [Models and Views][models-and-views] or [Threads and Events][threads-and-events].
4. Establish cancellation, failure and destruction behavior where applicable.
5. Prepare tests for state changes and lifecycle integrity.
6. Evaluate [Validation Criteria][validation-criteria] within established permissions.

Result: an independent entity with consistent data and execution contracts.

### Modify an Existing Entity

Prerequisite: existing implementation, affected scope and modification authorization are defined.

1. Examine consumers, ownership, bindings and affected resources.
2. Determine necessary changes according to [Implementation Stability][implementation-stability].
3. Implement changes and preserve unaffected contracts.
4. Update affected documentation, translations and tests.
5. Evaluate [Validation Criteria][validation-criteria] within established permissions.

Result: an updated entity with documented verification status.

## Validation Criteria

| Criterion                        | Condition                                                                                                      |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Principles                       | Applicable requirements in [Principles][principles] are satisfied.                                             |
| Compatibility                    | Applicable requirements in [Compatibility][compatibility] are satisfied.                                       |
| Local Entity Organization        | Applicable requirements in [Local Entity Organization][local-entity-organization] are satisfied.               |
| Source Organization              | Applicable requirements in [Source Organization][source-organization] are satisfied.                           |
| QML Organization                 | Applicable requirements in [QML Organization][qml-organization] are satisfied.                                 |
| Application and Event Lifecycle  | Applicable requirements in [Application and Event Lifecycle][application-and-event-lifecycle] are satisfied.   |
| Object Ownership                 | Applicable requirements in [Object Ownership][object-ownership] are satisfied.                                 |
| Meta-object and Properties       | Applicable requirements in [Meta-object and Properties][meta-object-and-properties] are satisfied.             |
| Signals and Slots                | Applicable requirements in [Signals and Slots][signals-and-slots] are satisfied.                               |
| Widgets                          | Applicable requirements in [Widgets][widgets] are satisfied.                                                   |
| Qt Quick and QML                 | Applicable requirements in [Qt Quick and QML][qt-quick-and-qml] are satisfied.                                 |
| Models and Views                 | Applicable requirements in [Models and Views][models-and-views] are satisfied.                                 |
| Threads and Events               | Applicable requirements in [Threads and Events][threads-and-events] are satisfied.                             |
| Input and Interaction            | Applicable requirements in [Input and Interaction][input-and-interaction] are satisfied.                       |
| Themes and Resources             | Applicable requirements in [Themes and Resources][themes-and-resources] are satisfied.                         |
| Localization                     | Applicable requirements in [Localization][localization] are satisfied.                                         |
| Accessibility                    | Applicable requirements in [Accessibility][accessibility] are satisfied.                                       |
| Data and External Operations     | Applicable requirements in [Data and External Operations][data-and-external-operations] are satisfied.         |
| Build Integration and Deployment | Applicable requirements in [Build Integration and Deployment][build-integration-and-deployment] are satisfied. |
| Licensing                        | Applicable requirements in [Licensing][licensing] are satisfied.                                               |
| Security                         | Applicable requirements in [Security][security] are satisfied.                                                 |
| Performance and Diagnostics      | Applicable requirements in [Performance and Diagnostics][performance-and-diagnostics] are satisfied.           |
| Documentation and Testing        | Applicable requirements in [Documentation and Testing][documentation-and-testing] are satisfied.               |
| Implementation Stability         | Applicable requirements in [Implementation Stability][implementation-stability] are satisfied.                 |

- Each applicable mandatory requirement MUST be evaluated.
- Verification execution MUST comply with established permissions.
- Unexecuted checks MUST NOT be reported as passed.
- Successful compilation MUST NOT be treated as proof of lifetime safety, thread safety or accessibility.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[local-entity-organization]: #local-entity-organization
[source-organization]: #source-organization
[qml-organization]: #qml-organization
[spacious-qml]: #spacious-qml
[property-and-object-order]: #property-and-object-order
[application-and-event-lifecycle]: #application-and-event-lifecycle
[object-ownership]: #object-ownership
[meta-object-and-properties]: #meta-object-and-properties
[signals-and-slots]: #signals-and-slots
[widgets]: #widgets
[qt-quick-and-qml]: #qt-quick-and-qml
[bindings]: #bindings
[layout-and-rendering]: #layout-and-rendering
[models-and-views]: #models-and-views
[threads-and-events]: #threads-and-events
[input-and-interaction]: #input-and-interaction
[themes-and-resources]: #themes-and-resources
[localization]: #localization
[accessibility]: #accessibility
[data-and-external-operations]: #data-and-external-operations
[build-integration-and-deployment]: #build-integration-and-deployment
[licensing]: #licensing
[security]: #security
[performance-and-diagnostics]: #performance-and-diagnostics
[documentation-and-testing]: #documentation-and-testing
[implementation-stability]: #implementation-stability
[procedures]: #procedures
[create-a-visual-entity]: #create-a-visual-entity
[create-a-worker-or-model]: #create-a-worker-or-model
[modify-an-existing-entity]: #modify-an-existing-entity
[validation-criteria]: #validation-criteria
[templates-component-tmp-qml]: ./templates/component.tmp.qml
[templates-widget-tmp-hpp]: ./templates/widget.tmp.hpp
[templates-widget-tmp-cpp]: ./templates/widget.tmp.cpp
[examples-component-exm-qml]: ./examples/component.exm.qml
[examples-widget-exm-hpp]: ./examples/widget.exm.hpp
[examples-widget-exm-cpp]: ./examples/widget.exm.cpp
[examples-property-exm-hpp]: ./examples/property.exm.hpp
[examples-model-exm-hpp]: ./examples/model.exm.hpp
[examples-delegate-exm-qml]: ./examples/delegate.exm.qml
[examples-threading-exm-cpp]: ./examples/threading.exm.cpp
[examples-worker-object-exm-txt]: ./examples/worker-object.exm.txt
[examples-widgets-cmake-exm-txt]: ./examples/widgets-cmake.exm.txt
[examples-quick-cmake-exm-txt]: ./examples/quick-cmake.exm.txt
[examples-resources-exm-qrc]: ./examples/resources.exm.qrc
[examples-localization-exm-ts]: ./examples/localization.exm.ts
[examples-theme-exm-qml]: ./examples/theme.exm.qml
[examples-style-exm-qss]: ./examples/style.exm.qss
[examples-deployment-exm-txt]: ./examples/deployment.exm.txt
[examples-icons-open-svg]: ./examples/icons/open.exm.svg
[qt-doc]: https://doc.qt.io/qt-6/
[qt-widgets]: https://doc.qt.io/qt-6/qtwidgets-index.html
[qml-conventions]: https://doc.qt.io/qt-6/qml-codingconventions.html
[qobject]: https://doc.qt.io/qt-6/qobject.html
[qt-threads]: https://doc.qt.io/qt-6/threads-qobject.html
[qt-cmake]: https://doc.qt.io/qt-6/qtqml-cmake-integration.html
[qt-license]: https://doc.qt.io/qt-6/licensing.html
