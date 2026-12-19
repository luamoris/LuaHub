# Interpreting Coverage

## Illustrative Prepared Evidence

The following example is a planning scenario, not an actual test run.

| Requirement | Prepared Scenario | Execution Evidence |
| --- | --- | --- |
| Accept a valid title. | Yes | Not run. |
| Reject an empty title. | Yes | Not run. |
| Reject an oversized title. | Yes | Not run. |
| Preserve previous data on write failure. | No | Not run. |

Three of four listed requirements have a prepared scenario: 75% prepared requirement mapping within this selected list.

No requirement has recorded successful execution evidence. This does not imply 75% code coverage, 75% verified behavior or release readiness.

## Illustrative Structural Coverage

Suppose a coverage tool reports that both outcomes of a decision were exercised. A failure to assert the correct result on either branch could still leave a defect undetected.

Record the metric and its scope separately from behavioral verification. Important uncovered behavior requires a risk-based decision, not an artificial test solely to raise a percentage.
