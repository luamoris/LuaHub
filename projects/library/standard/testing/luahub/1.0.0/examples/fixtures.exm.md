# Fixture Isolation

## Scenario

Two independent tests change a profile setting. The first selects Dark and the second selects Light.

## Fixture Boundary

- Each test receives an independent temporary profile initialized to its own required starting state.
- Each test uses only its owned profile identifier and data path.
- Cleanup removes the test-owned temporary profile, not the user's persistent profile.
- Setup, test action and cleanup failures are distinguishable.

## Verification

Run the cases independently and, when authorized, in a different order or in parallel if resources are isolated.

The second case must not depend on the first leaving a Dark setting behind.

## Limitation

An in-memory profile is appropriate for preference logic but does not prove the actual file persistence contract. A real isolated persistence test provides separate evidence.
