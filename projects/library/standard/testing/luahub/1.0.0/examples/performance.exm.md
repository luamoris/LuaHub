# Performance Comparison Plan

## Objective

Compare the latency of the same completed document processing operation in two identified builds.

## Conditions

- Same representative document corpus and processing result contract.
- Same host, settings, dependencies and concurrency conditions where practical.
- Identified warm-up policy and cache conditions.
- Same measurement start and completion boundary.
- A predetermined repetition count and reporting method appropriate to observed variability.

## Evidence to Record

| Metric | Definition |
| --- | --- |
| Sample count | Number of completed comparable observations per build. |
| Latency | Elapsed time from the defined start until required completion, in milliseconds. |
| Median | Middle value of the observed latency distribution. |
| Tail metric | A selected percentile appropriate to the number of observations. |
| Failures | Separate count and diagnostic context for noncompleted observations. |

Do not silently remove unfavorable valid observations. Identify invalid or incomparable samples and the reason for exclusion. Verify that both builds perform the same required work.

No values are supplied because no performance run has taken place. This plan is not evidence of an improvement.
