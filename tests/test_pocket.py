"""Pocket import: Pocket's service is replaced by a fake that answers where the real one would; nothing leaves this computer."""

import io
import os
import sys
import tempfile
import unittest
import urllib.error
from contextlib import contextmanager
from types import SimpleNamespace
from unittest import mock

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

MP3 = b"ID3\x03\x00\x00\x00\x00\x00\x00" + b"\xff\xfb\x90\x00" * 200


def detail(rid, title="Weekly", summary="# Notes\n- point"):
    return {"id": rid, "title": title, "language": "en", "recording_at": "2026-12-20T09:51:14Z", "tags": ["work"],
            "transcript": {"text": "Hello there."},
            "summarizations": {"s1": {"processingStatus": "ok"}, "s2": {"v2": {"summary": {"markdown": summary}}}}}


class Fake:
    """Pocket's side: a list of recordings, one detail and one audio address each. Every call is recorded."""

    def __init__(self, rows, fail=None):
        self.rows, self.fail, self.calls = rows, fail, []

    @contextmanager
    def open_url(self, request, hosts, timeout=10, reason=""):
        path = request.full_url.split("?")[0]
        self.calls.append((path, tuple(hosts), request.get_header("Authorization")))
        if self.fail:
            raise self.fail
        if path.endswith("/recordings"):
            query = request.full_url.split("?")[1]
            page = int(dict(p.split("=") for p in query.split("&"))["page"])
            size = 2
            chunk = self.rows[(page - 1) * size: page * size]
            body = {"success": True, "data": chunk, "pagination": {"total": len(self.rows), "has_more": page * size < len(self.rows)}}
            yield self._json(body)
        elif path.endswith("/audio-url"):
            yield self._json({"success": True, "data": {"signed_url": "https://bucket.s3.us-east-2.amazonaws.com/x/%s.mp3?sig=1" % path.split("/")[-2]}})
        elif "amazonaws.com" in path:
            yield SimpleNamespace(read=io.BytesIO(MP3 + path.encode()).read, headers={"Content-Length": str(len(MP3 + path.encode()))})
        else:
            rid = path.rsplit("/", 1)[-1]
            yield self._json({"success": True, "data": detail(rid)})

    @staticmethod
    def _json(body):
        import json

        raw = json.dumps(body).encode()
        return SimpleNamespace(read=lambda n=-1: raw, headers={"Content-Length": str(len(raw))})


class PocketTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        os.environ.update(CAIRN_HOME=os.path.join(cls.tmp.name, "Cairn"), CAIRN_ENGINE="mlx", CAIRN_WHISPER_MODEL=cls.tmp.name)
        from cairn import config, notes, pocket

        cls.config, cls.pocket = config, pocket
        cls.notes = notes

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def setUp(self):
        import shutil

        shutil.rmtree(self.config.home(), ignore_errors=True)
        self.config.home().mkdir(parents=True)
        self.app = SimpleNamespace(store=self.notes.Store(self.config.home() / "Texts"))

    def rows(self, n, state="completed"):
        return [{"id": "id-%d" % i, "title": "T%d" % i, "state": state, "recording_at": "2026-12-20T09:51:14Z",
                 "created_at": "2026-12-%02dT10:00:00Z" % (20 - i)} for i in range(n)]

    def sync(self, fake, **kw):
        with mock.patch.object(self.pocket.netguard, "open_url", fake.open_url), mock.patch.object(self.pocket.time, "sleep"):
            return self.pocket.sync(self.app, "pk_" + "a" * 24, **kw)

    def test_a_key_is_checked_for_its_shape_before_anything_else(self):
        for good in ("pk_" + "a1B2" * 6, "pk_abc-DEF_123456789012"):
            self.assertTrue(self.pocket.valid_key(good))
        for bad in ("", "abc", "pk_short", "pk_" + "a" * 24 + " x", None, "sk-" + "a" * 30):
            self.assertFalse(self.pocket.valid_key(bad))

    def test_the_key_lives_in_the_keychain_and_is_never_read_just_to_know_it_is_there(self):
        runs = []

        def fake(*args):
            runs.append(args)
            return SimpleNamespace(returncode=0, stdout="pk_secret\n")

        with mock.patch.object(self.pocket, "supported", return_value=True), mock.patch.object(self.pocket, "_security", fake):
            self.assertTrue(self.pocket.has_key())
            self.assertNotIn("-w", runs[-1])  # presence only: the secret is not read
            self.assertEqual(self.pocket.get_key(), "pk_secret")
            self.pocket.save_key("pk_" + "a" * 24)
            self.assertEqual(runs[-1][:2], ("add-generic-password", "-U"))
            with self.assertRaises(self.pocket.PocketError):
                self.pocket.save_key("not a key")
            self.pocket.remove_key()
            self.assertEqual(runs[-1][0], "delete-generic-password")
        settings = self.config.load_settings()
        self.assertNotIn("pk_", repr(settings))  # nothing about the key in the settings file

    def test_the_key_goes_to_pockets_address_only_and_errors_are_named(self):
        fake = Fake(self.rows(1))
        with mock.patch.object(self.pocket.netguard, "open_url", fake.open_url):
            self.assertEqual(self.pocket.check_key("pk_" + "b" * 24), {"total": 1})
        path, hosts, auth = fake.calls[0]
        self.assertEqual(hosts, self.pocket.API_HOSTS)
        self.assertTrue(path.startswith("https://public.heypocketai.com/"))
        self.assertEqual(auth, "Bearer pk_" + "b" * 24)
        for error, code in ((urllib.error.HTTPError("u", 401, "x", {}, None), "bad_key"), (urllib.error.HTTPError("u", 429, "x", {}, None), "rate_limited"),
                            (urllib.error.HTTPError("u", 500, "x", {}, None), "unavailable"), (OSError("down"), "unreachable"),
                            (self.pocket.netguard.NetworkBlocked("no"), "blocked")):
            with mock.patch.object(self.pocket.netguard, "open_url", Fake([], fail=error).open_url):
                with self.assertRaises(self.pocket.PocketError) as caught:
                    self.pocket.check_key("pk_" + "b" * 24)
            self.assertEqual(caught.exception.code, code)

    def test_new_finished_recordings_come_over_once_with_pockets_work_kept_apart(self):
        fake = Fake(self.rows(3) + [dict(self.rows(1)[0], id="id-9", state="processing")])
        result = self.sync(fake)
        self.assertEqual((result["imported"], result["error"]), (3, ""))  # the unfinished one waits
        audio_calls = [c for c in fake.calls if "amazonaws" in c[0]]
        self.assertEqual(len(audio_calls), 3)
        self.assertTrue(all(c[1] == self.pocket.AUDIO_HOSTS and c[2] is None for c in audio_calls))  # the key is not sent to the storage
        notes = [n for n in self.app.store.slim()]
        self.assertEqual(len(notes), 3)
        full = self.app.store.get(notes[0]["id"])
        self.assertEqual(full["status"], "waiting")  # Cairn transcribes the audio itself
        self.assertEqual(full["pocket"]["transcript"], "Hello there.")
        self.assertEqual(full["pocket"]["summary"], "# Notes\n- point")
        self.assertEqual(full["pocket"]["tags"], ["work"])
        self.assertNotIn("summary", {k for k in full if k == "summary"})  # nothing mixed into Cairn's own summary
        again = self.sync(Fake(self.rows(3)))  # a second look finds nothing new, and downloads nothing
        self.assertEqual(again["imported"], 0)
        self.assertEqual(len(self.app.store.slim()), 3)

    def test_the_automatic_look_takes_only_what_was_made_after_it_was_switched_on(self):
        fake = Fake(self.rows(6))  # created Dec 20, 19, 18, 17, 16, 15; two per page
        result = self.sync(fake, since="2026-12-19T00:00:00Z")
        self.assertEqual(result["imported"], 2)
        self.assertEqual(len([c for c in fake.calls if c[0].endswith("/recordings")]), 2)  # it stops at the first page that is all older

    def test_a_refused_key_or_a_busy_service_stops_the_run_with_its_reason(self):
        class Flaky(Fake):
            @contextmanager
            def open_url(self, request, hosts, timeout=10, reason=""):
                if "/recordings/id-" in request.full_url and "amazonaws" not in request.full_url:
                    raise urllib.error.HTTPError(request.full_url, 429, "slow", {}, None)
                with super().open_url(request, hosts, timeout, reason) as response:
                    yield response

        result = self.sync(Flaky(self.rows(2)))
        self.assertEqual((result["imported"], result["error"]), (0, "rate_limited"))
        self.assertEqual(self.app.store.slim(), [])

    def test_automatic_import_is_a_setting_that_remembers_when_it_began(self):
        self.assertFalse(self.config.load_settings()["pocket_auto"])
        saved = self.config.save_settings({"pocket_auto": True})
        self.assertTrue(saved["pocket_auto"])
        self.assertRegex(saved["pocket_since"], r"^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$")
        first = saved["pocket_since"]
        self.assertEqual(self.config.save_settings({"pocket_auto": False})["pocket_since"], first)  # switched off and on again: nothing is lost
        with self.assertRaises(ValueError):
            self.config.save_settings({"pocket_since": "yesterday"})


if __name__ == "__main__":
    unittest.main()
