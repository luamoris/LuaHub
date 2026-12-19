# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: TextStream
#
#   Provides an owned text stream with deterministic closure.
#
#   PUBLIC:
#   - open_text(path: Path) -> ContextManager[TextIO]
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Manage the lifetime of a text stream."""

from collections.abc import Iterator
from contextlib import contextmanager
from pathlib import Path
from typing import TextIO


@contextmanager
def open_text(path: Path) -> Iterator[TextIO]:
    """Open a trusted text path and close it on scope exit.

    Args:
        path: Authorized file path, relative to the current directory if
            not absolute.

    Yields:
        A readable UTF-8 stream valid only within the managed scope.

    Raises:
        OSError: If opening or closing the stream fails.

    Notes:
        Acquisition occurs on context entry. Body exceptions propagate;
        decoding or reading errors occur when the caller consumes the
        stream.
    """
    with path.open("r", encoding="utf-8") as stream:
        yield stream
