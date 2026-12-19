# Equivalence and Boundary Values

## Basis

A page size is an integer from 1 through 100 inclusive. A supported request returns that number of items when sufficient data exists. A request outside the permitted range fails before any data access.

## Preconditions

The authorized test dataset contains at least 100 items. The data source interaction can be observed.

| Input | Partition | Expected Result |
| --- | --- | --- |
| -1 | Below minimum | Reject; no fetch. |
| 0 | Immediately below minimum | Reject; no fetch. |
| 1 | Minimum valid | Request one item; return one item. |
| 2 | Above lower boundary | Request and return two items. |
| 50 | Interior valid | Request and return fifty items. |
| 99 | Below upper boundary | Request and return ninety-nine items. |
| 100 | Maximum valid | Request and return one hundred items. |
| 101 | Immediately above maximum | Reject; no fetch. |

Nonnumeric or unsupported input types require verification at the boundary that accepts that representation. They are not necessarily representable at the internal typed interface.

Expected outcomes come from the specified range, not from observed implementation output.
