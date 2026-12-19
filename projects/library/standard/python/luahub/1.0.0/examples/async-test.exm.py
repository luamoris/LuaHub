# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::
#
#   TEST: ConcurrentResults
#
#   Verifies order and task failure using isolated asyncio tests.
#
#   PUBLIC:
#   - TestCollectLabels
#
#   PRIVATE:
#   - _first, _second, _fail
#
# :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

"""Verify ordered asynchronous results and failure propagation."""

# Rename async.exm.py to concurrent_results.py and this file to
# test_concurrent_results.py.
import unittest

from concurrent_results import collect_labels


async def _first() -> str:
    """Return the first synthetic label."""
    return "first"


async def _second() -> str:
    """Return the second synthetic label."""
    return "second"


async def _fail() -> str:
    """Raise the synthetic ValueError used by the failure test."""
    raise ValueError("Illustrative task failure.")


class TestCollectLabels(unittest.IsolatedAsyncioTestCase):
    """Verify asynchronous result and error contracts."""

    async def test_result_order(self) -> None:
        """Verify that results preserve the supplied reader order."""
        result = await collect_labels([_first, _second])

        self.assertEqual(result, ["first", "second"])

    async def test_failure_propagates(self) -> None:
        """Verify that a reader failure remains in the error group."""
        with self.assertRaises(ExceptionGroup) as raised:
            await collect_labels([_first, _fail])

        self.assertIsNotNone(raised.exception.subgroup(ValueError))
