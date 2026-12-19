# Role and Privilege Boundaries

An application owns customer records and exposes read and edit operations.

| Responsibility | Illustrative role | Required access |
| --- | --- | --- |
| Object ownership | app_owner | NOLOGIN; owns application schema and relations. |
| Migrations | app_migrator | Authorized ability to act as app_owner for approved changes. |
| Runtime | app_runtime | LOGIN or approved authentication; CONNECT, schema USAGE, required relation operations. |
| Read-only reporting | app_report | Only the intended reporting objects/columns. |

The migration identity creates objects under app_owner. Configure future default grants for that actual creator; existing relations need separate grant review.

Runtime does not own the relations, has no administrative attributes and receives sequence access only where its actual operations need it. Review public schema access and default public function execution on the actual database.

Verify effective membership, grants and RLS using the real runtime role. This is a design illustration, not a role-creation script.
