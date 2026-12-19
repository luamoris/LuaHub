# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: ConcurrentResults
#
# Collects ordered results from a bounded set of asynchronous
# operations.
#
#   PUBLIC:
#   - collect_labels(readers) -> list[str]
#
#   PRIVATE:
#   - _read(reader) -> str
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Collect asynchronous label results."""

import asyncio
from collections.abc import Awaitable, Callable, Sequence


# Maximum concurrent reader operations accepted by one collection call.
MAX_READERS = 8


async def _read(
    reader: Callable[[], Awaitable[str]],
) -> str:
    """Await one reader with a cooperative five-second timeout.

    Args:
        reader: Factory for one asynchronously produced label.

    Returns:
        The reader's label.

    Raises:
        TimeoutError: If the timeout cancels the pending operation.
        asyncio.CancelledError: If the owning task is cancelled.

    Notes:
        Reader failures propagate; cancellation cleanup may extend the
        wait.
    """
    async with asyncio.timeout(5):
        return await reader()


async def collect_labels(
    readers: Sequence[Callable[[], Awaitable[str]]],
) -> list[str]:
    """Collect results in input order; task failure cancels siblings.

    Args:
        readers: Up to eight label factories; each runs with a
            five-second cooperative timeout. An empty sequence produces
            an empty list.

    Returns:
        Labels in the same order as the supplied readers.

    Raises:
        ValueError: If the concurrency limit is exceeded.
        ExceptionGroup: For ordinary task failures, including
            TimeoutError from a reader that exceeds its timeout.
        asyncio.CancelledError: If the caller cancels this operation.

    Notes:
        Task failure cancels siblings. The group waits for owned task
        cleanup before exit. Readers must cooperate with cancellation
        and must not block the event loop; timeouts are not a hard
        execution deadline.
    """

    if len(readers) > MAX_READERS:
        raise ValueError("Too many concurrent readers.")

    async with asyncio.TaskGroup() as group:
        tasks = [group.create_task(_read(reader)) for reader in readers]

    return [task.result() for task in tasks]
