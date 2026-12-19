# Entity Selection

## Title Normalization

Requirement: trim a document title and reject an empty result.

Design: a pure function taking a string and returning normalized text or an explicit failure.

There is no independent identity, persistent state or object lifetime. A class, factory, interface and service layer would add needless structure.

## Reservation Capacity

Requirement: maintain the number of available and reserved places while allowing reserve and release operations.

Design: a stateful object owns the fixed capacity and reserved count. Its invariant is that reserved is between zero and capacity, inclusive.

Its mutation interface is useful because independent unrestricted setters could violate that invariant. Separate instances must not affect each other's state.

## Multiple Delivery Policies

Requirement: select a shipping estimate calculation from independently supplied policies.

Design: define the required calculation signature, then inject a callable or object satisfying it. A native callable is enough if the policies need no object-specific lifecycle.

A factory, strategy hierarchy or dependency-injection container is not justified merely by the existence of two calculations.

## Result

Different entity forms can coexist in one project. The right choice follows responsibility and contract, not a mandatory object-oriented style.
