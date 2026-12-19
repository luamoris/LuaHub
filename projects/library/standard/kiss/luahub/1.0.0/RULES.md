---
version: "1.0.0"
language: en
---

# KISS

## Contents

- [Terminology][terminology]
- [Principles][principles]
- [Limitations][limitations]
- [Decision-Making Procedure][decision-making]
- [Validation Criteria][validation]

## Terminology

| Term            | Definition                                                                                    |
| --------------- | --------------------------------------------------------------------------------------------- |
| KISS            | Keep It Simple, Stupid — a principle of minimizing unnecessary solution complexity.           |
| Complexity      | The difficulty of understanding, implementing, using and maintaining a solution.              |
| Source of Truth | The single authoritative source of data or requirements.                                      |
| YAGNI           | You Aren't Gonna Need It — a principle of avoiding functionality without an established need. |

## Principles

| Principle                 | Requirement                                                                                                                             |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Simplicity                | A solution MUST be the simplest solution that fully satisfies the established requirements.                                             |
| Minimalism                | A solution MUST contain only elements necessary to satisfy the requirements.                                                            |
| Single Source of Truth    | Each piece of data and each requirement MUST have a single authoritative source.                                                        |
| Reusability               | Existing solutions MUST be reused when they satisfy the requirements.                                                                   |
| References                | Reusable definitions MUST be defined once and referenced wherever needed.                                                               |
| Explicitness              | Solutions MUST be unambiguous and understandable.                                                                                       |
| Consistency               | Similar tasks MUST be solved using consistent approaches.                                                                               |
| Predictability            | Solution behavior MUST be predictable.                                                                                                  |
| Readability               | Solutions MUST prioritize clarity over unjustified compactness.                                                                         |
| Maintainability           | Solutions MUST account for the complexity of future maintenance.                                                                        |
| Native First              | Built-in language and platform capabilities MUST take precedence over additional dependencies when they fully satisfy the requirements. |
| YAGNI                     | Solutions MUST NOT implement functionality based on hypothetical future needs.                                                          |
| No Duplication            | Solutions MUST NOT contain unjustified duplication of logic, data or requirements.                                                      |
| No Redundancy             | Solutions MUST NOT contain unnecessary actions, mechanisms or information.                                                              |
| No Overengineering        | Solutions MUST NOT introduce complexity that is not justified by established requirements.                                              |
| No Premature Optimization | Solutions MUST NOT introduce complexity to address unverified performance problems.                                                     |
| Abstraction Justification | Abstractions MUST have a justified purpose.                                                                                             |
| Minimal Change            | Changes MUST be limited to the requirements of the current task.                                                                        |

## Limitations

KISS governs solution complexity rather than defining the structure of its implementation.

KISS is the minimization of complexity, not the number of lines, files or components.

The application of KISS principles MUST NOT:

- reduce security;
- result in loss of functionality;
- compromise correctness;
- reduce reliability;
- violate established requirements;
- reduce readability;
- remove necessary tests;
- remove necessary documentation.

All applicable requirements and standards MUST be followed when applying KISS.

Simplification MUST NOT be used to justify violations of other requirements.

## Decision-Making Procedure

Prerequisite: the task and its requirements are defined.

1. Check for existing solutions.
2. Determine the minimum necessary complexity.
3. Eliminate unjustified dependencies, abstractions and mechanisms.
4. Select a solution according to [Principles][principles].
5. Verify compliance with [Limitations][limitations].
6. Verify compliance with [Validation Criteria][validation].

Result: the simplest solution that satisfies all applicable requirements.

## Validation Criteria

| Criterion       | Condition                                                     |
| --------------- | ------------------------------------------------------------- |
| Simplicity      | Solution complexity is justified by established requirements. |
| Necessity       | Every element of the solution serves a necessary purpose.     |
| Reusability     | Existing suitable solutions are reused.                       |
| Consistency     | The solution is consistent with existing approaches.          |
| Clarity         | The solution is understandable and unambiguous.               |
| Maintainability | No unjustified maintenance complexity exists.                 |
| Scope           | Changes correspond to the requirements of the current task.   |
| Compliance      | All [Principles][principles] are satisfied.                   |
| Limitations     | All [Limitations][limitations] are satisfied.                 |

<!-- LINKS -->

[terminology]: #terminology
[principles]: #principles
[limitations]: #limitations
[decision-making]: #decision-making-procedure
[validation]: #validation-criteria
