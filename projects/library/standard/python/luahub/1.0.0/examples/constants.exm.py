# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   CONSTANTS: DocumentConstants
#
#   Defines shared document constraints.
#
#   PUBLIC:
#   - MAX_TITLE_LENGTH, SUPPORTED_FORMATS
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Define document constants."""

from typing import Final


# Maximum display title length in Unicode code points.
MAX_TITLE_LENGTH: Final[int] = 120

# Supported document serialization format identifiers.
SUPPORTED_FORMATS: Final[frozenset[str]] = frozenset({"json", "txt"})
