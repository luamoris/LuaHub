# Confirmation and Regression Scenario

## Reported Defect

An operation accepts a count greater than the available capacity and produces invalid remaining state.

## Authoritative Behavior

Counts exceeding available capacity must be rejected before mutation.

## Prepared Confirmation Case

Starting capacity is 2. Request 3. Expect rejection and unchanged available capacity of 2.

## Affected Regression Cases

- Request 1: accepts and leaves 1 available.
- Request 2: accepts and leaves 0 available.
- Request 0: rejects according to invalid-count behavior and leaves 2 available.
- Repeat a rejected request: no mutation occurs.

The defect-focused expectation must remain independent of the selected implementation fix.

## Evidence Status

The cases are prepared only. No pre-fix failure or post-fix success has been observed in this illustration. If authorized execution later occurs, record both available results and any unavailable historical version.
