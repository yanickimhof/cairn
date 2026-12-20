"""Settings, Models says what is really there: a chosen model that is not installed is not "in use", a model server older
than the installed program is named, and a model chosen by hand is listed."""
import os
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))


class StatusTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        os.environ.update(CAIRN_HOME=str(Path(cls.tmp.name) / "Cairn"), CAIRN_ENGINE="mlx")
        os.environ.pop("CAIRN_LLM", None)

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def listing(self, chosen, installed, up=True, stale=None):
        from cairn import config, llm, models

        sizes = [{"name": n, "size": 5_000_000_000} for n in installed]
        base = dict(config.install_config(), llm=chosen)
        with mock.patch.object(config, "install_config", return_value=base), mock.patch.object(llm, "models", return_value=sizes), \
                mock.patch.object(llm, "available", return_value=up), mock.patch.object(llm, "stale_server", return_value=stale):
            return models.listing(None)

    def test_a_chosen_model_that_is_missing_is_flagged(self):
        out = self.listing("qwen3:8b", ["qwen3-embedding:0.6b"])
        row = next(m for m in out["llm"] if m["id"] == "qwen3:8b")
        self.assertTrue(row["selected"] and not row["installed"])
        self.assertEqual(out["llm_status"], {"model": "qwen3:8b", "installed": False, "server_up": True, "stale": None})

    def test_a_chosen_model_that_is_installed_is_fine(self):
        out = self.listing("qwen3:8b", ["qwen3:8b"])
        self.assertTrue(out["llm_status"]["installed"])

    def test_a_model_chosen_by_hand_is_listed_as_the_one_in_use(self):
        out = self.listing("mine:7b", ["mine:7b"])
        row = out["llm"][-1]
        self.assertEqual((row["id"], row["custom"], row["selected"], row["installed"]), ("mine:7b", True, True, True))
        self.assertTrue(out["llm_status"]["installed"])

    def test_a_server_older_than_the_program_is_reported(self):
        stale = {"installed": "0.40.25", "running": "0.40.11"}
        self.assertEqual(self.listing("qwen3:8b", ["qwen3:8b"], stale=stale)["llm_status"]["stale"], stale)

    def test_no_server_is_reported(self):
        out = self.listing("qwen3:8b", [], up=False)
        self.assertFalse(out["llm_status"]["server_up"])
        self.assertIsNone(out["llm_status"]["stale"])

    def test_the_mlx_model_is_offered_on_a_mac_only(self):
        from cairn import catalog

        entry = next(m for m in catalog.LLM if m["id"] == "qwen3.5:9b-mlx")
        self.assertEqual((entry["os"], entry["min_ollama"]), ("darwin", "0.40.25"))
        with mock.patch.object(sys, "platform", "win32"):
            self.assertNotIn("qwen3.5:9b-mlx", [m["id"] for m in self.listing("qwen3:8b", [])["llm"]])
        with mock.patch.object(sys, "platform", "darwin"):
            ids = [m["id"] for m in self.listing("qwen3:8b", [])["llm"]]
            self.assertIn("qwen3.5:9b-mlx", ids)
            self.assertNotIn("os", next(m for m in self.listing("qwen3:8b", [])["llm"] if m["id"] == "qwen3.5:9b-mlx"))


class StaleServerTest(unittest.TestCase):
    def setUp(self):
        from cairn import llm

        llm._STALE.update(at=0.0, value=None)
        self.llm = llm

    def run_version(self, text):
        import subprocess

        done = subprocess.CompletedProcess([], 0, stdout=text, stderr="")
        with mock.patch.object(self.llm, "find_ollama", return_value="/bin/ollama"), mock.patch("subprocess.run", return_value=done):
            return self.llm.stale_server(max_age=0)

    def test_an_update_without_a_restart(self):
        self.assertEqual(self.run_version("ollama version is 0.40.11\nWarning: client version is 0.40.25\n"),
                         {"installed": "0.40.25", "running": "0.40.11"})

    def test_same_versions(self):
        self.assertIsNone(self.run_version("ollama version is 0.40.25\n"))

    def test_a_server_newer_than_the_program_is_not_stale(self):
        self.assertIsNone(self.run_version("ollama version is 0.40.30\nWarning: client version is 0.40.25\n"))

    def test_no_program_found(self):
        with mock.patch.object(self.llm, "find_ollama", return_value=None):
            self.assertIsNone(self.llm.stale_server(max_age=0))

    def test_the_structured_output_error_names_the_stale_server(self):
        import urllib.error

        error = urllib.error.HTTPError("http://x", 501, "no", {}, None)
        stale = {"installed": "0.40.25", "running": "0.40.11"}
        with mock.patch.object(self.llm, "_post", side_effect=error), mock.patch.object(self.llm, "stale_server", return_value=stale):
            with self.assertRaises(self.llm.LLMError) as caught:
                self.llm.chat("s", "u", schema={"type": "object"})
        self.assertIn("0.40.25", str(caught.exception))
        self.assertIn("0.40.11", str(caught.exception))
        self.assertIn("restart", str(caught.exception))


if __name__ == "__main__":
    unittest.main()
