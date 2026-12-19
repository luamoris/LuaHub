# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: PackageInterface
#
#   Illustrates a minimal curated package export.
#
#   PUBLIC:
#   - normalize_title
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::


"""Public document normalization interface."""

__all__ = ("normalize_title",)

# Rename to __init__.py; rename module.exm.py to document.py alongside
# it.
from .document import normalize_title
