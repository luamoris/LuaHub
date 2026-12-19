# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: Document
#
#   Validates and normalizes document titles.
#
#   PUBLIC:
#   - normalize_title(value: str) -> str
#
#   PRIVATE:
#   - _is_valid_title(value: str) -> bool
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::


"""Document title operations."""

__all__ = ("normalize_title",)


def _is_valid_title(value: str) -> bool:
    """Return whether value has between 1 and 120 characters."""
    return 0 < len(value) <= 120


def normalize_title(value: str) -> str:
    """Return the trimmed title.

    Args:
        value: The authored document title.

    Raises:
        ValueError: If the trimmed title is empty or too long.
    """

    title = value.strip()
    if not _is_valid_title(title):
        raise ValueError("Title must contain between 1 and 120 characters.")

    return title
