# Connection Pooling and Request Context

A service uses a transaction pooler. Each request opens a transaction and completes its database work using that transaction's backend.

Transaction-scoped settings are established before dependent queries and disappear at transaction end. No request depends on a session advisory lock or temporary table surviving across distinct transactions.

If RLS uses a custom session setting for tenant context, the application must control who can set it, authorize the requested tenant and prevent arbitrary SQL access under that role. A setting itself is not proof of identity.

Verify behavior by interleaving requests for different tenants and confirming both correct visibility and no leaked transaction state.

The example does not prescribe a pooler or an authentication mechanism.
