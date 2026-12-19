# Reviewing an Elevated Routine

The application needs to execute one narrowly privileged operation without acquiring direct writes to the protected relation.

- First verify whether a constrained invoker interface or ordinary grants suffice.
- If elevation is necessary, select a non-superuser owner with only the required privilege.
- Implement an explicit authorization check for the subject and affected row.
- Set search_path to trusted schemas with pg_temp explicitly last; qualify protected object names.
- In the same creation transaction, revoke unintended PUBLIC execution and grant only the intended callers.
- Verify that the runtime cannot substitute objects through a writable schema, temporary relation or dynamic identifier.
- Verify allowed and denied operations under the actual caller role, including RLS effects.

A complete implementation requires the project's real identity and authorization model. A fabricated universal elevated routine could be unsafe.
