# Ownership and Lifecycle

## Scenario

A report writer receives an already open output stream from its caller. The caller retains stream ownership; the report writer temporarily borrows it.

## Responsibilities

| Participant | Responsibility |
| --- | --- |
| Caller | Acquire stream, decide its destination and release it after use. |
| Report writer | Format and write the report; propagate write failures. |
| Stream | Provide the supported writing capability. |

The writer must not close the borrowed stream simply because it has finished its report. The caller guarantees that the stream remains valid during the operation.

## Alternative

If a report writer opens its own temporary file, it owns that file and must release it on success and failure. If it hands the file handle to another owner, that transfer must be explicit.

## Failure Boundary

A partially written output is not automatically a valid complete report. If complete replacement is required, define a separate staging and commit contract. An object destructor alone cannot provide that guarantee.

## Verification

- Borrowed stream remains usable after writing.
- Writer propagates write failure.
- Owned stream is released on failure in the alternative design.
- Caller and writer do not release the same ownership obligation twice.
