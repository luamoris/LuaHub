# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: VersionProbe
#
#   Runs an explicitly trusted Python interpreter version probe.
#
#   PUBLIC:
#   - probe_version(interpreter: Path) -> str
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Probe the version of a trusted interpreter."""

import subprocess
from pathlib import Path


def probe_version(interpreter: Path) -> str:
    """Read the version of a trusted Python executable.

    Args:
        interpreter: Absolute path to an independently trusted Python
            executable with a small UTF-8 version response on stdout.

    Returns:
        Captured stdout with surrounding whitespace removed.

    Raises:
        ValueError: If the path is not absolute or is not a file.
        OSError: If the executable cannot be started or accessed.
        subprocess.CalledProcessError: If the process exits
            unsuccessfully.
        subprocess.TimeoutExpired: If the process exceeds ten seconds.
        UnicodeDecodeError: If captured output is not valid UTF-8.

    Notes:
        Launches an external process without a shell. The caller
        establishes trust; path checks do not authenticate the
        executable. Direct child timeout cleanup does not establish a
        descendant cleanup contract.
    """

    if not interpreter.is_absolute() or not interpreter.is_file():
        raise ValueError("Expected an absolute trusted executable path.")

    result = subprocess.run(
        [str(interpreter), "--version"],
        check=True,
        capture_output=True,
        text=True,
        encoding="utf-8",
        timeout=10,
        shell=False,
    )

    return result.stdout.strip()
