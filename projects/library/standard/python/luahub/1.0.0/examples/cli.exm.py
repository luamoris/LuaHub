# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   SCRIPT: TitleTool
#
#   Reads one supplied title and writes normalized text to stdout.
#
#   PUBLIC:
#   - main(argv=None) -> int
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::


"""Normalize a title using Python 3.11 or later.

Usage: python cli.py TITLE (rename this resource to cli.py). Print the
    trimmed title to stdout. Invalid title data produces a diagnostic on
    stderr and exit code 1; invalid command arguments produce exit code
    2.
"""

import argparse
import sys
from collections.abc import Sequence


def normalize_title(value: str) -> str:
    """Trim a title and reject an empty result.

    Args:
        value: Authored title with optional surrounding whitespace.

    Returns:
        The nonempty trimmed title, without a length limit.

    Raises:
        ValueError: If the trimmed title is empty.
    """
    title = value.strip()
    if not title:
        raise ValueError("Title is empty.")

    return title


def main(argv: Sequence[str] | None = None) -> int:
    """Normalize a supplied title and report the process result.

    Args:
        argv: Argument tokens, or None to read the process arguments.

    Returns:
        Zero after printing the title, or one after an invalid-title
        diagnostic on stderr.

    Raises:
        SystemExit: With code 0 for help or 2 for invalid arguments.
    """
    parser = argparse.ArgumentParser(description="Normalize a title.")
    parser.add_argument("title")
    args = parser.parse_args(argv)

    try:
        title = normalize_title(args.title)
    except ValueError as error:
        print(str(error), file=sys.stderr)
        return 1

    print(title)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
