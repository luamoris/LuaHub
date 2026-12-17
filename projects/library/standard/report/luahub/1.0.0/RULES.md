---
version: "1.0.0"
language: en
---

# Report

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Report Structure][report-structure]
- [Result States][result-states]
- [Accuracy and Verifiability][verification]
- [Final State][final-state]
- [Historical Integrity][historical-integrity]
- [Minimalism][minimalism]
- [Procedures][procedures]
   - [Create a Report][create-report]
   - [Correct a Report][correct-report]
- [Validation Criteria][validation]

## Terminology

| Term           | Definition                                                                                                                   |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Report         | A document recording completed work, results or the state of a subject at a specific point in time or over a defined period. |
| Scope          | The extent of work or verification covered by a report.                                                                      |
| Result         | The outcome of a performed action.                                                                                           |
| Evidence       | Information supporting a stated result.                                                                                      |
| Verification   | Assessment of a result against established requirements.                                                                     |
| Deviation      | A departure from established requirements or an approved plan.                                                               |
| Resolved Issue | An issue whose resolution has been confirmed.                                                                                |
| Open Issue     | An issue that remains unresolved or whose resolution has not been confirmed.                                                 |
| Blocker        | An obstacle preventing work from continuing or being completed.                                                              |

## Principles

| Principle            | Requirement                                                                                                       |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Accuracy             | A report MUST reflect the actual results of the work.                                                             |
| Objectivity          | Conclusions MUST be based on available facts.                                                                     |
| Verifiability        | Results MUST comply with [Accuracy and Verifiability][verification].                                              |
| Traceability         | Essential results MUST have an identifiable relationship with their corresponding tasks, requirements or actions. |
| Completeness         | A report MUST contain all essential results, including negative outcomes.                                         |
| Transparency         | Issues, limitations and deviations MUST be identified explicitly.                                                 |
| Temporal Context     | A report MUST have a defined temporal context.                                                                    |
| Final State          | Results MUST comply with [Final State][final-state].                                                              |
| Historical Integrity | A report MUST be preserved according to [Historical Integrity][historical-integrity].                             |
| Minimalism           | Content MUST comply with [Minimalism][minimalism].                                                                |
| Actionability        | Necessary further actions MUST be defined unambiguously.                                                          |

## Report Structure

Reports MUST use applicable sections from the following table in the specified order.

| Section              | Purpose                                                                                |
| -------------------- | -------------------------------------------------------------------------------------- |
| Scope                | The extent of completed work, analysis or verification.                                |
| Objectives           | Established objectives and expected results.                                           |
| Summary              | A concise overview of the work and the overall outcome.                                |
| Actions              | Essential actions performed.                                                           |
| Changes              | Implemented changes and affected resources.                                            |
| Results              | Outcomes in relation to the established objectives.                                    |
| Resolved Issues      | Identified and resolved issues.                                                        |
| Test Results         | Results of executed tests, their scope and status.                                     |
| Verification Results | Results of builds, checks, validation, static analysis and other verification methods. |
| Evidence             | Supporting materials and references to result sources.                                 |
| Deviations           | Departures from requirements or the approved plan.                                     |
| Open Issues          | Issues that remain unresolved upon completion of the work.                             |
| Limitations          | Limitations of the completed work and the reliability of its results.                  |
| Blockers             | Obstacles restricting further execution of the work.                                   |
| Pending Work         | Required or planned work that remains incomplete.                                      |
| Recommendations      | Justified further actions beyond the completed work.                                   |

- Section selection MUST be determined by the report purpose and applicable contract.
- Sections MUST retain their relative order regardless of the number of sections used.
- Each section MUST have a distinct semantic purpose.
- Non-applicable sections MUST be omitted unless required by the contract.
- Essential information MUST NOT be omitted solely to reduce the report size.
- Information MUST NOT be duplicated in full across multiple sections.
- Specific formats, mandatory sections and additional requirements MUST be defined by specialized report contracts.

## Result States

States MUST reflect the actual execution of actions and verification of their results.

| State          | Meaning                                                          |
| -------------- | ---------------------------------------------------------------- |
| Completed      | The action has been performed.                                   |
| Passed         | The executed check completed successfully.                       |
| Failed         | The action or check completed unsuccessfully.                    |
| Partial        | The work has been partially completed.                           |
| Blocked        | Execution is restricted by an existing obstacle.                 |
| Not Executed   | The action or check has not been performed.                      |
| Not Verified   | The result has not been confirmed by the necessary verification. |
| Not Applicable | The action or check is not applicable.                           |

- States MUST correspond to actual results.
- Execution of an action MUST be distinguished from successful verification of its result.
- Execution and verification states MUST be specified separately when they differ.
- The `Completed` state MUST NOT imply the `Passed` state.
- The specific representation of states MUST be defined by the report contract.

## Accuracy and Verifiability

- Stated results MUST be based on actions, observations or checks that actually occurred.
- Conclusions MUST be limited to the scope of the performed work.
- Essential results MUST be accompanied by available evidence or references to it.
- Quantitative results MUST correspond to the data actually obtained.
- Test results MUST reflect the tests actually executed, their scope and their outcomes.
- Other verification results MUST reflect the checks actually performed and their outcomes.
- Unexecuted or incomplete checks required to confirm a result MUST be identified explicitly.
- Prepared but unexecuted tests MUST NOT be reported as passed.
- Unverified results MUST NOT be presented as verified.
- Partial verification MUST NOT be presented as complete verification.
- The absence of detected issues MUST NOT be presented as proof that no issues exist.
- Reports MUST NOT contain fabricated actions, results, metrics or evidence.

## Final State

A final report MUST reflect the state of the work at the time of its completion.

- Identified issues MUST be classified according to their final state.
- Resolved and verified issues MUST be included in the `Resolved Issues` section.
- Unresolved issues and issues whose resolution has not been confirmed MUST be included in the `Open Issues` section.
- Implemented but unverified fixes MUST be identified explicitly.
- When checks are repeated, final results MUST reflect the latest applicable verification and correspond to the current state of the verified subject.
- Essential differences between the initial and final states MUST be summarized when necessary to understand the result.
- Resolved issues MUST NOT be presented as requiring further correction.
- Intermediate errors and unsuccessful attempts MUST NOT be included in the final report unless they affect the final result or have independent significance.
- The final state MUST NOT conceal existing issues, limitations or incomplete work.

## Historical Integrity

- A completed report MUST preserve information about the state of its subject at the point in time or during the period it describes.
- Subsequent changes to the documented subject MUST be recorded in new reports when their documentation is necessary.
- Factual errors in a completed report MUST be corrected according to the applicable contract while preserving information about the nature of the correction.
- Report corrections MUST be distinguished from changes to the documented historical state.
- Subsequent resolution of issues MUST NOT alter the factual results of previously completed checks.
- Historical results MUST NOT be presented as confirmation of the current state without corresponding verification.

Report storage, modification, versioning and removal MUST comply with applicable contracts and project permissions.

## Minimalism

- A report MUST contain the minimum sufficient amount of information required to understand the result.
- Performed actions and implemented changes MUST be described at the level of detail necessary to understand their purpose and consequences.
- Detailed logs, source data and supplementary materials MUST be referenced unless their full inclusion is required by the contract.
- A report MUST NOT become a sequential description of every intermediate action.
- A report MUST NOT contain unjustified assessments, internal reasoning or insignificant details.
- Reducing report content MUST NOT result in the loss of essential results, issues or limitations.

## Procedures

### Create a Report

Prerequisite: the report purpose, scope and temporal context are defined, and the necessary results are available.

1. Determine the final state according to [Final State][final-state].
2. Determine action and result states according to [Result States][result-states].
3. Verify result accuracy according to [Accuracy and Verifiability][verification].
4. Select applicable sections according to [Report Structure][report-structure].
5. Establish the content according to [Minimalism][minimalism].
6. Verify compliance with [Validation Criteria][validation].

Result: an accurate, verifiable and non-redundant report reflecting the actual results of the work.

### Correct a Report

Prerequisite: an error in a completed report has been identified, and its correction is permitted by the applicable contract.

1. Identify the incorrect information and corresponding evidence.
2. Establish the correct historical state.
3. Apply the necessary corrections according to [Historical Integrity][historical-integrity].
4. Record the nature of the correction according to the report contract.
5. Verify that unaffected information has been preserved.
6. Verify compliance with [Validation Criteria][validation].

Result: a corrected report with preserved historical integrity.

## Validation Criteria

| Criterion            | Condition                                                                          |
| -------------------- | ---------------------------------------------------------------------------------- |
| Principles           | All applicable [Principles][principles] are satisfied.                             |
| Structure            | Section selection and order comply with [Report Structure][report-structure].      |
| Result States        | States comply with [Result States][result-states].                                 |
| Verification         | Results comply with [Accuracy and Verifiability][verification].                    |
| Final State          | Final information complies with [Final State][final-state].                        |
| Historical Integrity | Historical information complies with [Historical Integrity][historical-integrity]. |
| Minimalism           | Content complies with [Minimalism][minimalism].                                    |
| Contract             | The report complies with its applicable contract.                                  |

- Failure to satisfy an applicable mandatory requirement MUST be treated as a validation error.
- Unexecuted checks MUST NOT be reported as successful.

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[report-structure]: #report-structure
[result-states]: #result-states
[verification]: #accuracy-and-verifiability
[final-state]: #final-state
[historical-integrity]: #historical-integrity
[minimalism]: #minimalism
[procedures]: #procedures
[create-report]: #create-a-report
[correct-report]: #correct-a-report
[validation]: #validation-criteria
