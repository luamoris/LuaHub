# Installed User Interface Scenario

## Objective

Verify that the actual user-visible Settings entry point of an identified installed application opens its settings interface.

## Preconditions

- The exact test artifact and configuration are recorded.
- The application is installed in the authorized test environment.
- No unrelated user configuration is modified.

| Action | Expected Observation |
| --- | --- |
| Open the actual visible application menu. | The expected settings action is visible and usable. |
| Activate the action using the supported input route. | The settings window becomes visible and ready. |
| Minimize the settings window. | The window enters its expected minimized state. |
| Use the same entry point again. | The existing settings window is restored according to the contract. |

The result must be observed in the actual user-facing interface, not inferred solely from internal window metadata or command return status.

Calling an internal settings function can verify a separate application path, but must not be presented as coverage of the actual menu interaction.

Restore settings and close only test-owned windows during authorized cleanup.
