"""End-to-end check of an installed Cairn, with the real speech engine and the real local model.

It starts the app the way a user does, adds a recording the same way the "Add audio files" button
does (an upload, not a Pocket folder), then drives it through its API: import, transcribe, summarize,
export, rename, delete, and a privacy check.

    python scripts/appcheck.py --audio speech.mp3 --expect launch,march
"""

import argparse
import http.client
import json
import os
import re
import subprocess
import sys
import threading
import time
from pathlib import Path
from urllib.parse import quote


def fail(message):
    print("FAIL:", message, flush=True)
    sys.exit(1)


class Client:
    def __init__(self, url):
        match = re.match(r"http://127\.0\.0\.1:(\d+)/\?k=(\S+)", url)
        self.port, self.token = int(match.group(1)), match.group(2)
        self.cookie = "cairn_session=" + self.token

    def call(self, method, path, body=None):
        conn = http.client.HTTPConnection("127.0.0.1", self.port, timeout=120)
        headers = {"Cookie": self.cookie}
        if method == "POST":
            headers.update({"Content-Type": "application/json", "X-Cairn": "1"})
        conn.request(method, path, json.dumps(body or {}) if method == "POST" else None, headers)
        response = conn.getresponse()
        raw = response.read().decode("utf-8", "replace")
        conn.close()
        try:
            return response.status, json.loads(raw)
        except ValueError:
            return response.status, raw

    def upload(self, path):
        """Add a recording the same way the "Add audio files" button does: a raw upload, not a Pocket folder."""
        data = Path(path).read_bytes()
        conn = http.client.HTTPConnection("127.0.0.1", self.port, timeout=120)
        headers = {
            "Cookie": self.cookie,
            "Content-Type": "application/octet-stream",
            "X-Cairn": "1",
            "X-Filename": quote(Path(path).name),
            "X-Last-Modified": str(int(time.time() * 1000)),
            "Content-Length": str(len(data)),
        }
        conn.request("POST", "/api/import/file", data, headers)
        response = conn.getresponse()
        raw = response.read().decode("utf-8", "replace")
        conn.close()
        try:
            return response.status, json.loads(raw)
        except ValueError:
            return response.status, raw


def start_app(home):
    config = json.loads((home / "config.json").read_text(encoding="utf-8"))
    python = home / (".venv/Scripts/python.exe" if os.name == "nt" else ".venv/bin/python")
    env = dict(
        os.environ, CAIRN_HOME=str(home), PYTHONPATH=config["app_dir"],
        CAIRN_NO_BROWSER="1", CAIRN_PORT="8799", PYTHONUNBUFFERED="1", HF_HUB_OFFLINE="1", DO_NOT_TRACK="1",
    )
    env["PATH"] = str(home / "bin") + os.pathsep + env.get("PATH", "")
    process = subprocess.Popen([str(python), "-m", "cairn"], env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    lines, found = [], []

    def pump():
        for line in process.stdout:
            lines.append(line)
            match = re.search(r"Open: (http://127\.0\.0\.1:\d+/\?k=\S+)", line)
            if match:
                found.append(match.group(1))

    threading.Thread(target=pump, daemon=True).start()
    for _ in range(120):
        if found:
            return process, found[0], lines
        if process.poll() is not None:
            fail("the app stopped at start: " + "".join(lines)[-500:])
        time.sleep(1)
    fail("the app did not print its address")


def stop(process):
    if os.name == "nt":
        subprocess.run(["taskkill", "/F", "/T", "/PID", str(process.pid)], capture_output=True, check=False)
    else:
        process.terminate()
    try:
        process.wait(timeout=20)
    except subprocess.TimeoutExpired:
        process.kill()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--audio", required=True, help="a recording with speech")
    parser.add_argument("--expect", default="", help="comma separated words that must be heard")
    parser.add_argument("--home", default=os.environ.get("CAIRN_HOME") or str(Path.home() / "Cairn"))
    parser.add_argument("--timeout", type=int, default=1500)
    args = parser.parse_args()
    home = Path(args.home)
    for launcher in ("Cairn.command", "bin/cairn") if os.name != "nt" else ("Cairn.cmd",):
        if not (home / launcher).is_file():
            fail("launcher missing: %s" % launcher)

    process, url, lines = start_app(home)
    try:
        client = Client(url)
        status, state = client.call("GET", "/api/state")
        if status != 200:
            fail("state: %s %s" % (status, state))
        if not state["ollama"]:
            fail("the local model server is not running")
        print("OK: app started, model server up", flush=True)

        status, result = client.upload(args.audio)
        if status != 200 or not result.get("ok"):
            fail("upload was not accepted: %s %s" % (status, result))
        note_id = result["id"]
        print("OK: recording uploaded (%s)" % note_id, flush=True)

        if client.call("POST", "/api/import")[0] != 202:
            fail("import was not accepted")
        deadline = time.time() + args.timeout
        while time.time() < deadline:
            time.sleep(3)
            state = client.call("GET", "/api/state")[1]
            if not state["job"]["running"]:
                break
        else:
            fail("the import did not finish in time")
        if state["job"]["errors"]:
            fail("job errors: %s" % state["job"]["errors"])
        notes = state["notes"]
        mine = next((n for n in notes if n["id"] == note_id), None)
        if mine is None or mine["status"] != "done":
            fail("note not done: %s" % notes)
        note = client.call("GET", "/api/note/" + note_id)[1]
        heard = " ".join(s["text"] for s in note["segments"]).lower()
        print("Heard:", heard, flush=True)
        print("Title:", note["title"], "| reliability:", note["quality"], "| passages:", note["passages"], flush=True)
        for word in [w.strip().lower() for w in args.expect.split(",") if w.strip()]:
            if word not in heard:
                fail("expected %r in the transcript" % word)
        if not isinstance(note.get("summary"), dict) or "tldr" not in note["summary"]:
            fail("no summary")
        print("OK: imported, transcribed, summarized locally", flush=True)

        for fmt, marker in (("md", "# "), ("html", "<!doctype html>"), ("text", "")):
            status, body = client.call("GET", "/api/note/%s/export?fmt=%s" % (note_id, fmt))
            if status != 200 or marker not in body:
                fail("export %s" % fmt)
        if client.call("POST", "/api/note/%s/rename" % note_id, {"title": "Check"})[0] != 200:
            fail("rename")
        if not any((home / "Audio").rglob("*" + Path(args.audio).suffix)):
            fail("the audio copy is missing")
        status, result = client.call("POST", "/api/note/%s/delete" % note_id)
        if status != 200 or not result.get("ok"):
            fail("delete")
        if any((home / "Audio").rglob("*" + Path(args.audio).suffix)):
            fail("the audio copy is still on the computer")
        print("OK: export, rename, delete", flush=True)

        # a background task (reading the notes for the search) may still be finishing: the server then says
        # "busy" (409), which is not a failure of the check. Wait for it to be free and ask again.
        status = 409
        for _ in range(30):
            status = client.call("POST", "/api/privacy/check")[0]
            if status != 409:
                break
            time.sleep(2)
        if status != 202:
            fail("the privacy check was not accepted (HTTP %s)" % status)
        for _ in range(120):
            time.sleep(2)
            if not client.call("GET", "/api/state")[1]["job"]["running"]:
                break
        report = client.call("GET", "/api/privacy")[1]["report"] or {}
        print("Privacy check:", json.dumps(report), flush=True)
        if report.get("external") or report.get("blocked"):
            fail("outgoing connections detected: %s %s" % (report.get("external"), report.get("blocked")))
        if report.get("leftover"):
            print("Note: connections already open before the test (earlier download):", report["leftover"], flush=True)
        if report.get("errors"):
            fail("the privacy check could not exercise the engines: %s" % report["errors"])
        if not report.get("model_server_seen"):
            fail("the privacy check did not see the local model server")
        print("OK: no connection leaves this computer (Cairn, speech engine, model server)", flush=True)
    finally:
        stop(process)
    print("App check passed.")


if __name__ == "__main__":
    main()
