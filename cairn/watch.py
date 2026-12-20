"""Quiet background upkeep: recordings are processed by themselves only if the person turned that on, plus a daily
privacy check and, unless turned off, a daily look for a new version."""

import threading
import time
import traceback
from datetime import datetime

from . import config, embed, jobs, lock, menubar, pocket, privacy

DAY = 24 * 3600


def _age(report):
    """Seconds since the last privacy check (a very large number when there is none)."""
    try:
        return time.time() - datetime.fromisoformat(report["when"]).timestamp()
    except (TypeError, KeyError, ValueError):
        return 10 * DAY


class Watcher:
    def __init__(self, app):
        self.app = app
        self.update_at = 0.0
        self.privacy_at = 0.0
        self.queue_at = 0.0
        self.index_at = 0.0
        self.pocket_at = 0.0

    def tick(self, now=None):
        """One pass. Does nothing while a job is running, so it never competes with the user's work."""
        now = time.time() if now is None else now
        app = self.app
        menubar.ensure(bool(config.load_settings().get("menubar", True)))  # the menu bar item follows the setting, also while locked
        if lock.locked():
            return  # nothing can be read while Cairn is locked: the upkeep waits
        if lock.due() and not app.jobs.snapshot()["running"]:
            lock.lock_now()
            return
        settings = config.load_settings()
        if app.jobs.snapshot()["running"]:
            return
        info = lock.info()
        if info.get("enabled") and not info.get("locked") and not info.get("migrating"):
            try:
                if info.get("opening"):
                    app.jobs.start_unseal()  # turning the lock off was interrupted: finish it
                    return
                if not info.get("sealed") or lock.recheck_due():
                    app.jobs.start_seal()  # an interrupted pass is taken up again, and a seal that failed once is tried again
                    return
            except Exception:  # noqa: BLE001
                pass
        if settings.get("autoprocess", False) and not app.jobs.paused and now - self.queue_at >= 15 and now >= getattr(app.jobs, 'llm_blocked_until', 0.0) and app.waiting_count():
            self.queue_at = now
            try:
                app.jobs.start_queue()
            except jobs.Busy:
                pass
            return
        if settings.get("pocket_auto") and now - self.pocket_at >= pocket.EVERY and not app.jobs.paused:
            self.pocket_at = now  # looked at every ten minutes at most; a failure is tried again at the next look
            try:
                app.pocket.start(everything=False)
            except (pocket.PocketError, pocket.Busy, config.Locked):
                pass
        if now - self.index_at >= 60 and not app.jobs.paused:
            self.index_at = now  # a failing index (model server stopped) is tried again a minute later, never in a loop
            try:
                model = embed.chosen()
                if model and embed.built.get(model) != app.store.signature():
                    app.jobs.start_index(model)
                    return
            except (jobs.Busy, AttributeError):
                pass
        if settings.get("autocheck", True) and now - self.update_at >= DAY:
            self.update_at = now
            try:
                app.update_info = app.check_update()
            except Exception:  # offline or GitHub unreachable: stay quiet, try again tomorrow
                pass
        if _age(privacy.last_report()) >= DAY and now - self.privacy_at >= 600:
            self.privacy_at = now
            try:
                app.jobs.start_privacy()
            except jobs.Busy:
                pass

    def loop(self):
        time.sleep(10)
        while True:
            try:
                self.tick()
            except Exception:  # one bad pass must not end the upkeep for good
                traceback.print_exc()
            time.sleep(10)


def start(app):
    threading.Thread(target=Watcher(app).loop, daemon=True).start()
