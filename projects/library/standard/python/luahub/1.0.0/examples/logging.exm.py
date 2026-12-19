# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: WorkLogger
#
#   Reports operation diagnostics without configuring global logging.
#
#   PUBLIC:
#   - report_processed_count(count: int) -> None
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Report operation diagnostics."""

import logging


_logger = logging.getLogger(__name__)


def report_processed_count(count: int) -> None:
    """Log a nonnegative processed item count.

    Args:
        count: Number of items processed by the caller.

    Raises:
        ValueError: If count is negative.

    Notes:
        Emits an INFO record through this module's logger, returns no
        value and leaves handler configuration to the application.
    """
    if count < 0:
        raise ValueError("Count must be nonnegative.")

    _logger.info("Processed %d items", count)
