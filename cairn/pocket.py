"""Pocket import: bring the recordings made on a Pocket into Cairn, on demand or by themselves, through Pocket's own public API.

What it does and does not do:
  * It only reads. The key to use is a read-only one (scope recordings:read), made by the person in the Pocket app.
  * The key is kept in the macOS keychain (never in settings.json, never sent to the page, never logged).
  * It reaches two kinds of address, only while an import runs: Pocket's API, and the storage address Pocket gives for one
    recording's audio (https only, no key sent there). Every redirect is checked by the network guard.
  * The audio is the source: Cairn transcribes it again here, with its own models. What Pocket made (its transcript, its summary,
    its tags) is kept apart, in a "Pocket" block of the note, and never mixed with Cairn's own summary.
  * A recording is imported once: its Pocket id is remembered, and the same audio is never added twice."""
import json
import re
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
from datetime import datetime, timezone
from urllib.parse import quote, urlsplit

from . import config, netguard, upload

API = "https://public.heypocketai.com/api/v1/public"
API_HOSTS = ("public.heypocketai.com",)
AUDIO_HOSTS = ("*.s3.*.amazonaws.com", "s3.*.amazonaws.com", "*.s3.amazonaws.com", "s3.amazonaws.com")  # where Pocket keeps the audio
SERVICE, ACCOUNT = "Cairn Pocket API", "pocket_RO"
PAGE = 50
MANUAL_LIMIT = 200
AUTO_LIMIT = 25
EVERY = 600  # seconds between two automatic looks
KEY_FORMAT = re.compile(r"^pk_[A-Za-z0-9_-]{16,200}$")
MAX_TEXT = 400_000


class PocketError(Exception):
    """`code` is what the page translates: no_key, bad_key, rate_limited, unreachable, unavailable, no_audio, unsupported."""

    def __init__(self, code):
        super().__init__(code)
        self.code = code


class Busy(Exception):
    pass


# ---- the key, in the keychain -------------------------------------------------------------------------------------------

def supported():
    return sys.platform == "darwin"


def _security(*args):
    return subprocess.run(["/usr/bin/security", *args], capture_output=True, text=True, timeout=20, check=False)  # nosec B603


def valid_key(value):
    return isinstance(value, str) and bool(KEY_FORMAT.match(value.strip()))


def has_key():
    """Is a key kept? Only the item's attributes are asked for, so the key itself is not read."""
    if not supported():
        return False
    try:
        return _security("find-generic-password", "-s", SERVICE, "-a", ACCOUNT).returncode == 0
    except (OSError, subprocess.SubprocessError):
        return False


def get_key():
    if not supported():
        return ""
    try:
        done = _security("find-generic-password", "-s", SERVICE, "-a", ACCOUNT, "-w")
    except (OSError, subprocess.SubprocessError):
        return ""
    return done.stdout.strip() if done.returncode == 0 else ""


def save_key(value):
    if not supported():
        raise PocketError("unsupported")
    value = (value or "").strip()
    if not valid_key(value):
        raise PocketError("bad_key")
    try:
        done = _security("add-generic-password", "-U", "-s", SERVICE, "-a", ACCOUNT, "-w", value)
    except (OSError, subprocess.SubprocessError):
        raise PocketError("unavailable")
    if done.returncode != 0:
        raise PocketError("unavailable")


def remove_key():
    if supported():
        try:
            _security("delete-generic-password", "-s", SERVICE, "-a", ACCOUNT)
        except (OSError, subprocess.SubprocessError):
            pass


# ---- the API ------------------------------------------------------------------------------------------------------------

def _fail(error):
    if isinstance(error, urllib.error.HTTPError):
        raise PocketError({401: "bad_key", 403: "bad_key", 404: "not_found", 429: "rate_limited"}.get(error.code, "unavailable"))
    if isinstance(error, netguard.NetworkBlocked):
        raise PocketError("blocked")
    raise PocketError("unreachable")


def call(path, key):
    """One read of Pocket's API. The key goes only to Pocket's own address."""
    request = urllib.request.Request(API + path, headers={"Authorization": "Bearer " + key, "Accept": "application/json", "User-Agent": "Cairn"})
    try:
        with netguard.open_url(request, API_HOSTS, timeout=20, reason="Pocket import") as response:
            body = json.loads(response.read(16 << 20))
    except (urllib.error.URLError, OSError, ValueError) as error:
        _fail(error)
    if not isinstance(body, dict) or body.get("success") is False:
        raise PocketError("unavailable")
    return body


def check_key(key):
    """Is the key accepted, and how many recordings are there? Raises PocketError when not."""
    body = call("/recordings?page=1&limit=1", key)
    return {"total": int((body.get("pagination") or {}).get("total") or 0)}


def listing(key, page):
    body = call("/recordings?page=%d&limit=%d" % (page, PAGE), key)
    rows = [r for r in (body.get("data") or []) if isinstance(r, dict) and isinstance(r.get("id"), str)]
    return rows, bool((body.get("pagination") or {}).get("has_more"))


def _iso_ms(value):
    try:
        return int(datetime.fromisoformat(str(value).replace("Z", "+00:00")).timestamp() * 1000)
    except (TypeError, ValueError):
        return None


def _slug(text):
    return re.sub(r"[^A-Za-z0-9]+", "-", str(text or "")).strip("-")[:40]


def reference(detail):
    """What Pocket made of the recording, kept as it is in its own block of the note."""
    summaries = [x.get("v2", {}).get("summary", {}).get("markdown") for x in (detail.get("summarizations") or {}).values() if isinstance(x, dict)]
    summary = next((s for s in reversed(summaries) if isinstance(s, str) and s.strip()), "")
    text = ((detail.get("transcript") or {}).get("text") or "")
    return {
        "id": detail.get("id"), "title": str(detail.get("title") or "")[:200], "language": detail.get("language"),
        "recorded_at": detail.get("recording_at"), "tags": [str(t)[:60] for t in (detail.get("tags") or []) if isinstance(t, (str, int))][:30],
        "transcript": text[:MAX_TEXT], "summary": summary[:MAX_TEXT], "imported_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
    }


# ---- what has been imported ---------------------------------------------------------------------------------------------

_state_lock = threading.Lock()


def _state_path():
    return config.home() / "pocket.json"


def load_state():
    with _state_lock:
        data = config.read_json_safe(_state_path(), default={}) or {}
    imported = data.get("imported") if isinstance(data.get("imported"), dict) else {}
    last = data.get("last") if isinstance(data.get("last"), dict) else None
    return {"imported": imported, "last": last}


def save_state(state):
    with _state_lock:
        config.write_json(_state_path(), state)


# ---- the import ---------------------------------------------------------------------------------------------------------

def import_one(app, key, row, state):
    """Bring one recording over. Returns 'imported' or 'duplicate' (the same audio was already a note)."""
    rid = row["id"]
    detail = call("/recordings/" + quote(rid, safe=""), key).get("data") or {}
    link = (call("/recordings/%s/audio-url?expires_in=900" % quote(rid, safe=""), key).get("data") or {}).get("signed_url")
    if not isinstance(link, str) or not link.startswith("https://"):
        raise PocketError("no_audio")
    when_ms = _iso_ms(detail.get("recording_at") or row.get("recording_at"))
    suffix = "." + urlsplit(link).path.rsplit(".", 1)[-1].lower()
    if suffix not in config.AUDIO_EXT:
        suffix = ".mp3"
    stamp = datetime.fromtimestamp((when_ms or time.time() * 1000) / 1000.0).strftime("%Y-%m-%d-%H%M")
    name = "Pocket-%s-%s%s" % (stamp, _slug(detail.get("title") or row.get("title")) or "recording", suffix)
    audio = urllib.request.Request(link, headers={"User-Agent": "Cairn"})  # no key here: the address itself is the permission
    try:
        with netguard.open_url(audio, AUDIO_HOSTS, timeout=60, reason="Pocket audio") as response:
            length = int(response.headers.get("Content-Length") or 0)
            note, duplicate = upload.receive(app.store, response, length, name, when_ms, config.load_settings()["audio_dir"])
    except upload.Rejected as error:
        raise PocketError("no_audio" if error.code in ("empty", "bad_type", "not_audio") else "unavailable")
    except (urllib.error.URLError, OSError) as error:
        _fail(error)
    full = app.store.get(note["id"])
    if not full.get("pocket"):
        full["pocket"] = reference(detail)
        app.store.save(full)
    state["imported"][rid] = note["id"]
    save_state(state)
    return "duplicate" if duplicate else "imported"


def sync(app, key, since=None, limit=AUTO_LIMIT, progress=None):
    """Import what is new: the recordings that are finished and not yet here (and, when `since` is given, made after it).
    Returns {"imported", "duplicates", "failed", "error"}."""
    state = load_state()
    result = {"imported": 0, "duplicates": 0, "failed": 0, "error": ""}
    page, done = 1, 0
    while True:
        rows, more = listing(key, page)
        fresh = [r for r in rows if r.get("id") not in state["imported"] and r.get("state") == "completed"
                 and not (since and str(r.get("created_at") or "") < since)]
        for row in fresh:
            if done >= limit:
                break
            try:
                outcome = import_one(app, key, row, state)
                result["imported" if outcome == "imported" else "duplicates"] += 1
            except PocketError as error:
                if error.code in ("bad_key", "rate_limited", "unreachable", "blocked", "unavailable"):
                    result["error"] = error.code
                    return result
                result["failed"] += 1
            done += 1
            if progress:
                progress(done)
            time.sleep(0.3)  # one request at a time, no hurry: Pocket's service is not ours to load
        older_only = since and rows and all(str(r.get("created_at") or "") < since for r in rows)  # newest first: nothing newer remains
        if done >= limit or not more or older_only:
            return result
        page += 1


class Importer:
    """One import at a time, started by the person or by the watcher."""

    def __init__(self, app):
        self.app = app
        self._lock = threading.Lock()
        self.job = None

    def state(self):
        with self._lock:
            return dict(self.job) if self.job else None

    def _set(self, **fields):
        with self._lock:
            if self.job is not None:
                self.job.update(fields)

    def start(self, everything):
        key = get_key()
        if not key:
            raise PocketError("no_key")
        with self._lock:
            if self.job and self.job["state"] == "running":
                raise Busy()
            self.job = {"state": "running", "count": 0, "auto": not everything}
        threading.Thread(target=self._run, args=(key, everything), daemon=True).start()

    def _run(self, key, everything):
        try:
            since = None if everything else (config.load_settings().get("pocket_since") or None)
            result = sync(self.app, key, since=since, limit=MANUAL_LIMIT if everything else AUTO_LIMIT, progress=lambda n: self._set(count=n))
            state = load_state()
            state["last"] = dict(result, at=datetime.now(timezone.utc).isoformat(timespec="seconds"))
            save_state(state)
            self._set(state="error" if result["error"] else "done", error=result["error"], **{k: result[k] for k in ("imported", "duplicates", "failed")})
            if result["imported"] and config.load_settings().get("autoprocess", False):
                try:
                    self.app.jobs.start_queue()
                except Exception:  # noqa: BLE001 - a busy queue picks the new recordings up on its next pass
                    pass
        except PocketError as error:
            self._set(state="error", error=error.code)
        except Exception:  # noqa: BLE001 - reported to the page as a plain failure, never raised
            self._set(state="error", error="unavailable")


def status(app):
    state = load_state()
    settings = config.load_settings()
    return {
        "supported": supported(), "configured": has_key(), "auto": settings.get("pocket_auto") is True,
        "job": app.pocket.state(), "last": state["last"], "imported": len(state["imported"]),
    }
