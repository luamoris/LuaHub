# Example: consultation without implementation

User request: "Would extracting this component into a shared module improve the architecture?"

1. Read the applicable project context and locate the component and its actual consumers.
2. Examine whether reuse exists and whether extraction reduces coupling without obscuring ownership.
3. Recommend a specific approach, including a reason to keep the existing structure if no actual reuse exists.
4. Present any meaningful consequences or proposed plan.
5. Do not modify source, update documentation, register a development task or run project checks without authorization.

If the user later says to proceed with the identified change, treat that as implementation approval for the selected scope. Any execution or document-specific approval remains governed by its own conditions.

Result: a useful architectural recommendation, with no unauthorized changes.
