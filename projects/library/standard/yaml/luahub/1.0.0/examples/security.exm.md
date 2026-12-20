# Safe Processing Example

For a public configuration import, define a bounded input size, nesting limit, permitted document count and alias policy according to the application's needs.

1. Parse with data-only construction and no unauthorized external references.
2. Reject duplicate keys, unsupported tags and unsupported graph constructs.
3. Validate resolved data against the application contract.
4. Perform only the explicitly authorized operations.
5. Report a field location and a reason on rejection without echoing secret values.

A placeholder such as `secret_reference: ''` is not a credential and is not an acceptable production value until configured through the approved mechanism.
