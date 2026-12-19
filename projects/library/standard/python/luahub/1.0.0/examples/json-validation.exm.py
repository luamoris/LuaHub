# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: DocumentParser
#
#   Parses bounded JSON text and validates its runtime contract.
#
#   PUBLIC:
#   - parse_document(content: str) -> Document
#
#   PRIVATE:
#   - _unique_pairs, _reject_constant
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Validate JSON document data."""

import json
from dataclasses import dataclass
from typing import Never


@dataclass(frozen=True, slots=True)
class Document:
    """Validated document value."""

    id: str
    title: str


# Maximum input JSON length in Unicode code points before parsing.
MAX_CONTENT_LENGTH = 16_384


def _unique_pairs(pairs: list[tuple[str, object]]) -> dict[str, object]:
    """Build an object from pairs, rejecting duplicate keys."""
    result: dict[str, object] = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"Duplicate JSON key: {key}")

        result[key] = value

    return result


def _reject_constant(value: str) -> Never:
    """Reject the parsed nonfinite token value with ValueError."""
    raise ValueError(f"Nonfinite JSON value: {value}")


def parse_document(content: str) -> Document:
    """Parse a small JSON document with two required string fields.

    Args:
        content: JSON text of at most 16,384 characters. The root must
            have exactly id and title, both strings. The ID must be
            nonblank; the stripped title must contain between 1 and 120
            characters.

    Returns:
        A document preserving the ID and containing the stripped title.

    Raises:
        json.JSONDecodeError: If JSON syntax is invalid.
        ValueError: For excessive length, duplicate keys, nonfinite
            tokens or a document that violates the required shape or
            field rules.
        RecursionError: If nesting exceeds the parser's recursion limit.
    """
    if len(content) > MAX_CONTENT_LENGTH:
        raise ValueError("Document exceeds the character limit.")

    raw: object = json.loads(
        content,
        object_pairs_hook=_unique_pairs,
        parse_constant=_reject_constant,
    )

    if not isinstance(raw, dict) or set(raw) != {"id", "title"}:
        raise ValueError("Document must contain id and title.")

    document_id: object = raw["id"]
    title: object = raw["title"]

    if not isinstance(document_id, str) or not document_id.strip():
        raise ValueError("Invalid document ID.")

    if not isinstance(title, str) or not 1 <= len(title.strip()) <= 120:
        raise ValueError("Invalid title.")

    return Document(id=document_id, title=title.strip())
