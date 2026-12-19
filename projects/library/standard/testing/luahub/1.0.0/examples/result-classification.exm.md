# Result Classification

All rows below are hypothetical and illustrate how observations should be interpreted. They are not executed test results.

| Observation | Appropriate Classification |
| --- | --- |
| The case completed and every required assertion was satisfied. | Passed. |
| The actual result differed from the authoritative expected result. | Failed. |
| The required isolated database was unavailable before the scenario started. | Blocked. |
| The case was intentionally excluded by the authorized suite selection. | Skipped. |
| The test exists but execution was not requested. | Not Run. |
| A run occurred but the required observation was lost. | Inconclusive. |
| The fixture setup process crashed before useful product evidence. | Infrastructure Error. |
| Execution was terminated before a meaningful result was produced. | Cancelled. |

A runner can have different native labels. Preserve these semantic distinctions when interpreting them through the actual project test system.

A successful process exit with zero discovered cases is not evidence that the required behavior passed.
