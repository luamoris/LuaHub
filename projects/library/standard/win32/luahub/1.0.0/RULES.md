---
version: "1.0.0"
language: en
---

# Win32

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [Local Entity Organization][local-entity-organization]
- [Source Organization][source-organization]
- [Native Resources][native-resources]
- [API Contracts][api-contracts]
- [Windows and Messages][windows-and-messages]
   - [Message Loops][message-loops]
   - [Subclassing and Dialogs][subclassing-and-dialogs]
- [Window Geometry and DPI][window-geometry-and-dpi]
- [Input and Interaction][input-and-interaction]
- [Rendering and Graphics][rendering-and-graphics]
- [COM and WinRT Interop][com-and-winrt-interop]
- [Threads and Asynchronous Operations][threads-and-asynchronous-operations]
- [Processes and IPC][processes-and-ipc]
- [Filesystem Registry and Storage][filesystem-registry-and-storage]
- [Shell and System Integration][shell-and-system-integration]
- [Security and Privileges][security-and-privileges]
- [Accessibility and Localization][accessibility-and-localization]
- [Build and Deployment][build-and-deployment]
- [Performance and Diagnostics][performance-and-diagnostics]
- [Documentation and Testing][documentation-and-testing]
- [Implementation Stability][implementation-stability]
- [Procedures][procedures]
   - [Create a Native Entity][create-a-native-entity]
   - [Modify a Native Entity][modify-a-native-entity]
- [Validation Criteria][validation-criteria]

## Terminology

| Term             | Definition                                                                                   |
| ---------------- | -------------------------------------------------------------------------------------------- |
| Win32            | Native Windows desktop and system APIs.                                                      |
| Handle           | Opaque reference to a system resource with an API-specific contract.                         |
| HWND             | Window identifier whose validity depends on the window lifetime.                             |
| Window Procedure | Callback processing messages for a window.                                                   |
| Message Queue    | Thread-associated queue of posted messages.                                                  |
| DPI              | Dots per inch used in display scaling.                                                       |
| HRESULT          | Status representation used by COM and related APIs.                                          |
| COM Apartment    | Execution and synchronization context for COM objects.                                       |
| IPC              | Communication between processes.                                                             |
| Access Token     | Security context of a process or thread.                                                     |
| UIPI             | User Interface Privilege Isolation restricting cross-integrity UI operations.                |
| UIAccess         | Restricted application capability for authorized UI interaction across integrity boundaries. |
| RAII             | Resource ownership tied to object lifetime.                                                  |

## Principles

| Principle       | Requirement                                                                        |
| --------------- | ---------------------------------------------------------------------------------- |
| Native First    | Documented native mechanisms MUST take precedence over unjustified alternatives.   |
| Ownership       | Resource acquisition and release MUST follow [Native Resources][native-resources]. |
| Boundary Safety | Native calls MUST follow [API Contracts][api-contracts].                           |
| Thread Affinity | Window and apartment operations MUST preserve their execution constraints.         |
| Least Privilege | Operations MUST request only necessary permissions.                                |
| Responsiveness  | Message processing MUST remain responsive.                                         |
| Compatibility   | Implementation MUST preserve supported SDK, OS and architecture contracts.         |
| Isolation       | Native dependencies MUST remain within their established responsibilities.         |
| Predictability  | Failure, cancellation and shutdown MUST have defined behavior.                     |

## Compatibility

- Supported Windows versions, architectures, SDK versions and required runtime capabilities MUST be established before implementation.
- API availability MUST be checked against the minimum supported OS, not merely the installed SDK.
- Optional APIs MUST have capability checks and defined fallback behavior when required.
- Compile-time target macros MUST match the established compatibility contract.
- New text APIs MUST use Unicode W variants; legacy ANSI variants MUST be limited to established compatibility requirements.
- Pointer sizes, structure layouts and calling conventions MUST match the target architecture.
- Documented Windows APIs MUST take precedence over undocumented entry points, private interfaces and internal data layouts.
- Unsupported features MUST NOT be silently presented as working.
- Existing compatibility contracts MUST NOT be changed without authorization.

| Reference                             | Subject  |
| ------------------------------------- | -------- |
| [Microsoft Learn][messages-reference] | MESSAGES |
| [Microsoft Learn][window-reference]   | WINDOW   |
| [Microsoft Learn][com-reference]      | COM      |
| [Microsoft Learn][input-reference]    | INPUT    |
| [Microsoft Learn][dll-reference]      | DLL      |
| [Microsoft Learn][dpi-reference]      | DPI      |

## Resources

| Resource | File                                                          |
| -------- | ------------------------------------------------------------- |
| Template | [native-module.tmp.hpp][templates-native-module-tmp-hpp]      |
| Template | [native-module.tmp.cpp][templates-native-module-tmp-cpp]      |
| Example  | [message-loop.exm.cpp][examples-message-loop-exm-cpp]         |
| Example  | [handle.exm.cpp][examples-handle-exm-cpp]                     |
| Example  | [com.exm.cpp][examples-com-exm-cpp]                           |
| Example  | [hotkey.exm.cpp][examples-hotkey-exm-cpp]                     |
| Example  | [dpi.exm.cpp][examples-dpi-exm-cpp]                           |
| Example  | [application.exm.manifest][examples-application-exm-manifest] |
| Example  | [ownership.exm.txt][examples-ownership-exm-txt]               |

Templates MUST be completed according to actual contracts. Examples are focused illustrations and MUST be adapted to the established project structure before use.

## Local Entity Organization

- Native operations MUST reside within the established project platform areas.
- Independent window, input, process, storage and IPC responsibilities MUST have cohesive implementation boundaries.
- Primary C++ entities MUST use corresponding header and implementation names when separate files are necessary.
- Native helpers and resource owners MUST remain local unless they have genuinely shared responsibilities.
- Public portable contracts MUST NOT expose native types unnecessarily.
- Native headers, macros and library dependencies MUST have the minimum necessary visibility.
- Additional wrappers MUST NOT duplicate sufficient native contracts solely to hide API names.
- Project-wide directory layouts, build profiles and release workflows MUST follow the established project architecture rather than being prescribed by this standard.

## Source Organization

- Authored native C++ files MUST use UTF-8 without BOM, LF and three-space indentation unless an external tool requires another representation.
- Independent files MUST identify their role, primary entity, purpose and significant public and private contracts in a file header.
- Native dependencies MUST be grouped by purpose; Windows SDK headers MUST use the platform dependency group when included with other semantic groups.
- Required include order, such as Winsock2 before headers that introduce legacy Winsock declarations, MUST take precedence over general ordering.
- NOMINMAX and WIN32_LEAN_AND_MEAN MUST be configured consistently when required by the project and compatible with its dependencies.
- Public headers MUST be self-contained and MUST NOT introduce global namespace imports.
- Native names, callback signatures and calling conventions MUST retain their prescribed forms.
- Independent source entities MUST use descriptive English names; external identifiers MUST NOT be renamed.
- Generated SDK files and third-party sources MUST NOT be reformatted solely for local conventions.

## Native Resources

| Resource            | Release contract when owned                                        |
| ------------------- | ------------------------------------------------------------------ |
| Kernel handle       | `CloseHandle` for handles whose acquisition contract specifies it. |
| File search handle  | `FindClose`.                                                       |
| Registry key        | `RegCloseKey`.                                                     |
| Socket              | `closesocket`.                                                     |
| Window              | `DestroyWindow` on its creating thread.                            |
| Hook                | `UnhookWindowsHookEx`.                                             |
| Window DC           | `ReleaseDC` where required by acquisition.                         |
| Created DC          | `DeleteDC`.                                                        |
| Paint DC            | `EndPaint` paired with `BeginPaint`.                               |
| GDI object          | `DeleteObject` after restoring selections as required.             |
| Owned icon          | `DestroyIcon` when specified by acquisition.                       |
| Loaded module       | `FreeLibrary` for an owned loader reference.                       |
| COM interface       | Reference-counted release through a suitable owner.                |
| COM task allocation | `CoTaskMemFree` when specified by acquisition.                     |
| Local allocation    | `LocalFree` when specified by acquisition.                         |
| Mapped view         | `UnmapViewOfFile`.                                                 |

- Acquisition, invalid sentinel, ownership, release and thread constraints MUST be determined for every native resource.
- Exclusive owners MUST prevent accidental copying and release exactly once.
- Native resource owners MUST distinguish `nullptr`, `INVALID_HANDLE_VALUE` and other failure representations.
- Borrowed handles, pseudo-handles, stock objects and shared icons MUST NOT be independently released.
- RAII MUST preserve cleanup during early returns, partial initialization and exceptions.
- Resource owners MUST NOT use a generic release operation for unrelated handle families.
- Pending operations MUST complete or be safely cancelled before releasing resources they access.
- Destructors MUST NOT propagate exceptions; significant cleanup failures MUST have a defined reporting strategy.
- Handle validity checks MUST NOT be treated as guarantees against concurrent destruction or handle reuse.

## API Contracts

- Each native call MUST use the documented result convention, parameter units, buffer capacity and output validity rules.
- BOOL, HRESULT, LSTATUS, NTSTATUS and wait results MUST NOT be treated as interchangeable error representations.
- GetLastError MUST be captured immediately after a result for which the API defines meaningful last-error information.
- Ambiguous zero-return APIs MUST use their documented disambiguation mechanism; clearing last error MUST be limited to cases requiring it.
- HRESULT MUST be evaluated with SUCCEEDED or FAILED and exact success codes when the contract distinguishes them.
- Registry and other direct status-returning APIs MUST use their returned status rather than unrelated thread last-error values.
- Output values MUST NOT be consumed after failure unless their contract permits it.
- Variable-length queries MUST bound allocations and retries and handle size changes between calls.
- Structure size fields and reserved members MUST be initialized as documented.
- Pointer-sized data MUST use types such as LONG_PTR, ULONG_PTR, WPARAM and LPARAM according to the contract.
- Conversions to narrower API types MUST be checked where data loss is possible.
- Native callback boundaries MUST prevent C++ exceptions from escaping.
- Diagnostic errors MUST preserve the original status and operation context without exposing sensitive data.

## Windows and Messages

- Each window MUST have a defined owning thread, class, lifetime and associated state.
- Window class registration MUST use a stable name and consistent class parameters; registration failures MUST be handled.
- Window creation MUST account for synchronous messages delivered before CreateWindowExW returns.
- Instance state MUST be installed before messages depend on it, typically using WM_NCCREATE and GWLP_USERDATA for owned classes.
- State MUST remain valid through destruction callbacks and MUST be detached at WM_NCDESTROY when using instance associations.
- SetWindowLongPtrW and GetWindowLongPtrW MUST use pointer-width types and documented error handling.
- Unhandled messages MUST be delegated to DefWindowProcW or the applicable subclass/default chain.
- Each handled message MUST return the value prescribed by its contract.
- WM_CLOSE MUST be treated as a close request, not proof of process termination.
- WM_DESTROY MUST NOT unconditionally terminate a multi-window application; the application owner MUST determine when its message loop ends.
- Window procedures MUST NOT perform unnecessary blocking operations.
- Synchronous calls that can dispatch messages MUST account for reentrancy and state changes.
- External HWND and PID relationships MUST be revalidated before sensitive operations; revalidation MUST NOT be represented as atomic identity protection.

### Message Loops

- Threads owning windows MUST provide the required message dispatch mechanism.
- GetMessageW results MUST distinguish positive values, zero for WM_QUIT and -1 for failure.
- TranslateMessage and DispatchMessageW MUST be applied according to the established keyboard and message dispatch requirements.
- Accelerator and modeless dialog processing MUST be integrated when corresponding features exist.
- Thread messages without an HWND MUST have explicit processing when used.
- PeekMessage polling MUST avoid unnecessary busy waiting.
- UI-thread waits MUST account for message pumping and reentrant calls.
- PostMessage payloads MUST remain valid until consumed; asynchronous messages MUST NOT carry borrowed pointers with insufficient lifetime.
- Cross-process messages MUST comply with documented marshaling and UIPI restrictions.
- SendMessage MUST account for synchronous execution and deadlock risks; bounded external requests MUST use appropriate timeout mechanisms.
- Message identifiers MUST use the ranges appropriate to their scope; cross-application registered messages MUST use established registration mechanisms.
- Message queues MUST NOT be treated as authenticated IPC channels.

### Subclassing and Dialogs

- Subclassing MUST preserve the original/default procedure chain and use supported subclass mechanisms.
- Subclass state MUST remain alive until removal and in-flight callbacks have completed.
- SetWindowSubclass MUST NOT be used across threads.
- Dialog procedures MUST follow their distinct return and result conventions.
- Modal and modeless dialogs MUST have appropriate ownership, focus restoration and termination behavior.
- Window destruction MUST use the mechanism corresponding to the window or dialog creation contract.

## Window Geometry and DPI

- The DPI awareness context MUST be established before creating dependent windows.
- Per-monitor DPI awareness MUST be used for new independently rendered desktop UI when supported and consistent with host requirements.
- Manifest-based DPI configuration MUST take precedence over redundant runtime changes when suitable.
- Coordinates MUST identify their space: screen, client, logical or device pixels.
- Coordinate conversions MUST use APIs appropriate to the originating and target awareness contexts.
- WM_DPICHANGED MUST update dependent dimensions and resources and account for the suggested rectangle.
- Monitor selection and placement MUST account for work areas, negative virtual-screen coordinates and monitor removal.
- Window placement persistence MUST NOT assume unchanged monitor arrangement or DPI.
- Mouse message coordinates MUST use signed extraction where the message contract permits negative values.
- Window bounds MUST distinguish client, window and extended frame geometry when relevant.
- DPI-specific fonts, icons, render targets and hit-test geometry MUST remain consistent.
- Temporary thread DPI context changes MUST restore the previous context.
- Foreground activation MUST respect operating-system restrictions; failure MUST have defined behavior.
- Window movement and size operations MUST NOT assume a fixed 96 DPI environment.

## Input and Interaction

- Input mechanisms MUST be selected according to actual requirements: window messages, registered hotkeys, raw input or documented hooks.
- RegisterHotKey failures and conflicts MUST have defined user-visible behavior.
- Registered hotkeys MUST be unregistered when their owners terminate.
- Physical-key contracts MUST distinguish scan codes, extended flags and keyboard layouts where required.
- Text input MUST preserve Unicode, IME composition and keyboard layout semantics rather than deriving text solely from virtual keys.
- Raw input registration MUST account for process-level registration constraints and target-window lifetime.
- Raw input buffers MUST follow documented sizing, alignment and cleanup contracts.
- Hook callbacks MUST preserve required forwarding behavior and perform bounded work.
- Hooks MUST NOT perform unnecessary blocking I/O or expensive enumeration.
- Hook lifetimes MUST account for callback execution and shutdown; callback state MUST NOT be freed while it can be accessed.
- Input queues MUST have bounded capacity, overflow policy and shutdown handling.
- Pressed-key state MUST recover from focus loss, device changes or missed transitions when applicable.
- Input capture MUST be released when its owning interaction ends.
- Global input processing MUST be limited to the authorized feature and MUST NOT collect unrelated user input.
- Synthetic input MUST respect user intent, OS restrictions and application permissions.

## Rendering and Graphics

- Painting MUST use the mechanism corresponding to the selected rendering technology.
- WM_PAINT handling MUST pair BeginPaint with EndPaint when using the standard paint contract.
- GDI selections MUST restore prior objects before destroying owned objects when required.
- Window DCs and created DCs MUST use their corresponding release mechanisms.
- Invalidation MUST be limited to necessary areas when practical; painting MUST NOT create uncontrolled invalidation loops.
- Direct2D and DirectWrite resources MUST follow their factory, device and thread contracts.
- Device-dependent resources MUST be recreated when the underlying device or target is lost.
- Render-target size changes MUST preserve consistent DPI and layout state.
- Composition and layered-window behavior MUST account for alpha representation, hit testing and supported OS contracts.
- Rendering resources MUST NOT be recreated on every message without an established need.
- High-frequency painting MUST avoid unnecessary blocking and allocation.
- Custom drawing MUST preserve required accessibility and interaction behavior.

## COM and WinRT Interop

- Each participating thread MUST establish the required COM or Windows Runtime initialization context before using dependent APIs.
- Successful CoInitializeEx calls, including S_FALSE, MUST be balanced with CoUninitialize on the same thread.
- Failed initialization, including RPC_E_CHANGED_MODE, MUST NOT be balanced as a successful initialization.
- WinRT initialization MUST use the balancing mechanism corresponding to its selected API or projection.
- COM interface ownership MUST use appropriate reference-counted owners; out parameters MUST follow acquisition semantics.
- Apartment-bound interfaces MUST use supported marshaling or dispatch mechanisms for cross-thread use.
- Agile objects MUST NOT be assumed thread-safe solely because they can cross apartment boundaries.
- STA threads MUST preserve the required message pump and reentrancy behavior.
- COM resources MUST be released before their owning initialization context is terminated when required.
- HRESULT handling MUST preserve significant success and failure distinctions.
- C++/WinRT projected exceptions MUST be translated at incompatible native boundaries.
- COM activation and security configuration MUST follow the established process and component contracts.

## Threads and Asynchronous Operations

- Native worker threads MUST have defined ownership, initiation, cancellation and completion contracts.
- UI operations MUST execute on their required owning threads.
- Thread-pool callbacks MUST preserve context lifetime and documented cancellation and cleanup behavior.
- Wait APIs MUST distinguish timeout, failure, signaled and abandoned results as applicable.
- Wait operations MUST NOT hold locks required by the awaited work.
- Overlapped I/O MUST preserve buffers, OVERLAPPED storage and completion mechanisms until final completion.
- CancelIoEx requests MUST NOT be interpreted as immediate completion or guaranteed cancellation.
- Completion callbacks MUST NOT access destroyed state.
- Timers MUST have explicit owners and cancellation mechanisms; queued callbacks MUST be considered during teardown.
- Shutdown MUST stop new work, request termination, drain or safely discard pending work, and release resources in dependency order.
- Forced thread termination MUST NOT replace cooperative shutdown.
- High-frequency callbacks MUST use bounded processing and predictable queue behavior.

## Processes and IPC

- Process creation MUST use explicit executable paths and correctly constructed mutable command lines where required by the API.
- Arguments MUST be encoded according to the actual receiving parser; arbitrary input MUST NOT be concatenated into shell commands.
- Process and thread handles returned by creation APIs MUST have defined owners.
- Handle inheritance MUST be restricted to the intended handles.
- Process access MUST request only required rights.
- Process identity MUST account for PID reuse; a retained process handle MUST be used when its identity contract is needed.
- IPC endpoints MUST define message framing, version, size bounds, timeouts and error behavior.
- Named pipes and other local endpoints MUST use explicit access control appropriate to their consumers.
- Peer identity and authorization MUST be established independently of names, PIDs or message content supplied by the peer.
- IPC MUST validate messages before allocation, parsing or privileged operations.
- Cross-integrity helpers MUST expose only the required operations, not arbitrary command execution.
- Shared memory MUST define synchronization, layout and lifetime contracts.
- Process shutdown MUST distinguish graceful requests from forced termination.
- Processes MUST NOT be terminated solely because their window disappears.

## Filesystem Registry and Storage

- File paths MUST account for Unicode, supported long-path behavior, filesystem redirection and actual user permissions.
- Known folders MUST use supported discovery APIs rather than hardcoded user-profile paths.
- File access, sharing and creation dispositions MUST correspond to actual operation requirements.
- File operations MUST distinguish missing data, access denial, sharing violations and other failures.
- Destructive operations MUST verify authorized targets and account for reparse points and race conditions where relevant.
- Critical writes MUST use an appropriate replacement or recovery mechanism and account for durability requirements.
- Registry access MUST define hive, view, key ownership, value types and required rights.
- Registry string values MUST be validated for size and termination before use.
- 32-bit and 64-bit registry views MUST be selected explicitly when the contract requires a specific view.
- User settings MUST NOT require administrative access without a corresponding need.
- Packaged and unpackaged storage behavior MUST be considered when both modes are supported.

## Shell and System Integration

- Shell operations MUST use documented interfaces and respect user-selected defaults.
- ShellExecuteExW results and returned process handles MUST be processed according to the actual operation contract.
- Notification icons MUST have stable identity and defined addition, update and removal behavior.
- Notification icon recovery MUST account for Explorer restart when persistent tray behavior is required.
- Startup registration MUST be explicit, reversible and consistent with installation identity.
- File associations, shortcuts and protocol handlers MUST preserve user choice and established registration contracts.
- Window enumeration MUST tolerate disappearing windows and access restrictions.
- Virtual desktop integration MUST use supported public interfaces or separately authorized compatibility decisions.
- System notifications MUST NOT be used to infer unsupported guarantees about other applications.
- Shell and system integration MUST NOT silently modify unrelated user settings.

## Security and Privileges

- Default execution MUST use the minimum necessary integrity level and permissions.
- Elevation MUST be limited to operations requiring it and use supported consent mechanisms.
- UIAccess MUST be used only for a justified capability and satisfy applicable signing, installation and distribution requirements.
- UIPI and other security boundaries MUST NOT be bypassed to compensate for application design problems.
- Privileged helpers MUST validate caller authorization and every operation independently.
- Security descriptors and access control lists MUST restrict access to intended principals.
- Tokens and impersonation contexts MUST have defined ownership and restoration behavior.
- Secrets MUST NOT appear in command lines, logs, manifests or distributed resources.
- Dynamic libraries MUST be loaded from trusted locations using appropriate documented search controls.
- Untrusted directories MUST NOT be introduced into executable dependency search paths.
- DllMain MUST perform only work safe under loader-lock constraints.
- Externally supplied messages, file paths and buffers MUST be treated as untrusted.
- Memory protection changes, injection and undocumented cross-process manipulation MUST NOT be introduced as ordinary application mechanisms.
- Debug and test capabilities MUST NOT leak into production builds without an established requirement.

## Accessibility and Localization

- Native controls MUST take precedence when they satisfy interface requirements and provide appropriate accessibility behavior.
- Custom controls MUST expose necessary UI Automation semantics, names, states and interaction patterns.
- Keyboard navigation, focus indication and accessible activation MUST remain available.
- High contrast, system theme changes, text scaling and reduced-motion preferences MUST be respected where applicable.
- User-visible strings MUST reside in established localization resources when localization is required.
- Text measurements MUST account for actual fonts, language, DPI and layout direction.
- Locale-dependent formatting MUST be distinguished from invariant storage and protocol formats.
- Accessibility and localization MUST NOT rely solely on visual appearance or fixed English text dimensions.

## Build and Deployment

- Windows SDK and toolchain dependencies MUST be declared through the established build configuration.
- Required native libraries MUST correspond to actual imported APIs.
- Manifest settings MUST reflect supported OS behavior, DPI, execution level and required capabilities.
- Manifest and resource compilation MUST preserve the selected package and executable identity.
- Packaged and unpackaged applications MUST account for their distinct activation, storage and registration contracts.
- Architecture-specific dependencies MUST match the produced binaries.
- Runtime dependencies MUST be included or documented according to the deployment contract.
- Signing and distribution MUST follow the selected packaging mechanism and applicable policies.
- Private signing material MUST NOT reside in source or distributed artifacts.
- Build profiles and artifact locations MUST follow the established project architecture.

## Performance and Diagnostics

- Optimization MUST correspond to measured or established workload requirements.
- Elapsed-time measurements MUST use a suitable monotonic counter such as QueryPerformanceCounter with correct frequency conversion.
- High-frequency input, rendering and IPC operations MUST avoid unnecessary allocations, logging and blocking calls.
- Caches MUST have defined validity, invalidation and size limits.
- Native object counts, memory use and handle lifetime MUST be considered in long-running operations.
- Diagnostic output MUST preserve meaningful operation context and native error codes.
- ETW or other tracing mechanisms MUST be introduced only when justified by diagnostic requirements.
- Diagnostic instrumentation MUST NOT be treated as proof of performance improvement.
- Production performance claims MUST identify measurement conditions and limitations.

## Documentation and Testing

- Native wrappers and callbacks MUST document ownership, thread affinity, failure conventions and significant side effects.
- API-specific exceptions and compatibility fallbacks MUST have concise explanations.
- New and modified entities MUST receive necessary contract and behavior checks.
- Verification resources MUST cover relevant failure sentinels, cleanup, repeated initialization and shutdown.
- Window and input checks MUST account for focus transitions, multiple monitors, DPI changes and relevant OS restrictions.
- COM checks MUST cover initialization failures and apartment boundaries when applicable.
- IPC checks MUST cover malformed input, unauthorized peers, disconnects and timeouts.
- Deployment checks MUST cover actual supported architectures, package modes and privilege configurations.
- Tests, builds, linters and analysis tools MUST NOT be executed without explicit authorization.
- Unexecuted checks MUST NOT be reported as successful.

## Implementation Stability

- Changes MUST remain within the approved task scope.
- Native contracts, ownership and calling conventions MUST remain compatible with unaffected consumers.
- Changes to window procedures MUST account for message order, reentrancy and default processing.
- Changes to asynchronous operations MUST account for cancellation and resource lifetimes.
- Changes to privileges, IPC and system integration MUST account for existing security boundaries.
- Unrelated source files MUST NOT be reformatted or reorganized without authorization.
- Documentation and verification resources MUST be updated when corresponding contracts change.

## Procedures

### Create a Native Entity

Prerequisite: the responsibility, API requirements, supported environments and implementation authorization are defined.

1. Examine existing native entities and documented API contracts.
2. Select the least complex supported mechanism and establish ownership and error contracts.
3. Determine execution context, permissions and dependency boundaries.
4. Implement the entity according to [API Contracts][api-contracts] and [Native Resources][native-resources].
5. Prepare necessary verification resources and documentation.
6. Verify applicable [Validation Criteria][validation-criteria] within established permissions.

Result: a native entity with defined ownership, failure behavior and integration boundaries.

### Modify a Native Entity

Prerequisite: the existing implementation, task scope and modification authorization are defined.

1. Examine affected callers, native resources and execution contexts.
2. Identify necessary changes and compatibility constraints.
3. Apply changes according to [Implementation Stability][implementation-stability].
4. Update affected documentation and verification resources.
5. Verify preservation of unaffected contracts within established permissions.

Result: an updated native entity preserving unaffected behavior and resource integrity.

## Validation Criteria

| Criterion     | Condition                                                                                           |
| ------------- | --------------------------------------------------------------------------------------------------- |
| Compatibility | Required APIs are available in supported environments or have defined fallbacks.                    |
| Ownership     | Every acquired resource has an identified release contract and owner.                               |
| Errors        | Native results are interpreted according to [API Contracts][api-contracts].                         |
| Windows       | Message processing and instance lifetimes comply with [Windows and Messages][windows-and-messages]. |
| DPI           | Coordinate spaces and DPI changes are handled consistently.                                         |
| Input         | Registrations, callbacks and input state have defined lifetimes.                                    |
| Rendering     | Drawing and device resources have matching cleanup and recovery.                                    |
| COM           | Initialization, apartment access and reference ownership are defined.                               |
| Async         | Pending operations cannot access released resources.                                                |
| IPC           | Peers, payloads and operation permissions are validated.                                            |
| Security      | Privileges and dependency loading comply with [Security and Privileges][security-and-privileges].   |
| Deployment    | Manifest, dependencies and binaries match the selected environment.                                 |
| Verification  | Applicable checks are prepared and their execution status is accurately reported.                   |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Verification execution MUST comply with established permissions.
- Successful compilation MUST NOT be presented as proof of resource safety, compatibility or security.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[templates-native-module-tmp-hpp]: ./templates/native-module.tmp.hpp
[templates-native-module-tmp-cpp]: ./templates/native-module.tmp.cpp
[examples-message-loop-exm-cpp]: ./examples/message-loop.exm.cpp
[examples-handle-exm-cpp]: ./examples/handle.exm.cpp
[examples-com-exm-cpp]: ./examples/com.exm.cpp
[examples-hotkey-exm-cpp]: ./examples/hotkey.exm.cpp
[examples-dpi-exm-cpp]: ./examples/dpi.exm.cpp
[examples-application-exm-manifest]: ./examples/application.exm.manifest
[examples-ownership-exm-txt]: ./examples/ownership.exm.txt
[local-entity-organization]: #local-entity-organization
[source-organization]: #source-organization
[native-resources]: #native-resources
[api-contracts]: #api-contracts
[windows-and-messages]: #windows-and-messages
[message-loops]: #message-loops
[subclassing-and-dialogs]: #subclassing-and-dialogs
[window-geometry-and-dpi]: #window-geometry-and-dpi
[input-and-interaction]: #input-and-interaction
[rendering-and-graphics]: #rendering-and-graphics
[com-and-winrt-interop]: #com-and-winrt-interop
[threads-and-asynchronous-operations]: #threads-and-asynchronous-operations
[processes-and-ipc]: #processes-and-ipc
[filesystem-registry-and-storage]: #filesystem-registry-and-storage
[shell-and-system-integration]: #shell-and-system-integration
[security-and-privileges]: #security-and-privileges
[accessibility-and-localization]: #accessibility-and-localization
[build-and-deployment]: #build-and-deployment
[performance-and-diagnostics]: #performance-and-diagnostics
[documentation-and-testing]: #documentation-and-testing
[implementation-stability]: #implementation-stability
[procedures]: #procedures
[create-a-native-entity]: #create-a-native-entity
[modify-a-native-entity]: #modify-a-native-entity
[validation-criteria]: #validation-criteria
[messages-reference]: https://learn.microsoft.com/en-us/windows/win32/winmsg/about-messages-and-message-queues
[window-reference]: https://learn.microsoft.com/en-us/windows/win32/winmsg/about-window-procedures
[com-reference]: https://learn.microsoft.com/en-us/windows/desktop/com/processes--threads--and-apartments
[input-reference]: https://learn.microsoft.com/en-us/windows/win32/inputdev/about-raw-input
[dll-reference]: https://learn.microsoft.com/en-us/windows/win32/dlls/dynamic-link-library-security
[dpi-reference]: https://learn.microsoft.com/windows/win32/api/windef/ne-windef-dpi_awareness
