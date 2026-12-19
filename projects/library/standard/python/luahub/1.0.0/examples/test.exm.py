# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   TEST: TitleNormalization
#
#   Verifies the public normalization contract.
#
#   PUBLIC:
#   - TestNormalizeTitle
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Verify title normalization."""

# Rename module.exm.py to document.py and this file to test_document.py.
import unittest

from document import normalize_title


class TestNormalizeTitle(unittest.TestCase):
    """Verify valid and invalid title inputs."""

    def test_trimmed_title(self) -> None:
        """Verify that surrounding whitespace is removed."""
        self.assertEqual(normalize_title("  Example  "), "Example")

    def test_empty_title(self) -> None:
        """Verify that a whitespace-only title is rejected."""
        with self.assertRaises(ValueError):
            normalize_title("   ")

    def test_maximum_length(self) -> None:
        """Verify that a 120-character title is accepted."""
        self.assertEqual(normalize_title("x" * 120), "x" * 120)

    def test_excessive_length(self) -> None:
        """Verify that a 121-character title is rejected."""
        with self.assertRaises(ValueError):
            normalize_title("x" * 121)


if __name__ == "__main__":
    unittest.main()
