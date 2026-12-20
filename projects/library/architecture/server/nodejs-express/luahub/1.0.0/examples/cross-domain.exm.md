# Cross-Domain Ownership

## List Products Belonging to a User

Public interface: GET /users/:userId/products.

The path is mounted through the users route collection. ProductsController handles the request because product listing is the operation. ProductsService owns the listing contract. ProductsRepository executes the appropriately scoped query.

The authenticated actor and requested user ID are distinct inputs. Access must be authorized before returning protected product data. The query can join another table if its result and access contract require it. It does not need to call UsersService for every returned product or perform repeated queries to reproduce a normal relational join.

## Compose a User Profile

If a profile includes a user's information, products and order counts, ProfileService can own the composed use case under services/users. It can call existing supported service interfaces or use a dedicated authorized read query when the result is purely a combined read model.

## Mutate Several Domains

CheckoutService can coordinate inventory and order operations under services/orders or another clearly owned category. Use the same transaction context for the atomic database changes, preserve all participating invariants and handle external effects separately.

None of these operations belongs in shared simply because several layers or features participate.
