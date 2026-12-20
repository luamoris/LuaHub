# Middleware Ownership and Order

An API accepts JSON requests and one webhook whose signature requires the raw body.

1. Establish actual proxy settings and request correlation.
2. Mount the webhook's dedicated bounded raw-body parser and signature verification before a general parser that would replace the original body.
3. Apply bounded JSON parsing to the intended API scope.
4. Register authenticated and public routers at their actual prefixes. Protected routes use authentication, resource authorization and validation appropriate to their contract.
5. Handle unmatched routes.
6. Install the final error handler.

This is a scenario-specific ordering, not a universal list. The request contract and verified middleware behavior determine where individual mechanisms run.

Verify ordinary JSON requests, invalid signatures, invalid input, unauthorized requests, unmatched paths and rejected handler promises using the actual Express version.
