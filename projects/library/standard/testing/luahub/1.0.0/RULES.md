---
version: "1.0.0"
language: en
---

# Testing

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Compatibility][compatibility]
- [Resources][resources]
- [Testing Applicability][testing-applicability]
   - [Verification Responsibility][verification-responsibility]
   - [Risk and Scope][risk-and-scope]
   - [Verification Layers][verification-layers]
- [Test Levels and Types][test-levels-and-types]
   - [Classification][classification]
   - [Unit Testing][unit-testing]
   - [Integration Testing][integration-testing]
   - [System Testing][system-testing]
   - [End-to-End Testing][end-to-end-testing]
   - [Acceptance Testing][acceptance-testing]
   - [Functional Testing][functional-testing]
   - [Confirmation and Regression Testing][confirmation-and-regression-testing]
   - [Smoke and Readiness Testing][smoke-and-readiness-testing]
- [Test Analysis and Design][test-analysis-and-design]
   - [Test Basis][test-basis]
   - [Scenario Selection][scenario-selection]
   - [Specification-Based Techniques][specification-based-techniques]
   - [Equivalence Partitioning][equivalence-partitioning]
   - [Boundary Value Analysis][boundary-value-analysis]
   - [Decision Table Testing][decision-table-testing]
   - [State Transition Testing][state-transition-testing]
   - [Structural Techniques][structural-techniques]
   - [Property-Based and Metamorphic Testing][property-based-and-metamorphic-testing]
   - [Combinatorial and Model-Based Testing][combinatorial-and-model-based-testing]
   - [Exploratory Testing][exploratory-testing]
- [Test Cases][test-cases]
   - [Case Contract][case-contract]
   - [Naming and Organization][naming-and-organization]
   - [Arrange, Act and Assert][arrange-act-and-assert]
   - [Parameterized and Table-Driven Cases][parameterized-and-table-driven-cases]
- [Assertions and Oracles][assertions-and-oracles]
   - [Expected Results][expected-results]
   - [Assertion Design][assertion-design]
   - [State and Side Effects][state-and-side-effects]
- [Fixtures and Test Data][fixtures-and-test-data]
   - [Fixture Design][fixture-design]
   - [Test Data][test-data]
   - [Isolation of Persistent State][isolation-of-persistent-state]
- [Test Doubles][test-doubles]
   - [Choosing a Substitute][choosing-a-substitute]
   - [Behavior and Interaction Verification][behavior-and-interaction-verification]
- [Isolation and Determinism][isolation-and-determinism]
   - [State Independence][state-independence]
   - [Time and Randomness][time-and-randomness]
   - [Environment Determinism][environment-determinism]
- [Asynchronous and Concurrent Testing][asynchronous-and-concurrent-testing]
   - [Completion and Synchronization][completion-and-synchronization]
   - [Concurrency and Race Conditions][concurrency-and-race-conditions]
   - [Event and Callback Testing][event-and-callback-testing]
- [External Interactions and Integration][external-interactions-and-integration]
   - [Services and Network Boundaries][services-and-network-boundaries]
   - [Filesystem and Data Storage][filesystem-and-data-storage]
   - [External Processes and Packaging][external-processes-and-packaging]
- [User Interface Testing][user-interface-testing]
   - [Functional Interaction][functional-interaction]
   - [Visual Verification][visual-verification]
   - [Accessibility and Localization][accessibility-and-localization]
- [Non-Functional Testing][non-functional-testing]
   - [Compatibility][compatibility]
   - [Reliability and Recovery][reliability-and-recovery]
   - [Performance and Resource Usage][performance-and-resource-usage]
   - [Load, Stress and Long-Running Tests][load-stress-and-long-running-tests]
   - [Security Verification][security-verification]
- [Snapshots and Baselines][snapshots-and-baselines]
- [Coverage][coverage]
   - [Coverage Dimensions][coverage-dimensions]
   - [Coverage Targets][coverage-targets]
   - [Mutation and Fault-Based Verification][mutation-and-fault-based-verification]
- [Automation and Tooling][automation-and-tooling]
- [Execution][execution]
   - [Preparation and Authorization][preparation-and-authorization]
   - [Running Tests][running-tests]
   - [Repetition and Parallel Execution][repetition-and-parallel-execution]
- [Results and Evidence][results-and-evidence]
   - [Result Classification][result-classification]
   - [Evidence Records][evidence-records]
   - [Evaluation and Completion][evaluation-and-completion]
- [Flaky Tests and Defects][flaky-tests-and-defects]
   - [Flakiness][flakiness]
   - [Failure Investigation][failure-investigation]
- [Test Maintenance][test-maintenance]
- [Anti-Patterns][anti-patterns]
- [Documentation and Integration][documentation-and-integration]
- [Procedures][procedures]
   - [Design a Test Case][design-a-test-case]
   - [Prepare Verification for a Change][prepare-verification-for-a-change]
   - [Prepare a Regression Test][prepare-a-regression-test]
   - [Execute an Authorized Test Run][execute-an-authorized-test-run]
   - [Investigate a Failed Test][investigate-a-failed-test]
   - [Evaluate Verification Completion][evaluate-verification-completion]
- [Validation Criteria][validation-criteria]

## Terminology

| Term                  | Definition                                                                                                                 |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Test Object           | The entity, behavior, artifact or system being evaluated.                                                                  |
| Test Basis            | The authoritative requirement, contract, design or other information used to derive expected behavior.                     |
| Test Condition        | An identifiable aspect of the test object to be evaluated.                                                                 |
| Test Case             | A defined scenario with inputs, preconditions, actions and expected results.                                               |
| Test Suite            | A group of tests selected for a defined verification purpose.                                                              |
| Test Oracle           | A trusted basis or mechanism used to determine the expected outcome.                                                       |
| Assertion             | An explicit comparison of an observed outcome with an expected condition.                                                  |
| Fixture               | Controlled data, resources or environment prepared for a test.                                                             |
| Test Double           | A controlled substitute for a collaborator used during testing.                                                            |
| Unit Test             | Verification of a focused behavior unit within a controlled boundary.                                                      |
| Integration Test      | Verification of interactions between participating components or external dependencies.                                    |
| System Test           | Verification of an assembled system against its applicable requirements.                                                   |
| End-to-End Test       | Verification of a complete meaningful workflow through its relevant boundaries.                                            |
| Acceptance Test       | Verification against agreed product or stakeholder acceptance criteria.                                                    |
| Confirmation Test     | Verification that a specific reported defect no longer reproduces.                                                         |
| Regression Test       | Verification that changes have not broken previously required behavior.                                                    |
| Smoke Test            | A limited check of essential capabilities or readiness.                                                                    |
| Static Verification   | Examination of artifacts without executing the test object's program behavior.                                             |
| Dynamic Testing       | Evaluation involving execution of the test object.                                                                         |
| Exploratory Testing   | An investigative approach combining learning, test design and execution.                                                   |
| Coverage              | The extent to which explicitly selected verification items were exercised or addressed.                                    |
| Code Coverage         | Instrumented evidence of observed execution of defined program structures.                                                 |
| Boundary Value        | A value at or immediately adjacent to a relevant ordered input or state boundary.                                          |
| Equivalence Partition | A group of values expected to behave equivalently for a specified condition.                                               |
| Test Environment      | The identified runtime, configuration, tooling and resources in which a test runs.                                         |
| Deterministic Test    | A test whose outcome is reproducible under its defined controlled conditions.                                              |
| Flaky Test            | A test exhibiting inconsistent outcomes without a relevant intentional change to its test basis or inputs.                 |
| False Positive        | A reported defect or failure that does not correspond to the claimed defect.                                               |
| False Negative        | A test outcome that fails to reveal a defect within the behavior it intends to assess.                                     |
| Baseline              | A specifically identified reference artifact, state or measurement used for comparison.                                    |
| Test Run              | An execution of an identified set of tests against an identified test object and environment.                              |
| Quarantine            | Temporary explicit exclusion of an unreliable test from a selected gating decision while preserving its repair obligation. |
| Residual Risk         | Risk remaining after completed verification and other applicable controls.                                                 |

## Principles

| Principle           | Requirement                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Contract First      | Tests MUST be derived from established expected behavior and constraints.                                                 |
| Risk-Based Scope    | Verification effort MUST correspond to the consequences and likelihood of failures.                                       |
| Meaningful Evidence | Assertions MUST distinguish correct from incorrect behavior.                                                              |
| Independence        | Tests MUST NOT depend on unintended state or execution order.                                                             |
| Repeatability       | Test inputs, environments and relevant nondeterministic factors MUST be identifiable.                                     |
| Isolation           | Test effects MUST remain within their authorized and owned boundaries.                                                    |
| Simplicity          | The smallest suitable verification approach MUST take precedence over unjustified test infrastructure.                    |
| Native First        | Supported native test mechanisms MUST take precedence over unnecessary frameworks or abstractions.                        |
| Complementarity     | Static checks, tests at different levels and manual assessment MUST address their distinct verification responsibilities. |
| Failure Visibility  | Failures MUST retain sufficient evidence for diagnosis.                                                                   |
| Traceability        | Test results MUST correspond to identifiable test objects, cases and verification conditions.                             |
| Honesty             | Unexecuted, incomplete or inconclusive verification MUST NOT be reported as successful.                                   |
| Authorization       | Execution and changes to real environments MUST remain within established authorization.                                  |
| Maintainability     | Tests MUST evolve with legitimate contracts without concealing regressions.                                               |
| Data Protection     | Test data and diagnostics MUST preserve applicable privacy and security requirements.                                     |

## Compatibility

- This standard MUST govern testing independently of programming language, runtime, framework, product architecture and delivery mechanism.
- Concrete test implementation MUST follow the applicable language, official ecosystem conventions and supported tooling contracts.
- The selected architecture MUST govern the actual placement and organization of test resources.
- Project systems MUST govern registration, persistent identifiers, metadata, report formats and workflow integration.
- This standard MUST NOT prescribe one test framework, testing library, programming language, directory tree, file format or CI provider.
- The terms in this standard MUST be interpreted by verification responsibility rather than by a framework's particular category labels.
- Automated, manual and hybrid verification MUST be supported where they serve actual requirements.
- Testing rules MUST apply to small independent tools, reusable modules, applications, APIs, services and distributed systems according to their respective risks.
- A small pure function MUST NOT acquire an elaborate integration environment merely to satisfy formal test categories.
- Existing established infrastructure MUST NOT be replaced without an actual verification requirement and authorization.
- Official platform behavior and mandatory applicable external standards MUST take precedence over incompatible generic assumptions.
- Regulatory, contractual, accessibility and security verification obligations MUST be handled by the corresponding authoritative requirements.
- This standard MUST NOT be represented as certification against any external testing standard.

| Reference                                 | Responsibility                                                                  |
| ----------------------------------------- | ------------------------------------------------------------------------------- |
| [ISTQB Foundation Level][istqb-reference] | Background on test levels, design techniques, risk and test management.         |
| [NIST SSDF][ssdf-reference]               | Secure development practices, including verification for security requirements. |

## Resources

| Resource | File                                                                  |
| -------- | --------------------------------------------------------------------- |
| Template | [defect-investigation.tmp.md][templates-defect-investigation-tmp-md]  |
| Template | [manual-scenario.tmp.md][templates-manual-scenario-tmp-md]            |
| Template | [test-case.tmp.md][templates-test-case-tmp-md]                        |
| Template | [verification-scope.tmp.md][templates-verification-scope-tmp-md]      |
| Example  | [assertions.exm.md][examples-assertions-exm-md]                       |
| Example  | [async.exm.md][examples-async-exm-md]                                 |
| Example  | [boundary-values.exm.md][examples-boundary-values-exm-md]             |
| Example  | [coverage.exm.md][examples-coverage-exm-md]                           |
| Example  | [decision-table.exm.md][examples-decision-table-exm-md]               |
| Example  | [fixtures.exm.md][examples-fixtures-exm-md]                           |
| Example  | [flakiness.exm.md][examples-flakiness-exm-md]                         |
| Example  | [performance.exm.md][examples-performance-exm-md]                     |
| Example  | [regression.exm.md][examples-regression-exm-md]                       |
| Example  | [result-classification.exm.md][examples-result-classification-exm-md] |
| Example  | [state-transitions.exm.md][examples-state-transitions-exm-md]         |
| Example  | [test-double.exm.md][examples-test-double-exm-md]                     |
| Example  | [test-levels.exm.md][examples-test-levels-exm-md]                     |
| Example  | [ui-verification.exm.md][examples-ui-verification-exm-md]             |

- All examples and templates are language-neutral and describe verification behavior rather than framework-specific syntax.
- Templates MUST be completed only when corresponding information is not already maintained through an established project system.
- Example identifiers, values, expectations and status data MUST be replaced by actual project evidence before operational use.
- Illustrative scenarios MUST NOT be represented as completed verification.
- Resource filenames MUST be adapted to the established project documentation and test organization contracts.
- No resource constitutes authorization to execute tests, builds, external requests, modification of installed products or destructive operations.

## Testing Applicability

### Verification Responsibility

- New and changed implementation behavior MUST have appropriate verification resources.
- Existing verification MUST be examined before introducing redundant cases.
- A change MUST identify newly introduced behavior, affected existing contracts and relevant failure boundaries.
- Tests MUST address the observable outcomes required by the test basis.
- Verification MUST account for externally visible state, side effects, ownership and compatibility where relevant.
- Tests MUST NOT be created for purely decorative reasons or arbitrary quotas.
- Documentation-only and configuration-only changes MUST receive verification appropriate to their actual effects rather than mechanically acquire executable tests.
- A change to a critical configuration or deployment contract MUST NOT be exempted solely because it modifies no application source code.
- A test preparation obligation MUST NOT be interpreted as permission to execute tests.
- Where verification cannot be prepared or executed under existing constraints, the limitation MUST be recorded explicitly.

### Risk and Scope

- Test priority MUST reflect the consequences and likelihood of incorrect behavior.
- Critical data integrity, access control, lifecycle and irreversible operations MUST receive verification appropriate to their risk.
- Frequently used and independently important behavior MUST receive meaningful coverage.
- Edge conditions MUST be selected according to actual domain constraints.
- Regression scope MUST reflect affected dependencies and external contracts.
- Low-risk implementation details MUST NOT receive elaborate verification merely because they are easy to instrument.
- Verification scope MUST remain proportionate to the actual product and change.
- Missing evidence for important requirements MUST be identified rather than treated as implicitly covered.
- Residual risk MUST remain distinguishable from observed failures.
- Risk assessment MUST NOT be used to waive an applicable mandatory requirement without authorized resolution.

### Verification Layers

- Static inspection MUST be distinguished from testing that executes program behavior.
- Syntax, type, compilation and lint checks MUST NOT substitute for runtime behavioral verification.
- Unit tests MUST NOT be treated as proof of real external integration.
- Integration and system tests MUST NOT be used as the default mechanism for simple isolated logic when lower-cost verification suffices.
- Manual verification MUST remain appropriate when human perception, physical interaction or actual operating conditions cannot be adequately verified by automation.
- Automated verification MUST be preferred for repeatable well-defined outcomes when it provides a dependable benefit.
- Complementary verification MUST address risks not adequately covered by another layer.
- Duplicate cases across levels MUST have a meaningful additional boundary or confidence objective.

## Test Levels and Types

### Classification

| Dimension              | Examples                                                                        |
| ---------------------- | ------------------------------------------------------------------------------- |
| Level or Scope         | Unit, integration, system, end-to-end, acceptance.                              |
| Objective              | Functional, performance, security, accessibility, compatibility, reliability.   |
| Change-related Purpose | Confirmation, regression, smoke.                                                |
| Approach               | Specification-based, structure-based, exploratory, property-based, model-based. |
| Execution              | Manual, automated, hybrid.                                                      |

- A test MUST be classified according to what it actually evaluates.
- Classification dimensions MUST NOT be treated as mutually exclusive.
- A performance or regression test MUST NOT be assumed to have a particular test level.
- A test MUST NOT be relabeled as integration or end-to-end merely because its execution is slow.
- Categories that are not applicable MUST NOT be created as empty organizational placeholders.
- Actual directory and registration classifications MUST follow applicable project contracts.

### Unit Testing

- A unit test MUST focus on a cohesive behavior boundary and its observable contract.
- The boundary MUST contain the logic necessary to produce the result being evaluated.
- Unrelated external dependencies MUST be isolated or replaced when their presence would make the case nondeterministic or unable to identify the focused behavior.
- Native deterministic collaborators MUST NOT be mocked solely because they are separate functions or classes.
- Tests MUST verify relevant result values, state changes, errors, invariants and side-effect contracts.
- An isolated unit MUST NOT be assumed to mean exactly one function, method or class.
- A unit test MUST NOT rely on external services, production data or machine-specific state unintentionally.
- Unit verification MUST NOT assert incidental private implementation details without a meaningful contractual or structural objective.
- Tests MUST remain small enough that their failures can be diagnosed predictably.

### Integration Testing

- An integration test MUST identify the real participating boundaries being evaluated.
- Interaction behavior MUST be verified using relevant implementations or clearly identified controlled substitutes.
- A test using a substitute MUST NOT claim proof of the replaced external implementation.
- Integration scenarios MUST verify applicable data transformation, serialization, configuration, protocol behavior and error translation.
- Integration tests involving resources MUST define ownership, setup, isolation and cleanup.
- Real dependencies MUST use an authorized test environment.
- Unavailability of a required integration MUST be reported as a blocked or incomplete verification rather than a passing substitute result.
- Verification involving a local database, process, package or service MUST distinguish its environment from production.
- Partial integration tests MUST identify boundaries excluded from the scenario.

### System Testing

- A system test MUST evaluate an assembled system or a specifically defined system configuration.
- Required system dependencies and environment assumptions MUST be identifiable.
- The scenario MUST target externally meaningful system behavior.
- Internal mocks or omitted components MUST be disclosed when they affect the evidence.
- A system test MUST verify relevant configuration, initialization, recovery and interactions rather than only isolated module output.
- Test data and environmental effects MUST remain authorized.
- A successful system test MUST NOT imply that every deployment configuration was evaluated.

### End-to-End Testing

- An end-to-end scenario MUST represent a complete meaningful workflow from its established entry point to its intended outcome.
- The actual start, participating boundaries and observed final state MUST be defined.
- Intermediate checks MUST be added when needed to distinguish the reason for an unsuccessful workflow.
- External systems replaced by test doubles MUST be identified.
- An end-to-end test MUST NOT be created for every small branch that is adequately covered at a lower level.
- Real-world or installed-product behavior MUST NOT be claimed if the scenario starts through an alternate internal-only route.
- The test MUST verify the actual externally observable result, not only that a command or API invocation returned successfully.
- End-to-end suites MUST remain limited to meaningful workflows and risks.

### Acceptance Testing

- Acceptance tests MUST be derived from agreed acceptance criteria.
- Acceptance criteria MUST identify the behavior or outcome relevant to the stakeholder or product contract.
- Technical checks MUST NOT be substituted for an acceptance requirement involving user-facing or operational behavior.
- Acceptance evidence MUST identify the tested configuration and any relevant exclusions.
- Subjective judgments MUST have an established review basis, such as a visual reference or agreed quality criterion.
- A successful automated suite MUST NOT be represented as user or stakeholder acceptance without the corresponding approval or evidence.
- Acceptance sign-off MUST follow the applicable project workflow.

### Functional Testing

- Functional tests MUST verify specified behavior independently of incidental implementation choices.
- Valid input, invalid input and relevant state transitions MUST be considered.
- Expected outputs MUST be derived from the contract rather than copied from current implementation output.
- Required side effects and absence of forbidden side effects MUST both be evaluated.
- An operation's success indication MUST NOT replace verification of the actual functional result.
- Functional cases MUST account for relevant input ordering, configuration and boundary conditions.
- Functional testing MUST NOT be limited to a favorable ordinary scenario.

### Confirmation and Regression Testing

- A reported defect MUST have a reproducible scenario or another credible verification approach identifying the affected contract.
- Confirmation MUST demonstrate that the specific previous failure no longer occurs under relevant conditions.
- Regression verification MUST evaluate previously required behavior affected by the change.
- A defect-fixing change MUST preserve the reproduction case as an automated regression test when practical and appropriate.
- A manual reproduction MUST remain documented when automation is infeasible or disproportionate.
- A regression test MUST assert the intended behavior rather than reproduce an implementation detail of the fix.
- A failure observed before the fix MUST NOT be fabricated when the previous implementation was not executed.
- Fix verification MUST distinguish the prepared test from observed pre-fix failure and post-fix success.
- A confirmation result MUST NOT be represented as comprehensive regression coverage.

### Smoke and Readiness Testing

- A smoke suite MUST contain a limited set of essential readiness or core-behavior checks.
- Smoke failure MUST identify which fundamental capability remains unavailable.
- Smoke success MUST NOT imply full functional, performance or acceptance verification.
- Readiness checks MUST distinguish component availability from actual usable behavior when relevant.
- A health endpoint MUST NOT be treated as proof that all underlying workflows operate correctly.
- An artifact startup check MUST use the intended artifact or explicitly identify a substitute.
- Smoke suites MUST remain focused and fast relative to the relevant environment.

## Test Analysis and Design

### Test Basis

- Each test MUST have an identifiable behavior, requirement, contract or risk being evaluated.
- Expected outcomes MUST originate from the authoritative basis.
- Ambiguous or conflicting requirements MUST be resolved before treating one behavior as the mandatory expected result.
- Current output MUST NOT become the expected result solely because the implementation produces it.
- A characterization test used to preserve existing behavior MUST distinguish observed behavior from an approved requirement.
- Preconditions MUST distinguish configuration, fixture state and accepted input constraints.
- Test scope MUST identify important dependencies and side effects.
- A test MUST NOT claim to verify a requirement it does not actually exercise.

### Scenario Selection

- A test case MUST verify a coherent scenario or clearly identified family of equivalent scenarios.
- Test inputs MUST exercise meaningful conditions rather than arbitrary values.
- Positive cases MUST establish correct supported behavior.
- Negative cases MUST establish handling of invalid or prohibited operations.
- Boundary cases MUST evaluate values or states adjacent to actual constraints.
- Failure cases MUST evaluate meaningful dependency, resource or operation failures.
- Combined scenarios MUST be selected where interactions between inputs or states can change behavior.
- Independent scenarios MUST remain separately diagnosable.
- Repeated checks MUST represent additional conditions or risks rather than duplicate equivalent assertions without purpose.
- Exhaustive enumeration MUST NOT be required when a justified representative selection provides appropriate evidence.

### Specification-Based Techniques

- Specification-based tests MUST derive cases from defined inputs, decisions, state transitions and observable outputs.
- Implementation changes that preserve behavior MUST NOT unnecessarily invalidate these tests.
- Equivalence partitions MUST represent cases expected to behave alike under the specific contract being evaluated.
- Ordered input boundaries MUST include the relevant values at and next to each constraint.
- Decision combinations MUST account for independently significant conditions.
- State-transition tests MUST account for initial state, triggering action, resulting state and invalid transitions.
- Cases MUST identify constraints and exclusions when some combinations cannot occur.
- Representative coverage MUST NOT be reported as exhaustive.

### Equivalence Partitioning

- Partition sets MUST reflect the actual accepted and rejected categories for the selected condition.
- Partitions MUST be distinguishable and nonempty within their stated domain.
- Each material valid and invalid partition MUST have representative verification where applicable.
- A value selected from a partition MUST exercise the corresponding behavior rather than an unrelated validation rule that blocks it first.
- Inputs with distinct validation paths MUST NOT be merged merely because their high-level failure result is similar.
- Interaction between multiple partitions MUST be considered where it changes expected behavior.
- Partition choices MUST be updated when the authoritative domain contract changes.

### Boundary Value Analysis

- Boundary tests MUST be used for ordered ranges, sizes, counts, time limits and other relevant discrete or continuous constraints.
- The exact inclusive or exclusive nature of the boundary MUST be established.
- Cases MUST exercise values on both sides of each material boundary where those values are representable.
- Empty, singleton, minimum and maximum conditions MUST be considered where they affect the contract.
- Arithmetic overflow, precision, rounding and conversion boundaries MUST be considered when applicable.
- Preconditions of the input representation MUST be respected; impossible values MUST be verified at the boundary that can actually receive them.
- Boundary testing MUST NOT assume every numeric type has the same width, rounding or representable range.
- A boundary result MUST verify the actual effect rather than only the absence of an exception.

### Decision Table Testing

- A decision table MUST identify conditions and corresponding actions when combinations govern behavior.
- Valid combinations MUST be distinguishable from impossible, irrelevant and prohibited combinations.
- The expected result for each selected rule MUST follow the authoritative behavior.
- Consolidated rows MUST preserve meaningful distinctions between conditions.
- Important denied or rejected combinations MUST NOT be omitted in favor of only successful combinations.
- Exhaustive combination testing MUST be limited to problems whose size and risk justify it.
- Higher-order interactions MUST be tested when pairwise or individual checks cannot cover the relevant concern.

### State Transition Testing

- A test MUST identify the initial state, event, resulting state and expected outputs where behavior depends on lifecycle.
- Supported transitions MUST be verified according to their importance.
- Unsupported transitions MUST verify the defined failure and the resulting state.
- Repeated events MUST be evaluated where idempotency or duplication affects behavior.
- Failure, cancellation and recovery transitions MUST be included when they are part of the lifecycle.
- Intermediate state MUST be distinguished from committed observable state.
- Transition sequences MUST account for history when the outcome depends on earlier actions.
- A test MUST NOT assume it exercises a transition if required preconditions prevented that transition from occurring.

### Structural Techniques

- Structural verification MUST be used when internal decisions, branches, error paths or resource lifetimes need additional evidence.
- Structural coverage MUST serve an established verification objective rather than force brittle tests of incidental implementation.
- A structural test MUST preserve meaningful assertions about results or internal invariants.
- Executing a line without checking behavior MUST NOT be represented as proof of correctness.
- Unreachable or defensive code MUST be treated according to actual reachability and risk rather than demanded artificially for a coverage number.
- Instrumented results MUST follow [Coverage][coverage].
- Structural checks MUST NOT substitute for specification-based cases that expose missing behavior.

### Property-Based and Metamorphic Testing

- Property-based testing MUST establish meaningful properties derived from actual contracts.
- The valid input generator MUST respect the stated domain or explicitly target invalid values.
- Generated cases MUST be reproducible from retained examples, seeds or equivalent artifacts.
- A universal property MUST NOT be asserted beyond its actual domain.
- Metamorphic verification MUST define a justified relationship between the outputs for transformed inputs.
- Relations MUST account for ordering, rounding, side effects and other conditions that invalidate apparent equivalence.
- Failing generated input MUST remain available for diagnosis and regression verification.
- Property-based methods MUST complement, not replace, concrete examples that express important domain expectations.

### Combinatorial and Model-Based Testing

- Combinatorial testing MUST select input factors, possible values and constraints according to actual interaction risks.
- Pairwise coverage MUST NOT be represented as exhaustive or sufficient for all higher-order combinations.
- Model-based testing MUST use a model with a defined relationship to the authoritative behavior.
- The model MUST NOT duplicate the implementation in a way that reproduces the same defects without an independent basis.
- Generated transition sequences MUST remain reproducible and bounded.
- Model disagreements MUST be investigated as potential test-basis, model or implementation errors.
- Additional generation infrastructure MUST be introduced only when its value justifies maintenance.
- Coverage of model states or input combinations MUST identify the exact denominator.

### Exploratory Testing

- Exploratory sessions MUST have a defined objective, relevant environment and authorized scope.
- Investigation MUST record significant scenarios, observations and reproduction evidence.
- Exploration MUST NOT be represented as complete systematic coverage of all requirements.
- Unexpected findings MUST be distinguished from observations that comply with the contract.
- Exploration involving external state MUST remain within the same isolation and authorization rules as scripted testing.
- Valuable findings MUST be converted into repeatable verification where practical.
- A manual session MUST NOT claim that unobserved scenarios passed.

## Test Cases

### Case Contract

| Element         | Responsibility                                         |
| --------------- | ------------------------------------------------------ |
| Name            | Identifies the behavior or scenario.                   |
| Basis           | Identifies the relevant requirement, contract or risk. |
| Preconditions   | Establishes required starting state.                   |
| Input           | Specifies values or conditions being exercised.        |
| Action          | Identifies the operation or interaction performed.     |
| Expected Result | Defines the outcome and significant effects to verify. |
| Cleanup         | Restores or releases owned resources when required.    |

- A test MUST contain the information required to reproduce and evaluate its scenario.
- Executable tests MUST express inputs, actions and assertions directly where they already provide sufficient documentation.
- Additional prose or metadata MUST NOT duplicate readable test implementation without an established need.
- Case identifiers and registration formats MUST follow the applicable project test system.
- Expected outcomes MUST be specific enough to distinguish relevant failures.
- A case MUST identify applicable external prerequisites.
- Cases with destructive effects MUST identify the authorized target and recovery requirements.
- An expected failure MUST distinguish product behavior from test-infrastructure failure.

### Naming and Organization

- Test names MUST describe the relevant behavior, condition and expected outcome when needed for clarity.
- Naming syntax and file placement MUST follow the applicable language, framework and architecture standards.
- A name MUST NOT imply broader coverage than the assertions actually provide.
- A test name MUST NOT rely solely on opaque numbering when meaningful behavior naming is possible.
- Related tests MUST be grouped by a cohesive verification responsibility.
- Shared helpers MUST remain within their actual ownership scope.
- Independent tests MUST NOT share a mutable fixture implicitly.
- Tests MUST NOT be split into separate files solely to achieve an arbitrary file count.
- Test resources MUST remain distinguishable from production assets.

### Arrange, Act and Assert

- Test setup MUST establish the required preconditions before evaluation.
- The action MUST exercise the behavior identified by the case.
- Assertions MUST evaluate the intended result and relevant side effects.
- The Arrange-Act-Assert structure, or an equivalent explicit scenario structure, MUST remain discernible where it improves comprehension.
- Mechanical phase comments MUST NOT be inserted when the structure is already obvious.
- Preconditions that can fail MUST be handled distinctly from the product behavior under verification.
- A test MUST NOT accidentally verify the setup helper instead of the intended operation.
- Assertions MUST occur after the relevant behavior has completed.
- Tests involving meaningful workflows MUST NOT be forced into one invocation when multiple actions are required.
- Cleanup MUST execute even when assertions fail.

### Parameterized and Table-Driven Cases

- Parameterization MUST be used for a coherent shared behavior with varying inputs when it improves clarity and coverage.
- Each case MUST have identifiable inputs and expected outcomes.
- Failing individual rows MUST be diagnosable.
- A parameter table MUST NOT hide distinct testing responsibilities inside excessive conditional branches.
- Shared fixtures MUST be reset or isolated between cases.
- Expected values MUST NOT be calculated from the same uncertain behavior being tested.
- Cases with distinct preconditions or failure semantics MUST remain separate when combining them obscures the scenario.
- Parameterization MUST NOT inflate meaningless case counts.

## Assertions and Oracles

### Expected Results

- The oracle MUST be sufficiently independent of the behavior being evaluated.
- Expected values MUST follow the authoritative test basis.
- The same implementation under test MUST NOT be executed twice merely to obtain and compare its own expected output.
- A reference implementation MUST have an established reliability and compatibility basis.
- A golden output MUST be reviewed and versioned according to its authoritative contract.
- Approximate expected results MUST specify acceptable tolerance and its reason.
- Unspecified ordering, timestamps or identifiers MUST be compared according to the actual contract.
- Comparing a subset of a result MUST NOT conceal important required fields or side effects.
- If an expected behavior cannot be determined, the case MUST remain unresolved rather than invent a passing result.

### Assertion Design

- Assertions MUST verify facts relevant to the scenario.
- A test MUST fail when any required expectation is not satisfied.
- Assertions MUST NOT be omitted merely because the absence of an exception looks successful.
- No-throw checks MUST be used only when absence of failure is itself the relevant contract.
- Multiple assertions MUST remain acceptable when they verify one cohesive outcome.
- Tests MUST NOT be divided mechanically to enforce exactly one assertion per case.
- Assertion diagnostics MUST identify expected and actual conditions where possible.
- Broad truthiness checks MUST NOT replace precise comparison when false, zero or empty values have different semantics.
- Error assertions MUST distinguish the expected error from unrelated setup or infrastructure failures.
- An assertion MUST NOT be weakened merely to make a previously failing test pass.
- A retry or fallback MUST NOT suppress an observed assertion failure.
- Checks of interactions MUST assert required contract behavior rather than incidental invocation order.

### State and Side Effects

- Tests MUST verify meaningful state changes and unchanged state where the contract requires either.
- A returned success value MUST NOT replace verification of the required externally observable effect.
- A failed mutation MUST be checked for preservation, partial state or recovery according to its contract.
- A test MUST verify forbidden side effects when their absence is an important requirement.
- Event assertions MUST identify the expected event and appropriate publication conditions.
- Effects that occur asynchronously MUST be observed after the relevant completion boundary.
- A test MUST NOT assume immediate propagation when the authoritative system guarantees eventual consistency instead.
- Unrelated incidental log output MUST NOT be treated as the primary correctness oracle unless logs are themselves the contract.

## Fixtures and Test Data

### Fixture Design

- Fixtures MUST establish the smallest meaningful valid starting state.
- Test setup MUST be reproducible and independent of prior execution.
- Fixtures MUST NOT silently perform unrelated environment changes.
- Shared fixture definitions MUST preserve explicit per-test ownership of mutable state.
- Expensive shared fixtures MUST have a documented isolation and reset contract where used.
- A fixture failure MUST be distinguishable from failure of the test object's behavior.
- Fixture ownership MUST identify acquisition and release responsibilities.
- Cleanup MUST execute after success, assertion failure and applicable setup failure.
- Cleanup MUST remove only resources owned by the test.
- A fixture MUST NOT obscure inputs or conditions that are essential to understanding a scenario.

### Test Data

- Synthetic, minimal and representative data MUST take precedence when it satisfies the scenario.
- Test data MUST contain values needed to exercise actual behavior rather than unrelated incidental content.
- Personal, confidential or production data MUST NOT be copied into test fixtures without an authorized and protected handling contract.
- Where realistic data shape is required, sanitization MUST preserve the relevant behavior without exposing unrelated private information.
- Credentials and tokens MUST be synthetic, scoped to approved test systems or obtained through authorized secret mechanisms.
- Tests MUST NOT contain real reusable secrets in source or public artifacts.
- Data generators MUST preserve stated domain constraints unless intentionally testing invalid input.
- Large or malformed inputs MUST remain within authorized resource and safety limits.
- Shared reference data MUST have a defined version, provenance and format.
- Temporary generated values needed to reproduce a failure MUST remain identifiable.

### Isolation of Persistent State

- Tests mutating files, databases, registries, settings or remote resources MUST use isolated approved targets.
- Test-generated identifiers or namespaces MUST prevent collisions with unrelated data.
- Cleanup MUST verify target ownership and authorized containment.
- Production and persistent user data MUST NOT be treated as disposable fixtures.
- A transactional rollback strategy MUST account for effects outside the transaction boundary.
- A database reset MUST NOT be executed against an unverified environment.
- Restoring an existing shared state MUST preserve concurrent legitimate changes or require controlled exclusive access.
- Failures during cleanup MUST be reported and MUST NOT silently erase the original test outcome.
- A shared test environment MUST NOT depend on undocumented state left by previous runs.

## Test Doubles

### Choosing a Substitute

| Role  | Responsibility                                                           |
| ----- | ------------------------------------------------------------------------ |
| Dummy | Supplies a required value that is not meaningfully used in the scenario. |
| Stub  | Provides controlled responses to selected collaborator operations.       |
| Fake  | Implements a simplified but working version of a capability.             |
| Spy   | Records relevant interactions for later verification.                    |
| Mock  | Supports verification of expected interactions with a collaborator.      |

The terminology describes roles rather than mandatory framework classes. Concrete tools can combine these roles.

- A test double MUST replace a meaningful dependency boundary only when controllability, isolation or cost justifies it.
- A real deterministic collaborator MUST remain appropriate when it provides the required behavior without unwanted effects.
- The chosen substitute MUST reproduce the relevant contract rather than all internals of the replaced dependency.
- A test MUST NOT mock the behavior it claims to verify.
- Substitution MUST NOT conceal a real integration that remains necessary for confidence.
- The number of doubles MUST remain proportionate to the actual dependency boundary.
- Test-specific adapters MUST NOT become production architecture solely to satisfy an unnecessary mocking preference.
- A mock, stub or fake MUST NOT be represented as evidence that the actual external system works.

### Behavior and Interaction Verification

- A substitute MUST return values and failures compatible with the real contract relevant to the test.
- A fake used across many cases MUST have verification of its meaningful behavior or contract consistency when drift would undermine results.
- Spies and mocks MUST verify interactions only when those interactions are part of the required outcome or important side-effect boundary.
- Interaction tests MUST NOT prescribe incidental call sequences unrelated to behavior.
- A mocked operation that succeeds without changing state MUST NOT be used to claim real persistence or installation.
- Default responses MUST NOT silently satisfy an unconfigured critical interaction.
- Fault behavior MUST represent a credible failure of the replaced dependency.
- Resource ownership and cleanup expectations MUST remain consistent with the substitute's contract.

## Isolation and Determinism

### State Independence

- Individual tests MUST be capable of execution independently of unrelated tests.
- Sequential steps within one meaningful scenario MUST be distinguished from accidental dependencies between independent cases.
- Test order MUST NOT be used to transfer hidden state.
- Global mutable state MUST be isolated, reset or deliberately scoped.
- Singleton instances, caches and static registries MUST NOT leak changed state between independent tests.
- Environment variables, process settings and global preferences modified by tests MUST be restored where appropriate.
- Tests MUST NOT require an unrelated user's running application, session or local configuration unless that environment is the explicit approved test object.
- A test MUST identify its required execution context where concurrency, permissions or platform facilities matter.

### Time and Randomness

- Time-dependent behavior MUST be verified using a controlled clock or an appropriate explicit time window when practical.
- A test MUST NOT depend on incidental wall-clock time, timezone or calendar settings.
- Date boundaries, clock changes and timezones MUST be evaluated when required by the contract.
- Randomized testing MUST retain inputs, seeds or equivalent reproduction information.
- A fixed seed MUST NOT be represented as full determinism where scheduling, external systems or other random sources remain uncontrolled.
- Generated randomness MUST exercise meaningful inputs under bounded conditions.
- Cryptographic randomness MUST NOT be weakened in production merely to simplify a test.
- Timing-sensitive tests MUST distinguish expected deadlines from arbitrary test-host speed assumptions.

### Environment Determinism

- Relevant runtime, dependency, locale, encoding and configuration assumptions MUST be identifiable.
- Test results MUST NOT rely on incidental installed components or untracked local changes.
- Tests MUST use explicit resource paths according to the project architecture.
- Portable tests MUST NOT assume platform-specific ordering, separator or filesystem behavior unless that behavior is the test target.
- Test environments MUST reproduce material production constraints where the verification claim depends on them.
- An unavailable required capability MUST be explicitly reported rather than silently bypassed.
- External responses MUST be controlled or treated as real integration results according to the scenario.
- Test cleanup MUST preserve unrelated environment state.

## Asynchronous and Concurrent Testing

### Completion and Synchronization

- Asynchronous tests MUST await, observe or otherwise verify the relevant completion condition.
- Scheduling work MUST NOT be represented as verifying its completed outcome.
- Tests MUST use condition-based synchronization where available rather than arbitrary sleep durations.
- All waiting MUST have a defined bound where noncompletion is possible.
- Timeout failures MUST preserve meaningful evidence about the unfinished operation.
- Owned tasks, workers, subscriptions and processes MUST be stopped or released after the scenario.
- A default framework timeout MUST NOT substitute for an operation-specific deadline when that deadline is the contract.
- Completion of an internal signal MUST NOT prove an external state change unless the signal contract guarantees it.

### Concurrency and Race Conditions

- Concurrent tests MUST identify the shared state and interleaving conditions relevant to the contract.
- Synchronization barriers or controlled scheduling MUST be used when needed to exercise a specific race deterministically.
- Tests MUST verify lost updates, duplicate processing, stale results or other actual concurrency risks where applicable.
- Stress repetitions MUST NOT be represented as exhaustive proof of race freedom.
- Concurrent test workers MUST isolate their mutable fixtures.
- Relevant cancellation, timeout, shutdown and retry interactions MUST be evaluated.
- A failure occurring under concurrency MUST retain relevant task identity, ordering or reproduction context.
- Parallel test execution MUST NOT be enabled unless test independence and resource capacity permit it.
- Tests MUST NOT broaden mutation or termination scope merely to make worker cleanup easier.

### Event and Callback Testing

- Tests MUST identify the event, required payload and publication condition.
- The expected observation order MUST correspond to the actual delivery contract.
- Tests MUST verify missing, duplicate, late or rejected events when relevant.
- Event handling MUST be verified against current state when stale messages can occur.
- Subscriptions MUST be created and removed within owned test scope.
- A callback invoked by a helper MUST NOT be represented as proof of actual external event delivery.
- A timeout waiting for a notification MUST distinguish non-delivery from an unrelated setup failure.

## External Interactions and Integration

### Services and Network Boundaries

- Real service tests MUST identify endpoint, environment and authorized credentials.
- Tests MUST NOT contact production or third-party systems solely because their URL is present in configuration.
- Request and response contracts MUST verify meaningful status, data, headers or effects as applicable.
- A successful transport result MUST NOT substitute for semantic response validation.
- Relevant timeout, rejection, malformed response and dependency availability cases MUST be covered.
- Simulated service failures MUST be identified as simulated rather than real outages.
- Rate limits, shared quotas and cost constraints MUST be respected.
- Recorded responses MUST be sanitized and kept consistent with the contract.
- An unavailable external service MUST NOT cause a test to silently exercise an unrelated substitute and report real integration success.

### Filesystem and Data Storage

- Storage verification MUST use an identified real or simulated storage boundary.
- Tests MUST evaluate relevant validation, persistence, retrieval, consistency and failure effects.
- Atomic visibility MUST NOT be represented as proven crash durability without suitable evidence.
- Migration scenarios MUST verify old-to-new state, preserved required data and recovery behavior where applicable.
- Destructive storage tests MUST use controlled isolated data and verified targets.
- Tests MUST consider malformed or unsupported persistent data where the contract requires protection.
- Transaction, concurrency and constraint behavior MUST be verified using the relevant storage mechanism when real behavior is claimed.
- Replacing storage with an in-memory fake MUST NOT prove actual storage constraints or transactional semantics.
- Cleanup MUST preserve unrelated files, records and user settings.

### External Processes and Packaging

- Tests MUST identify the executable, artifact, version and relevant configuration being evaluated.
- Native process exit codes MUST be interpreted according to their established contract.
- Process output MUST NOT be treated as proof of a required installed or persisted effect without corresponding observation.
- Tests MUST verify expected command arguments and boundary cases where argument transport affects behavior.
- Installed-product tests MUST distinguish the installed artifact from source or development execution.
- Packaging verification MUST check required contents, profile and artifact identity when those are the verification objective.
- Mocking a signing, installation or shell operation MUST NOT prove the real operation.
- Resource and process cleanup MUST target only owned or explicitly authorized objects.
- Tests MUST NOT publish, install, modify machine trust or terminate unrelated applications without explicit authorization.

## User Interface Testing

### Functional Interaction

- UI tests MUST verify meaningful user-visible actions and outcomes.
- Selectors and interaction targets MUST rely on stable supported identifiers or semantics when available.
- Incidental visual tree structure MUST NOT become a test dependency unless that structure is the contract.
- The test MUST verify the result of an action rather than merely that an input event was dispatched.
- Focus, keyboard navigation, disabled states and relevant interaction boundaries MUST be considered.
- Loading, empty, error and recovery states MUST be tested when required.
- Modal behavior and navigation MUST preserve the actual user interaction contract.
- An internal event injection MUST NOT be represented as coverage of an actual user input route if the routes differ.
- UI tests MUST account for supported display size, scaling, text length, input devices and platform differences where material.
- Waiting for UI readiness MUST use observable conditions rather than uncontrolled delays.
- UI test teardown MUST restore owned windows and temporary settings.

### Visual Verification

- Visual baselines MUST correspond to approved design or established expected output.
- Captures MUST identify relevant dimensions, scale, theme, locale and configuration.
- Dynamic content MUST be controlled or masked only when it is irrelevant to the visual requirement.
- Image comparison tolerances MUST correspond to authorized acceptable differences.
- A screenshot difference MUST be assessed against its actual expected behavior.
- Snapshots MUST NOT be updated solely to remove a failure without reviewing the visual change.
- Screenshots MUST NOT substitute for behavioral or accessibility verification.
- A capture of internal rendering data MUST NOT be represented as a capture of actual visible output.
- Manual review MUST remain necessary for visual qualities not adequately captured by automated comparison.
- User-facing captures MUST avoid unrelated private content.

### Accessibility and Localization

- Accessibility tests MUST evaluate the applicable documented accessibility requirements.
- Keyboard access, focus order, semantic labels, state announcements and interaction alternatives MUST be considered where relevant.
- Automated accessibility findings MUST NOT be represented as full conformance proof.
- Manual verification MUST address required perceptual and interaction behaviors not reliably assessed automatically.
- Localization tests MUST account for supported languages, text direction, formatting and layout constraints where applicable.
- Translation completeness MUST NOT be represented as proof of linguistic quality or actual runtime display.
- Text expansion and dynamic content MUST be verified for supported presentation constraints.
- Accessibility and localization results MUST identify relevant environment and language context.

## Non-Functional Testing

### Compatibility

- Compatibility tests MUST derive their environment matrix from actual declared support.
- Runtime versions, platform variants, architectures, configuration profiles and relevant dependency combinations MUST be considered.
- A scenario verified in one environment MUST NOT be represented as verified across untested environments.
- Representative combinations MUST have a documented selection rationale when exhaustive testing is infeasible.
- Minimum supported versions MUST be evaluated when compatibility claims require them.
- Unsupported environments MUST remain distinguishable from supported environments with failed tests.
- Tests MUST assess migration, interoperability and update behavior where those are product requirements.
- Compatibility exclusions MUST be recorded with their impact.

### Reliability and Recovery

- Reliability tests MUST evaluate meaningful failure and recovery behavior under controlled conditions.
- Faults MUST be injected only within authorized isolated boundaries.
- Recovery tests MUST verify the resulting state and ability to continue appropriate operations.
- Restart, interrupted operations and partial failures MUST be included when persistence or lifecycle guarantees depend on them.
- Retried operations MUST be checked for duplicate effects when repetition can cause inconsistent state.
- Backup existence MUST NOT be treated as proof of successful restoration.
- Restoration and rollback MUST be verified through actual relevant recovery scenarios before their success is claimed.
- Resilience MUST NOT be inferred from nominal operation success alone.
- Failure simulations MUST NOT be represented as evidence of actual infrastructure failure handling beyond the exercised mechanism.

### Performance and Resource Usage

- Performance testing MUST define the measured behavior, target artifact and measurement boundary.
- Measurements MUST use representative workloads and identifiable environment conditions.
- Relevant load, data size, warm-up, caching and concurrency conditions MUST be recorded.
- Latency, throughput, memory, CPU or other metrics MUST identify units and measurement method.
- Aggregate metrics MUST identify sample count and relevant distribution when variability matters.
- A single favorable observation MUST NOT be presented as reliable general performance evidence.
- Comparisons MUST use comparable workloads and environments or disclose meaningful differences.
- Thresholds MUST originate from actual requirements or approved baselines.
- Test-host contention and measurement overhead MUST be considered.
- Microbenchmarks MUST NOT be represented as complete application performance evidence.
- Measurement fixtures MUST avoid uncontrolled external activity where it invalidates the comparison.
- Optimization claims MUST identify the observed evidence and relevant limitations.

### Load, Stress and Long-Running Tests

- Load tests MUST represent a defined expected workload and observation interval.
- Stress tests MUST identify their intended limits, safety boundaries and recovery conditions.
- Long-running tests MUST identify duration, sampling and resource-retention criteria.
- Resource consumption MUST remain within the authorized environment and service limits.
- Tests MUST NOT target an external service with disruptive traffic without explicit permission.
- Termination and abort conditions MUST be established before intentionally increasing load.
- Failure at an intentionally extreme condition MUST be interpreted against the actual expected behavior.
- Recovery after stress MUST be verified when resilience is part of the requirement.
- A completed finite workload MUST NOT be represented as proof of indefinite stability.

### Security Verification

- Security verification MUST be derived from actual security requirements and trust boundaries.
- Security tests MUST remain within expressly authorized systems, data and capabilities.
- Verification of access control MUST include permitted and denied behavior where applicable.
- Input and output security properties MUST be verified at the relevant actual boundary.
- Tests MUST verify appropriate failure behavior without disclosing unrelated confidential information.
- Security verification MUST consider relevant authentication, authorization, session, resource ownership and data integrity contracts.
- Scanner output MUST be assessed in context rather than treated as proof of either exploitability or complete safety.
- Controlled substitutes MUST NOT be represented as proof of real deployed security controls.
- Security testing MUST follow applicable security standards and authorized assessment procedures.
- Tests MUST NOT disable a required protection to obtain an apparent successful result.
- A security test suite MUST NOT be represented as proving absence of all vulnerabilities.

## Snapshots and Baselines

- A snapshot or golden reference MUST represent an intentionally accepted output contract.
- Snapshot approval MUST be based on review of meaningful content or observable output.
- Generated reference data MUST be distinguishable from actual current output.
- Snapshot comparisons MUST normalize irrelevant nondeterministic values only where this preserves the intended verification.
- A snapshot MUST NOT contain unrelated confidential data.
- A snapshot MUST NOT replace precise assertions where a small explicit expected result is clearer.
- Large snapshots MUST be limited to cases whose reference value justifies maintenance.
- Baseline updates MUST identify the authorized behavior or presentation change.
- Failed snapshots MUST NOT be re-recorded automatically solely to produce passing tests.
- Historical measurements MUST remain identifiable when used for comparison.
- Baseline differences MUST be evaluated using actual comparable conditions.
- Missing baselines MUST NOT be fabricated from unexplained current behavior.

## Coverage

### Coverage Dimensions

| Dimension                     | Question Answered                                                                         |
| ----------------------------- | ----------------------------------------------------------------------------------------- |
| Requirement Coverage          | Which identified requirements have corresponding verification evidence or prepared cases? |
| Scenario Coverage             | Which selected behavior conditions and risks are exercised?                               |
| Boundary Coverage             | Which selected relevant boundary values are exercised?                                    |
| State and Transition Coverage | Which defined states or transitions are exercised?                                        |
| Statement or Line Coverage    | Which instrumented executable statements or lines were observed?                          |
| Branch or Decision Coverage   | Which defined control-flow alternatives were observed?                                    |
| Condition Coverage            | Which individual condition outcomes were observed?                                        |
| Environment Coverage          | Which selected supported environments were evaluated?                                     |

- Coverage MUST identify its unit, denominator, scope and evidence source.
- Prepared coverage MUST be distinguished from observed execution coverage.
- Requirements with written tests MUST NOT be represented as successfully verified before relevant execution.
- Instrumentation MUST correspond to the exact tested implementation and configuration.
- Code coverage MUST NOT be treated as proof of correct assertions, complete requirements or freedom from defects.
- One hundred percent coverage of a selected metric MUST NOT be represented as universally exhaustive testing.
- Different coverage metrics MUST NOT be combined into an unexplained percentage.
- Generated, vendor or unreachable code exclusions MUST have a specific justification.
- Unexecuted branches MUST be assessed according to actual risk and reachability.
- Coverage reports MUST NOT conceal excluded or uninstrumented areas.

### Coverage Targets

- Coverage targets MUST correspond to project risk, requirements and actual meaningful verification needs.
- A universal numeric coverage threshold MUST NOT be prescribed for all products or languages.
- Established thresholds MUST be applied according to their real scope and definition.
- Improvement in a metric MUST NOT be obtained by weakening assertions or introducing meaningless cases.
- A decrease in coverage after a change MUST be evaluated for actual loss of evidence.
- Critical behavior MUST receive appropriate verification even if a global coverage threshold is already satisfied.
- A low-risk untested line MUST NOT automatically require an artificial test of incidental behavior.
- Unsupported metrics MUST NOT be estimated or fabricated from unrelated observations.
- Coverage gaps MUST be identified and handled according to their risk and the authorized workflow.

### Mutation and Fault-Based Verification

- Mutation testing MUST be used only when its additional evidence justifies execution and maintenance costs.
- Mutations MUST represent identified or tool-defined behavioral changes.
- A surviving mutation MUST be investigated in the context of equivalent behavior, unreachable paths, missing cases or weak assertions.
- Mutant counts MUST distinguish killed, surviving, equivalent where established, invalid and unexecuted mutations.
- Fault-based verification MUST preserve the intended normal implementation and operate on controlled artifacts or isolated conditions.
- A mutation score MUST NOT be represented as proof of absence of defects.
- Mutations MUST NOT be applied silently to authoritative production source or published artifacts.
- Execution of mutation tools MUST require the applicable authorization.

## Automation and Tooling

- Test automation MUST be introduced according to repeatability, risk, maintenance costs and actual verification needs.
- Existing established frameworks MUST be reused when they satisfy the contract.
- Tools MUST be selected for supported language, platform and environment capabilities.
- A new test framework MUST NOT be introduced solely because another framework is common in a different project.
- Automated cases MUST remain deterministic where their test basis permits it.
- Manual checks MUST remain appropriate for interactions requiring human assessment or unavailable automation capabilities.
- Automation code MUST follow applicable source and security standards.
- Test tooling MUST NOT modify production behavior solely to make assertions easier.
- Test-only hooks MUST have controlled scope and MUST NOT undermine production guarantees.
- Tools MUST distinguish failures, skipped checks and infrastructure errors according to their actual result contracts.
- Test execution MUST NOT silently install tools, download dependencies or modify machine configuration without authorization.
- Tool configuration and analyzer suppressions MUST remain deliberate and narrowly scoped.
- Automated test reports MUST preserve evidence rather than replace all results with a generic success message.
- Continuous integration triggers MUST follow the authorized project workflow; this standard MUST NOT impose a CI provider or pipeline.

## Execution

### Preparation and Authorization

- Test creation, static review, build, dynamic execution and acceptance MUST remain distinct activities.
- Tests MUST be prepared for changed behavior according to applicable requirements.
- Running tests, builds, analyzers, external probes and mutation tools MUST follow the established authorization and workflow.
- A request to create or modify a test MUST NOT automatically authorize its execution or external effects.
- Authorization MUST identify the appropriate scope when operations involve real external systems, security-sensitive changes, costs or destructive effects.
- The test object, selected cases, environment and necessary configuration MUST be identified before execution.
- Prerequisites MUST be checked or clearly established.
- Tests MUST NOT silently alter the target artifact to make it pass.
- Unavailable prerequisites MUST be reported rather than bypassed through unrelated environments.
- Test inputs and expected outcomes MUST remain identifiable for subsequent diagnosis.

### Running Tests

- Execution MUST use the intended test object and environment.
- The selected suite or case set MUST correspond to the verification purpose.
- Tests MUST remain within authorized time, resource and external access boundaries.
- Execution MUST preserve actual failure output.
- Test-runner exit status MUST be interpreted according to its documented contract.
- A successful runner exit MUST NOT alone prove that relevant tests were discovered or executed.
- Empty discovery, skipped cases and filtered suites MUST remain visible where they affect the verification claim.
- Test runs MUST NOT use indefinite retries to obtain a favorable result.
- Execution MUST stop or be controlled where continuing presents an unauthorized risk, destructive effect or invalid environment.
- Cleanup MUST follow the ownership contract even after interrupted execution.
- Partial runs MUST preserve the completed evidence and identify incomplete cases.

### Repetition and Parallel Execution

- Repeated runs MUST have an established purpose, such as confirmation, reliability assessment or flakiness diagnosis.
- Repetition MUST NOT conceal earlier failures.
- Retries MUST be bounded and their results MUST remain distinguishable from first-attempt success.
- Parallel execution MUST preserve case isolation and authorized resource limits.
- Shared dependencies MUST support concurrent test use or be explicitly separated.
- A test suite requiring serialized execution MUST identify the actual reason.
- Result ordering MUST NOT imply test dependency unless the scenario itself requires sequence.
- Separate configurations and artifact variants MUST remain identifiable across runs.
- Cancellation MUST terminate only owned operations according to their applicable cleanup contract.

## Results and Evidence

### Result Classification

The following conceptual states MUST remain distinguishable. Concrete identifiers and serialization belong to the project test system.

| State                | Meaning                                                                                                           |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Passed               | The case completed and all applicable expected conditions were satisfied.                                         |
| Failed               | Execution observed a violation of the expected test contract.                                                     |
| Blocked              | A required prerequisite prevented meaningful execution.                                                           |
| Skipped              | The case was deliberately not executed under an explicit selection or skip condition.                             |
| Not Run              | No execution evidence exists for the case.                                                                        |
| Inconclusive         | Execution occurred, but the available observation cannot justify a pass or fail conclusion.                       |
| Infrastructure Error | Test tooling, setup, environment or evidence collection failed independently of a demonstrated product violation. |
| Cancelled            | Execution was interrupted before a complete applicable outcome.                                                   |

- A result MUST retain its actual meaning regardless of the labels supported by a particular runner.
- Only completed applicable expectations MUST justify a passed result.
- Infrastructure failure MUST be distinguished from an observed product defect where evidence permits.
- A blocked, skipped, cancelled, inconclusive or unexecuted case MUST NOT be counted as passed.
- A rerun MUST NOT erase the original observed outcome.
- A failing expected assertion MUST NOT be reclassified as infrastructure error without supporting evidence.
- A suite with no executed relevant cases MUST NOT be reported as verified.
- A partially successful run MUST identify its incomplete or failing evidence.
- A test declared in documentation MUST NOT be represented as executed merely because it exists.

### Evidence Records

- A claimed execution result MUST identify the tested implementation or artifact, environment, case selection and observed outcome.
- Results MUST preserve relevant runner output, failure context or equivalent evidence.
- Information needed to reproduce a failure MUST be retained where available.
- Time, duration and metrics MUST use their actual observed values and appropriate units.
- Screenshots, traces and logs MUST correspond to the reported run.
- A screenshot or log from a different version MUST NOT be used as proof of the current version's behavior.
- Evidence collected through a substitute MUST identify that limitation.
- Missing observations MUST remain explicitly unknown.
- Sensitive values MUST be protected or redacted without falsifying the evidence.
- Evidence persistence, identifiers and report paths MUST follow applicable project systems.

### Evaluation and Completion

- Completion criteria MUST derive from established scope, acceptance requirements and risk.
- Evaluation MUST compare actual results against required verification and acceptance conditions.
- Failed, blocked and incomplete mandatory conditions MUST remain visible.
- Coverage, performance and environment limitations MUST be stated where they affect interpretation.
- A successful selected suite MUST NOT be generalized beyond its actual scope.
- A test result MUST NOT substitute for required stakeholder or release approval.
- Accepted residual risk MUST identify the authorized decision rather than imply verification success.
- A failed test MUST NOT be ignored because numerous unrelated tests passed.
- Test counts MUST identify the counting unit and not inflate results by confusing assertions, parameter rows, suites and independently executed cases.
- Required checks MUST NOT be claimed as passed when they remain unexecuted.
- A completion summary MUST reflect actual evidence and unresolved limitations.

## Flaky Tests and Defects

### Flakiness

- Inconsistent outcomes MUST be investigated rather than normalized as acceptable ordinary behavior.
- Potential causes MUST include uncontrolled time, shared state, concurrent access, external dependencies and incorrect readiness assumptions.
- A flaky test MUST NOT be reported as reliably passing after one favorable rerun.
- A retry MUST preserve prior failures and identify the reason for repetition.
- Quarantine MUST be explicit, limited and associated with a repair obligation.
- Quarantine MUST NOT silently remove critical verification from acceptance requirements.
- Alternative evidence or a residual-risk decision MUST be established where quarantine leaves an important gap.
- Repair MUST address the underlying nondeterminism rather than indiscriminately increase delays or timeouts.
- Tests MUST be restored to normal verification when their reliability is established within the applicable workflow.

### Failure Investigation

- A failed case MUST preserve the original evidence before unnecessary environment changes.
- Investigation MUST distinguish a product defect, invalid expectation, fixture defect, tooling issue and unavailable prerequisite.
- The smallest relevant reproduction MUST be identified when possible.
- Changes to test expectations MUST follow the actual contract rather than desired green status.
- A defect report MUST identify observed behavior, expected behavior, relevant environment and reproduction information where available.
- Error messages or screenshots MUST NOT be altered to make results appear more favorable.
- A defect MUST NOT be declared fixed solely because a test was added or modified.
- Confirmation and regression verification MUST follow their respective responsibilities.
- Unresolved intermittent defects MUST remain visible as such.

## Test Maintenance

- Tests MUST track authorized changes to behavior and public contracts.
- Tests covering unaffected behavior MUST NOT be removed or weakened merely because a refactor causes failures.
- A test MUST be updated when its expectation genuinely conflicts with an authorized changed contract.
- A changed expectation MUST have a reason traceable to that contract change.
- Obsolete tests MUST be removed or replaced when the associated behavior is intentionally retired and no compatibility requirement remains.
- A removed case MUST NOT silently eliminate important regression coverage.
- Test duplication MUST be reduced when cases verify the same condition without additional meaningful evidence.
- Shared fixtures and helpers MUST remain cohesive and understandable.
- Tests MUST NOT become a second implementation of complex business logic without an independent oracle reason.
- Test refactoring MUST preserve scenario meaning and meaningful assertions.
- Test tooling updates MUST preserve discovery, reporting and verification semantics or identify the changes.
- Generated and third-party test resources MUST NOT be rewritten outside their established maintenance contract.
- Verification status MUST remain accurate after test maintenance; previous results MUST NOT be reused indiscriminately for changed cases.

## Anti-Patterns

A symptom MUST be evaluated in context. The presence of a particular technique MUST NOT by itself be treated as a testing defect.

| Anti-Pattern                    | Diagnostic Condition                                                                | Expected Correction                                                         |
| ------------------------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Assertion-Free Test             | Execution occurs but meaningful results are not evaluated.                          | Add checks of the actual contract.                                          |
| Self-Confirming Oracle          | Expected output is calculated from the same possibly defective implementation.      | Derive the expectation independently.                                       |
| Coverage Theater                | Cases increase metrics without checking important behavior.                         | Target requirements, risks and meaningful assertions.                       |
| Excessive Mocking               | Tests verify invented collaborator calls instead of observable behavior.            | Retain real deterministic logic and substitute actual boundaries.           |
| Brittle Interaction Test        | Minor internal refactoring breaks assertions on incidental interactions.            | Assert required external behavior.                                          |
| Order Dependence                | Tests require state left by unrelated earlier tests.                                | Establish independent fixtures.                                             |
| Sleep-Based Synchronization     | Fixed delays substitute for observing readiness or completion.                      | Use bounded condition-based waiting.                                        |
| Hidden Retries                  | Earlier failures disappear behind a favorable retry.                                | Preserve all attempts and investigate inconsistency.                        |
| Permanent Quarantine            | Unreliable tests are excluded indefinitely without an owned repair path.            | Resolve the cause and restore required coverage.                            |
| Snapshot Approval by Default    | Baselines are regenerated whenever output changes.                                  | Review and approve legitimate changes explicitly.                           |
| Test Logic Duplication          | The test copies complex production rules and shares potential defects.              | Use independent specifications, representative examples or trusted oracles. |
| Production Fixture              | Tests assume actual user or production data is disposable.                          | Isolate approved test data and targets.                                     |
| Test-Only Production Bypass     | Required checks are disabled to make tests easier.                                  | Use legitimate controlled dependencies and authorized test contexts.        |
| Silent Empty Suite              | No relevant case executes but a successful tool exit is reported as verification.   | Check discovery, selection and actual execution evidence.                   |
| Hidden Environment Substitution | A real integration is replaced while results still claim real execution.            | Identify the substitute and report missing evidence.                        |
| Mega-Test                       | Unrelated scenarios are combined so failures cannot identify the affected behavior. | Separate coherent scenarios and retain necessary workflow sequence.         |

- An anti-pattern MUST be assessed according to its actual detrimental consequences.
- Corrective work MUST target the cause rather than introduce unnecessary infrastructure.
- Mocking, snapshots, retries and integration fixtures MUST remain legitimate when their actual contracts justify them.
- A verification requirement MUST NOT be removed solely because its existing implementation exhibits an anti-pattern.
- Refactoring MUST preserve meaningful evidence and applicable test scope.

## Documentation and Integration

- Test descriptions MUST identify expected behavior and important preconditions.
- Source-level test documentation MUST follow the applicable language and framework conventions.
- Significant manual procedures MUST be reproducible from their documented setup, actions and expected observations.
- Tests involving external resources MUST document required environment, authorization and cleanup boundaries.
- Test organization, identifiers, registration and persistent report contracts MUST follow the applicable testing system.
- This standard MUST NOT create a competing project test registry, test metadata schema or reporting file contract.
- Test reports MUST preserve actual outcome semantics defined in [Results and Evidence][results-and-evidence].
- Documentation MUST identify limitations, unsupported environments and unexecuted verification when relevant.
- Test evidence MUST NOT be replaced with unverifiable general statements.
- Documentation MUST NOT duplicate readable test code or authoritative project data unnecessarily.
- Updates MUST preserve traceability between actual behavior and verification.
- Test results MUST NOT be represented as release publication or product acceptance without the corresponding evidence.

## Procedures

### Design a Test Case

Prerequisite: the test object, authoritative behavior and applicable constraints are identified.

1. Select the behavior, requirement or risk to evaluate.
2. Select the least complex appropriate test level and approach.
3. Derive meaningful input conditions and expected outcomes using [Test Analysis and Design][test-analysis-and-design].
4. Establish preconditions, action, assertions and cleanup boundaries.
5. Identify external dependencies and required isolation.
6. Implement or document the case using the established project mechanisms.
7. Evaluate applicable [Validation Criteria][validation-criteria] within authorization.

Result: a reproducible test case with a meaningful independent oracle and appropriate scope.

### Prepare Verification for a Change

Prerequisite: the requested change, affected contracts and authorized implementation scope are defined.

1. Identify changed behavior and important previously required behavior.
2. Examine existing tests and identify relevant missing coverage.
3. Add or update cases for the new, changed and affected behavior.
4. Establish relevant fixtures, expected outcomes and environment requirements.
5. Identify required checks that are not currently executable or authorized.
6. Evaluate applicable [Validation Criteria][validation-criteria] without claiming unexecuted results.

Result: verification resources corresponding to the change, with actual execution status identified.

### Prepare a Regression Test

Prerequisite: the reported defect, expected contract and meaningful reproduction conditions are identified.

1. Determine the affected behavior and relevant starting state.
2. Reproduce the reported scenario in a test definition.
3. Establish an expectation that distinguishes the defect from correct behavior.
4. Prepare the appropriate isolated case and any necessary real integration scenario.
5. When authorized, verify the previous failure and corrected outcome if both versions are available.
6. Preserve the case and record actual evidence according to [Confirmation and Regression Testing][confirmation-and-regression-testing].

Result: a repeatable defect-focused verification case and an accurate account of observed results.

### Execute an Authorized Test Run

Prerequisite: the selected tests, environment, artifact and execution authorization are established.

1. Verify relevant prerequisites and authorized targets.
2. Prepare isolated fixtures and required tool configuration.
3. Execute only the authorized verification selection.
4. Observe actual results, failures, skipped cases and interruptions.
5. Release owned resources according to the test contracts.
6. Evaluate and report evidence according to [Results and Evidence][results-and-evidence].

Result: identifiable execution evidence with preserved failures, limitations and cleanup status.

### Investigate a Failed Test

Prerequisite: an observed failure or unreliable result and authorized investigation scope are available.

1. Preserve the existing failure evidence.
2. Identify the expected and actual outcome, test object and relevant environment.
3. Distinguish product, expectation, fixture, tooling and infrastructure causes.
4. Prepare the smallest meaningful reproduction.
5. Apply an authorized correction to the appropriate owner.
6. Prepare or perform authorized confirmation and regression verification.
7. Retain the actual verification status and unresolved limitations.

Result: an identified or explicitly unresolved cause with reproducible evidence and appropriate corrective actions.

### Evaluate Verification Completion

Prerequisite: the relevant verification scope, acceptance requirements and available results are identified.

1. Compare actual case results with the established scope.
2. Identify failed, blocked, skipped, inconclusive, cancelled and unexecuted requirements.
3. Assess coverage, environment and measurement limitations.
4. Identify remaining risk and required additional evidence.
5. Record the outcome without treating incomplete checks as successful.
6. Refer any required acceptance or release decision to its authorized workflow.

Result: a truthful verification assessment identifying completed evidence and outstanding work.

## Validation Criteria

| Criterion                             | Condition                                                                                                                |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Principles                            | Applicable requirements in [Principles][principles] are satisfied.                                                       |
| Compatibility                         | Applicable requirements in [Compatibility][compatibility] are satisfied.                                                 |
| Testing Applicability                 | Applicable requirements in [Testing Applicability][testing-applicability] are satisfied.                                 |
| Test Levels and Types                 | Applicable requirements in [Test Levels and Types][test-levels-and-types] are satisfied.                                 |
| Test Analysis and Design              | Applicable requirements in [Test Analysis and Design][test-analysis-and-design] are satisfied.                           |
| Test Cases                            | Applicable requirements in [Test Cases][test-cases] are satisfied.                                                       |
| Assertions and Oracles                | Applicable requirements in [Assertions and Oracles][assertions-and-oracles] are satisfied.                               |
| Fixtures and Test Data                | Applicable requirements in [Fixtures and Test Data][fixtures-and-test-data] are satisfied.                               |
| Test Doubles                          | Applicable requirements in [Test Doubles][test-doubles] are satisfied.                                                   |
| Isolation and Determinism             | Applicable requirements in [Isolation and Determinism][isolation-and-determinism] are satisfied.                         |
| Asynchronous and Concurrent Testing   | Applicable requirements in [Asynchronous and Concurrent Testing][asynchronous-and-concurrent-testing] are satisfied.     |
| External Interactions and Integration | Applicable requirements in [External Interactions and Integration][external-interactions-and-integration] are satisfied. |
| User Interface Testing                | Applicable requirements in [User Interface Testing][user-interface-testing] are satisfied.                               |
| Non-Functional Testing                | Applicable requirements in [Non-Functional Testing][non-functional-testing] are satisfied.                               |
| Snapshots and Baselines               | Applicable requirements in [Snapshots and Baselines][snapshots-and-baselines] are satisfied.                             |
| Coverage                              | Applicable requirements in [Coverage][coverage] are satisfied.                                                           |
| Automation and Tooling                | Applicable requirements in [Automation and Tooling][automation-and-tooling] are satisfied.                               |
| Execution                             | Applicable requirements in [Execution][execution] are satisfied.                                                         |
| Results and Evidence                  | Applicable requirements in [Results and Evidence][results-and-evidence] are satisfied.                                   |
| Flaky Tests and Defects               | Applicable requirements in [Flaky Tests and Defects][flaky-tests-and-defects] are satisfied.                             |
| Test Maintenance                      | Applicable requirements in [Test Maintenance][test-maintenance] are satisfied.                                           |
| Anti-Patterns                         | Applicable requirements in [Anti-Patterns][anti-patterns] are satisfied.                                                 |
| Documentation and Integration         | Applicable requirements in [Documentation and Integration][documentation-and-integration] are satisfied.                 |

- An unsatisfied applicable requirement MUST be treated as a validation error or explicitly unresolved verification gap, according to the established workflow.
- Requirements MUST be evaluated according to actual test responsibility and risk.
- Absence of an unnecessary test category, framework, mock, fixture or infrastructure MUST NOT be treated as a violation.
- Tests, builds, analyzers and external operations MUST NOT be executed outside authorized scope.
- Examples, prepared tests, static checks and executed behavioral results MUST NOT be represented as interchangeable evidence.
- Unexecuted or incomplete verification MUST NOT be reported as passed.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[compatibility]: #compatibility
[resources]: #resources
[testing-applicability]: #testing-applicability
[verification-responsibility]: #verification-responsibility
[risk-and-scope]: #risk-and-scope
[verification-layers]: #verification-layers
[test-levels-and-types]: #test-levels-and-types
[classification]: #classification
[unit-testing]: #unit-testing
[integration-testing]: #integration-testing
[system-testing]: #system-testing
[end-to-end-testing]: #end-to-end-testing
[acceptance-testing]: #acceptance-testing
[functional-testing]: #functional-testing
[confirmation-and-regression-testing]: #confirmation-and-regression-testing
[smoke-and-readiness-testing]: #smoke-and-readiness-testing
[test-analysis-and-design]: #test-analysis-and-design
[test-basis]: #test-basis
[scenario-selection]: #scenario-selection
[specification-based-techniques]: #specification-based-techniques
[equivalence-partitioning]: #equivalence-partitioning
[boundary-value-analysis]: #boundary-value-analysis
[decision-table-testing]: #decision-table-testing
[state-transition-testing]: #state-transition-testing
[structural-techniques]: #structural-techniques
[property-based-and-metamorphic-testing]: #property-based-and-metamorphic-testing
[combinatorial-and-model-based-testing]: #combinatorial-and-model-based-testing
[exploratory-testing]: #exploratory-testing
[test-cases]: #test-cases
[case-contract]: #case-contract
[naming-and-organization]: #naming-and-organization
[arrange-act-and-assert]: #arrange-act-and-assert
[parameterized-and-table-driven-cases]: #parameterized-and-table-driven-cases
[assertions-and-oracles]: #assertions-and-oracles
[expected-results]: #expected-results
[assertion-design]: #assertion-design
[state-and-side-effects]: #state-and-side-effects
[fixtures-and-test-data]: #fixtures-and-test-data
[fixture-design]: #fixture-design
[test-data]: #test-data
[isolation-of-persistent-state]: #isolation-of-persistent-state
[test-doubles]: #test-doubles
[choosing-a-substitute]: #choosing-a-substitute
[behavior-and-interaction-verification]: #behavior-and-interaction-verification
[isolation-and-determinism]: #isolation-and-determinism
[state-independence]: #state-independence
[time-and-randomness]: #time-and-randomness
[environment-determinism]: #environment-determinism
[asynchronous-and-concurrent-testing]: #asynchronous-and-concurrent-testing
[completion-and-synchronization]: #completion-and-synchronization
[concurrency-and-race-conditions]: #concurrency-and-race-conditions
[event-and-callback-testing]: #event-and-callback-testing
[external-interactions-and-integration]: #external-interactions-and-integration
[services-and-network-boundaries]: #services-and-network-boundaries
[filesystem-and-data-storage]: #filesystem-and-data-storage
[external-processes-and-packaging]: #external-processes-and-packaging
[user-interface-testing]: #user-interface-testing
[functional-interaction]: #functional-interaction
[visual-verification]: #visual-verification
[accessibility-and-localization]: #accessibility-and-localization
[non-functional-testing]: #non-functional-testing
[reliability-and-recovery]: #reliability-and-recovery
[performance-and-resource-usage]: #performance-and-resource-usage
[load-stress-and-long-running-tests]: #load-stress-and-long-running-tests
[security-verification]: #security-verification
[snapshots-and-baselines]: #snapshots-and-baselines
[coverage]: #coverage
[coverage-dimensions]: #coverage-dimensions
[coverage-targets]: #coverage-targets
[mutation-and-fault-based-verification]: #mutation-and-fault-based-verification
[automation-and-tooling]: #automation-and-tooling
[execution]: #execution
[preparation-and-authorization]: #preparation-and-authorization
[running-tests]: #running-tests
[repetition-and-parallel-execution]: #repetition-and-parallel-execution
[results-and-evidence]: #results-and-evidence
[result-classification]: #result-classification
[evidence-records]: #evidence-records
[evaluation-and-completion]: #evaluation-and-completion
[flaky-tests-and-defects]: #flaky-tests-and-defects
[flakiness]: #flakiness
[failure-investigation]: #failure-investigation
[test-maintenance]: #test-maintenance
[anti-patterns]: #anti-patterns
[documentation-and-integration]: #documentation-and-integration
[procedures]: #procedures
[design-a-test-case]: #design-a-test-case
[prepare-verification-for-a-change]: #prepare-verification-for-a-change
[prepare-a-regression-test]: #prepare-a-regression-test
[execute-an-authorized-test-run]: #execute-an-authorized-test-run
[investigate-a-failed-test]: #investigate-a-failed-test
[evaluate-verification-completion]: #evaluate-verification-completion
[validation-criteria]: #validation-criteria
[templates-defect-investigation-tmp-md]: ./templates/defect-investigation.tmp.md
[templates-manual-scenario-tmp-md]: ./templates/manual-scenario.tmp.md
[templates-test-case-tmp-md]: ./templates/test-case.tmp.md
[templates-verification-scope-tmp-md]: ./templates/verification-scope.tmp.md
[examples-assertions-exm-md]: ./examples/assertions.exm.md
[examples-async-exm-md]: ./examples/async.exm.md
[examples-boundary-values-exm-md]: ./examples/boundary-values.exm.md
[examples-coverage-exm-md]: ./examples/coverage.exm.md
[examples-decision-table-exm-md]: ./examples/decision-table.exm.md
[examples-fixtures-exm-md]: ./examples/fixtures.exm.md
[examples-flakiness-exm-md]: ./examples/flakiness.exm.md
[examples-performance-exm-md]: ./examples/performance.exm.md
[examples-regression-exm-md]: ./examples/regression.exm.md
[examples-result-classification-exm-md]: ./examples/result-classification.exm.md
[examples-state-transitions-exm-md]: ./examples/state-transitions.exm.md
[examples-test-double-exm-md]: ./examples/test-double.exm.md
[examples-test-levels-exm-md]: ./examples/test-levels.exm.md
[examples-ui-verification-exm-md]: ./examples/ui-verification.exm.md
[istqb-reference]: https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/
[ssdf-reference]: https://pages.nist.gov/nccoe-devsecops/example-implementation-1-2/appendix-c.html
