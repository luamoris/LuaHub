# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: ResourcePath
#
#   Resolves a caller-supplied relative file under a trusted root.
#
#   PUBLIC:
#   - resolve_resource(root, relative) -> Path
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Resolve a resource under a trusted directory."""

from pathlib import Path


def resolve_resource(root: Path, relative: Path) -> Path:
    """Resolve an existing file under a trusted stable directory.

    Args:
        root: Trusted existing directory, resolved from the current
            working directory if relative.
        relative: Unanchored resource path resolved against root.

    Returns:
        A resolved existing file path contained within the resolved
        root.

    Raises:
        ValueError: For an anchored input, a non-directory root, an
            escaped resource or a non-file result.
        OSError: For missing paths and other filesystem resolution
            errors.
        RuntimeError: For a symlink loop on Python versions using this
            error.

    Notes:
        This checks containment, not malicious concurrent replacement.
        The caller enforces the authorization and threat model.
    """

    if relative.is_absolute() or relative.anchor:
        raise ValueError("Expected a relative resource path.")

    base = root.resolve(strict=True)
    if not base.is_dir():
        raise ValueError("Expected a directory root.")

    candidate = (base / relative).resolve(strict=True)
    if not candidate.is_relative_to(base) or not candidate.is_file():
        raise ValueError("Resource is outside the root or is not a file.")

    return candidate
