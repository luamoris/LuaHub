# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: Transform
#
#   Preserves generic input/output relationships.
#
#   PUBLIC:
#   - transform(values, convert) -> list[U]
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Transform values using a typed converter."""

from collections.abc import Callable, Iterable
from typing import TypeVar


T = TypeVar("T")
U = TypeVar("U")


def transform(values: Iterable[T], convert: Callable[[T], U]) -> list[U]:
    """Convert each value, preserving iteration order.

    Args:
        values: Source iterable, consumed once without modifying its
            items.
        convert: Converter called once for each consumed item.

    Returns:
        A list of converted values, empty when the input is empty.

    Notes:
        Iteration and conversion failures propagate; no partial list is
        returned. Converter side effects follow the caller's contract.
    """
    return [convert(value) for value in values]
