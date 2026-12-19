# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   CONFIGURATION: WorkerConfiguration
#
#   Parses an explicitly supplied environment mapping.
#
#   PUBLIC:
#   - WorkerConfig, read_worker_config(env) -> WorkerConfig
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Read validated worker configuration."""

from collections.abc import Mapping
from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class WorkerConfig:
    """Validated worker settings."""

    workers: int = 2


def read_worker_config(env: Mapping[str, str]) -> WorkerConfig:
    """Read a worker count from a supplied environment.

    Args:
        env: Borrowed environment mapping; this function does not modify
            it.

    Returns:
        Worker settings using APP_WORKERS or the default count of two.

    Raises:
        ValueError: If APP_WORKERS is not an integer between 1 and 16.
    """
    raw = env.get("APP_WORKERS", "2")
    try:
        workers = int(raw)
    except ValueError as error:
        raise ValueError("APP_WORKERS must be an integer.") from error

    if not 1 <= workers <= 16:
        raise ValueError("APP_WORKERS must be between 1 and 16.")

    return WorkerConfig(workers=workers)
