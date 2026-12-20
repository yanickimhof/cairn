"""The journal of what an MCP client read from Cairn.

Every request that comes from the read-only MCP server (a search, a list, a note read) is written here, with the time, what was
asked, how many notes came back and which, and whether the request was refused because it fell outside the perimeter. The file
sits in Cairn's own folder (never in the notes folder: a note export or a sync of the notes does not carry it), is readable by the
owner only, and is cut at 512 KB (the previous half is kept as `.1`). If it cannot be written, the request is refused: nothing is
read without leaving a trace."""
import json
import os
import threading
import time

from . import config, lock

LIMIT = 512 * 1024
_lock = threading.Lock()


def path():
    return config.home() / "mcp-audit.jsonl"


def record(what, query="", ids=(), denied=False):
    """Add one line. Raises OSError when it cannot be written."""
    ids = [str(i) for i in ids]
    if lock.enabled():
        query = ""  # the journal is a plain file: with the lock on it says what kind of read it was and which notes, never the words asked
    entry = {"at": time.strftime("%Y-%m-%dT%H:%M:%S%z"), "what": what, "query": str(query)[:200], "n": len(ids), "ids": ids[:20], "denied": bool(denied)}
    line = json.dumps(entry, ensure_ascii=False) + "\n"
    with _lock:
        target = path()
        target.parent.mkdir(parents=True, exist_ok=True)
        if target.exists() and target.stat().st_size > LIMIT:
            os.replace(target, target.with_name(target.name + ".1"))
        handle = os.open(target, os.O_WRONLY | os.O_APPEND | os.O_CREAT, 0o600)
        with os.fdopen(handle, "a", encoding="utf-8") as out:
            out.write(line)


def recent(limit=30):
    """The last entries, newest first."""
    try:
        with open(path(), "r", encoding="utf-8") as handle:
            lines = handle.readlines()[-limit:]
    except OSError:
        return []
    rows = []
    for line in reversed(lines):
        try:
            rows.append(json.loads(line))
        except ValueError:
            continue
    return rows
