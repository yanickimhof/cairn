"""Connecting Cairn's MCP server to Claude Desktop: the configuration file is read, merged and backed up,
never guessed at or rewritten when it cannot be parsed."""
import json
import platform
import unittest
from pathlib import Path
from unittest import mock

from cairn import mcp_setup


class StateInTest(unittest.TestCase):
    def test_missing_or_empty_text_is_not_added(self):
        for text in (None, "", "   "):
            self.assertEqual(mcp_setup.state_in(text, "/bin/py", ["-m", "cairn", "mcp"]), mcp_setup.NOT_ADDED)

    def test_unparsable_or_non_object_text_is_not_added_not_an_error(self):
        for text in ("{ not json", "[1, 2]", "null", "42"):
            self.assertEqual(mcp_setup.state_in(text, "/bin/py", ["mcp"]), mcp_setup.NOT_ADDED)

    def test_connected_when_the_entry_matches_exactly(self):
        text = json.dumps({"mcpServers": {"cairn": {"command": "/bin/py", "args": ["mcp"]}}})
        self.assertEqual(mcp_setup.state_in(text, "/bin/py", ["mcp"]), mcp_setup.CONNECTED)

    def test_different_when_the_entry_does_not_match(self):
        text = json.dumps({"mcpServers": {"cairn": {"command": "/old/py", "args": ["mcp"]}}})
        self.assertEqual(mcp_setup.state_in(text, "/bin/py", ["mcp"]), mcp_setup.DIFFERENT)


class WithEntryTest(unittest.TestCase):
    def test_adds_to_an_empty_or_missing_file(self):
        for existing in (None, "", "{}"):
            text = mcp_setup.with_entry(existing, "/bin/py", ["mcp"])
            self.assertEqual(mcp_setup.state_in(text, "/bin/py", ["mcp"]), mcp_setup.CONNECTED)

    def test_keeps_other_servers_and_settings(self):
        old = json.dumps({"theme": "x", "mcpServers": {"other": {"command": "o"}}})
        text = mcp_setup.with_entry(old, "/bin/py", ["mcp"])
        data = json.loads(text)
        self.assertEqual(data["theme"], "x")
        self.assertEqual(data["mcpServers"]["other"]["command"], "o")
        self.assertEqual(data["mcpServers"]["cairn"]["command"], "/bin/py")

    def test_broken_file_is_refused_not_overwritten(self):
        with self.assertRaises(ValueError):
            mcp_setup.with_entry("{ not json", "/bin/py", ["mcp"])
        with self.assertRaises(ValueError):
            mcp_setup.with_entry("[1]", "/bin/py", ["mcp"])

    def test_without_entry_keeps_everything_else(self):
        text = mcp_setup.with_entry(json.dumps({"theme": "x", "mcpServers": {"other": {"command": "o"}}}), "/bin/py", ["mcp"])
        back = json.loads(mcp_setup.without_entry(text))
        self.assertNotIn("cairn", back["mcpServers"])
        self.assertEqual(back["mcpServers"]["other"]["command"], "o")
        self.assertEqual(back["theme"], "x")


class FileRoundTripTest(unittest.TestCase):
    """add()/remove()/state() against a real temporary folder standing in for Claude's own settings folder."""

    def _with_support_dir(self, tmp_path):
        patcher = mock.patch("cairn.mcp_setup.support_dir", return_value=tmp_path)
        patcher.start()
        self.addCleanup(patcher.stop)

    def test_add_then_state_then_remove(self):
        import tempfile
        with tempfile.TemporaryDirectory() as d:
            folder = Path(d)
            self._with_support_dir(folder)
            binary, args = "/bin/py", ["-m", "cairn", "mcp"]
            self.assertEqual(mcp_setup.state(binary, args), mcp_setup.NOT_ADDED)
            mcp_setup.add(binary, args)
            self.assertEqual(mcp_setup.state(binary, args), mcp_setup.CONNECTED)
            path = folder / "claude_desktop_config.json"
            self.assertTrue(path.exists())
            mcp_setup.add(binary, args)  # a second add: a backup of the first write now exists
            self.assertTrue(path.with_suffix(".json.cairn-backup").exists())
            mcp_setup.remove()
            self.assertEqual(mcp_setup.state(binary, args), mcp_setup.NOT_ADDED)
            self.assertNotIn("cairn", json.loads(path.read_text())["mcpServers"])

    def test_state_is_missing_when_the_folder_does_not_exist(self):
        self._with_support_dir(None)
        self.assertEqual(mcp_setup.state("/bin/py", ["mcp"]), mcp_setup.MISSING)

    def test_remove_on_a_file_that_was_never_added_does_nothing(self):
        import tempfile
        with tempfile.TemporaryDirectory() as d:
            self._with_support_dir(Path(d))
            mcp_setup.remove()  # no file at all: must not raise
            (Path(d) / "claude_desktop_config.json").write_text(json.dumps({"mcpServers": {"other": {"command": "o"}}}))
            mcp_setup.remove()
            self.assertEqual(json.loads((Path(d) / "claude_desktop_config.json").read_text())["mcpServers"]["other"]["command"], "o")


class CommandTest(unittest.TestCase):
    def test_command_points_inside_this_install_s_own_venv(self):
        binary, args = mcp_setup.command()
        self.assertIn(".venv", binary)
        self.assertEqual(args, ["-m", "cairn", "mcp"])
        self.assertTrue(binary.endswith("python.exe") if platform.system() == "Windows" else binary.endswith("python"))


if __name__ == "__main__":
    unittest.main()
