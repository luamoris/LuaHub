# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: TextReplacement
#
#   Stages and atomically replaces a trusted local text file.
#
#   PUBLIC:
#   - replace_text(path: Path, text: str) -> None
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Replace an authorized text file through staging."""

import os
import tempfile
from pathlib import Path


def replace_text(path: Path, text: str) -> None:
    """Replace text at an authorized regular-file destination.

    Args:
        path: Authorized destination under an existing trusted
            directory.
        text: Replacement text, encoded as UTF-8 with LF newline
            handling.

    Raises:
        OSError: If staging, flushing, replacement or filesystem access
            fails.
        UnicodeEncodeError: If text cannot be encoded as UTF-8.

    Notes:
        Replaces or creates the destination and returns no value. Failed
        staging is cleaned up where possible; cleanup errors are
        attached to the original exception rather than replacing it.
        Intended for a trusted, single-writer directory and file
        selected by validated caller logic. Does not provide a
        hostile-path boundary, preserve existing metadata, or guarantee
        crash durability.
    """

    temporary: Path | None = None

    try:
        with tempfile.NamedTemporaryFile(
            mode="w",
            encoding="utf-8",
            newline="\n",
            dir=path.parent,
            prefix=".replacement-",
            delete=False,
        ) as stream:
            temporary = Path(stream.name)
            stream.write(text)
            stream.flush()
            os.fsync(stream.fileno())

        os.replace(temporary, path)
        temporary = None
    except BaseException as error:
        if temporary is not None:
            try:
                temporary.unlink(missing_ok=True)
            except OSError as cleanup_error:
                error.add_note(f"Temporary cleanup failed: {cleanup_error}")

        raise
