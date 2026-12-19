---
version: "1.0.0"
language: en
---

# Object-Oriented Programming

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [Object-Oriented Programming Applicability][object-oriented-programming-applicability]
   - [Selection of an Entity][selection-of-an-entity]
   - [Complexity and Change][complexity-and-change]
- [Fundamental OOP Principles][fundamental-oop-principles]
   - [Encapsulation][encapsulation]
   - [Abstraction][abstraction]
   - [Inheritance][inheritance]
   - [Polymorphism][polymorphism]
- [SOLID Principles][solid-principles]
   - [Single Responsibility][single-responsibility]
   - [Open and Closed Design][open-and-closed-design]
   - [Liskov Substitution][liskov-substitution]
   - [Interface Segregation][interface-segregation]
   - [Dependency Inversion][dependency-inversion]
- [Additional Design Principles][additional-design-principles]
   - [KISS and YAGNI][kiss-and-yagni]
   - [DRY and Single Source of Truth][dry-and-single-source-of-truth]
   - [Cohesion and Coupling][cohesion-and-coupling]
   - [Law of Demeter][law-of-demeter]
   - [Design by Contract][design-by-contract]
- [Object and Class Categories][object-and-class-categories]
- [Class Organization][class-organization]
- [Encapsulation and State][encapsulation-and-state]
   - [Visibility and Access][visibility-and-access]
   - [State Ownership][state-ownership]
   - [Invariants][invariants]
   - [State Transitions][state-transitions]
   - [Mutability and Exposure][mutability-and-exposure]
- [Identity and Value Semantics][identity-and-value-semantics]
   - [Entity Identity][entity-identity]
   - [Value Objects][value-objects]
   - [Equality, Copying and Sharing][equality-copying-and-sharing]
- [Initialization and Lifecycle][initialization-and-lifecycle]
   - [Construction][construction]
   - [Factories and Alternative Construction][factories-and-alternative-construction]
   - [Use and Shutdown][use-and-shutdown]
- [Methods and Properties][methods-and-properties]
   - [Operation Contracts][operation-contracts]
   - [Queries and Commands][queries-and-commands]
   - [Properties and Accessors][properties-and-accessors]
   - [Fluent and Asynchronous Interfaces][fluent-and-asynchronous-interfaces]
- [Interfaces and Abstractions][interfaces-and-abstractions]
   - [Interface Design][interface-design]
   - [Abstraction Boundaries][abstraction-boundaries]
- [Object Relationships][object-relationships]
- [Inheritance and Polymorphism][inheritance-and-polymorphism]
   - [Choosing Inheritance][choosing-inheritance]
   - [Behavioral Substitution][behavioral-substitution]
   - [Overriding and Dispatch][overriding-and-dispatch]
   - [Extensibility][extensibility]
- [Composition and Delegation][composition-and-delegation]
- [Dependencies and Dependency Injection][dependencies-and-dependency-injection]
   - [Dependency Contracts][dependency-contracts]
   - [Dependency Injection][dependency-injection]
   - [Object Assembly][object-assembly]
- [Design Patterns][design-patterns]
   - [Pattern Selection][pattern-selection]
   - [Creational Patterns][creational-patterns]
      - [Factory Method][factory-method]
      - [Abstract Factory][abstract-factory]
      - [Builder][builder]
      - [Prototype][prototype]
      - [Singleton][singleton]
   - [Structural Patterns][structural-patterns]
      - [Adapter][adapter]
      - [Bridge][bridge]
      - [Composite][composite]
      - [Decorator][decorator]
      - [Facade][facade]
      - [Flyweight][flyweight]
      - [Proxy][proxy]
   - [Behavioral Patterns][behavioral-patterns]
      - [Chain of Responsibility][chain-of-responsibility]
      - [Command][command]
      - [Interpreter][interpreter]
      - [Iterator][iterator]
      - [Mediator][mediator]
      - [Memento][memento]
      - [Observer][observer]
      - [State][state]
      - [Strategy][strategy]
      - [Template Method][template-method]
      - [Visitor][visitor]
- [Anti-Patterns][anti-patterns]
- [Ownership and Resource Management][ownership-and-resource-management]
   - [Ownership Contracts][ownership-contracts]
   - [Acquisition and Release][acquisition-and-release]
   - [References and Retention][references-and-retention]
- [Error Handling][error-handling]
   - [Error Contracts][error-contracts]
   - [Failure Guarantees][failure-guarantees]
   - [Handling and Recovery][handling-and-recovery]
- [Concurrency and Asynchrony][concurrency-and-asynchrony]
   - [Concurrent Access][concurrent-access]
   - [Asynchronous Behavior][asynchronous-behavior]
   - [Events and Coordination][events-and-coordination]
- [Serialization][serialization]
- [Security][security]
- [Performance][performance]
- [Documentation][documentation]
- [Testing][testing]
   - [Behavior Verification][behavior-verification]
   - [Contract and Collaboration Tests][contract-and-collaboration-tests]
   - [Isolation and Lifecycle][isolation-and-lifecycle]
- [Implementation Stability][implementation-stability]
- [Procedures][procedures]
   - [Select an Implementation Entity][select-an-implementation-entity]
   - [Design an Object][design-an-object]
   - [Select a Pattern][select-a-pattern]
   - [Extend a Contract][extend-a-contract]
   - [Refactor an Object Design][refactor-an-object-design]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                        | Definition                                                                                              |
| --------------------------- | ------------------------------------------------------------------------------------------------------- |
| Object-Oriented Programming | A programming approach organizing behavior and state through objects and their interactions.            |
| Object                      | A program entity with behavior and, where required, identity and state.                                 |
| Class                       | A definition of object behavior, state and construction in an object model supporting classes.          |
| Contract                    | The documented or otherwise established obligations and guarantees of an entity.                        |
| Public Interface            | The supported operations and data made available to consumers.                                          |
| Encapsulation               | Control of access to an entity's state and implementation through its established boundaries.           |
| Abstraction                 | Representation of relevant capabilities without exposing unnecessary implementation decisions.          |
| Inheritance                 | A mechanism deriving behavior or structure from a base entity.                                          |
| Subtype                     | A type that satisfies the behavioral contract required of its supertype.                                |
| Polymorphism                | Selection or use of compatible behavior through a common contract.                                      |
| Composition                 | Construction of behavior through cooperating parts.                                                     |
| Aggregation                 | A whole-part relationship in which a part can have an independent lifetime.                             |
| Association                 | A relationship between independently identifiable objects.                                              |
| Delegation                  | Transfer of a defined operation to a cooperating entity.                                                |
| Dependency                  | A capability or entity required for another entity to fulfill its responsibility.                       |
| Dependency Injection        | Provision of a dependency by an external owner rather than its implicit acquisition by a consumer.      |
| Identity                    | The property distinguishing a particular conceptual entity from other entities.                         |
| Value Semantics             | Behavior defined by the represented value rather than a particular object identity.                     |
| Invariant                   | A condition preserved by an entity throughout its externally valid states.                              |
| Precondition                | A condition that an operation requires before execution.                                                |
| Postcondition               | A condition guaranteed after an operation completes according to its contract.                          |
| Ownership                   | Responsibility for an entity's state, resources and their applicable lifetime management.               |
| Borrowing                   | Access to an entity without assuming its ownership obligations.                                         |
| Lifecycle                   | The creation, use, state transitions and termination of an entity.                                      |
| Cohesion                    | The degree to which responsibilities within an entity serve a common purpose.                           |
| Coupling                    | The degree to which an entity depends on the decisions or behavior of another entity.                   |
| Design Pattern              | A reusable design approach addressing a recurring problem in a particular context.                      |
| Anti-Pattern                | A recurring design choice whose consequences undermine its intended purpose.                            |
| Design by Contract          | Design expressed through explicit operation obligations and guarantees.                                 |
| State Transition            | A change from one valid state to another according to an established contract.                          |
| Observable Behavior         | Behavior visible to consumers through the supported interface and external effects.                     |
| Composition Root            | The responsible boundary where dependent objects are assembled for use.                                 |
| Idempotency                 | The property that repetition under equivalent conditions preserves the intended effect of an operation. |

## Principles

| Principle                   | Requirement                                                                                                 |
| --------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Applicability               | Object-oriented design MUST be used only where it serves a meaningful responsibility.                       |
| Correctness                 | Objects MUST satisfy established contracts and preserve valid state.                                        |
| Encapsulation               | Access MUST be limited according to [Encapsulation and State][encapsulation-and-state].                     |
| Abstraction                 | Interfaces MUST express relevant capabilities instead of unnecessary representation details.                |
| Behavioral Substitutability | Subtypes MUST preserve the usable guarantees of their supertype.                                            |
| Explicit Ownership          | State, dependencies and managed resources MUST have defined owners.                                         |
| Single Responsibility       | Each entity MUST have one cohesive responsibility.                                                          |
| High Cohesion               | Behavior and data belonging to the same responsibility MUST remain meaningfully organized.                  |
| Low Coupling                | Dependencies MUST be limited to capabilities actually required.                                             |
| Composition First           | Composition MUST take precedence over inheritance used solely for code reuse.                               |
| Single Source of Truth      | Each authoritative state and rule MUST have one responsible owner.                                          |
| KISS                        | A simpler correct design MUST take precedence over unnecessary abstractions.                                |
| DRY                         | Repeated knowledge and authoritative rules MUST have a shared source when they represent the same contract. |
| YAGNI                       | Unrequested future mechanisms MUST NOT be introduced without an established requirement.                    |
| Native First                | The applicable language and platform mechanisms MUST take precedence over unnecessary imitations.           |
| Predictability              | State changes, failures and lifecycle behavior MUST be explicit.                                            |
| Stability                   | Changes MUST preserve established unaffected consumer contracts.                                            |
| Testability                 | Meaningful behavior MUST be verifiable without unnecessary external effects.                                |

## Compatibility

- This standard MUST govern object-oriented design independently of programming language, runtime, application framework and product architecture.
- The requirements MUST also apply to object-like entities implemented without class syntax when their actual responsibilities correspond to the regulated design.
- The applicable language specification, platform contract and official language conventions MUST take precedence over incompatible generic implementation assumptions.
- Language standards MUST govern concrete syntax, naming, formatting, native types, resource primitives and supported object mechanisms.
- Architecture standards MUST govern project structure, layer placement, application composition and deployment responsibilities.
- Cross-cutting standards MUST govern their respective security, documentation, testing and other established requirements.
- This standard MUST NOT require uniform source files, class syntax, access modifiers, inheritance mechanisms, interface syntax, memory models or garbage collection across languages.
- It MUST NOT impose a particular product architecture, framework, dependency-injection container, persistence strategy or package layout.
- Existing object contracts MUST NOT be rewritten to imitate another programming language.
- Where a requirement cannot be realized through one language mechanism, its intent MUST be preserved through a supported equivalent when applicable.
- Conceptual roles and patterns MUST NOT be treated as mandatory runtime types or architecture layers.
- Applicable mandatory requirements MUST be evaluated based on actual responsibility rather than the presence of a class keyword.
- Conflicts affecting correctness or established requirements MUST be identified and resolved through the project workflow rather than silently ignored.

| Reference                                               | Responsibility                                                       |
| ------------------------------------------------------- | -------------------------------------------------------------------- |
| [A Behavioral Notion of Subtyping][subtyping-reference] | Behavioral compatibility of types.                                   |
| [Design Patterns][patterns-reference]                   | Foundational catalog of recurring object-oriented design approaches. |

## Resources

| Resource | File                                                                    |
| -------- | ----------------------------------------------------------------------- |
| Template | [design-decision.tmp.md][templates-design-decision-tmp-md]              |
| Template | [object-contract.tmp.md][templates-object-contract-tmp-md]              |
| Example  | [dependencies.exm.md][examples-dependencies-exm-md]                     |
| Example  | [entity-selection.exm.md][examples-entity-selection-exm-md]             |
| Example  | [lifecycle.exm.md][examples-lifecycle-exm-md]                           |
| Example  | [ownership.exm.md][examples-ownership-exm-md]                           |
| Example  | [pattern-selection.exm.md][examples-pattern-selection-exm-md]           |
| Example  | [refactoring.exm.md][examples-refactoring-exm-md]                       |
| Example  | [state-contract.exm.md][examples-state-contract-exm-md]                 |
| Example  | [substitution.exm.md][examples-substitution-exm-md]                     |

- Language-neutral examples describe design decisions, contracts and trade-offs.
- Each example MUST be adapted to the applicable language standard, supported environment and actual project constraints.
- Templates MUST be used only when an independently maintained design description is justified.
- A template MUST NOT require duplicating information already maintained by a corresponding project system or source contract.
- Illustrative names, relationships and values MUST be replaced by actual project entities when used in implementation.
- No resource constitutes authorization to execute tests, builds, migration, installation or deployment.

## Object-Oriented Programming Applicability

### Selection of an Entity

| Entity              | Appropriate Responsibility                                                                      |
| ------------------- | ----------------------------------------------------------------------------------------------- |
| Function            | Cohesive operation requiring no independent object identity or persistent state.                |
| Module              | Related functions, types, configuration or behavior sharing a responsibility.                   |
| Record or Structure | A cohesive representation of data whose invariants can be preserved by its applicable contract. |
| Value Object        | A domain value requiring meaningful validation, equality or operations.                         |
| Stateful Object     | Behavior associated with independent state, identity or a lifecycle.                            |
| Polymorphic Object  | A concrete realization of a substitutable behavior contract.                                    |
| Resource Owner      | An entity coordinating acquisition, use and release of resources.                               |

- A design MUST select the simplest entity satisfying its actual behavior, identity, state and ownership requirements.
- A class MUST have a positive reason to exist, such as independent state, domain behavior, meaningful construction, object lifecycle or polymorphic use.
- Functions or modules MUST take precedence when object identity and class-specific mechanisms provide no benefit.
- Data structures MUST NOT acquire artificial behavior solely to be classified as objects.
- Pure functions MUST remain pure when external state is unnecessary.
- A single object MUST NOT be split into multiple collaborators without a meaningful responsibility, lifecycle or dependency distinction.
- An object MUST NOT be introduced solely to wrap a single native function with an equivalent interface.
- A class MUST NOT be introduced solely to group static members when a native module or namespace already serves that purpose.
- A stateful entity MUST NOT be reduced to scattered global variables and functions if doing so obscures its owner or invariants.
- A language's support for classes MUST NOT be treated as an obligation to use them throughout the project.
- Functional, procedural and object-oriented approaches MUST coexist when appropriate.

### Complexity and Change

- Design complexity MUST correspond to established functional, reliability, compatibility or extensibility requirements.
- The smallest correct direct implementation MUST take precedence over speculative patterns.
- A new abstraction MUST identify the concrete problem it solves.
- A potential future implementation MUST NOT justify an interface or class hierarchy by itself.
- External contracts or already established variability MUST be considered even when only one implementation currently exists.
- Refactoring MUST target an identified problem rather than pursue abstract structural symmetry.
- Repeated design problems MUST be distinguished from superficial resemblance between unrelated entities.
- An entity MUST NOT change its design paradigm merely to match an unrelated portion of the codebase.
- A design decision affecting public compatibility, security, lifecycle or architecture MUST remain verifiable.

## Fundamental OOP Principles

### Encapsulation

- An entity MUST control access to state whose integrity it is responsible for preserving.
- Consumers MUST interact through the supported contract rather than depend on incidental storage or implementation details.
- Internal mechanisms MUST have the minimum exposure required by actual consumers.
- Encapsulation MUST be evaluated by the resulting boundary, not by whether every field uses a language-specific private modifier.
- A simple record with deliberately public data MUST NOT acquire redundant wrappers solely to imitate encapsulation.
- An entity with invariants MUST NOT expose unrestricted mutation of data required to preserve those invariants.
- Object boundaries MUST NOT be treated as security isolation against code with access to the same runtime.

### Abstraction

- An abstraction MUST represent a coherent capability understood by its consumers.
- A consumer MUST NOT need implementation-specific knowledge to satisfy a valid abstract contract.
- The public contract MUST expose legitimate behavior, relevant constraints and failure semantics.
- Abstraction MUST NOT conceal important cost, lifetime, asynchronous or side-effect requirements.
- An abstraction MUST NOT duplicate an existing suitable native or project contract without an established need.
- Technical representation changes MUST remain localized when the abstract contract is unchanged.

### Inheritance

- Inheritance MUST represent a meaningful specialization or an established implementation extension contract.
- A derived substitutable entity MUST preserve the supported behavioral guarantees of its base contract.
- Implementation inheritance MUST NOT be selected merely to access reusable private logic.
- Actual inherited state, initialization and lifetime requirements MUST be considered.
- [Inheritance and Polymorphism][inheritance-and-polymorphism] defines detailed requirements.

### Polymorphism

- Alternative implementations MUST satisfy the behavior their consumers rely on.
- Consumers MUST select capabilities through a supported abstraction or common operation where variation is required.
- Polymorphism MUST NOT be introduced for behavior with no meaningful variation or contract reuse.
- The mechanism MUST follow the applicable language's supported static, dynamic or structural behavior model.
- [Inheritance and Polymorphism][inheritance-and-polymorphism] defines substitutability and dispatch requirements.

## SOLID Principles

### Single Responsibility

- An entity MUST have a cohesive purpose and a coherent reason for change.
- Responsibility MUST be evaluated by domain behavior, independent change boundaries and ownership rather than method count.
- An entity MUST NOT combine unrelated business rules, presentation, external data access and resource management merely for convenience.
- A coordinating entity MUST remain responsible for coordination rather than accumulate every operation it invokes.
- Related operations enforcing the same invariant MUST remain together when separation would disperse ownership.
- Separation MUST NOT create multiple entities that cannot be understood or used independently without a genuine contract.
- A responsibility change MUST identify affected consumers and authoritative state.

### Open and Closed Design

- A supported and recurring point of variation MUST have an extension mechanism appropriate to its contract.
- Existing consumers MUST remain unaffected by an unrelated extension unless an authorized contract change is required.
- New variation MUST NOT require unnecessary modification of stable unrelated logic.
- An extension mechanism MUST NOT be created solely to avoid any possible future change to a source file.
- A finite, stable set of alternatives MUST NOT be transformed into a polymorphic hierarchy when a direct representation is simpler.
- Existing code MUST remain open to legitimate correction, simplification and requirement changes.
- Extension interfaces MUST specify the behavior and constraints that extensions must preserve.

### Liskov Substitution

- A subtype MUST remain valid in contexts that accept the supertype under its documented contract.
- A subtype MUST NOT require stronger preconditions than the supertype when called through that contract.
- A subtype MUST NOT weaken the guaranteed postconditions of the supertype.
- A subtype MUST preserve applicable base invariants and state-history guarantees.
- A subtype MUST NOT introduce failures or side effects contrary to the supertype's supported behavior.
- A subtype MUST preserve relevant mutability, ownership, cancellation and result guarantees when they are part of the shared contract.
- A derived operation MUST NOT be implemented as unsupported merely because the base abstraction was too broad.
- A consumer MUST NOT need to identify a specific subtype to recover behavior promised by the base contract.
- Contract tests MUST verify supported interchangeable implementations where substitutability is material.

### Interface Segregation

- A consumer MUST depend only on capabilities required for its responsibility.
- Interfaces MUST remain cohesive around a real consumer or behavioral concern.
- Implementations MUST NOT be forced to expose unrelated methods or meaningless default operations.
- A broad interface MUST be separated when distinct consumers require independently usable subsets.
- Tiny interfaces MUST NOT be introduced for every individual method when a cohesive contract is simpler.
- Shared types MUST NOT be duplicated solely to manufacture smaller names.
- Segregation MUST preserve a meaningful and understandable public interface.

### Dependency Inversion

- High-level behavior MUST NOT be unnecessarily coupled to volatile implementation details.
- Abstractions for meaningful external or substitutable capabilities MUST express the consumer's actual requirements.
- A concrete dependency MUST remain acceptable when it is stable, suitable and does not obstruct established requirements.
- A separate interface MUST NOT be created for every class solely to achieve formal dependency inversion.
- Dependency direction MUST preserve the selected architecture and responsibility boundaries.
- Concrete object assembly MUST occur at the responsible composition boundary when separate assembly is necessary.
- [Dependencies and Dependency Injection][dependencies-and-dependency-injection] defines detailed dependency requirements.

## Additional Design Principles

### KISS and YAGNI

- An object design MUST use the smallest coherent number of entities, contracts and relationships satisfying the requirements.
- Planned extension points MUST correspond to an established need.
- Unused base classes, factories, handlers, wrappers and lifecycle mechanisms MUST NOT be created in anticipation of hypothetical features.
- Existing native objects and operations MUST be reused when their supported contracts fit.
- Pattern terminology MUST NOT serve as justification for adopting a pattern.
- Simplicity MUST NOT remove necessary safety, validation, ownership or compatibility guarantees.
- A direct design MUST remain acceptable even when a more elaborate pattern could represent the same behavior.

### DRY and Single Source of Truth

- An authoritative domain rule MUST have one responsible definition.
- Related representations MUST derive from or remain synchronized through an explicit authoritative contract.
- Duplicated state MUST have a reason, such as a view, snapshot, cache or protocol boundary.
- A cached or projected value MUST NOT become an independent conflicting authority.
- Identical code expressing different business concepts MUST NOT be merged solely because its current text matches.
- Common logic MUST be extracted when it represents a shared concept with a coherent contract.
- Abstraction MUST NOT increase coupling merely to remove minor textual repetition.

### Cohesion and Coupling

- Behavior sharing state and invariants MUST remain within a coherent responsibility boundary.
- Dependencies MUST expose only the capabilities consumers need.
- A change to an internal detail MUST NOT unnecessarily propagate across unrelated entities.
- Interdependent entities MUST NOT assume undocumented initialization, invocation or disposal order.
- Cyclic dependencies MUST be avoided when they obscure ownership, initialization or independent verification.
- A genuine bidirectional relationship MUST define ownership, synchronization and termination behavior.
- Splitting an entity MUST improve cohesion or dependency boundaries rather than distribute the same responsibility across arbitrary files.
- Metrics such as method counts, dependency counts or inheritance depth MUST be used as diagnostic signals rather than universal design limits.

### Law of Demeter

- An object MUST interact with collaborators and their supported contracts rather than navigate unrelated internal object graphs.
- A consumer MUST NOT depend on incidental nesting of fields or implementation objects.
- Multi-step traversal MUST remain acceptable when the traversed structure is itself the intended public data model.
- Fluent operations MUST NOT be prohibited solely because their syntax chains calls.
- A forwarding method MUST NOT be created if it merely relocates an unnecessary dependency chain without improving the contract.
- A collaborator MUST expose behavior at the appropriate semantic level rather than require consumers to reconstruct domain operations manually.

### Design by Contract

- A public operation MUST define required inputs, applicable preconditions, results and failure behavior.
- Establishment and preservation of invariants MUST have an identifiable owner.
- Postconditions MUST describe externally meaningful guarantees rather than internal implementation steps.
- Preconditions MUST distinguish caller obligations from untrusted input requiring validation.
- Preconditions that depend on mutable state MUST be checked at the point where they matter.
- A design MUST define the expected state after a failed operation when partial effects are possible.
- A contract MUST identify relevant timing, cancellation, ownership and thread-safety obligations.
- Internal assertions MUST NOT replace mandatory validation or enforceable security controls.
- Contracts MUST be verifiable through appropriate observation and tests.

## Object and Class Categories

The following roles describe common responsibilities. They do not define architecture layers or a mandatory class taxonomy.

| Role                 | Responsibility                                                                  |
| -------------------- | ------------------------------------------------------------------------------- |
| Entity               | Maintains a conceptual identity and associated domain behavior or state.        |
| Value Object         | Represents a domain value with value-based semantics.                           |
| Data Transfer Object | Carries structured information across a boundary.                               |
| Model                | Represents a defined data, state or domain model.                               |
| ViewModel            | Adapts presentation-relevant state and interactions to a view contract.         |
| Service              | Performs a cohesive operation that does not naturally belong to another object. |
| Controller           | Coordinates inputs and actions within a defined interaction boundary.           |
| Repository           | Provides access to a defined collection or persistence abstraction.             |
| Factory              | Creates objects under an explicit construction contract.                        |
| Adapter              | Translates an existing interface to an expected capability.                     |
| Provider             | Supplies a defined capability, resource or data source.                         |
| Manager              | Owns a cohesive lifecycle, coordination or group-management responsibility.     |

- Roles MUST correspond to actual behavior rather than naming fashion.
- A role MUST NOT compel creation of a class where a function, module or value suffices.
- A project MUST NOT implement every listed role merely to resemble an architecture.
- An entity MUST NOT have competing reasons for change concealed by a generic suffix.
- Related roles MUST remain combined when separation provides no genuine responsibility boundary.
- Entity identity MUST be stable according to its contract.
- A Value Object MUST use value-based semantics; incidental reference identity MUST NOT determine its domain equality.
- A DTO MUST NOT silently become the owner of unrelated business state or external resources.
- A DTO MUST NOT be represented as a validated domain entity solely because it contains similarly named fields.
- A Service MUST have a concrete cohesive operation or capability.
- A Controller MUST delegate behavior to the entity owning that responsibility when separation is established.
- A Repository MUST express the consumer's actual access contract rather than mechanically expose all storage operations.
- A Factory MUST be justified by construction needs described in [Initialization and Lifecycle][initialization-and-lifecycle].
- An Adapter MUST make relevant differences between source and target contracts explicit.
- A Provider MUST document ownership, availability and lifetime of supplied resources.
- A Manager MUST identify exactly what it owns or coordinates.
- A Model MUST have a defined represented concept rather than act as a generic miscellaneous data bucket.
- A ViewModel MUST NOT become an independent authoritative copy of domain state without a synchronization contract.

## Class Organization

- A class MUST represent a meaningful responsibility, regardless of the native object model used.
- Object declarations and implementation MUST remain organized according to their language and project standards.
- Related state and operations MUST be discoverable together.
- The supported public interface MUST be distinguishable from internal implementation.
- Initialization, state management, independent capabilities and resource release MUST have identifiable boundaries.
- Visibility MUST correspond to actual consumer and extension requirements.
- Internal helpers MUST remain within their responsible entity when not independently reusable.
- A helper MUST NOT become a public method merely to make internal access convenient for another entity.
- Static or class-level state MUST be distinguished from instance state where those concepts apply.
- Shared member state MUST have a defined owner and intended lifetime.
- Member declaration order MUST preserve the concrete language's semantic requirements.
- No universal syntactic declaration ordering, header format or file split MUST be imposed by this standard.

| Logical Area         | Responsibility                                                      |
| -------------------- | ------------------------------------------------------------------- |
| Contract             | Describes the responsibility, supported operations and constraints. |
| Local Definitions    | Types and fixed values belonging to the entity.                     |
| State                | Information required to preserve identity, behavior and invariants. |
| Construction         | Establishes an initially valid entity.                              |
| Public Behavior      | Implements the supported interface.                                 |
| Internal Behavior    | Supports the entity's implementation.                               |
| Lifecycle Completion | Releases acquired resources and completes the ownership contract.   |

Non-applicable areas MUST be omitted. This table describes logical responsibilities rather than mandatory source sections.

## Encapsulation and State

### Visibility and Access

- Members MUST have the minimum exposure required by their actual contract.
- Public access MUST be intentional rather than a consequence of convenience or default inheritance.
- Protected or extension-only access MUST be justified by a supported subclass or extension contract.
- Internal implementation details MUST NOT become dependencies of unrelated entities.
- Encapsulation MUST NOT be bypassed through reflection, private-member manipulation or implementation-specific tricks during normal operation.
- Diagnostic and test access to internals MUST have an established reason when public observation cannot verify an internal contract.
- A private or hidden field MUST NOT be represented as a security boundary by itself.
- Public data with no invariant protection requirement MUST NOT be wrapped in redundant accessors merely to imitate a class convention.

### State Ownership

- An entity MUST own or explicitly borrow the state required by its behavior.
- Shared mutable state MUST have a defined authority and mutation contract.
- Data passed to an entity MUST NOT be silently retained as mutable shared state when callers expect independence.
- Returning a reference, view or collection MUST NOT expose mutation of protected invariants without a deliberate contract.
- Mutation outside the state owner MUST occur only through a supported mechanism.
- An entity MUST NOT maintain unnecessary copies of authoritative state.
- Derived values MUST be recomputed or consistently invalidated when their inputs change.
- State used only during one operation MUST remain local unless retention is required.
- Shared global or class-level mutable state MUST NOT substitute for an established object owner.
- State visibility to observers MUST correspond to its committed or explicitly intermediate status.

### Invariants

- An entity MUST define the conditions distinguishing valid and invalid state when its behavior depends on them.
- Initialization MUST establish those conditions before the entity becomes available for normal use.
- Every supported mutation MUST preserve or restore invariants before exposing its completed state.
- A failed mutation MUST preserve the documented error-state guarantee.
- Internal temporary inconsistency MUST remain inaccessible to ordinary consumers unless the contract explicitly defines staged state.
- Required invariants MUST be enforced by the responsible entity rather than rely exclusively on a presentation layer.
- Validation at external boundaries MUST remain necessary even when internal objects enforce invariants.
- An object requiring coordinated fields MUST update them as one cohesive operation when separate setters can create invalid intermediate states.
- Restored or deserialized objects MUST satisfy the same applicable invariants as newly constructed objects.

### State Transitions

- Allowed transitions MUST be explicit when an entity has meaningful lifecycle states.
- Unsupported transitions MUST fail or behave exactly as documented.
- Transition preconditions MUST be verified against current state.
- State change and associated external effects MUST have a defined order.
- Concurrent or reentrant transitions MUST NOT leave conflicting or invalid state.
- Events describing a completed transition MUST NOT be emitted before the relevant commit point.
- Retry behavior MUST distinguish idempotent and non-idempotent transitions.
- Intermediate, failed, cancelled and completed states MUST remain distinguishable where they have different meaning.
- A state machine MUST be introduced only when direct state handling no longer expresses the transition contract clearly.

### Mutability and Exposure

- Mutability MUST correspond to intended behavior rather than incidental implementation convenience.
- Immutable values MUST be preferred for fixed configuration and independent value concepts when they satisfy actual requirements.
- A read-only reference, interface or property MUST NOT be represented as deep immutability without a corresponding guarantee.
- A mutable object MUST NOT expose arbitrary internal storage modification when that would invalidate its contract.
- Copying, snapshots or read-only views MUST be used according to actual isolation, lifetime and performance needs.
- Mutability restrictions MUST NOT introduce unnecessary allocations or wrappers if the contract can be preserved more simply.
- A consumer MUST know whether a returned value is independent, a live view or a borrowed reference when the distinction affects correctness.

## Identity and Value Semantics

### Entity Identity

- Entity identity MUST represent the conceptual identity required by the domain or runtime contract.
- An entity MUST NOT be identified by a mutable display label when stable identity is required.
- Identity creation, comparison and persistence MUST follow the authoritative contract.
- Two references to the same conceptual entity MUST NOT be treated as independent entities solely because their runtime representations differ.
- Runtime object identity MUST NOT be used as a persistent identifier unless the actual contract is limited to that lifetime.
- Equality of entity representations MUST distinguish identity comparison from content comparison when both are necessary.
- A copy of an entity MUST have an explicit identity-preservation or identity-creation contract.

### Value Objects

- A value object MUST define equality through the meaningful represented value.
- Values MUST have a valid representation and relevant construction constraints.
- Value objects MUST NOT require stable domain identifiers merely to compare their values.
- Immutable representation MUST be preferred when values are intended to be freely shared.
- Mutable values MUST have defined copy, sharing and equality behavior.
- Operations producing a new value MUST NOT unexpectedly modify the original under a value-oriented contract.
- Canonicalization and normalization MUST follow domain requirements rather than arbitrary implementation preferences.

### Equality, Copying and Sharing

- Equality semantics MUST be consistent with applicable type and collection contracts.
- If equality is used for hashing, equal objects MUST satisfy the required hash consistency.
- A key's equality- or hash-relevant state MUST remain stable while it is used in a hash-based index.
- Equality MUST NOT depend on incidental transient handles or resources unless they are actual identity.
- Copy operations MUST define whether nested state is shared or independent.
- A shallow copy MUST NOT be represented as independent deep state ownership.
- Copies of external resources MUST follow the underlying resource contract.
- A copy or clone MUST NOT be provided merely because other objects in a language expose copying.
- Shared references MUST NOT outlive the required resource or owner lifetime.
- Conversion between types MUST preserve meaningful identity, precision and invariants according to its contract.

## Initialization and Lifecycle

### Construction

- Construction MUST establish a valid entity or fail explicitly.
- Mandatory dependencies and required initial values MUST be supplied or obtained according to a documented contract.
- Default values MUST be valid and stable for the intended use.
- Independence of mutable per-object state MUST be preserved across construction.
- Creation MUST NOT publish a partially initialized object to ordinary consumers.
- A constructor or initializer MUST NOT conceal unrelated network, installation, persistent mutation or background work.
- Resource acquisition during construction MUST be justified by the entity's ownership responsibility.
- Construction failure MUST release successfully acquired resources according to their contracts.
- Two-stage initialization MUST be used only where the actual runtime or lifecycle requires it.
- A staged entity MUST distinguish uninitialized and ready states and reject operations requiring unavailable capabilities.

### Factories and Alternative Construction

- A native constructor or equivalent simple creator MUST take precedence when sufficient.
- A factory MUST be used only when construction involves meaningful selection, validation, orchestration, caching or an external type contract.
- A factory MUST return a valid result compatible with its documented interface.
- An unsuccessful factory operation MUST identify failure without publishing an invalid result.
- Alternative construction paths MUST establish equivalent required invariants.
- A builder MUST NOT replace a short straightforward initialization solely to appear extensible.
- Creation logic MUST NOT be duplicated across unrelated callers when it represents an authoritative construction rule.
- Object pooling or reuse MUST follow resource and state reset contracts rather than ordinary construction assumptions.

### Use and Shutdown

- An entity's valid usage interval MUST be defined when it owns resources or lifecycle-specific behavior.
- Start, stop, close, dispose or similar operations MUST correspond to real lifecycle requirements.
- Operations performed before readiness or after termination MUST follow a documented contract.
- Repeated lifecycle operations MUST have predictable behavior.
- Lifecycle completion MUST release or transfer owned resources exactly according to their contracts.
- Shutdown MUST define what happens to active operations, registered observers and retained dependencies.
- Lifecycle callbacks MUST NOT observe destroyed state or use unavailable resources.
- A resource owner MUST NOT release dependencies that it only borrows.
- Termination MUST NOT rely on incidental garbage collection or process exit where prompt release is required.
- Independent instances MUST NOT unintentionally affect one another's lifecycle through shared state.

## Methods and Properties

### Operation Contracts

- A method MUST represent behavior belonging to the responsible entity.
- A method MUST define its meaningful inputs, result, failure conditions and state effects.
- A method requiring no object state MUST remain a function or static capability when that is the simpler native representation.
- Class-level methods MUST correspond to class-level behavior rather than serve as hidden global service access.
- A method MUST NOT transfer unrelated responsibilities to its caller through unnecessary implementation steps.
- A compound domain operation MUST be exposed at a semantic level that preserves its invariants.
- Methods MUST NOT expose unrelated administrative capabilities through convenient optional flags.
- Operations requiring incompatible inputs or guarantees MUST have distinguishable contracts.
- The result of an operation MUST NOT ambiguously mix successful values, diagnostics and failure states.
- An operation MUST NOT mutate caller-owned inputs unless that effect is a supported part of the contract.

### Queries and Commands

- Query operations MUST NOT cause unexpected externally observable state changes.
- Internal caching, metrics or similar implementation effects MUST preserve the query's supported semantics.
- State-changing operations MUST have an identifiable mutation responsibility.
- A command that returns useful information MUST remain acceptable when its behavior is clear.
- Command-query distinction MUST NOT be interpreted as a prohibition on all non-void mutation results.
- An accessor MUST NOT conceal an expensive or externally mutating operation that consumers reasonably interpret as simple state access.
- A deferred or lazy query MUST disclose relevant lifetime, cost and failure semantics.
- Method names and documentation MUST make significant side effects discoverable.

### Properties and Accessors

- Direct data access MUST remain appropriate when the entity is a data structure or has a deliberate public data contract.
- Getters and setters MUST be introduced only when they serve a useful contract, invariant or compatibility need.
- Accessors MUST NOT be created mechanically for every field.
- A writable property MUST preserve required invariants and mutation rules.
- Related values requiring consistent modification MUST NOT be exposed only as independent unrestricted setters.
- Read-only properties MUST NOT imply deeper immutability than the contract guarantees.
- A cached property MUST define invalidation and ownership when its value is not permanent.
- Property evaluation MUST NOT unexpectedly acquire unmanaged resources or perform unrelated external IO.
- Computed properties MUST remain appropriate to the native object model and actual usage costs.

### Fluent and Asynchronous Interfaces

- Fluent interfaces MUST be used only when chaining clarifies an established usage pattern.
- Returning the receiver or a new object MUST have consistent semantics.
- A chain of state-changing calls MUST NOT be represented as an atomic operation without an actual commit contract.
- An asynchronous method MUST identify execution, completion, result and cancellation behavior.
- An asynchronous result MUST NOT be silently discarded where its outcome is required.
- A synchronous interface MUST NOT conceal asynchronous work whose failure or completion affects its guarantee.
- Error and cleanup behavior MUST remain equivalent to the corresponding supported operation contract.

## Interfaces and Abstractions

### Interface Design

- A public interface MUST represent cohesive capabilities rather than expose all implementation operations.
- An interface MUST define observable behavior and relevant semantic constraints.
- The contract MUST include relevant failure, ownership, mutability, lifetime, ordering and concurrency guarantees.
- An abstraction MUST NOT require knowledge of its concrete implementation for normal supported use.
- Data types exposed by an interface MUST correspond to the minimum required capabilities.
- Return values MUST NOT expose an unnecessarily concrete internal representation.
- A capability MUST NOT be added to a shared interface if unrelated implementations cannot support its semantics.
- An explicit interface MUST NOT duplicate a stable concrete class when no actual abstraction benefit exists.
- A consumer requiring independent variation or environment isolation MUST use an appropriate supported contract.
- Interface representations, abstract classes, protocols, callbacks and function types MUST be selected according to the actual language and need.

### Abstraction Boundaries

- The abstraction MUST express required semantics rather than merely rename an external method.
- External behavior that cannot satisfy an internal contract directly MUST be adapted or represented through a more accurate contract.
- Important differences in error semantics, resource ownership or ordering MUST NOT be silently discarded.
- Extension points MUST be limited to supported variation.
- An abstraction MUST NOT promise portability or substitutability that its actual implementations cannot provide.
- A public contract MUST remain stable while its internal implementation changes.
- Internal extension hooks MUST NOT become public contracts accidentally.
- A stable interface MUST NOT expose private implementation objects merely to avoid creating an appropriate result.
- Consumers MUST NOT reach through an abstraction to access a concrete type for ordinary promised behavior.
- A lower-level escape hatch MUST be explicit, limited and justified when a specialized operation requires it.

## Object Relationships

| Relationship           | Meaning                                                                 |
| ---------------------- | ----------------------------------------------------------------------- |
| Association            | Independent entities maintain a defined connection.                     |
| Aggregation            | A whole refers to parts able to exist independently.                    |
| Ownership Composition  | A whole owns parts whose lifecycle is governed by the whole's contract. |
| Behavioral Composition | An entity assembles behavior from collaborating components.             |
| Dependency             | An entity uses a required capability.                                   |
| Generalization         | A more specific entity satisfies a broader contract.                    |
| Delegation             | An entity transfers a particular operation to a collaborator.           |

- A relationship MUST correspond to actual responsibilities and lifetime constraints.
- A whole-part relationship MUST distinguish structural containment from resource ownership.
- A stored reference MUST NOT imply ownership unless the relationship establishes it.
- Behavioral composition MUST NOT be confused with exclusive ownership of all collaborators.
- Associations MUST define cardinality when the number of related objects affects validity.
- A relationship MUST establish whether references are mandatory, optional, mutable or replaceable when relevant.
- Bidirectional associations MUST identify the authoritative direction of updates.
- Bidirectional references MUST NOT be introduced merely for symmetrical navigation.
- A relationship removal MUST preserve affected entity invariants.
- A relationship MUST NOT create dangling references or stale subscriptions after the referenced state or object becomes unavailable.
- Multi-entity operations MUST identify which entity coordinates the interaction and its failure behavior.
- Ownership cycles MUST be avoided where they prevent release or obscure responsibility.
- UML notation or diagrams, when used, MUST represent the actual relationship contract; diagrams MUST NOT independently redefine authoritative implementation behavior.

## Inheritance and Polymorphism

### Choosing Inheritance

- Inheritance MUST represent a justified behavioral specialization or supported extension mechanism.
- A base contract MUST describe behavior genuinely shared by its substitutable implementations.
- Inheritance MUST NOT be introduced solely to reuse a small portion of logic.
- Composition, delegation or a reusable function MUST take precedence when specialization is not necessary.
- A new hierarchy MUST NOT anticipate hypothetical categories without an established requirement.
- A hierarchy MUST remain understandable in terms of actual responsibilities and extension points.
- Multiple implementation inheritance or equivalent mechanisms MUST account for ambiguity, initialization and conflicting state when applicable.
- A base class MUST NOT become a miscellaneous container for unrelated common utilities.
- Abstract base entities MUST NOT own unnecessary state solely to supply the same method names.
- Public and extension contracts MUST distinguish inherited interface from optional implementation facilities.

### Behavioral Substitution

- A derived entity MUST comply with [Liskov Substitution][liskov-substitution].
- Specialization MUST NOT invalidate assumptions supported by the base contract.
- Overridden behavior MUST preserve required input, result, error and lifecycle semantics.
- A derived object MUST NOT require unrelated setup that callers of the base contract cannot supply.
- Operations supported by a base contract MUST NOT become arbitrary no-ops in a subtype when callers rely on effects.
- An unsupported operation MUST lead to a narrower or better-designed capability rather than a misleading subtype.
- If native inheritance is used only as an implementation mechanism, its exposed type relationship MUST NOT misrepresent behavioral substitutability.
- Specialization tests MUST verify the shared contract in addition to subtype-specific behavior.

### Overriding and Dispatch

- Extension hooks MUST define whether base behavior must be invoked and at which stage.
- Overrides MUST preserve required invariant establishment and cleanup.
- Initialization and termination MUST NOT invoke overridable behavior at a point where related state is unavailable unless the native lifecycle and contract explicitly support it.
- Dispatch MUST use a supported abstraction when the caller does not need concrete-type knowledge.
- Type inspection MUST remain appropriate for actual discriminated domain alternatives and specialized capabilities.
- Repeated subtype inspection MUST NOT replace legitimate polymorphism where a common operation already exists.
- A finite, clear conditional MUST NOT be replaced with a hierarchy solely to eliminate a conditional statement.
- An override MUST NOT silently shadow an unrelated operation with incompatible meaning.
- Native dispatch, override and method-resolution behavior MUST follow the applicable language rules.

### Extensibility

- Extension points MUST be intentional, documented and bounded.
- New subtypes MUST NOT require unrelated changes to existing implementations without a shared contract reason.
- Base representation details MUST NOT be exposed merely to permit arbitrary subclass mutation.
- Internal helper changes MUST NOT break supported extension hooks.
- An extensible type MUST retain control over invariant-critical behavior through appropriate contracts.
- Final or sealed mechanisms MUST be used only when supported and justified by actual extensibility constraints.
- Interface compatibility MUST NOT imply identical implementation strategy, memory layout or resource consumption beyond the established contract.

## Composition and Delegation

- Composition MUST be preferred when behavior can be assembled from independent collaborators without a subtype relationship.
- Each collaborating object MUST retain its own appropriate responsibility.
- The composing entity MUST identify whether dependencies are owned, shared or borrowed.
- Internal collaborators MUST NOT become unrestricted external mutable state unless that exposure is intentional.
- Delegation MUST occur at a meaningful behavioral boundary rather than duplicate collaborator logic.
- Delegated operations MUST preserve the enclosing contract, including errors and ownership.
- A wrapper MUST add a legitimate responsibility, constraint, adaptation or extension.
- Pass-through wrappers with no observable responsibility or required boundary MUST NOT be introduced.
- A composed operation MUST define ordering when one collaborator's result affects another's execution.
- Failure of a collaborator MUST leave the composed operation in its promised state.
- Dynamic replacement of collaborators MUST be supported only when its lifecycle and consistency requirements are established.
- Collaborators MUST NOT be duplicated per entity when shared ownership is the intended and safe contract.
- A composite structure MUST define traversal, child ownership and permissible nesting when applicable.
- Recursive composition MUST account for cycles where the domain permits them.
- Composition MUST NOT introduce unnecessary object allocation or indirection when a simpler functional composition suffices.

## Dependencies and Dependency Injection

### Dependency Contracts

- Required dependencies MUST be discoverable from construction, configuration or another explicit interface.
- Optional dependencies MUST have defined absence behavior.
- An entity MUST NOT silently create or discover unrelated dependencies through global registries.
- A dependency MUST express the capability required by its consumer rather than an entire unrelated implementation interface.
- Concrete dependencies MUST remain acceptable when stable and sufficient.
- An entity MUST validate required dependency availability before performing dependent behavior.
- Access to global state MUST remain limited to established runtime facilities or appropriately owned shared services.
- Consumer behavior MUST NOT depend on incidental load or initialization order.
- Temporary dependencies MUST remain valid for the duration of their use.
- Dependency cycles MUST be avoided or explicitly managed where an actual relationship requires them.

### Dependency Injection

- Dependencies requiring external configuration, substitution or independent ownership MUST be supplied through an appropriate explicit contract.
- Constructor injection MUST take precedence for mandatory object-lifetime dependencies when supported and appropriate.
- Method-level injection MUST be used for capabilities needed only for a particular operation when that improves ownership clarity.
- Property or setter injection MUST be limited to optional or replaceable dependencies with a defined readiness and mutation contract.
- Injection MUST preserve valid object construction and lifecycle state.
- Injection MUST NOT require a framework or container when direct assembly is sufficient.
- An injected dependency MUST NOT be treated as owned merely because it was supplied during construction.
- Ownership transfer MUST be explicit when the consumer is responsible for releasing the injected resource.
- Substitution MUST occur through the supported behavioral contract.
- Test doubles MUST NOT force the introduction of unnecessary production interfaces.

### Object Assembly

- Assembly of interconnected objects MUST belong to the responsible application, module, factory or other composition boundary.
- The composition boundary MUST establish concrete dependencies, scopes and release responsibilities where applicable.
- Contingent dependencies requiring different lifetimes MUST NOT be retained beyond their valid scope.
- A dependency-injection container MUST be introduced only when its lifecycle or assembly benefits justify the infrastructure.
- Container-managed resources MUST have an explicit scope and shutdown contract.
- A container MUST NOT become a universally accessible service locator for ordinary domain logic.
- Runtime resolution failures MUST occur before dependent operations mutate external state whenever practical.
- Assembly configuration MUST NOT become executable untrusted input.
- Alternative configurations MUST preserve required dependency contracts.
- A composition boundary MUST NOT become the owner of unrelated domain logic.

## Design Patterns

### Pattern Selection

- A design pattern MUST address a recognizable problem in its actual context.
- Pattern selection MUST account for complexity, behavior, ownership, performance, lifecycle and testability.
- A pattern MUST NOT be introduced merely because its name appears in a catalog.
- A direct implementation MUST take precedence when it meets the same requirements with less unjustified complexity.
- Language-native functions, types and facilities MUST be used to realize a pattern where they provide equivalent behavior.
- Pattern roles MUST NOT imply that every participant requires its own class.
- A design MUST preserve correct responsibilities rather than replicate a textbook diagram mechanically.
- An existing pattern MUST be retained only while it continues to serve its actual purpose.
- Patterns MUST NOT override the requirements of [KISS and YAGNI][kiss-and-yagni].
- Patterns in the following catalog are conditional guidance, not requirements to implement all designs.

### Creational Patterns

#### Factory Method

**Intent:** Provide a supported creation operation whose concrete product can vary.

- The creation method MUST return a valid product satisfying the expected contract.
- Variation MUST be represented only when required by actual creation behavior.
- A factory method MUST NOT wrap an ordinary constructor without adding a meaningful creation or selection boundary.
- Extension-specific product selection MUST preserve the base creation contract.
- Creation failure MUST leave owned resources in the documented state.
- A simple creation function MUST take precedence when subtype-controlled creation is unnecessary.

#### Abstract Factory

**Intent:** Create compatible families of related products without coupling consumers to incompatible concrete combinations.

- The factory MUST preserve family-level compatibility guarantees.
- Product families MUST represent actual coordinated variation.
- Required products MUST satisfy the contracts used by their consumers.
- An abstract factory MUST NOT be introduced for a single straightforward product without a family requirement.
- Factory selection MUST be explicit at the responsible composition boundary.
- Independently acquired products MUST NOT be assumed compatible solely because their type names match.

#### Builder

**Intent:** Assemble a complex result through meaningful construction stages.

- The builder MUST establish required construction constraints before exposing a completed result.
- Partially configured builder state MUST NOT be confused with a valid product.
- Builder reuse MUST have an explicit reset or retained-state contract.
- A builder MUST NOT encourage invalid combinations that cannot be detected before completion.
- A builder MUST NOT replace a simple constructor, record literal or named arguments without actual complexity.
- Construction errors MUST preserve or discard intermediate resources according to the contract.

#### Prototype

**Intent:** Create instances from an established representative object.

- Cloning MUST define identity, copied state, shared dependencies and owned resources.
- A clone MUST preserve the required invariants of the result.
- Prototype selection MUST NOT allow mutation of authoritative template state unintentionally.
- Shallow copying MUST NOT be represented as a complete clone when nested independence is required.
- Prototype-based construction MUST NOT be used when direct construction is simpler and more predictable.

#### Singleton

**Intent:** Provide a deliberately unique instance within a defined scope.

- Uniqueness MUST have an established domain, runtime or resource requirement.
- The scope of uniqueness MUST be explicit; process-local uniqueness MUST NOT be represented as system-wide or distributed uniqueness.
- Instance creation, concurrent access and shutdown MUST have a defined contract.
- Singleton access MUST NOT conceal required dependencies from ordinary consumers.
- A shared instance MUST NOT become a miscellaneous global state container.
- An externally owned shared instance supplied through dependency injection MUST take precedence when global access is unnecessary.
- Tests MUST be able to isolate relevant state without modifying unrelated global instances.

### Structural Patterns

#### Adapter

**Intent:** Convert an existing capability into the contract a consumer requires.

- The adapter MUST preserve or explicitly translate relevant semantics, errors, units and ownership.
- Adapting an interface MUST NOT be represented as full behavioral compatibility when important differences remain.
- The adapter MUST remain within its integration responsibility.
- An adapter MUST NOT duplicate a suitable existing interface solely to change method names.
- Unsupported source capabilities MUST be handled according to the target contract.

#### Bridge

**Intent:** Allow two genuinely independent dimensions of behavior to vary separately.

- The abstraction and implementation dimensions MUST have independently established reasons to vary.
- Their contract MUST avoid dependency on specific opposing implementations.
- Composition MUST preserve required state and resource ownership.
- A bridge MUST NOT be introduced when a direct dependency or ordinary strategy covers the actual variation.
- Combining variants MUST preserve their compatible behavior.

#### Composite

**Intent:** Work with individual elements and groups through compatible operations in a tree-like structure.

- Individual and composite entities MUST preserve the shared operation contract.
- Child ownership, removal, traversal and nesting MUST be explicit.
- Cycles MUST be prevented or supported deliberately according to the structure.
- Leaf entities MUST NOT be forced to claim unsupported child-management capabilities.
- A composite MUST NOT be introduced for a flat collection whose ordinary operations are sufficient.
- Aggregate operations MUST define failure and partial-result behavior.

#### Decorator

**Intent:** Extend an object's behavior while preserving its supported interface.

- The decorator MUST preserve substitutability under the wrapped contract.
- Additional effects, ordering and failure semantics MUST be explicit.
- The decorator MUST define ownership and lifecycle of the wrapped entity.
- Wrapper composition MUST NOT hide incompatible effects or uncontrolled repeated execution.
- A decorator MUST NOT duplicate existing behavior or add an unnecessary pass-through layer.
- A simple function wrapper MUST take precedence when it fulfills the same responsibility.

#### Facade

**Intent:** Provide a cohesive entry point to a set of related capabilities.

- The facade MUST simplify interactions at a real subsystem boundary.
- Its public operations MUST remain cohesive.
- The facade MUST delegate independent responsibilities rather than accumulate all implementation behavior.
- It MUST NOT conceal essential failure, ownership or lifecycle guarantees.
- A facade MUST NOT be introduced for an already sufficient interface merely to provide another import or access point.
- Specialized access MUST remain possible through a supported contract where necessary.

#### Flyweight

**Intent:** Share suitable common state across many objects to reduce resource consumption.

- Shared intrinsic state MUST be distinguishable from per-use state.
- Shared mutable data MUST NOT allow unintended cross-object modifications.
- Sharing MUST preserve identity, equality and lifecycle semantics required by consumers.
- The cache or registry MUST have a bounded or otherwise established lifetime and invalidation policy.
- Flyweight MUST NOT be introduced without an established resource-use benefit.
- A plain immutable value or existing native sharing mechanism MUST take precedence when sufficient.

#### Proxy

**Intent:** Represent access to another entity while controlling an actual access concern.

- A proxy MUST preserve the supported subject contract or explicitly define its narrower guarantees.
- Remote access, lazy creation, access control or caching MUST be justified by real requirements.
- Relevant cost, availability, staleness and failure differences MUST be discoverable by consumers.
- A proxy MUST NOT be treated as the sole security boundary when it can be bypassed.
- Subject ownership and release MUST be explicit.
- A proxy MUST NOT add an unnecessary interception layer to an ordinary dependency.

### Behavioral Patterns

#### Chain of Responsibility

**Intent:** Allow a request to be handled through a defined sequence of eligible participants.

- Handler order, acceptance and continuation semantics MUST be explicit.
- A request MUST have a defined result when no handler accepts it.
- A chain MUST distinguish exclusive handling from pipelines where multiple handlers act.
- Handler side effects and partial failures MUST have defined behavior.
- Cycles or unbounded traversal MUST NOT be introduced.
- A chain MUST NOT replace a short stable selection rule without a meaningful extensibility requirement.

#### Command

**Intent:** Represent an operation as a value or object for controlled execution, scheduling or history.

- The command MUST define inputs, target identity, execution and error behavior.
- Authorization and current preconditions MUST be verified at execution where required.
- A captured reference MUST remain valid for the command's lifetime.
- Retried or replayed commands MUST account for non-idempotent effects.
- Undo MUST NOT be assumed possible unless a supported inverse or compensation contract exists.
- A command object MUST NOT replace a direct function call when representation of an operation as data is unnecessary.

#### Interpreter

**Intent:** Represent and evaluate expressions of a defined language or grammar.

- Expression structure and evaluation semantics MUST have an authoritative definition.
- Parsing and evaluation MUST preserve the syntax, type and resource limits of the language.
- Untrusted expressions MUST NOT gain arbitrary execution capabilities outside their explicit evaluation contract.
- Unsupported or malformed expressions MUST produce defined failures.
- A language grammar MUST NOT be represented by an unnecessarily large object hierarchy when an established parser or simpler representation is sufficient.
- This pattern MUST NOT be used as a substitute for an actual parser security boundary.

#### Iterator

**Intent:** Provide a traversal contract without exposing unnecessary collection representation details.

- Iteration order, exhaustion and mutation behavior MUST match the traversal contract.
- Traversal MUST NOT expose more implementation details than required.
- Resource-backed iterators MUST define release and early-termination behavior.
- Concurrent modification or invalidation MUST be handled according to the contract.
- Native iterator mechanisms MUST take precedence over custom iterator objects when sufficient.
- Multiple-pass access MUST NOT be assumed for a single-pass iterator.

#### Mediator

**Intent:** Coordinate meaningful interactions among cooperating participants.

- The mediator MUST own coordination rather than absorb participant domain behavior.
- Participant dependencies MUST remain limited to required interactions.
- Communication order, failure and lifecycle MUST be defined.
- The mediator MUST NOT become a globally accessible miscellaneous manager.
- Direct collaboration MUST take precedence when relationships are simple and stable.
- Coordination MUST NOT obscure the actual source of authoritative state.

#### Memento

**Intent:** Capture relevant state for controlled restoration without exposing unnecessary internals.

- A snapshot MUST contain the state required for its promised restoration scope.
- Snapshot ownership, compatibility and lifetime MUST be defined.
- Restoration MUST validate relevant identity, version and invariants.
- A snapshot MUST NOT be represented as a complete backup of external effects unless the actual contract provides it.
- Sensitive state MUST remain protected.
- A memento MUST NOT be introduced if a simple immutable value snapshot already satisfies the need.

#### Observer

**Intent:** Notify interested consumers about established events or state changes.

- Event contracts MUST define their meaning, payload and publication point.
- Subscription ownership, termination and lifetime MUST be explicit.
- Notification order, asynchronous delivery and observer failure MUST have defined semantics.
- An observer MUST NOT silently become an additional owner of authoritative source state.
- Reentrant callbacks MUST NOT corrupt the publisher's invariants.
- A notification mechanism MUST NOT be used where a direct call provides a simpler necessary dependency.
- Unbounded retention of subscribers MUST NOT occur.

#### State

**Intent:** Represent state-dependent behavior through distinct state implementations when transition complexity justifies it.

- Valid states and transitions MUST have an authoritative contract.
- State-specific behavior MUST preserve the containing entity's invariants.
- Transition ownership MUST remain clear.
- Unsupported operations in a particular state MUST follow the lifecycle contract.
- State objects MUST NOT represent a second independent state machine inadvertently.
- A simple enumeration and conditional MUST take precedence when they express the actual transition rules clearly.

#### Strategy

**Intent:** Select among compatible approaches to the same operation.

- Strategies MUST fulfill a shared behavioral contract.
- Strategy selection MUST be explicit at the appropriate owner boundary.
- A strategy MUST NOT mutate unrelated context state.
- Strategy-specific limitations MUST remain consistent with documented consumer guarantees.
- A function or callable MUST take precedence when it provides the required variation without additional class infrastructure.
- A strategy mechanism MUST NOT be introduced for a single fixed operation with no established variation.

#### Template Method

**Intent:** Preserve a common operation sequence while permitting defined steps to vary.

- The shared operation MUST own its invariant-critical ordering and guarantees.
- Extension steps MUST define their inputs, results, side effects and failure behavior.
- Overrides MUST NOT bypass mandatory validation or cleanup.
- Implementation inheritance MUST be justified by the common behavior and supported hooks.
- Composition or callbacks MUST take precedence when they express the same variation with less coupling.
- A template method MUST NOT prescribe arbitrary hooks for hypothetical future variants.

#### Visitor

**Intent:** Separate operations from a stable family of element types when external operations vary independently.

- The supported element family and operation dispatch contract MUST be explicit.
- Each visitor MUST handle the elements required by its declared contract.
- Unsupported elements MUST have defined behavior.
- Visitor operations MUST NOT circumvent element invariants.
- Element extension costs MUST be considered when choosing this approach.
- A visitor MUST NOT be introduced for a simple direct operation or stable finite dispatch when native mechanisms suffice.

## Anti-Patterns

A design symptom MUST be evaluated in context. A name, metric or isolated resemblance MUST NOT be treated as proof of a defect.

| Anti-Pattern           | Diagnostic Condition                                                                             | Expected Correction                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| God Object             | One entity accumulates unrelated responsibilities and state.                                     | Reestablish cohesive owners and delegate independent behavior.        |
| Spaghetti Code         | Interaction paths and effects cannot be followed reliably.                                       | Establish explicit operation boundaries and predictable coordination. |
| Deep Inheritance       | Layers of specialization obscure behavior or create unnecessary coupling.                        | Simplify the hierarchy or use composition.                            |
| Tight Coupling         | Consumers rely on incidental implementation details.                                             | Restrict dependencies to actual supported capabilities.               |
| Circular Dependencies  | Cycles obscure initialization, release or responsibility.                                        | Clarify ownership and redirect dependencies where necessary.          |
| Feature Envy           | Behavior repeatedly navigates another object's internal state.                                   | Move behavior to its natural owner or expose a meaningful operation.  |
| Primitive Obsession    | Primitive values disperse important domain validation or invariants.                             | Introduce a suitable value contract only where justified.             |
| Middle Man             | An entity forwards behavior without meaningful responsibility.                                   | Remove unnecessary indirection.                                       |
| Speculative Generality | Abstractions exist for hypothetical needs rather than established variation.                     | Remove unused mechanisms and retain the simplest valid design.        |
| Lava Flow              | Obsolete or redundant implementation persists without a purpose.                                 | Remove or migrate it within authorized compatibility boundaries.      |
| Singleton Abuse        | Global shared instances substitute for explicit dependencies and state ownership.                | Establish scoped ownership and explicit dependency contracts.         |
| Anemic Domain Model    | Genuine domain invariants and behaviors are scattered outside the entities responsible for them. | Restore coherent behavior ownership when a domain model is warranted. |
| Shotgun Surgery        | A single rule change requires modifications across unrelated entities.                           | Consolidate authoritative knowledge and change boundaries.            |
| Refused Bequest        | A derived entity cannot honor inherited capabilities.                                            | Correct the abstraction or use composition.                           |
| Temporal Coupling      | Valid use depends on undocumented call order.                                                    | Define lifecycle states or provide a cohesive operation.              |
| Leaky Abstraction      | Consumers must know hidden implementation details to obtain promised behavior.                   | Clarify the contract or expose legitimate capabilities explicitly.    |

- An anti-pattern MUST be identified by its actual detrimental consequences.
- Corrective refactoring MUST preserve external requirements and compatibility.
- Multiple simple entities sharing a stable data record MUST NOT be classified as an anemic model merely because they use functions.
- A large cohesive entity MUST NOT be classified as a God Object based solely on its size.
- A service accessing another entity's public values MUST NOT be treated as Feature Envy when that access is its legitimate responsibility.
- A deliberate lifecycle order MUST NOT be treated as defective temporal coupling if its requirements are clear and enforced.
- A concrete dependency MUST NOT be treated as tight coupling merely because it lacks an interface.
- An alternative implementation MUST NOT introduce equal or greater complexity solely to remove a named symptom.
- Corrective work MUST target the cause rather than mechanically rename or split entities.

## Ownership and Resource Management

### Ownership Contracts

- Every managed resource MUST have an identifiable owner responsible for its release or transfer.
- Object state ownership MUST be distinguished from references used for temporary access.
- Exclusive, shared and borrowed relationships MUST correspond to the actual lifecycle requirements.
- Ownership transfer MUST be explicit when responsibility changes.
- Shared ownership MUST have a legitimate need and defined final-release semantics.
- A borrowed object MUST NOT be released by a consumer unless ownership has been transferred.
- References retained by a consumer MUST remain valid for their required use interval.
- The owner MUST account for dependent objects or operations during release.
- Object and resource lifetime MUST NOT be inferred solely from syntactic nesting.
- Native disposal, finalization and ownership facilities MUST take precedence over unjustified custom mechanisms.

### Acquisition and Release

- Resource acquisition MUST occur within a defined responsibility and release path.
- Partial acquisition failure MUST release resources successfully acquired by the failing operation.
- An object MUST NOT become externally available with an invalid mandatory resource state.
- Release MUST occur at the contractually correct time on success, failure and cancellation.
- Repeated release MUST have documented behavior where multiple calls are possible.
- Cleanup MUST NOT release unrelated shared or borrowed resources.
- Cleanup errors MUST preserve necessary information about the original failure.
- Garbage collection, reference counting or finalization MUST NOT be assumed to provide timely external resource release without a relevant runtime guarantee.
- An explicit close or lifecycle contract MUST be supplied when timely release matters and automatic scope management is insufficient.
- Object destruction MUST NOT silently perform unrelated persistent operations or publication.
- Release order MUST preserve dependencies needed by cleanup operations.

### References and Retention

- An entity MUST NOT retain data, collaborators or callbacks longer than required by its responsibility.
- Subscriptions and registrations MUST have an appropriate ownership and cancellation contract.
- Weak references MUST be used only where their semantics solve an actual relationship or retention problem.
- A weak reference MUST NOT be treated as proof that an object is still available.
- Cycles MUST be handled according to actual runtime and resource lifetime behavior.
- Cached entities MUST have a defined retention, invalidation and resource-release policy.
- Object pooling MUST reset state and ownership before reuse according to its contract.
- Resource pooling MUST distinguish borrowed leases from actual resource destruction.
- Copying or serialization MUST NOT duplicate resource ownership obligations inadvertently.
- An entity MUST NOT expose a handle whose remaining lifetime cannot satisfy normal consumer use.

## Error Handling

### Error Contracts

- Every public operation with meaningful failure possibilities MUST define its expected failure behavior.
- Failure representations MUST follow the applicable language and project error-handling conventions.
- An operation MUST distinguish invalid input, unsupported state, unavailable dependencies and unexpected failure where the distinction affects recovery.
- Failure MUST NOT be represented as success through undocumented default values or silent no-ops.
- Exceptions, status results or other native error mechanisms MUST correspond to the operation contract.
- An entity MUST NOT introduce custom error types solely to duplicate an existing suitable error contract.
- A public interface MUST NOT promise success when mandatory work remains incomplete.
- Error details MUST remain meaningful at the responsible boundary.
- Error messages MUST NOT expose confidential state or private dependency information unnecessarily.

### Failure Guarantees

| Guarantee               | Meaning                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------ |
| No State Change         | A failed operation preserves its prior observable state within the documented scope.                         |
| Valid State             | A failed operation can change state but preserves the required invariants and usable lifecycle.              |
| Explicit Partial Result | An operation returns or exposes completed portions under a documented partial-result contract.               |
| Unavailable State       | A failure transitions an entity into an explicitly unavailable state requiring defined recovery or disposal. |

- The selected guarantee MUST correspond to the actual operations and external effects.
- A guarantee MUST NOT imply rollback of external effects that cannot be reversed.
- A multi-object operation MUST establish a commit, rollback or compensation boundary when partial mutation matters.
- Validation MUST precede irreversible changes where possible.
- A failed operation MUST NOT leave an entity apparently ready when its required resources are invalid.
- Resource integrity MUST comply with [Ownership and Resource Management][ownership-and-resource-management].
- Best-effort recovery MUST NOT be represented as transactional success.
- Cancellation MUST follow the operation's applicable failure and state guarantees.

### Handling and Recovery

- Errors MUST be handled by the entity that can meaningfully recover, compensate, translate or report them.
- Lower-level entities MUST NOT conceal unexpected failures from owners who require their outcome.
- Error translation MUST preserve necessary cause and context.
- A consumer MUST NOT repeatedly inspect errors from unrelated implementation layers to obtain promised behavior.
- Retry MUST be bounded and limited to failures that are safe to retry.
- Non-idempotent effects MUST NOT be repeated solely because an outcome is uncertain.
- A recovery operation MUST reestablish valid state before ordinary behavior resumes.
- Cleanup and error reporting MUST NOT create additional unhandled invalid state.

## Concurrency and Asynchrony

### Concurrent Access

- An entity MUST define whether its behavior is confined to one execution context, safely shared or requires caller-provided coordination.
- Concurrency guarantees MUST reflect the actual runtime and implementation.
- Shared mutable state MUST have a synchronization or ownership mechanism appropriate to its use.
- Independent instances MUST NOT share hidden unsafe mutable state.
- Multi-step invariants MUST NOT be assumed protected solely because individual member operations are atomic.
- Concurrent state changes MUST identify their consistency and commit boundaries.
- Locking or equivalent coordination MUST protect actual invariants rather than unrelated code.
- Waiting while retaining shared resources MUST account for deadlocks and progress guarantees.
- Reentrant invocation MUST NOT expose invalid intermediate state.
- Read-only access MUST NOT be represented as universally safe if underlying state can change incompatibly.
- Concurrency MUST NOT be introduced without an actual execution requirement.

### Asynchronous Behavior

- An asynchronous operation MUST define the meaning of its initiation, completion, failure and cancellation.
- Scheduling an operation MUST NOT be represented as successfully completing its effect.
- Active asynchronous work MUST have an identifiable owner.
- An entity MUST NOT release resources still required by active work without a supported cancellation or transfer mechanism.
- Background operations MUST report or otherwise deliver outcomes required by their owners.
- Task or callback lifetimes MUST remain within the supported lifecycle of their target entities.
- Delayed results MUST NOT overwrite newer state when the authoritative generation or request has changed.
- Concurrent operations MUST preserve required result ordering or explicitly permit reordering.
- Timeouts and cancellation MUST establish what happens to unfinished work and partial effects.
- Asynchronous interfaces MUST NOT rely on unbounded scheduling when resource consumption is material.

### Events and Coordination

- Event publication MUST have a defined relationship to the state change it describes.
- Callback execution context, ordering and failure semantics MUST be explicit when relevant.
- Observers MUST NOT receive invalid intermediate state as completed results.
- An observer MUST NOT gain an implicit unrestricted mutation capability through a notification payload.
- Event subscriptions MUST be removed or invalidated when required by ownership and lifetime.
- Reentrant event use MUST preserve object invariants.
- Event delivery mechanisms MUST NOT create unnecessary global coupling.
- Concurrent verification MUST cover meaningful conflicts, stale results and lifecycle completion where applicable.

## Serialization

- Serialization MUST express an intentional data contract rather than indiscriminately expose object internals.
- The serialized representation MUST distinguish persistent state from transient resources, caches and runtime dependencies.
- Runtime identity, domain identity and serialized identifiers MUST be distinguished.
- Deserialization MUST validate input and establish the same required invariants as ordinary construction.
- Missing fields, unknown fields and version differences MUST follow the authoritative format contract.
- Polymorphic type selection from external data MUST use approved types and validated discriminants.
- Untrusted data MUST NOT instantiate arbitrary runtime types or execute code through an unrestricted deserializer.
- Circular references MUST be represented or rejected according to the selected format.
- Shared object identity MUST NOT be assumed preserved by every serialization mechanism.
- External resource handles MUST NOT be serialized as reusable ownership without an explicit equivalent reconstruction contract.
- DTOs MUST be used when boundary data requires a distinct contract, not as mechanical copies of every object.
- Domain behavior MUST NOT depend unnecessarily on a particular transport or persistence representation.
- Secrets and unrelated internal state MUST be excluded from serialized output unless explicitly authorized and protected.
- Restoring old state MUST account for compatibility, migration and unavailable dependencies.
- Persistent snapshots MUST NOT be represented as complete restoration of external effects without supporting mechanisms.

## Security

- Public visibility MUST represent API accessibility, not authorization.
- Private fields, encapsulation and interface separation MUST NOT be presented as enforced security boundaries against untrusted code in the same execution context.
- Authorization MUST be evaluated by the responsible security boundary rather than inferred from the ability to call a method.
- Required permission and identity checks MUST remain effective for all supported entry points.
- Object construction or lookup MUST NOT grant unauthorized access to a protected resource.
- A reference to an entity MUST NOT expose more capabilities than the receiving consumer requires where capability restrictions are part of the design.
- External input MUST be validated before trusted state is constructed or mutated.
- Internal invariants MUST complement rather than replace trust-boundary validation.
- Extension implementations, callbacks, plugins and factories MUST have an established trust and isolation contract.
- Dynamic type selection and reflection MUST NOT bypass authorization or input restrictions.
- Proxy, decorator or facade checks MUST NOT become bypassable sole protections if other public paths expose the protected operation.
- Confidential state MUST NOT leak through equality diagnostics, string representations, exceptions, snapshots or public properties.
- Object lifecycle MUST release sensitive resources and references according to actual platform guarantees.
- Security-sensitive shared state MUST have appropriate ownership, lifetime and concurrency protections.
- Security requirements MUST follow the applicable security standard and actual deployment threat model.

## Performance

- Performance decisions MUST correspond to established workload and resource requirements.
- Object allocation, dispatch, abstraction, copying and synchronization costs MUST be considered when material.
- Classes and patterns MUST NOT be removed or introduced solely on speculative performance assumptions.
- A simpler native representation MUST be preferred when it improves clarity and satisfies actual resource constraints.
- Large object graphs MUST NOT be retained without a responsibility or lifetime requirement.
- Repeated object creation MUST be reduced only where reuse preserves invariants and ownership.
- Pooling, flyweight and caching MUST have an established benefit and lifecycle contract.
- Cached results MUST preserve required consistency and invalidation behavior.
- Synchronization MUST balance correctness with actual contention and responsiveness.
- Lazy creation MUST NOT hide significant failure, latency or lifecycle effects.
- Performance-sensitive interfaces MUST express relevant allocation, copying, blocking or streaming guarantees where consumers depend on them.
- An optimization MUST preserve observable behavior and established contracts.
- Performance claims MUST be supported by actual measurements or clearly identified analysis.
- Language-specific memory and execution optimizations MUST follow the applicable implementation standard.

## Documentation

- Public object interfaces MUST document meaningful purpose, inputs, outputs, errors, side effects and constraints.
- Invariants MUST be documented where they affect construction, use or extension.
- Ownership, borrowing and lifetime requirements MUST remain discoverable when relevant to consumers.
- A public subclassing or extension contract MUST identify supported hooks and obligations.
- Thread safety, asynchronous completion and cancellation MUST be documented where applicable.
- Identity and equality semantics MUST be documented when they differ from native default assumptions.
- Design patterns MUST be named in documentation only when the name improves understanding of an actual design.
- Object roles MUST be explained through responsibility rather than generic pattern descriptions.
- A diagram MUST identify real relationships, ownership and relevant lifecycle constraints if those are its purpose.
- Architecture docs, registries and source documentation MUST remain consistent according to the applicable project systems.
- A design template MUST NOT replace or duplicate authoritative requirements already maintained elsewhere.
- Comments MUST explain non-obvious intent and constraints rather than restate syntax.
- Language-specific documentation conventions MUST follow the corresponding standard and official ecosystem practices.
- Verified behavior MUST be distinguished from intended design and unexecuted verification.

## Testing

### Behavior Verification

- Tests MUST verify the supported observable contract.
- Internal implementation details MUST NOT become unnecessarily fixed by tests when the public contract is sufficient.
- New or changed behavior MUST have appropriate verification resources.
- Construction tests MUST cover meaningful valid and invalid initialization conditions.
- Invariant tests MUST verify preserved state after supported transitions and relevant failures.
- Mutable objects MUST be tested for unintended shared-state effects where applicable.
- Equality, identity and copy behavior MUST be verified when they are part of the contract.
- Error tests MUST check the documented failure and resulting state.
- Resource tests MUST verify release and cleanup behavior when owned resources are involved.
- Tests MUST verify relevant lifecycle boundaries, including unready or terminated use.
- A test MUST NOT require artificial public access to private state merely for convenience.

### Contract and Collaboration Tests

- Substitutable implementations MUST be verified against their common behavioral contract where applicable.
- Tests MUST include subtype-specific behavior separately from shared guarantees.
- Dependency tests MUST verify demonstrated interaction requirements rather than arbitrary internal invocation sequences.
- Test doubles MUST preserve the relevant semantics of the real dependency.
- A mock MUST NOT be presented as evidence that the actual external integration works.
- Integration tests MUST verify real collaborator boundaries when failure there affects correctness.
- Factory tests MUST verify compatible and valid constructed products.
- Composition tests MUST verify the combined behavior and relevant failure ordering.
- Event tests MUST verify publication effects, subscription lifetime and supported ordering.
- A pattern implementation MUST be tested for its functional guarantees rather than for the presence of a particular class hierarchy.

### Isolation and Lifecycle

- Tests MUST have identifiable owners for temporary resources, objects and dependencies.
- Mutable global or shared state MUST be isolated or restored where it affects test independence.
- Fixtures MUST preserve valid initialization and cleanup contracts.
- Test independence MUST NOT rely solely on test execution order.
- Concurrent tests MUST verify meaningful synchronization guarantees using appropriate runtime mechanisms.
- Cancellation and timeout tests MUST account for lingering work and resource release.
- Verification that requires an actual service, process, storage or UI MUST be identified as integration verification.
- Destructive or externally mutating scenarios MUST remain within separately established authorized scope.
- Static review, contract tests and real integration results MUST remain distinct evidence.
- Test execution MUST follow applicable project workflow and user authorization.
- Unexecuted tests MUST NOT be reported as passed.

## Implementation Stability

- Existing supported interfaces, behavior, invariants and lifecycle obligations MUST remain stable unless an authorized contract change requires otherwise.
- Changes MUST preserve affected identity, equality, serialization and error semantics when those are public contracts.
- Internal representation MUST remain replaceable without unnecessary consumer changes.
- New abstractions MUST extend actual responsibilities rather than rewrite the entire design without need.
- Refactoring MUST preserve observable behavior unless the requested change explicitly modifies it.
- A design change MUST identify affected consumers and dependencies.
- Breaking changes MUST define appropriate migration or coordinated consumer updates.
- Removal of obsolete patterns and entities MUST preserve required behavior during any established compatibility period.
- Legacy implementations MUST NOT be rewritten solely to satisfy a hypothetical ideal object model.
- Language-specific style corrections MUST NOT become unrequested architectural redesign.
- Verification MUST distinguish architectural review, static analysis, executed tests and external acceptance.
- A proposed design MUST NOT be represented as implemented or verified without supporting evidence.

## Procedures

### Select an Implementation Entity

Prerequisite: the required capability, existing design constraints and authorized scope are defined.

1. Identify the responsibility, state, identity, ownership and meaningful variation.
2. Examine existing supported functions, records, modules and objects.
3. Select the least complex entity satisfying [Object-Oriented Programming Applicability][object-oriented-programming-applicability].
4. Define its relevant contract and dependency boundaries.
5. Check that the selected design does not introduce unnecessary infrastructure.
6. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: a justified entity choice that satisfies current requirements without imposing a programming paradigm.

### Design an Object

Prerequisite: the object responsibility, supported behavior and applicable project constraints are defined.

1. Identify the object's identity, state and authoritative responsibility.
2. Define supported operations, invariants and failure guarantees.
3. Establish dependencies, relationships and ownership.
4. Define initialization, valid usage and lifecycle completion.
5. Select native implementation mechanisms according to the applicable language.
6. Prepare applicable contract documentation and verification resources.
7. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: a cohesive object design with explicit contracts and identifiable ownership.

### Select a Pattern

Prerequisite: a concrete recurring design problem or meaningful variation has been identified.

1. Determine the actual change, coordination, construction or interaction problem.
2. Compare the direct implementation with applicable [Design Patterns][design-patterns].
3. Identify the necessary roles, responsibilities and trade-offs.
4. Select the simplest approach satisfying established requirements.
5. Specify ownership, failure behavior and relevant compatibility guarantees.
6. Prepare verification of the pattern's actual behavior.
7. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: a justified design approach without unnecessary participants or speculative infrastructure.

### Extend a Contract

Prerequisite: an existing supported interface, a required extension and authorized modification scope are defined.

1. Examine existing consumers, invariants and extension requirements.
2. Determine whether the change belongs in the existing contract, an additional capability or a new independent entity.
3. Preserve unaffected behavior according to [SOLID Principles][solid-principles] and [Implementation Stability][implementation-stability].
4. Establish compatibility, lifecycle and failure requirements for the extension.
5. Update corresponding documentation and verification resources.
6. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: a coherent extension with preserved unaffected contracts or an explicitly authorized compatibility change.

### Refactor an Object Design

Prerequisite: an existing implementation, identified design problem and authorized change scope are defined.

1. Identify the concrete undesirable behavior or design constraint.
2. Establish observable contracts and current ownership boundaries.
3. Evaluate the design against applicable [Anti-Patterns][anti-patterns] and other requirements.
4. Select the smallest corrective design preserving required behavior.
5. Update affected objects, contracts, documentation and tests within the authorized scope.
6. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: an improved design addressing the actual problem while preserving unaffected responsibilities and behavior.

## Validation Criteria

| Criterion                                 | Condition                                                                                                                        |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Principles                                | Applicable requirements in [Principles][principles] are satisfied.                                                               |
| Compatibility                             | Applicable requirements in [Compatibility][compatibility] are satisfied.                                                         |
| Object-Oriented Programming Applicability | Applicable requirements in [Object-Oriented Programming Applicability][object-oriented-programming-applicability] are satisfied. |
| Fundamental OOP Principles                | Applicable requirements in [Fundamental OOP Principles][fundamental-oop-principles] are satisfied.                               |
| SOLID Principles                          | Applicable requirements in [SOLID Principles][solid-principles] are satisfied.                                                   |
| Additional Design Principles              | Applicable requirements in [Additional Design Principles][additional-design-principles] are satisfied.                           |
| Object and Class Categories               | Applicable requirements in [Object and Class Categories][object-and-class-categories] are satisfied.                             |
| Class Organization                        | Applicable requirements in [Class Organization][class-organization] are satisfied.                                               |
| Encapsulation and State                   | Applicable requirements in [Encapsulation and State][encapsulation-and-state] are satisfied.                                     |
| Identity and Value Semantics              | Applicable requirements in [Identity and Value Semantics][identity-and-value-semantics] are satisfied.                           |
| Initialization and Lifecycle              | Applicable requirements in [Initialization and Lifecycle][initialization-and-lifecycle] are satisfied.                           |
| Methods and Properties                    | Applicable requirements in [Methods and Properties][methods-and-properties] are satisfied.                                       |
| Interfaces and Abstractions               | Applicable requirements in [Interfaces and Abstractions][interfaces-and-abstractions] are satisfied.                             |
| Object Relationships                      | Applicable requirements in [Object Relationships][object-relationships] are satisfied.                                           |
| Inheritance and Polymorphism              | Applicable requirements in [Inheritance and Polymorphism][inheritance-and-polymorphism] are satisfied.                           |
| Composition and Delegation                | Applicable requirements in [Composition and Delegation][composition-and-delegation] are satisfied.                               |
| Dependencies and Dependency Injection     | Applicable requirements in [Dependencies and Dependency Injection][dependencies-and-dependency-injection] are satisfied.         |
| Design Patterns                           | Applicable requirements in [Design Patterns][design-patterns] are satisfied.                                                     |
| Anti-Patterns                             | Applicable requirements in [Anti-Patterns][anti-patterns] are satisfied.                                                         |
| Ownership and Resource Management         | Applicable requirements in [Ownership and Resource Management][ownership-and-resource-management] are satisfied.                 |
| Error Handling                            | Applicable requirements in [Error Handling][error-handling] are satisfied.                                                       |
| Concurrency and Asynchrony                | Applicable requirements in [Concurrency and Asynchrony][concurrency-and-asynchrony] are satisfied.                               |
| Serialization                             | Applicable requirements in [Serialization][serialization] are satisfied.                                                         |
| Security                                  | Applicable requirements in [Security][security] are satisfied.                                                                   |
| Performance                               | Applicable requirements in [Performance][performance] are satisfied.                                                             |
| Documentation                             | Applicable requirements in [Documentation][documentation] are satisfied.                                                         |
| Testing                                   | Applicable requirements in [Testing][testing] are satisfied.                                                                     |
| Implementation Stability                  | Applicable requirements in [Implementation Stability][implementation-stability] are satisfied.                                   |

- An unsatisfied applicable mandatory requirement MUST be recorded as a validation error.
- Validation MUST be limited to actual object-oriented responsibilities and applicable contracts.
- Absence of factories, interfaces, inheritance, patterns or classes MUST NOT be treated as a validation error when those mechanisms are unnecessary.
- Language, architectural and security requirements MUST be verified by their corresponding standards where applicable.
- Verification MUST remain within the authorized execution scope.
- Static document inspection MUST NOT be represented as executed implementation verification.
- Test, build and integration results MUST NOT be reported as successful without corresponding execution evidence.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[object-oriented-programming-applicability]: #object-oriented-programming-applicability
[selection-of-an-entity]: #selection-of-an-entity
[complexity-and-change]: #complexity-and-change
[fundamental-oop-principles]: #fundamental-oop-principles
[encapsulation]: #encapsulation
[abstraction]: #abstraction
[inheritance]: #inheritance
[polymorphism]: #polymorphism
[solid-principles]: #solid-principles
[single-responsibility]: #single-responsibility
[open-and-closed-design]: #open-and-closed-design
[liskov-substitution]: #liskov-substitution
[interface-segregation]: #interface-segregation
[dependency-inversion]: #dependency-inversion
[additional-design-principles]: #additional-design-principles
[kiss-and-yagni]: #kiss-and-yagni
[dry-and-single-source-of-truth]: #dry-and-single-source-of-truth
[cohesion-and-coupling]: #cohesion-and-coupling
[law-of-demeter]: #law-of-demeter
[design-by-contract]: #design-by-contract
[object-and-class-categories]: #object-and-class-categories
[class-organization]: #class-organization
[encapsulation-and-state]: #encapsulation-and-state
[visibility-and-access]: #visibility-and-access
[state-ownership]: #state-ownership
[invariants]: #invariants
[state-transitions]: #state-transitions
[mutability-and-exposure]: #mutability-and-exposure
[identity-and-value-semantics]: #identity-and-value-semantics
[entity-identity]: #entity-identity
[value-objects]: #value-objects
[equality-copying-and-sharing]: #equality-copying-and-sharing
[initialization-and-lifecycle]: #initialization-and-lifecycle
[construction]: #construction
[factories-and-alternative-construction]: #factories-and-alternative-construction
[use-and-shutdown]: #use-and-shutdown
[methods-and-properties]: #methods-and-properties
[operation-contracts]: #operation-contracts
[queries-and-commands]: #queries-and-commands
[properties-and-accessors]: #properties-and-accessors
[fluent-and-asynchronous-interfaces]: #fluent-and-asynchronous-interfaces
[interfaces-and-abstractions]: #interfaces-and-abstractions
[interface-design]: #interface-design
[abstraction-boundaries]: #abstraction-boundaries
[object-relationships]: #object-relationships
[inheritance-and-polymorphism]: #inheritance-and-polymorphism
[choosing-inheritance]: #choosing-inheritance
[behavioral-substitution]: #behavioral-substitution
[overriding-and-dispatch]: #overriding-and-dispatch
[extensibility]: #extensibility
[composition-and-delegation]: #composition-and-delegation
[dependencies-and-dependency-injection]: #dependencies-and-dependency-injection
[dependency-contracts]: #dependency-contracts
[dependency-injection]: #dependency-injection
[object-assembly]: #object-assembly
[design-patterns]: #design-patterns
[pattern-selection]: #pattern-selection
[creational-patterns]: #creational-patterns
[factory-method]: #factory-method
[abstract-factory]: #abstract-factory
[builder]: #builder
[prototype]: #prototype
[singleton]: #singleton
[structural-patterns]: #structural-patterns
[adapter]: #adapter
[bridge]: #bridge
[composite]: #composite
[decorator]: #decorator
[facade]: #facade
[flyweight]: #flyweight
[proxy]: #proxy
[behavioral-patterns]: #behavioral-patterns
[chain-of-responsibility]: #chain-of-responsibility
[command]: #command
[interpreter]: #interpreter
[iterator]: #iterator
[mediator]: #mediator
[memento]: #memento
[observer]: #observer
[state]: #state
[strategy]: #strategy
[template-method]: #template-method
[visitor]: #visitor
[anti-patterns]: #anti-patterns
[ownership-and-resource-management]: #ownership-and-resource-management
[ownership-contracts]: #ownership-contracts
[acquisition-and-release]: #acquisition-and-release
[references-and-retention]: #references-and-retention
[error-handling]: #error-handling
[error-contracts]: #error-contracts
[failure-guarantees]: #failure-guarantees
[handling-and-recovery]: #handling-and-recovery
[concurrency-and-asynchrony]: #concurrency-and-asynchrony
[concurrent-access]: #concurrent-access
[asynchronous-behavior]: #asynchronous-behavior
[events-and-coordination]: #events-and-coordination
[serialization]: #serialization
[security]: #security
[performance]: #performance
[documentation]: #documentation
[testing]: #testing
[behavior-verification]: #behavior-verification
[contract-and-collaboration-tests]: #contract-and-collaboration-tests
[isolation-and-lifecycle]: #isolation-and-lifecycle
[implementation-stability]: #implementation-stability
[procedures]: #procedures
[select-an-implementation-entity]: #select-an-implementation-entity
[design-an-object]: #design-an-object
[select-a-pattern]: #select-a-pattern
[extend-a-contract]: #extend-a-contract
[refactor-an-object-design]: #refactor-an-object-design
[validation-criteria]: #validation-criteria
[templates-design-decision-tmp-md]: ./templates/design-decision.tmp.md
[templates-object-contract-tmp-md]: ./templates/object-contract.tmp.md
[examples-dependencies-exm-md]: ./examples/dependencies.exm.md
[examples-entity-selection-exm-md]: ./examples/entity-selection.exm.md
[examples-lifecycle-exm-md]: ./examples/lifecycle.exm.md
[examples-ownership-exm-md]: ./examples/ownership.exm.md
[examples-pattern-selection-exm-md]: ./examples/pattern-selection.exm.md
[examples-refactoring-exm-md]: ./examples/refactoring.exm.md
[examples-state-contract-exm-md]: ./examples/state-contract.exm.md
[examples-substitution-exm-md]: ./examples/substitution.exm.md
[subtyping-reference]: https://www.cs.cmu.edu/Groups/venari/subtype-toplas.html
[patterns-reference]: https://www.pearson.com/en-us/subject-catalog/p/design-patterns-elements-of-reusable-object-oriented-software/P200000009480
