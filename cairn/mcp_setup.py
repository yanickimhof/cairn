"""Connect Cairn's read-only MCP server (cairn/mcp.py) to Claude Desktop by editing its configuration file.

The file is only ever changed on request (a click in Settings), a backup copy is kept next to it, and a
file that cannot be parsed as a JSON object is left alone: the caller is told so, nothing is guessed.
"""
import json
import os
import platform
from pathlib import Path

from . import config

KEY = "cairn"

MISSING = "missing"          # Claude Desktop does not seem to be installed
NOT_ADDED = "not_added"       # installed, Cairn not added yet
DIFFERENT = "different"       # added, but with other settings than the ones chosen here
CONNECTED = "connected"       # added with exactly these settings


def support_dir():
    """Claude Desktop's own settings folder for this platform, or None where it is not known to exist."""
    system = platform.system()
    if system == "Darwin":
        home = os.environ.get("HOME")
        return Path(home) / "Library" / "Application Support" / "Claude" if home else None
    if system == "Windows":
        appdata = os.environ.get("APPDATA")
        return Path(appdata) / "Claude" if appdata else None
    return None  # Linux: Claude Desktop has no equivalent file there yet


def config_path():
    folder = support_dir()
    return folder / "claude_desktop_config.json" if folder else None


def command():
    """The command and arguments that start this install's own MCP server: its own Python, as a module.

    Not the `cairn` launcher script: the venv's Python is always there once Cairn itself runs, on every
    platform, with no extra lookup.
    """
    venv = config.home() / ".venv"
    python = venv / "Scripts" / "python.exe" if platform.system() == "Windows" else venv / "bin" / "python"
    return str(python), ["-m", "cairn", "mcp"]


def _entry(binary, args):
    return {"command": binary, "args": list(args)}


def state_in(text, binary, args):
    """Where the given configuration text stands for our server entry, without touching any file."""
    if not text or not text.strip():
        return NOT_ADDED
    try:
        data = json.loads(text)
    except ValueError:
        return NOT_ADDED
    if not isinstance(data, dict):
        return NOT_ADDED
    servers = data.get("mcpServers")
    entry = servers.get(KEY) if isinstance(servers, dict) else None
    if entry is None:
        return NOT_ADDED
    return CONNECTED if entry == _entry(binary, args) else DIFFERENT


def _read(path):
    try:
        return path.read_text(encoding="utf-8") if path and path.exists() else None
    except OSError:
        return None


def state(binary, args):
    folder = support_dir()
    if folder is None or not folder.is_dir():
        return MISSING
    return state_in(_read(config_path()), binary, args)


def with_entry(existing, binary, args):
    """The configuration text with our server added (or replaced); every other key and server is kept."""
    if existing and existing.strip():
        data = json.loads(existing)  # a parse error is raised to the caller: a broken file is never rewritten
    else:
        data = {}
    if not isinstance(data, dict):
        raise ValueError("not a JSON object")
    servers = data.setdefault("mcpServers", {})
    if not isinstance(servers, dict):
        raise ValueError("mcpServers is not an object")
    servers[KEY] = _entry(binary, args)
    return json.dumps(data, indent=2, ensure_ascii=False) + "\n"


def without_entry(existing):
    """The configuration text without our server; everything else is kept."""
    data = json.loads(existing)
    if not isinstance(data, dict):
        raise ValueError("not a JSON object")
    if isinstance(data.get("mcpServers"), dict):
        data["mcpServers"].pop(KEY, None)
    return json.dumps(data, indent=2, ensure_ascii=False) + "\n"


def _write(new_text):
    path = config_path()
    if path is None:
        raise ValueError("Claude Desktop's settings folder was not found on this computer.")
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists():
        path.with_suffix(path.suffix + ".cairn-backup").write_bytes(path.read_bytes())
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(new_text, encoding="utf-8")
    tmp.replace(path)  # atomic on every platform this runs on


def add(binary, args):
    _write(with_entry(_read(config_path()), binary, args))


def remove():
    existing = _read(config_path())
    if existing is None:
        return
    _write(without_entry(existing))
