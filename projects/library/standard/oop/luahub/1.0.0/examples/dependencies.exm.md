# Dependency Selection

## Scenario

A parcel estimate uses a selectable calculation policy. Actual product requirements support a flat fee and a weight-based fee.

## Contract

A policy receives nonnegative whole-unit weight and returns a nonnegative fee in a documented integer currency unit. An invalid result is a policy failure.

The estimate operation validates input before invoking the policy. Policy failure does not modify estimate state. The operation must not invoke a policy before its preconditions are established.

## Minimal Design

Accept a callable or equivalent capability as a parameter. A policy is not required to be a class.

## When an Object Becomes Useful

If a longer-lived estimator must retain an approved policy and configuration, an object may own or borrow that dependency. If policies own resources, their lifecycle becomes part of the assembly contract.

## Avoid

- Introducing a factory, abstract base class and container just to hold two pure functions.
- Choosing policies by performing hidden lookups of global configuration.
- Passing entire application state when the policy needs only the weight.
- Adding unrequested runtime mutation of policies.
