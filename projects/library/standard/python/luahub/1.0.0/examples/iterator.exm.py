# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: Batches
#
#   Groups a finite or streaming iterable into bounded batches.
#
#   PUBLIC:
#   - iter_batches(values, size) -> Iterator[tuple[T, ...]]
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Group iterable values into batches."""

from collections.abc import Iterable, Iterator
from itertools import islice
from typing import TypeVar


T = TypeVar("T")


def iter_batches(values: Iterable[T], size: int) -> Iterator[tuple[T, ...]]:
    """Yield batches lazily; validate size when iteration starts.

    Args:
        values: Source iterable, consumed once as batches are requested.
        size: Positive integer maximum number of items in each batch.

    Yields:
        Nonempty tuples; the final tuple may be shorter than size.

    Raises:
        ValueError: If size is less than one.

    Notes:
        Validation and iteration happen during consumption, not
        creation. Source iteration failures propagate. The source must
        provide its own resource-lifetime contract when it retains
        external resources.
    """
    if size < 1:
        raise ValueError("Batch size must be positive.")

    iterator = iter(values)
    while batch := tuple(islice(iterator, size)):
        yield batch
