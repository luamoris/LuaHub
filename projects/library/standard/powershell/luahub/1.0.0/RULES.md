---
version: "1.0.0"
language: en
---

# PowerShell

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [File Organization][file-organization]
   - [File Header][file-header]
   - [Semantic Sections][semantic-sections]
- [Formatting and Naming][formatting-and-naming]
   - [Spacious PowerShell][spacious-powershell]
   - [Strings and Expressions][strings-and-expressions]
- [Execution and Scope][execution-and-scope]
- [Parameters and Binding][parameters-and-binding]
   - [Parameter Contracts][parameter-contracts]
   - [Parameter Sets][parameter-sets]
   - [Splatting][splatting]
- [Functions and Object Pipeline][functions-and-object-pipeline]
   - [Function Design][function-design]
   - [Pipeline Processing][pipeline-processing]
- [Data and Types][data-and-types]
   - [Objects and Collections][objects-and-collections]
   - [Classes and Enumerations][classes-and-enumerations]
   - [Serialization and Configuration][serialization-and-configuration]
- [Modules and Dependencies][modules-and-dependencies]
- [Errors and Diagnostics][errors-and-diagnostics]
   - [Error Handling][error-handling]
   - [Output Streams][output-streams]
- [Native Commands][native-commands]
- [Filesystem and Paths][filesystem-and-paths]
   - [Path Handling][path-handling]
   - [File IO and Cleanup][file-io-and-cleanup]
   - [Durable Updates][durable-updates]
- [State Changes][state-changes]
- [Asynchronous Operations][asynchronous-operations]
- [Remoting and Network Operations][remoting-and-network-operations]
- [Security and Privileges][security-and-privileges]
- [Build and Delivery Integration][build-and-delivery-integration]
- [Documentation and Testing][documentation-and-testing]
   - [Help and Documentation][help-and-documentation]
   - [Test Design][test-design]
- [Stability and Maintenance][stability-and-maintenance]
- [Procedures][procedures]
   - [Create a Script][create-a-script]
   - [Create a Module][create-a-module]
   - [Create a State-Changing Command][create-a-state-changing-command]
   - [Modify Automation][modify-automation]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                  | Definition                                                                                     |
| --------------------- | ---------------------------------------------------------------------------------------------- |
| Host                  | Application providing a PowerShell execution environment.                                      |
| Edition               | Desktop or Core PowerShell implementation.                                                     |
| Script                | Executable PowerShell source file.                                                             |
| Script Module         | Reusable implementation in a .psm1 file.                                                       |
| Module Manifest       | Declarative .psd1 file describing a module and its exports.                                    |
| Cmdlet                | Command implemented against the PowerShell command model.                                      |
| Advanced Function     | Function using cmdlet-style binding and common parameters.                                     |
| Parameter Set         | Named group of compatible command parameters.                                                  |
| Pipeline              | Transfer of objects between commands.                                                          |
| Success Stream        | Stream carrying the declared result of a command.                                              |
| Error Record          | Structured information describing a failure.                                                   |
| Terminating Error     | Error interrupting the affected execution scope.                                               |
| Non-terminating Error | Error permitting subsequent processing unless escalated.                                       |
| Native Command        | External executable or operating-system command invoked from PowerShell.                       |
| Exit Code             | Process result interpreted according to the executable contract.                               |
| Splatting             | Passing parameters or arguments from a collection to a command.                                |
| Provider              | Adapter exposing a data store through PowerShell paths and drives.                             |
| ShouldProcess         | Native mechanism for previewing and confirming state changes.                                  |
| Runspace              | Independent PowerShell execution context.                                                      |
| Job                   | Independently managed asynchronous PowerShell operation.                                       |
| Remoting              | Execution through a separately established PowerShell session.                                 |
| Spacious PowerShell   | Formatting separating meaningful operations and nested blocks.                                 |
| Entry Point           | Script invoked as a public executable operation.                                               |
| Idempotency           | Property of an operation whose repetition without changed inputs preserves its intended state. |
| Staging               | Preparing candidate outputs before committing them to their destination.                       |
| Reparse Point         | Windows filesystem entry potentially redirecting access or providing special behavior.         |

## Principles

| Principle              | Requirement                                                                                        |
| ---------------------- | -------------------------------------------------------------------------------------------------- |
| Native First           | PowerShell commands and .NET capabilities MUST take precedence over unjustified external wrappers. |
| Object First           | Data MUST remain structured until a presentation or serialization boundary.                        |
| Explicit Contracts     | Commands MUST define their inputs, outputs, failure behavior and side effects.                     |
| Single Responsibility  | Scripts and functions MUST implement cohesive operations.                                          |
| Single Source of Truth | Configuration and operational state MUST have authoritative owners.                                |
| Minimal Scope          | Variables, preferences, resources and permissions MUST have the smallest necessary scope.          |
| Safe Mutation          | Changes to external state MUST comply with [State Changes][state-changes].                         |
| Portability            | Platform and host constraints MUST be explicit.                                                    |
| Reproducibility        | Inputs, dependencies and execution context MUST be identifiable.                                   |
| Predictability         | Command results MUST NOT depend on incidental interactive session state.                           |
| Observability          | Failures and significant actions MUST remain diagnosable without exposing secrets.                 |
| Minimalism             | Modules, classes, wrappers and abstractions MUST correspond to actual needs.                       |
| Stability              | Changes MUST preserve established unaffected command contracts.                                    |

## Compatibility

- Each executable script or module MUST establish its supported PowerShell versions, editions, operating systems and required dependencies.
- New portable automation MUST prefer a supported PowerShell 7 release when all required capabilities are available.
- Windows PowerShell 5.1 MUST remain supported where required by Windows administration, packaging, certificate tooling or existing integrations.
- A dual-compatible implementation MUST use syntax, cmdlets, parameters and .NET APIs available in both declared hosts.
- A runtime version check MUST NOT be treated as protection against unsupported syntax parsed before that check.
- Scripts requiring a newer language feature MUST declare the corresponding minimum version; incompatible implementations MUST be separated when necessary.
- The minimum version MUST NOT be increased silently to simplify an unrelated change.
- `#Requires` MUST express static prerequisites when appropriate; module manifest requirements MUST reflect the actual compatibility contract.
- PowerShell edition, operating system, process architecture, elevation and interactivity MUST be treated as separate capabilities.
- Native API and module availability MUST be verified independently of PowerShell version.
- Windows-only operations MUST remain in Windows-specific boundaries.
- Hosted PowerShell, embedded runspaces and noninteractive processes MUST NOT be assumed to provide an interactive console.
- New dependencies MUST NOT be introduced if supported built-in mechanisms satisfy the requirement.
- This standard MUST NOT establish project root directories, command names for release stages, version counters or packaging layouts. Applicable architecture and product contracts own those decisions.

| Area              | Windows PowerShell 5.1              | PowerShell 7                                     |
| ----------------- | ----------------------------------- | ------------------------------------------------ |
| Executable        | powershell.exe                      | pwsh / pwsh.exe                                  |
| Runtime           | .NET Framework                      | Modern .NET                                      |
| Source encoding   | UTF-8 with BOM for non-ASCII source | UTF-8 without BOM by default                     |
| Language features | 5.1 syntax                          | Features supported by the declared minor version |
| Native arguments  | Legacy command-line reconstruction  | Version-dependent argument passing               |
| Parallel pipeline | External job or runspace mechanisms | ForEach-Object -Parallel when supported          |
| Platform          | Windows                             | Supported Windows, Linux and macOS environments  |

- Library templates and examples MUST retain the storage encoding required by META. When generating a Windows PowerShell 5.1 source file containing non-ASCII text, the generator MUST emit UTF-8 with BOM for the generated artifact.

The compatibility table is a boundary summary, not a guarantee of availability for every platform or module.

| Reference          | Documentation                                             |
| ------------------ | --------------------------------------------------------- |
| Language           | [PowerShell Documentation][powershell-reference]          |
| Requirements       | [about_Requires][requires-reference]                      |
| Encoding           | [about_Character_Encoding][encoding-reference]            |
| Parsing            | [about_Parsing][parsing-reference]                        |
| Preferences        | [about_Preference_Variables][preferences-reference]       |
| Advanced Functions | [about_Functions_Advanced][functions-reference]           |
| Confirmation       | [Everything About ShouldProcess][shouldprocess-reference] |
| Errors             | [about_Try_Catch_Finally][errors-reference]               |
| Modules            | [about_Modules][modules-reference]                        |
| Remoting           | [about_Remote][remoting-reference]                        |
| Analysis           | [PSScriptAnalyzer][analyzer-reference]                    |
| Testing            | [Pester][pester-reference]                                |

## Resources

| Resource | File                                                        |
| -------- | ----------------------------------------------------------- |
| Template | [function.tmp.ps1][templates-function-tmp-ps1]              |
| Template | [manifest.tmp.psd1][templates-manifest-tmp-psd1]            |
| Template | [module.tmp.psm1][templates-module-tmp-psm1]                |
| Template | [script.tmp.ps1][templates-script-tmp-ps1]                  |
| Template | [test.tmp.ps1][templates-test-tmp-ps1]                      |
| Example  | [dispatcher.exm.ps1][examples-dispatcher-exm-ps1]           |
| Example  | [encoding.exm.ps1][examples-encoding-exm-ps1]               |
| Example  | [job.exm.ps1][examples-job-exm-ps1]                         |
| Example  | [json-read.exm.ps1][examples-json-read-exm-ps1]             |
| Example  | [launcher.exm.bat][examples-launcher-exm-bat]               |
| Example  | [manifest.exm.psd1][examples-manifest-exm-psd1]             |
| Example  | [module.exm.psm1][examples-module-exm-psm1]                 |
| Example  | [native.exm.ps1][examples-native-exm-ps1]                   |
| Example  | [parameters.exm.ps1][examples-parameters-exm-ps1]           |
| Example  | [pipeline.exm.ps1][examples-pipeline-exm-ps1]               |
| Example  | [preference-test.exm.ps1][examples-preference-test-exm-ps1] |
| Example  | [resource.exm.ps1][examples-resource-exm-ps1]               |
| Example  | [should-process.exm.ps1][examples-should-process-exm-ps1]   |
| Example  | [splatting.exm.ps1][examples-splatting-exm-ps1]             |

Templates MUST be completed using actual project contracts. Examples are focused, independent demonstrations, not a single assembled application. Their names MUST be adapted to real entities. Unless specified within a resource, examples use syntax compatible with Windows PowerShell 5.1 and PowerShell 7. Pester examples require an established Pester 5 environment. No example implies approval to perform an external operation.

## File Organization

| File          | Responsibility                                                       |
| ------------- | -------------------------------------------------------------------- |
| `*.ps1`       | Executable scripts, independent operations or supporting source.     |
| `*.psm1`      | Reusable module implementation.                                      |
| `*.psd1`      | Module manifest or restricted declarative PowerShell data.           |
| `*.Tests.ps1` | Pester test definitions following established discovery conventions. |
| `*.ps1xml`    | PowerShell type or formatting extensions when required.              |

- A small standalone operation MUST remain an independent script when sufficient.
- A module MUST be introduced only when shared command contracts, distribution or encapsulation justify it.
- Module manifests MUST be named according to their respective module and native discovery rules.
- Functions used only by one operation MUST remain within its owning script or module unless separation improves cohesion.
- Configuration MUST remain separate from executable logic when independently maintained, shared or environment-specific.
- Generated and third-party scripts MUST remain distinguishable from authored source.
- Script entry points MUST NOT execute on module import.
- Required native filenames and parser ordering MUST take precedence over cosmetic conventions.
- Public command wrappers, script categories and documentation locations MUST follow the selected architecture.
- Optional supporting files MUST NOT be created without actual content.

### File Header

Independent authored executable scripts and module implementation files MUST have a descriptive multiline comment.

| Element       | Responsibility                               |
| ------------- | -------------------------------------------- |
| Role and Name | Script or module identity.                   |
| Description   | Cohesive responsibility.                     |
| PUBLIC        | Public commands or entry-point contract.     |
| PRIVATE       | Significant internal functions when present. |

- Headers MUST use the project comment language and reflect actual visibility.
- The frame MUST use the established LuaHub colon separator.
- A script header MUST describe its entry point rather than list every parameter already documented in help.
- A module header MUST identify its exported commands and significant internal helpers.
- Local variables, trivial callbacks and historical changes MUST NOT be listed.
- Shebang lines, required license notices, `using` statements and parser directives MUST retain their required placement.
- Comment-based help MUST retain a placement recognized by `Get-Help`; decorative comments MUST NOT invalidate its association.
- Data files MUST use comments only where the data format permits them.

### Semantic Sections

| Order | Section                       | Responsibility                                      |
| ----: | ----------------------------- | --------------------------------------------------- |
|     1 | Header and prerequisites      | Purpose, help and runtime requirements.             |
|     2 | Compile-time declarations     | Parser-required using statements when present.      |
|     3 | Parameter declarations        | CmdletBinding and param block for entry points.     |
|     4 | Local execution configuration | Scoped preferences and necessary initialization.    |
|     5 | Dependencies                  | Imports and resolved external command dependencies. |
|     6 | Constants and local state     | Values and state used by the implementation.        |
|     7 | Implementation                | Internal and public functions.                      |
|     8 | Execution or exports          | Entry-point dispatch or explicit module exports.    |

- Parser-required ordering MUST override the visual section table.
- Optional sections MUST be omitted when empty.
- Major populated dependency groups MUST use semantic markers such as `# ########## MODULES`, `# ########## CONFIGURATION` or `# ########## CONSTANTS`.
- Independent semantic areas MUST be separated with `# ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::` when their separation improves navigation.
- Markers MUST NOT be inserted inside short functions solely for visual repetition.
- Dependency order MUST preserve actual initialization requirements.

## Formatting and Naming

| Parameter               | Requirement                                                                        |
| ----------------------- | ---------------------------------------------------------------------------------- |
| Indentation             | Three spaces; tabs MUST NOT be used for indentation.                               |
| Braces                  | Allman style for statement blocks and multiline function bodies.                   |
| Line Endings            | LF by default; host, signing or established repository contracts take precedence.  |
| Encoding                | According to [Compatibility][compatibility] and the external file contract.        |
| Commands                | Canonical Verb-Noun casing.                                                        |
| Functions               | Approved Verb-Noun naming.                                                         |
| Parameters              | PascalCase.                                                                        |
| Local variables         | camelCase.                                                                         |
| Module-scoped variables | Explicit script scope and meaningful names.                                        |
| Environment variables   | Existing external identifier or UPPER_SNAKE_CASE for project-owned names.          |
| Type and property names | PascalCase for authored public contracts.                                          |
| Keywords                | Lowercase language keywords; preserve native special-variable spelling.            |
| Script filenames        | Verb-Noun.ps1 for named operations; established entry-point names for dispatchers. |

- Cmdlet and parameter names MUST use their canonical spelling even when the language is case-insensitive.
- Aliases and abbreviated parameter names MUST NOT be used in maintained automation.
- Private functions MUST use meaningful nouns and approved verbs rather than arbitrary abbreviations.
- A shared module with potential command collisions MUST expose an appropriate noun prefix or explicit import prefix.
- External API names, filesystem names and protocol identifiers MUST retain their required spelling.
- Variables MUST describe their actual contents rather than their storage type.
- Boolean values MUST be named to reflect a condition or capability.
- One independent statement MUST occupy one line; semicolon-compressed statements MUST NOT replace readable blocks.
- Lines MUST be wrapped at meaningful boundaries when readability requires it; an arbitrary line limit MUST NOT distort argument grouping.
- Trailing whitespace and unintended blank lines MUST NOT be retained.
- Source encoding and line ending changes MUST NOT invalidate intentional signatures, vendor bytes or generated files.

### Spacious PowerShell

- Non-empty multiline function and control-flow bodies MUST contain one interior blank line after the opening brace and before the closing brace.
- Independent functions MUST be separated by two blank lines.
- Related assignments and short sequential operations MUST remain grouped.
- Independent phases inside a function MUST be separated by a blank line.
- Closing braces and subsequent `else`, `elseif`, `catch` and `finally` clauses MUST occupy their own lines.
- Empty blocks MUST NOT contain decorative whitespace; empty catches MUST NOT conceal failures.
- Short scriptblocks used as command arguments MUST remain inline when readable.
- Multiline scriptblocks used as arguments MUST preserve the parser's command continuation rules; the opening brace MUST remain attached to its command when moving it would change execution.
- Multiline hashtables, arrays and expressions MUST retain their required syntactic delimiters.
- Explicit backtick line continuation MUST NOT be used when splatting or native continuation syntax provides an equivalent readable form.
- Formatting MUST preserve string content, here-string delimiters, pipeline semantics and native argument boundaries.

### Strings and Expressions

- Literal strings MUST use single quotes unless interpolation, escape sequences or another contract requires double quotes.
- Expandable strings MUST distinguish simple variables from property access and subexpressions.
- Ambiguous interpolation near colons or other delimiters MUST use explicit variable boundaries.
- Here-strings MUST be used for genuinely multiline literal or expandable text; closing delimiters MUST follow the supported parser requirements.
- String construction MUST NOT be used to replace structured command arguments.
- Complex conditions MUST use parentheses where precedence is not evident.
- Comparison operators MUST reflect whether case sensitivity, wildcard matching, regular expressions or literal comparison is intended.
- `-eq` and `-ne` MUST NOT be assumed to return Boolean values when the left operand is a collection.
- `$null` MUST be placed on the left side of an explicit null equality comparison.
- Arithmetic and conversions MUST preserve the required numeric range and precision.
- Locale-sensitive formatting MUST NOT be used for machine-readable numbers, paths or protocol dates.

## Execution and Scope

- Entry-point scripts MUST resolve their own root from `$PSScriptRoot` or an explicit validated root.
- A script MUST NOT assume its caller is located in the script directory.
- A command that requires a particular working directory MUST receive it explicitly or restore the previous location in a guaranteed cleanup path.
- Script invocation, dot-sourcing and module imports MUST be distinguished.
- Dot-sourcing MUST be limited to intentional trusted definitions requiring caller-scope execution.
- Reusable components MUST NOT depend on variables implicitly inherited from the caller.
- Ordinary data flow MUST use parameters and returned objects rather than global variables.
- Module state MUST remain within the module scope and have a defined lifecycle.
- Scoped preference changes MUST NOT leak to the user's interactive session.
- StrictMode MUST be selected according to the supported runtime and existing compatibility; reusable scripts MUST NOT silently alter global StrictMode.
- Script entry points using strict behavior MUST initialize variables and handle absent properties according to their contracts.
- `$PSBoundParameters` MUST be forwarded selectively if the receiving command has a different parameter contract.
- Automatic variables MUST NOT be repurposed as local storage.
- Environment changes required by child processes MUST be limited to the required operation and restored when the parent process is reused.
- Profile scripts and implicit module autoloading MUST NOT be hidden prerequisites for unattended automation.

## Parameters and Binding

### Parameter Contracts

- Public scripts and functions MUST use explicit `param` declarations for supported inputs.
- Inputs MUST have the narrowest suitable type without preventing legitimate binding.
- Mandatory parameters MUST identify genuinely required values; unattended commands MUST NOT rely on interactive mandatory-parameter prompts.
- Defaults MUST be deterministic or derived from explicit context.
- Switch parameters MUST represent optional Boolean behavior; explicit Boolean parameters MUST be used for a value that can legitimately be true or false independently of presence.
- A switch MUST be evaluated by its value when callers can pass `-Switch:$false`.
- Validation attributes MUST represent actual preconditions.
- Expensive checks, filesystem mutation and external requests MUST NOT be embedded in validation attributes.
- Empty strings, null values, empty collections and omitted values MUST have defined distinctions when the contract requires them.
- Parameter aliases MUST be limited to legitimate public compatibility needs.
- Position-based binding MUST be intentional; unrelated values MUST NOT bind to accidental positions.
- String parameters representing paths MUST distinguish a path specification from a verified existing filesystem entry.
- Input conversion failures MUST be reported before corresponding side effects.

### Parameter Sets

- Mutually exclusive operation modes MUST use parameter sets when binding can express the distinction.
- Each parameter set MUST have an unambiguous binding path.
- Default parameter sets MUST represent a safe, documented default.
- Shared parameters MUST NOT be duplicated in separate function implementations merely to represent different parameter sets.
- Commands MUST NOT silently choose a destructive or elevated mode because of omitted parameters.
- Parameter combinations that cannot be represented through attributes MUST be validated explicitly before execution.
- Public parameter names and aliases MUST remain stable unless a breaking change is authorized.

### Splatting

- Named splatting MUST be used for long or conditional cmdlet parameter groups.
- Hashtable splats MUST contain only parameters accepted by the target command.
- Array splats MUST preserve the intended positional order.
- Switch parameters in hashtable splats MUST be represented as appropriate Boolean or switch values.
- Duplicate binding through explicit and splatted parameters MUST NOT rely on host-version-specific precedence unless documented.
- Splatting to external commands MUST comply with [Native Commands][native-commands].

## Functions and Object Pipeline

### Function Design

- Functions MUST implement a complete cohesive operation with explicit dependencies.
- An advanced function MUST use `[CmdletBinding()]` when common parameters, advanced binding, ShouldProcess or cmdlet-style behavior are required.
- Simple private helpers MUST NOT acquire advanced function infrastructure without a requirement.
- Functions that return data MUST emit only their documented success objects.
- A bare expression and output from an invoked command MUST be treated as potential success-stream output.
- Incidental output MUST be assigned, explicitly discarded or redirected according to its meaning.
- Boolean return values MUST NOT be combined with unrelated status text.
- A function returning multiple objects MUST document their type and enumeration contract.
- A command returning no results MUST NOT invent placeholder values unless they are part of the contract.
- `return` MUST NOT be assumed to suppress previously emitted output.
- Recursive operations MUST have explicit termination and bounded external work where needed.
- Function decomposition MUST follow responsibilities rather than arbitrary line counts.

### Pipeline Processing

- Pipeline input binding MUST be enabled only for commands designed to consume it.
- ValueFromPipeline and ValueFromPipelineByPropertyName MUST correspond to the accepted data shapes.
- `begin` MUST establish resources shared across processing; `process` MUST handle the intended input items; `end` MUST complete aggregate processing when required.
- A command MUST NOT process the entire pipeline as a single input unless its aggregate contract requires it.
- Pipeline cancellation and downstream early termination MUST be considered when acquiring resources.
- `clean` MUST be used only when supported by the declared runtime; older runtimes MUST use cleanup boundaries compatible with their execution model.
- Scripts MUST NOT assume `end` executes after every failure or interrupted pipeline.
- Streaming commands MUST NOT buffer complete input without a functional requirement.
- `Where-Object`, `ForEach-Object` and direct loops MUST be selected according to their actual semantics and resource costs.
- Formatting commands such as `Format-Table` MUST remain at a human-facing presentation boundary.
- Intermediate output MUST remain consumable by other commands.
- Enumerating a collection versus returning it as one object MUST be intentional and verified.

## Data and Types

### Objects and Collections

- Structured data MUST use suitable native values, hashtables, arrays, typed collections or PSCustomObject records.
- Objects exposed through a public command MUST have stable documented properties.
- Object construction MUST NOT depend on formatting text for machine consumption.
- Property existence and null values MUST be distinguished at external data boundaries.
- Mutable collections MUST NOT be modified during enumeration unless their API supports it.
- Repeated array concatenation MUST NOT be used for large or unbounded collections when a list or streaming operation is sufficient.
- Collection order MUST be explicit when required; ordinary hashtable enumeration MUST NOT define a stable serialization contract.
- Ordered dictionaries MUST be used when deliberate property order is required for human-readable output.
- Lookups MUST use an appropriate key comparison contract, including case sensitivity.
- Empty, singleton and multiple-result pipelines MUST be normalized when a caller requires a stable array.
- PowerShell truthiness MUST NOT substitute for explicit validation when zero, false or empty values are legitimate.
- Strings MUST NOT be mistaken for lists of records or path sets.
- Large input collections MUST have an established resource limit when received from untrusted sources.

### Classes and Enumerations

- PowerShell classes MUST be introduced only for meaningful encapsulation or type contracts.
- Plain records and functions MUST take precedence when sufficient.
- Class definitions MUST account for PowerShell's parse-time type resolution and session reload limitations.
- Constructors MUST establish valid initial state and MUST NOT hide unrelated external operations.
- Enumerations MUST represent stable finite values when a type is more useful than validated strings.
- Public type changes MUST account for existing modules, serialization and consumers.
- Class method output and error behavior MUST follow the actual language semantics, not script-function assumptions.

### Serialization and Configuration

- JSON, CSV, XML and PowerShell data files MUST be processed using suitable parsers and serializers.
- Authored structured configuration MUST NOT be executed as PowerShell source.
- Restricted data files MUST use `Import-PowerShellDataFile` when their supported format is appropriate.
- JSON parsing MUST reject malformed data and validate required fields, types and semantic constraints before use.
- JSON serialization MUST specify sufficient depth for the actual structure and MUST account for version-specific serializer behavior.
- JSON adapters MUST preserve required value types, unknown fields and numeric precision where the data contract requires them.
- JSON identifiers differing only by case and duplicate keys MUST be handled according to the authoritative contract; lossy object conversion MUST NOT be treated as validation.
- CSV processing MUST establish headers, delimiter, encoding and culture.
- XML parsing MUST apply appropriate limits and security settings for external input.
- Serialization MUST NOT be used as a substitute for authorization or input validation.
- Stable generated text MUST use explicit encoding, newline and culture rules.
- Cross-process and remoting serialization MUST NOT be assumed to preserve live object methods or object identity.

## Modules and Dependencies

- A module MUST expose only the commands intended for its consumers.
- Public exports MUST be declared explicitly in the manifest or through Export-ModuleMember; when both are used, they MUST agree.
- Wildcard exports MUST NOT expose private helpers accidentally.
- A module MUST NOT perform build, installation, network access or destructive work solely because it is imported.
- Necessary initialization MUST be minimal and MUST release acquired resources when the module is removed if applicable.
- Modules MUST NOT change caller preferences, aliases, current location or environment without an explicit contract.
- Manifest version and dependency constraints MUST account for the actual deployment environment.
- Dependencies MUST be imported from trusted, expected locations or approved repositories.
- Local imports MUST resolve relative to the owning script or module.
- Required modules MUST be distinguishable from optional capability adapters.
- An unavailable required dependency MUST cause an actionable failure before mutation.
- Modules with incompatible Windows PowerShell and PowerShell 7 implementations MUST be isolated by compatible process or supported compatibility mechanism.
- Unintentional inheritance of a foreign `PSModulePath` MUST NOT select an incompatible module.
- Automatic installation, unapproved updates and repository trust changes MUST NOT occur as a normal script side effect.
- Repeated import MUST NOT be used as a substitute for understanding module lifetime.
- Compiled binary modules and native dependencies MUST retain the correct platform architecture and loading boundary.

## Errors and Diagnostics

### Error Handling

- Non-terminating errors and terminating errors MUST be distinguished.
- Cmdlets whose failure must abort or be caught MUST use `-ErrorAction Stop` or an appropriate narrowly scoped preference.
- A global permissive error policy MUST NOT conceal required failures.
- Try blocks MUST cover operations whose failures require common handling or resource cleanup.
- Catch blocks MUST handle an error, provide meaningful context, or rethrow it.
- A bare `throw` inside a catch MUST be used when the original error needs to propagate unchanged.
- Structured error records MUST be preserved where possible.
- A caught error that does not prevent success MUST have a documented recovery or partial-result contract.
- Error suppression MUST be limited to expected failures that are explicitly resolved or safely classified.
- An expected missing item MUST be distinguished from permissions, malformed input or provider errors.
- Finally blocks MUST release acquired resources even after a failure.
- Cleanup failures MUST NOT silently replace or erase the original error.
- Reusable functions MUST NOT call `exit` to express ordinary operation failure.
- Entry points MUST map failures to meaningful process exit codes and retain the error context.
- A success code MUST NOT be emitted for failed or incomplete mandatory operations.

### Output Streams

| Stream   | Responsibility                                              |
| -------- | ----------------------------------------------------------- |
| 1        | Declared success results.                                   |
| 2        | Errors.                                                     |
| 3        | Warnings.                                                   |
| 4        | Verbose diagnostic details.                                 |
| 5        | Debug diagnostics.                                          |
| 6        | Information and human-facing status.                        |
| Progress | Non-result progress reporting; host presentation dependent. |

- Machine-readable output MUST remain separate from diagnostics.
- Write-Host MUST be limited to interactive presentation where output is not part of the result contract.
- Write-Verbose and Write-Debug MUST be used for corresponding diagnostic details.
- Write-Warning MUST describe recoverable conditions requiring attention rather than replace an error.
- Write-Progress MUST NOT be required for operation correctness.
- Stream redirection and stream merging MUST be deliberate; merged diagnostics MUST NOT be parsed as successful data.
- Logs MUST provide sufficient operation identity, affected target and failure context.
- Secret values, access tokens, machine-sensitive paths and unrelated private data MUST be redacted before logging when required.
- Transcripts, diagnostic files and native command logs MUST have bounded retention and appropriate access controls.

## Native Commands

- External tools MUST be resolved from an approved path or an explicit trusted discovery mechanism.
- Native command arguments MUST be supplied as separate values rather than a concatenated command string.
- The call operator with splatted arguments MUST take precedence for direct synchronous invocation when it preserves the executable's argument contract.
- The executable path MUST be distinguished from its arguments.
- Windows PowerShell legacy argument reconstruction and PowerShell 7.3+ native argument modes MUST be accounted for.
- Array splatting MUST NOT be assumed to preserve every possible empty or quoted argument under every host and executable.
- Arguments containing spaces, embedded quotation marks, empty values, trailing backslashes or non-ASCII characters MUST be verified for supported hosts when relevant.
- Start-Process argument handling MUST account for its command-line string construction; it MUST NOT be treated as universal safe argument-list transport.
- ProcessStartInfo.ArgumentList MUST be used only when the supported .NET runtime provides it and the target executable's parsing matches the transport.
- Batch files and shell command interpreters MUST receive only appropriately constrained arguments; untrusted strings MUST NOT be interpolated into shell syntax.
- Invoke-Expression MUST NOT be used for ordinary invocation.
- A native command's exit code MUST be captured immediately after its execution before another command can change it.
- Exit success MUST follow the specific executable's documented codes rather than a universal assumption that every nonzero value is failure.
- `$?` MUST NOT replace an explicit native exit-code contract.
- Native standard error MUST NOT be assumed to imply failure when the tool uses it for progress or diagnostics.
- PowerShell error preferences MUST NOT be assumed to catch native failures consistently across hosts.
- When available, `$PSNativeCommandUseErrorActionPreference` MUST be handled deliberately if custom exit-code interpretation is necessary.
- A native process started asynchronously MUST have an explicit completion and result contract.
- Output capture MUST account for encoding, size and possible stdout/stderr deadlock.
- Process working directory, environment, timeout and cancellation MUST be defined when they affect correctness.
- A script MUST NOT terminate processes by broad names or kill unrelated instances when only a process it owns is relevant.
- A process exit code MUST NOT alone be treated as proof that required artifacts or external state are correct.

## Filesystem and Paths

### Path Handling

- Filesystem paths MUST be constructed with native path operations and explicit roots.
- Relative paths MUST have a documented resolution base.
- `-LiteralPath` MUST be used for unexpanded user or filesystem paths where supported.
- Wildcard expansion MUST be deliberate, restricted to the intended selection and distinguished from literal input.
- Provider-qualified paths, PSDrives and operating-system paths MUST NOT be treated as interchangeable.
- Filesystem-only operations MUST reject unrelated providers.
- An existence check MUST NOT be treated as proof of allowed access, correct type or continuing existence.
- Path validation MUST distinguish files, directories and links when their types affect behavior.
- Destination filenames derived from external input MUST reject forbidden separators, traversal, reserved names and conflicting identities as applicable.
- Windows UNC paths, drive-relative paths and alternate data streams MUST be considered where untrusted path input reaches Windows.
- Operating-system case behavior MUST be respected rather than assuming all platforms have identical path comparison.
- Sensitive operations MUST establish a trusted root, normalize paths and verify boundary-aware containment.
- A lexical string prefix MUST NOT be treated as proof of containment.
- Link, junction, mount and reparse-point behavior MUST be evaluated along the traversed path and relevant descendants before destructive operations.
- A path check MUST NOT be represented as protection against concurrent malicious path substitution; stronger filesystem or deployment safeguards MUST be used when that threat exists.

### File IO and Cleanup

- File reading and writing MUST use explicit text or binary contracts.
- Encoding MUST be explicitly selected when interchange semantics require it.
- `-Encoding utf8` MUST NOT be assumed to produce identical bytes in Windows PowerShell 5.1 and PowerShell 7.
- Generated output requiring UTF-8 without BOM across both hosts MUST use a compatible explicit encoding mechanism.
- Binary files MUST NOT pass through a text pipeline that changes bytes.
- Appending to an existing text file MUST preserve its established encoding.
- Temporary paths MUST be uniquely owned by the operation and MUST NOT overwrite unrelated files.
- Cleanup MUST remove only verified owned temporary artifacts.
- Recursive deletion MUST verify its actual target, allowed root and relevant link behavior.
- A filesystem root, project source tree or persistent user-data directory MUST NOT be used as an unrestricted cleanup target.
- Cleanup MUST NOT follow arbitrary user-provided wildcard expressions.
- Locked files, insufficient access and partial deletion MUST be reported according to the operation contract.
- External archives MUST be inspected or extracted through a mechanism that prevents path traversal, unsafe links and resource-exhaustion conditions.
- Generated sources MUST remain separate from authored sources unless the generation contract explicitly requires replacement.

### Durable Updates

- Persistent data changes MUST validate candidate content before replacing authoritative data.
- Updates requiring atomic replacement MUST stage the candidate on the appropriate filesystem and use its supported replacement mechanism.
- Atomic visibility MUST NOT be represented as guaranteed crash durability.
- Concurrent writers MUST be coordinated when competing updates can lose data.
- Locks MUST have a defined owner, scope, acquisition failure and release policy.
- Existing lock files MUST NOT be removed solely because their timestamp appears old.
- Failed replacement MUST preserve or recover the known-good state according to the storage contract.
- Multi-file updates MUST define their commit boundary and recovery from partial success.
- Backups MUST be retained or removed according to the authoritative retention policy, not according to arbitrary script defaults.

## State Changes

- Commands modifying external state MUST expose clear mutation targets and preconditions.
- Discovery and validation MUST precede irreversible changes.
- Advanced functions supporting preview and confirmation MUST declare SupportsShouldProcess and guard the actual mutation with `$PSCmdlet.ShouldProcess()`.
- ShouldProcess MUST describe the actual target and operation rather than a generic confirmation message.
- `-WhatIf` MUST NOT perform the mutations it claims to preview, including native executable side effects.
- Confirmation MUST NOT be treated as authorization to ignore containment, identity or privilege restrictions.
- `-Confirm:$false` MUST suppress only the documented confirmation mechanism and MUST NOT disable validation.
- Destructive operations MUST have appropriate confirmation or explicit noninteractive authorization contracts.
- Force switches MUST define their exact effect and MUST NOT bypass unrelated safety controls.
- Dry runs MUST distinguish predicted actions from observed successful changes.
- Repeatable operations MUST be idempotent when their intended state permits it.
- Non-idempotent operations MUST document their repetition consequences.
- Retry behavior MUST distinguish transient from permanent failures, use bounded attempts and avoid repeating unsafe non-idempotent actions.
- Rollback or recovery MUST be defined where failed changes can leave persistent inconsistent state.
- Read-only probes MUST NOT silently install, publish, modify settings or elevate privileges.

## Asynchronous Operations

- Sequential execution MUST take precedence unless concurrency has an established benefit or requirement.
- Jobs, runspaces, thread jobs, tasks and child processes MUST be selected according to isolation, serialization, platform availability and lifetime requirements.
- Parallel workers MUST receive explicit inputs rather than depend on caller-local variables.
- Thread-shared objects MUST be used only with synchronization appropriate to their mutation model.
- Concurrent operations MUST NOT write the same output path or mutate shared configuration without coordination.
- Parallelism MUST be bounded when operating on finite CPU, memory, process, file or service capacity.
- Background jobs MUST be observed for completion, failure and cancellation.
- Job output and error streams MUST be collected according to their documented contracts.
- Wait and receive operations MUST NOT be assumed to propagate every worker failure automatically.
- Owned jobs and runspaces MUST be disposed or removed when no longer needed.
- Timeouts MUST define what happens to unfinished work and owned resources.
- Cancellation MUST NOT be reported as success.
- Version-dependent parallel syntax MUST be excluded from a 5.1-compatible source file.
- Output ordering MUST be restored explicitly when concurrency changes ordering required by the consumer.

## Remoting and Network Operations

- Remote targets, protocols, endpoints and authentication MUST be explicitly configured.
- Remoting and local process execution MUST have distinct trust and serialization boundaries.
- Remote code MUST be sourced from trusted implementation and receive validated parameters.
- Credential delegation and second-hop behavior MUST be considered when access to another service is required.
- Remote session lifetimes MUST be bounded and owned sessions MUST be closed.
- Remoting output MUST be interpreted as serialized data when returned objects are deserialized proxies.
- Network calls MUST define timeout, expected status, response contract and failure behavior.
- HTTP success MUST NOT replace validation of an expected response body.
- Network retries MUST comply with [State Changes][state-changes].
- Certificate verification MUST NOT be disabled to work around a misconfigured endpoint.
- Downloads used as executable dependencies MUST have trusted provenance and integrity verification appropriate to their distribution mechanism.
- Network operations MUST NOT install dependencies or send project information to external services without authorization.

## Security and Privileges

- Scripts MUST operate with least privilege.
- Administrative requirements MUST be declared or checked before the restricted operation.
- Elevation MUST be explicit and MUST NOT be silently introduced by a reusable function.
- A process integrity or elevation check MUST NOT be confused with filesystem ACL or remote authorization checks.
- Untrusted values MUST be treated as data rather than executable source, expandable scriptblocks or shell command fragments.
- ExecutionPolicy MUST NOT be represented as a security sandbox.
- Execution policy MUST NOT be weakened globally to make routine automation work.
- Process-scoped exceptions MUST follow the authorized execution and signing policy.
- Credentials and private keys MUST originate from approved secure stores, protected certificate stores or explicitly provided secure inputs.
- SecureString and PSCredential MUST NOT be represented as universal encrypted storage or protection from a compromised process.
- Secrets MUST NOT be exposed in source, environment dumps, command-line arguments, logs, tests or distributed packages.
- Sensitive outputs MUST have access protections appropriate to their contents.
- Certificate selection MUST establish intended identity, store, validity and private-key availability when required by signing.
- A public certificate MUST be distinguished from a private-key container.
- PFX files, signing passwords and private keys MUST NOT enter distribution artifacts.
- Authenticode validation MUST account for actual trust requirements; a checksum alone MUST NOT be presented as proof of publisher identity.
- Changed signed scripts MUST be signed again through the established process when required.
- Untrusted downloaded scripts or modules MUST NOT be executed merely because they are syntactically valid.

## Build and Delivery Integration

- PowerShell automation MUST preserve the responsibilities assigned by the selected architecture.
- Public entry points MUST accept explicit operation parameters and delegate to their owning implementation when separation is justified.
- Thin BAT or shell wrappers MUST preserve the script's process exit status and avoid duplicating operational logic.
- The PowerShell host, required architecture and environment MUST be selected deliberately by the wrapper.
- A wrapper MUST NOT silently fall back to another host if that changes the compatibility contract.
- Build, package, sign, install, test, clean and publication operations MUST remain distinguishable.
- Configuration profiles and version inputs MUST come from their authoritative project contract.
- Build scripts MUST verify required toolchain and dependency availability before execution.
- Multiple build profiles MUST NOT share incompatible generated files or binaries.
- Native build invocations MUST comply with [Native Commands][native-commands].
- Packaging MUST verify the actual input profile, version, required files and expected artifact identities.
- A release artifact MUST NOT be relabeled as another profile or version without rebuilding or transforming it according to the real contract.
- Signing MUST use only the certificate appropriate to the profile and distribution channel.
- An unsigned store submission artifact and a signed internal testing artifact MUST remain distinguishable where both exist.
- Installation bundles MUST contain only authorized distributable dependencies and installation resources.
- Version updates MUST occur at the architecture-defined commit boundary after required artifacts are prepared.
- Failed packaging or version persistence MUST preserve recoverable state and MUST NOT report a completed release.
- Release creation MUST NOT overwrite an existing published artifact without authorization.
- Build commands MUST NOT implicitly publish, install, modify machine trust or register startup behavior unless the explicit command contract requires it.
- Cleanup MUST follow [Filesystem and Paths][filesystem-and-paths].
- Product-specific release increments, directory names and certificate storage locations MUST NOT be defined in this standard.

## Documentation and Testing

### Help and Documentation

- Public commands MUST document their purpose, parameters, outputs, examples and important failures using discoverable comment-based help or external help where appropriate.
- Significant private helpers MUST document non-obvious preconditions, results and side effects.
- Help MUST identify pipeline binding, supported hosts and external dependencies where they affect usage.
- Commands modifying state MUST document mutation, preview, confirmation and repetition behavior.
- Comments MUST explain intent and constraints rather than paraphrase every statement.
- Examples of commands MUST match actual parameter names, accepted values and supported versions.
- Command documentation MUST identify whether an example only previews, builds, installs, signs or publishes.
- Public command and script inventories MUST be updated according to the selected architecture when responsibilities change.
- Documentation MUST NOT claim execution, verification, installation or publishing without corresponding evidence.

### Test Design

- New or changed logic MUST have verification appropriate to its contracts.
- Pester MUST be used when it is the established test framework; an alternative MUST have an established project reason.
- Tests MUST separate deterministic unit behavior from integration with operating systems, external tools and installed products.
- Tests MUST cover relevant success, invalid input, failure propagation and boundary conditions.
- Public result contracts MUST be checked for object shape and accidental success-stream pollution.
- Pipeline functions MUST account for empty, singleton and multiple-input behavior.
- Mutation tests MUST cover intended changes and preserved unrelated state.
- Commands supporting WhatIf MUST have tests proving that preview prevents actual mutation.
- Path-sensitive tests MUST cover literal metacharacters, paths containing spaces, invalid containment and applicable link scenarios.
- Native-command tests MUST account for success codes, failure codes and relevant argument edge cases.
- Dual-host claims MUST have host-specific verification covering the supported runtime and module combinations.
- Tests MUST use isolated fixtures, temporary directories and test credentials where needed.
- Tests MUST NOT mutate real packaging directories, certificates, installations or user files without a separately authorized integration scenario.
- Mocks MUST NOT be presented as proof of real executable, certificate, filesystem or service integration.
- Parallel tests MUST isolate shared state.
- Test cleanup MUST run after failure and MUST follow owned-resource boundaries.
- PSScriptAnalyzer MUST be used when configured; rule suppressions MUST be narrow and justified.
- The applicable workflow MUST govern when tests, analyzers, builds and external operations are executed.
- Unexecuted tests MUST NOT be reported as passed.

## Stability and Maintenance

- Established public names, parameter sets, object properties, exit codes and supported hosts MUST be preserved unless an authorized breaking change requires otherwise.
- New functionality MUST extend existing cohesive commands rather than introduce redundant wrappers or modules.
- Refactoring MUST NOT change side effects, ordering or output enumeration unintentionally.
- Fixes MUST retain the original failure context and applicable safety checks.
- Deprecated features MUST have explicit migration instructions when consumer contracts require them.
- Generated, signed and third-party files MUST NOT be edited solely to satisfy stylistic preferences.
- Dependency updates MUST account for affected host, module and tool contracts.
- Verification status MUST distinguish static inspection from executed tests, builds and integration results.

## Procedures

### Create a Script

Prerequisite: operation responsibility, supported hosts, input and output contracts, target architecture and implementation authorization are defined.

1. Examine existing commands and reusable functions.
2. Select the smallest appropriate script structure according to [File Organization][file-organization].
3. Define prerequisites, parameters and result contracts.
4. Implement operations according to applicable language, error and state-change requirements.
5. Prepare documentation and necessary verification resources.
6. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: an independent script with explicit inputs, outputs, execution requirements and side effects.

### Create a Module

Prerequisite: a justified reusable command contract, supported environments and implementation authorization are defined.

1. Identify public and private responsibilities.
2. Select the module and manifest structure required by the native module contract.
3. Define public commands, explicit exports and dependencies.
4. Implement scoped behavior according to [Modules and Dependencies][modules-and-dependencies].
5. Document usage and prepare consumer and compatibility tests.
6. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: a reusable module with deliberate exports, controlled initialization and documented compatibility.

### Create a State-Changing Command

Prerequisite: the target, authorized mutation, failure behavior and supported environment are defined.

1. Establish target identity, validation and privilege requirements.
2. Define input parameters and the mutation contract.
3. Implement applicable preview, confirmation and recovery behavior according to [State Changes][state-changes].
4. Implement filesystem and external-process safeguards where applicable.
5. Prepare verification of preview, success, failure and repetition.
6. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: a command whose external effects and failure boundaries are explicit and verifiable.

### Modify Automation

Prerequisite: the existing command contract, required change and implementation authorization are defined.

1. Identify affected consumers, scripts, modules and supported hosts.
2. Determine which existing contracts and side effects must remain unchanged.
3. Apply the smallest cohesive modification.
4. Update affected help, configuration and verification resources.
5. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: an updated operation preserving unaffected contracts and reporting actual verification status.

## Validation Criteria

| Criterion                       | Condition                                                                                                    |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Principles                      | Applicable requirements in [Principles][principles] are satisfied.                                           |
| Compatibility                   | Applicable requirements in [Compatibility][compatibility] are satisfied.                                     |
| File Organization               | Applicable requirements in [File Organization][file-organization] are satisfied.                             |
| Formatting and Naming           | Applicable requirements in [Formatting and Naming][formatting-and-naming] are satisfied.                     |
| Execution and Scope             | Applicable requirements in [Execution and Scope][execution-and-scope] are satisfied.                         |
| Parameters and Binding          | Applicable requirements in [Parameters and Binding][parameters-and-binding] are satisfied.                   |
| Functions and Object Pipeline   | Applicable requirements in [Functions and Object Pipeline][functions-and-object-pipeline] are satisfied.     |
| Data and Types                  | Applicable requirements in [Data and Types][data-and-types] are satisfied.                                   |
| Modules and Dependencies        | Applicable requirements in [Modules and Dependencies][modules-and-dependencies] are satisfied.               |
| Errors and Diagnostics          | Applicable requirements in [Errors and Diagnostics][errors-and-diagnostics] are satisfied.                   |
| Native Commands                 | Applicable requirements in [Native Commands][native-commands] are satisfied.                                 |
| Filesystem and Paths            | Applicable requirements in [Filesystem and Paths][filesystem-and-paths] are satisfied.                       |
| State Changes                   | Applicable requirements in [State Changes][state-changes] are satisfied.                                     |
| Asynchronous Operations         | Applicable requirements in [Asynchronous Operations][asynchronous-operations] are satisfied.                 |
| Remoting and Network Operations | Applicable requirements in [Remoting and Network Operations][remoting-and-network-operations] are satisfied. |
| Security and Privileges         | Applicable requirements in [Security and Privileges][security-and-privileges] are satisfied.                 |
| Build and Delivery Integration  | Applicable requirements in [Build and Delivery Integration][build-and-delivery-integration] are satisfied.   |
| Documentation and Testing       | Applicable requirements in [Documentation and Testing][documentation-and-testing] are satisfied.             |
| Stability and Maintenance       | Applicable requirements in [Stability and Maintenance][stability-and-maintenance] are satisfied.             |

- An unsatisfied applicable mandatory requirement MUST be recorded as a validation error.
- Verification MUST remain within the authorized execution scope.
- Static review, successful syntax analysis and executed behavioral tests MUST NOT be represented as interchangeable evidence.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[file-organization]: #file-organization
[file-header]: #file-header
[semantic-sections]: #semantic-sections
[formatting-and-naming]: #formatting-and-naming
[spacious-powershell]: #spacious-powershell
[strings-and-expressions]: #strings-and-expressions
[execution-and-scope]: #execution-and-scope
[parameters-and-binding]: #parameters-and-binding
[parameter-contracts]: #parameter-contracts
[parameter-sets]: #parameter-sets
[splatting]: #splatting
[functions-and-object-pipeline]: #functions-and-object-pipeline
[function-design]: #function-design
[pipeline-processing]: #pipeline-processing
[data-and-types]: #data-and-types
[objects-and-collections]: #objects-and-collections
[classes-and-enumerations]: #classes-and-enumerations
[serialization-and-configuration]: #serialization-and-configuration
[modules-and-dependencies]: #modules-and-dependencies
[errors-and-diagnostics]: #errors-and-diagnostics
[error-handling]: #error-handling
[output-streams]: #output-streams
[native-commands]: #native-commands
[filesystem-and-paths]: #filesystem-and-paths
[path-handling]: #path-handling
[file-io-and-cleanup]: #file-io-and-cleanup
[durable-updates]: #durable-updates
[state-changes]: #state-changes
[asynchronous-operations]: #asynchronous-operations
[remoting-and-network-operations]: #remoting-and-network-operations
[security-and-privileges]: #security-and-privileges
[build-and-delivery-integration]: #build-and-delivery-integration
[documentation-and-testing]: #documentation-and-testing
[help-and-documentation]: #help-and-documentation
[test-design]: #test-design
[stability-and-maintenance]: #stability-and-maintenance
[procedures]: #procedures
[create-a-script]: #create-a-script
[create-a-module]: #create-a-module
[create-a-state-changing-command]: #create-a-state-changing-command
[modify-automation]: #modify-automation
[validation-criteria]: #validation-criteria
[templates-function-tmp-ps1]: ./templates/function.tmp.ps1
[templates-manifest-tmp-psd1]: ./templates/manifest.tmp.psd1
[templates-module-tmp-psm1]: ./templates/module.tmp.psm1
[templates-script-tmp-ps1]: ./templates/script.tmp.ps1
[templates-test-tmp-ps1]: ./templates/test.tmp.ps1
[examples-dispatcher-exm-ps1]: ./examples/dispatcher.exm.ps1
[examples-encoding-exm-ps1]: ./examples/encoding.exm.ps1
[examples-job-exm-ps1]: ./examples/job.exm.ps1
[examples-json-read-exm-ps1]: ./examples/json-read.exm.ps1
[examples-launcher-exm-bat]: ./examples/launcher.exm.bat
[examples-manifest-exm-psd1]: ./examples/manifest.exm.psd1
[examples-module-exm-psm1]: ./examples/module.exm.psm1
[examples-native-exm-ps1]: ./examples/native.exm.ps1
[examples-parameters-exm-ps1]: ./examples/parameters.exm.ps1
[examples-pipeline-exm-ps1]: ./examples/pipeline.exm.ps1
[examples-preference-test-exm-ps1]: ./examples/preference-test.exm.ps1
[examples-resource-exm-ps1]: ./examples/resource.exm.ps1
[examples-should-process-exm-ps1]: ./examples/should-process.exm.ps1
[examples-splatting-exm-ps1]: ./examples/splatting.exm.ps1
[powershell-reference]: https://learn.microsoft.com/en-us/powershell/
[requires-reference]: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_requires
[encoding-reference]: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_character_encoding
[parsing-reference]: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_parsing
[preferences-reference]: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_preference_variables
[functions-reference]: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_advanced
[shouldprocess-reference]: https://learn.microsoft.com/en-us/powershell/scripting/learn/deep-dives/everything-about-shouldprocess
[errors-reference]: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_try_catch_finally
[modules-reference]: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_modules
[remoting-reference]: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_remote
[analyzer-reference]: https://learn.microsoft.com/en-us/powershell/utility-modules/psscriptanalyzer/overview
[pester-reference]: https://pester.dev/docs/quick-start
