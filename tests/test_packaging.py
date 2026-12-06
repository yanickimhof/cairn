"""The macOS installer app that goes in the disk image: it must show a native progress window and run
the installer of its own release, with no Terminal window."""
import os
import plistlib
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

from cairn import config

ROOT = Path(__file__).resolve().parent.parent
APP = ROOT / "packaging" / "macos" / "Install Cairn.app"
SCRIPT = APP / "Contents" / "MacOS" / "install-cairn"
PROGRESS_SCRIPT = APP / "Contents" / "Resources" / "progress.applescript"

# A fake osascript, since the real one only exists on macOS: it answers the three calls install-cairn
# makes (the already-installed dialog, the profile-choice list, and the progress window) and logs every
# call it received, so a test can check what was asked and what was shown.
OSASCRIPT_STUB = '''#!/bin/bash
echo "$@" >> "$OSASCRIPT_LOG"
if [ "$1" = "-e" ]; then
  case "$2" in
    *"already installed"*) echo "${OSASCRIPT_DIALOG_CHOICE:-Open Cairn}" ;;
    *"choose from list"*) echo "${OSASCRIPT_PROFILE_CHOICE:-Light (about 2.5 GB)}" ;;
    *) echo "" ;;
  esac
  exit 0
fi
# a call on the progress script: $1=script path, $2=install log, $3=the installer's process id
pid="$3"
while kill -0 "$pid" 2>/dev/null; do sleep 0.05; done
if grep -q "Error:" "$2" 2>/dev/null; then echo "1"; else echo "0"; fi
'''


class BundleTest(unittest.TestCase):
    def test_the_bundle_describes_an_app_that_runs_the_script(self):
        info = plistlib.loads((APP / "Contents" / "Info.plist").read_bytes())
        self.assertEqual(info["CFBundleExecutable"], "install-cairn")
        self.assertEqual(info["CFBundleVersion"], "__VERSION__")  # filled in by the build script
        self.assertTrue(SCRIPT.is_file() and os.access(SCRIPT, os.X_OK))

    def test_the_scripts_are_valid_shell(self):
        for path in (SCRIPT, ROOT / "scripts" / "build-dmg.sh"):
            done = subprocess.run(["bash", "-n", str(path)], capture_output=True, text=True, check=False)
            self.assertEqual(done.returncode, 0, done.stderr)

    def test_the_progress_window_script_is_bundled(self):
        self.assertTrue(PROGRESS_SCRIPT.is_file())
        self.assertIn("progress total steps", PROGRESS_SCRIPT.read_text())

    def test_the_note_explains_how_to_open_it(self):
        note = (ROOT / "packaging" / "macos" / "Read me first.txt").read_text()
        self.assertIn("Open Anyway", note)
        self.assertIn("Control-click", note)

    def test_the_build_reads_the_version_the_app_reports(self):
        build = (ROOT / "scripts" / "build-dmg.sh").read_text()
        self.assertIn('cairn/config.py', build)
        self.assertRegex(config.VERSION, r"^\d+\.\d+\.\d+$")


class LaunchTest(unittest.TestCase):
    """Run the app's script with a stand-in for `osascript` and a fake installer, in a temporary home."""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        base = Path(self.tmp.name)
        self.home = base / "home"
        self.home.mkdir()
        self.app = base / "Install Cairn.app"          # a name with a space, like the real one
        shutil.copytree(APP, self.app)
        resources = self.app / "Contents" / "Resources"
        resources.mkdir(exist_ok=True)
        (resources / "install.sh").write_text('#!/bin/bash\necho "==> fake step"\necho "fake installer ran"\n')
        self.bin = base / "bin"
        self.bin.mkdir()
        self.osascript_log = base / "osascript.log"
        stub = self.bin / "osascript"
        stub.write_text(OSASCRIPT_STUB)
        stub.chmod(0o755)
        self.env = dict(
            os.environ, HOME=str(self.home), TMPDIR=str(base),
            PATH=str(self.bin) + os.pathsep + os.environ["PATH"],
            OSASCRIPT_LOG=str(self.osascript_log),
        )

    def tearDown(self):
        self.tmp.cleanup()

    def run_app(self, profile_choice=None, dialog_choice=None):
        env = dict(self.env)
        if profile_choice is not None:
            env["OSASCRIPT_PROFILE_CHOICE"] = profile_choice
        if dialog_choice is not None:
            env["OSASCRIPT_DIALOG_CHOICE"] = dialog_choice
        return subprocess.run([str(self.app / "Contents" / "MacOS" / "install-cairn")], capture_output=True, text=True, env=env, check=False)

    def install_log_text(self):
        logs = list(Path(self.tmp.name).glob("cairn-install*"))
        self.assertEqual(len(logs), 1, logs)
        return logs[0].read_text()

    def test_a_first_launch_runs_the_installer_with_a_progress_window_and_no_terminal(self):
        done = self.run_app()
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertIn("fake installer ran", self.install_log_text())
        calls = self.osascript_log.read_text()
        self.assertIn("progress.applescript", calls)
        self.assertNotIn("Terminal", calls)  # no Terminal window is opened any more

    def test_the_profile_chosen_in_the_dialog_is_passed_to_the_installer(self):
        (self.app / "Contents" / "Resources" / "install.sh").write_text(
            '#!/bin/bash\necho "==> fake step"\necho "CAIRN_PROFILE=$CAIRN_PROFILE"\n'
        )
        self.run_app(profile_choice="Standard (about 6.0 GB)")
        self.assertIn("CAIRN_PROFILE=standard", self.install_log_text())

    def test_already_installed_offers_to_open_or_update(self):
        (self.home / "Cairn" / "bin").mkdir(parents=True)
        cairn_bin = self.home / "Cairn" / "bin" / "cairn"
        cairn_bin.write_text('#!/bin/bash\necho "opened: $*" >> "%s"\n' % (Path(self.tmp.name) / "opened.log"))
        cairn_bin.chmod(0o755)
        self.run_app(dialog_choice="Open Cairn")
        opened = (Path(self.tmp.name) / "opened.log").read_text()
        self.assertIn("service open", opened)

    def test_already_installed_can_be_updated_without_a_model_choice(self):
        (self.home / "Cairn" / "bin").mkdir(parents=True)
        (self.home / "Cairn" / "bin" / "cairn").write_text("#!/bin/bash\nexit 0\n")
        (self.home / "Cairn" / "bin" / "cairn").chmod(0o755)
        (self.app / "Contents" / "Resources" / "install.sh").write_text(
            '#!/bin/bash\necho "==> fake step"\necho "CAIRN_PROFILE=${CAIRN_PROFILE:-unset}"\n'
        )
        self.run_app(dialog_choice="Update")
        self.assertIn("CAIRN_PROFILE=unset", self.install_log_text())  # update: install.sh decides by itself
        calls = self.osascript_log.read_text()
        self.assertNotIn("choose from list", calls)  # no model choice is asked again

    def test_a_failing_installer_says_so(self):
        (self.app / "Contents" / "Resources" / "install.sh").write_text("#!/bin/bash\necho 'Error: boom' >&2\nexit 3\n")
        done = self.run_app()
        self.assertEqual(done.returncode, 1, done.stderr)
        self.assertIn("installation stopped", self.osascript_log.read_text())


if __name__ == "__main__":
    unittest.main()
