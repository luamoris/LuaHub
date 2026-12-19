# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: LabelReader
#
#   Uses structural typing for a dependency boundary.
#
#   PUBLIC:
#   - LabelReader, read_label(reader) -> str
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Read labels through a structural interface."""

from typing import Protocol


class LabelReader(Protocol):
    """A source capable of returning a label."""

    def read(self) -> str:
        """Return a label."""
        ...


def read_label(reader: LabelReader) -> str:
    """Read and normalize a label from the supplied source.

    Args:
        reader: Source implementing the LabelReader contract.

    Returns:
        The label stripped of surrounding whitespace.

    Raises:
        ValueError: If the stripped label is empty.

    Notes:
        Failures from the supplied reader propagate to the caller.
    """
    label = reader.read().strip()
    if not label:
        raise ValueError("Label is empty.")

    return label
