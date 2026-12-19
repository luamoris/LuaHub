# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   CLASS: Counter
#
#   Maintains a nonnegative counter invariant.
#
#   PUBLIC:
#   - Counter
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Maintain a nonnegative counter."""


class Counter:
    """A mutable, single-owner nonnegative counter."""

    def __init__(self, initial: int = 0) -> None:
        """Initialize a nonnegative count.

        Args:
            initial: Starting integer count; Boolean values are
                rejected.

        Raises:
            ValueError: If initial is not an integer or is negative.
        """
        if type(initial) is not int or initial < 0:
            raise ValueError("Initial count must be nonnegative.")

        self._value = initial

    @property
    def value(self) -> int:
        """Return the current count."""
        return self._value

    def increment(self, amount: int = 1) -> None:
        """Increase the count by a nonnegative integer.

        Args:
            amount: Increment to apply; Boolean values are rejected.

        Raises:
            ValueError: If amount is not an integer or is negative.

        Notes:
            Mutates this counter and returns no value.
        """
        if type(amount) is not int or amount < 0:
            raise ValueError("Increment must be nonnegative.")

        self._value += amount
