# Correcting a Responsibility Boundary

## Existing Design

An application controller owns navigation state, renders windows, parses configuration, writes files and independently performs licensing checks. Several functions change the configuration fields without validating their relationship.

## Concrete Problems

- Configuration has several mutation authorities.
- File failures can leave the controller believing a new state was persisted.
- UI changes require edits to unrelated configuration logic.

## Minimal Corrective Design

1. Give configuration state one cohesive owner and validated update contract.
2. Keep storage behavior in the existing appropriate persistence boundary.
3. Let the controller coordinate operation results without becoming their implementation.
4. Preserve established user-facing behavior and public compatibility.

The refactoring does not require inventing a repository, factory hierarchy, dependency container or event bus.

## Verification

Check successful and rejected configuration updates, persistence failure, unchanged UI behavior and relevant existing consumer contracts. Prepare tests without claiming that they have been run.
