# Behavioral Substitution

## Shared Contract

A label source provides a nonempty label or reports a defined source failure. A successful operation returns text; failure does not alter the consumer's state.

## Valid Alternatives

- A configured source returns an established validated label.
- A storage adapter retrieves and validates a label from approved storage.

Both fulfill the same observable contract. The storage adapter may translate its internal errors, but must preserve the shared failure semantics.

## Invalid Alternative

A source throws an unrelated unsupported-operation error for every request because retrieval was never implemented.

The consumer cannot rely on the promised capability. Correct the implementation, or represent a separate capability that is actually supported.

## Further Boundary

If remote retrieval requires asynchronous completion, cancellation or materially different availability guarantees, those semantics belong in the shared contract. Do not silently substitute asynchronous behavior for synchronous success.

## Verification

Apply the same contract checks to all supported sources: successful nonempty result, defined source failure, preserved consumer state and supported lifetime. Add integration verification for storage separately.
