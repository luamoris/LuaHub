# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: SynchronizedCounter
#
#   Protects a shared counter invariant using a lock.
#
#   PUBLIC:
#   - SynchronizedCounter
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Provide a synchronized counter."""

from threading import Lock


class SynchronizedCounter:
    """A counter with synchronized read and write operations."""

    def __init__(self) -> None:
        """Initialize the count and its lock."""
        self._value = 0
        self._lock = Lock()

    def increment(self) -> int:
        """Increment and return the count while holding the lock."""
        with self._lock:
            self._value += 1
            return self._value

    def snapshot(self) -> int:
        """Return the count under the same lock as mutation."""
        with self._lock:
            return self._value
