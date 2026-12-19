# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   SCRIPT: PackageEntryPoint
#
#   Delegates package execution to the CLI entry point.
#
#   PUBLIC:
#   - Package execution
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Run the package command-line entry point."""

# Rename to __main__.py; rename cli.exm.py to cli.py alongside it.
from .cli import main


if __name__ == "__main__":
    raise SystemExit(main())
