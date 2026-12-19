# Pattern Selection

| Design Problem | Direct Option | Conditional Pattern | Reason to Avoid the Pattern |
| --- | --- | --- | --- |
| Normalize one string. | Pure function. | None. | No object state or variation. |
| Build a fixed record with two fields. | Native record creation. | None. | A builder would duplicate simple initialization. |
| Construct several compatible platform components. | Explicit assembly. | Abstract Factory. | Only one fixed combination and no selection boundary. |
| Adapt external units and errors to a consumer contract. | Boundary function. | Adapter. | Existing API already satisfies the contract. |
| Choose among fee calculation methods. | Callable argument. | Strategy. | Fixed calculation without a variation requirement. |
| Notify several independent UI consumers after a committed change. | Direct notification when recipients are fixed. | Observer. | Only one immediate consumer needs the result. |
| Enforce many meaningful transition-dependent operations. | State value and conditional. | State. | A short finite transition table is sufficient. |
| Reduce memory consumption from repeated immutable data. | Shared immutable native values. | Flyweight. | No meaningful resource benefit. |

The selection depends on the demonstrated problem. No pattern is required just because it is known or listed in the standard.
