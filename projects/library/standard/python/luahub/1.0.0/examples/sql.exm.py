# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   MODULE: TitleLookup
#
#   Uses bound SQL parameters on a caller-owned connection.
#
#   PUBLIC:
#   - find_title(connection, document_id) -> str | None
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Read a document title with a bound SQL parameter."""

import sqlite3


def find_title(
    connection: sqlite3.Connection,
    document_id: str,
) -> str | None:
    """Look up a document title on a caller-owned connection.

    Args:
        connection: Borrowed open connection providing indexable result
            rows.
        document_id: Document identifier supplied as a bound data value.

    Returns:
        The stored title, or None when no matching document exists.

    Raises:
        sqlite3.Error: If query execution, fetching or cursor cleanup
            fails.
        ValueError: If the stored title is not a string.

    Notes:
        Requires documents(id UNIQUE, title TEXT NOT NULL). Closes the
        owned cursor without closing, committing or rolling back the
        connection.
    """

    cursor = connection.execute(
        "SELECT title FROM documents WHERE id = ?",
        (document_id,),
    )

    try:
        row = cursor.fetchone()
        if row is None:
            return None

        title: object = row[0]
        if not isinstance(title, str):
            raise ValueError("Stored title is not text.")

        return title
    finally:
        cursor.close()
