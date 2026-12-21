---
created: "2026-12-07"
updated: "2026-12-07"
version: 1
language: en
---

# Common Controls

React component library for accessible application controls.

## Contents

- [Functionality][functionality]
   - [Components][components]
   - [Appearance][appearance]
- [Configuration][configuration]
- [Limitations][limitations]

## Functionality

### Components

| Component | Behavior |
| --- | --- |
| Toggle | Displays a binary setting and notifies the consumer when its value changes. |
| Dialog | Presents modal content, handles Escape and restores focus on dismissal. |
| Notice | Displays an informational or error message without blocking interaction. |

### Appearance

Components use CSS custom properties for colors, spacing and typography. Consumers can override the variables without modifying component implementation.

## Configuration

Component state is supplied by the consuming application where controlled operation is supported.

## Limitations

Data fetching, routing and application state management remain the consumer's responsibility.

<!-- LINKS -->

[functionality]: #functionality
[components]: #components
[appearance]: #appearance
[configuration]: #configuration
[limitations]: #limitations
