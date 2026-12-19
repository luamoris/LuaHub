# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   TYPES: DocumentTypes
#
#   Defines independent static and value-record contracts.
#
#   PUBLIC:
#   - DocumentRecord, Document, DocumentId
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::


"""Document value contracts."""

from dataclasses import dataclass
from typing import NewType, TypedDict


DocumentId = NewType("DocumentId", str)


class DocumentRecord(TypedDict):
    """Dictionary representation of a validated document."""

    id: str
    title: str


@dataclass(frozen=True, slots=True)
class Document:
    """Immutable document value containing immutable fields."""

    id: DocumentId
    title: str
