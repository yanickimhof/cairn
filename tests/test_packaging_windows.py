"""The Windows installer (Cairn-Setup.exe): a native progress window, no console window, with
install.ps1 of this release embedded in it. Only PowerShell itself can run these scripts (there is
no PowerShell here), so this checks the pieces that do not need to run: that the files exist, that
install.ps1 is still embedded the way scripts/build-exe.ps1 expects, and that nothing obviously
broke the handoff between the two. Real behavior is checked by the "exe" workflow on a Windows
runner, and should be tried once by hand before a release."""
import unittest
from pathlib import Path

from cairn import config

ROOT = Path(__file__).resolve().parent.parent
GUI = ROOT / "packaging" / "windows" / "install-gui.ps1"
BUILD = ROOT / "scripts" / "build-exe.ps1"
INSTALL_PS1 = ROOT / "install.ps1"


class WindowsPackagingTest(unittest.TestCase):
    def test_the_files_are_there(self):
        for path in (GUI, BUILD, INSTALL_PS1):
            self.assertTrue(path.is_file(), path)

    def test_the_installer_still_has_a_place_for_the_embedded_script(self):
        self.assertIn("__INSTALL_PS1_B64__", GUI.read_text())

    def test_the_build_script_fills_in_that_place(self):
        build = BUILD.read_text()
        self.assertIn("__INSTALL_PS1_B64__", build)
        self.assertIn("cairn/config.py", build.replace("\\", "/"))
        self.assertIn("ps2exe", build)

    def test_the_build_reads_the_version_the_exe_reports(self):
        self.assertRegex(config.VERSION, r"^\d+\.\d+\.\d+$")

    def test_the_progress_window_follows_install_ps1_own_step_lines(self):
        self.assertIn("function Say(", INSTALL_PS1.read_text())  # install.ps1's own step marker, "==> ..."
        gui = GUI.read_text()
        self.assertIn("==>", gui)
        self.assertIn("ProgressBar", gui)

    def test_already_installed_is_offered_open_or_update(self):
        gui = GUI.read_text()
        self.assertIn("Cairn.cmd", gui)
        self.assertIn("already installed", gui)


if __name__ == "__main__":
    unittest.main()
