# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: CallTiming
#
#   Demonstrates a typed synchronous callable wrapper.
#
#   PUBLIC:
#   - timed(function) -> Callable[P, T]
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Measure execution time for synchronous callables."""

import logging
from collections.abc import Callable
from functools import wraps
from time import perf_counter
from typing import ParamSpec, TypeVar


P = ParamSpec("P")
T = TypeVar("T")
_logger = logging.getLogger(__name__)


def timed(function: Callable[P, T]) -> Callable[P, T]:
    """Report elapsed time for a synchronous callable.

    Args:
        function: Synchronous callable to wrap; async callables are
            excluded.

    Returns:
        A metadata-preserving wrapper forwarding arguments and results.

    Notes:
        Each invocation logs elapsed time at DEBUG level, including on
        failure. Wrapped-call failures propagate without transformation.
    """
    @wraps(function)
    def wrapper(*args: P.args, **kwargs: P.kwargs) -> T:
        """Forward arguments to the wrapped synchronous callable."""
        start = perf_counter()
        try:
            return function(*args, **kwargs)
        finally:
            _logger.debug(
                "Callable completed after %.6f seconds",
                perf_counter() - start,
            )

    return wrapper
