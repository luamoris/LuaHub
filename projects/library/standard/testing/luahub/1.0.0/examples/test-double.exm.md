# Controlled Collaborator and Real Integration

## Basis

An export operation prepares a result, writes it to storage and reports success only after the storage operation succeeds. If writing fails, the operation reports failure, preserves its previously committed export state and does not publish completion.

## Focused Behavior Test

- Arrange: provide a controlled storage stub returning a defined write failure.
- Act: request the export.
- Assert: the export reports failure, does not report completion and retains the previously committed export state.

The stub proves how the export reacts to the represented failure. It does not prove that the real filesystem produces that failure.

## Real Integration Test

- Arrange: create an isolated, authorized destination supported by the real storage implementation.
- Act: perform the export.
- Assert: the actual destination contains the expected complete data, and unrelated files remain unchanged.
- Cleanup: remove only the operation-owned temporary resources.

Use both cases if both responsibilities are significant. Do not mock the data transformation whose correctness is the subject of the test.
