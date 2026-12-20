# Security

## Report a vulnerability

Use GitHub's private vulnerability reporting (Security tab, "Report a vulnerability"). Please do not open a public issue.

## What the installer downloads

| Component | Version | Size | From | Protection |
|---|---|---|---|---|
| Cairn files | The release named in the install command (`v0.9.0`), or the tag in `CAIRN_REF` | Under 1 MB | GitHub | HTTPS only (TLS 1.2 or later), fixed release rather than a moving branch |
| Cairn.dmg (optional, macOS) | Same version as the release | A few hundred KB | GitHub release (built by the `dmg` workflow) | Contains only a launcher that runs the `install.sh` of that release in the background, behind a native progress window (no Terminal); ad hoc signed, not notarized; SHA-256 published next to it (`Cairn.dmg.sha256`) |
| Cairn-Setup.exe (optional, Windows) | Same version as the release | A few hundred KB | GitHub release (built by the `exe` workflow) | Contains only a launcher that runs the `install.ps1` of that release in the background, behind a native progress window (no console); compiled with `ps2exe`, SHA-256 published next to it (`Cairn-Setup.exe.sha256`) |
| Python manager (uv) | 0.11.32 | About 30 MB | GitHub (astral-sh/uv releases) | Fixed version, SHA-256 checked before use, kept in the Cairn folder, your shell profile is untouched; no installer script is run |
| Python | 3.11 | About 90 MB | uv | Kept in the Cairn folder |
| Python packages | Pinned in `requirements/` | Under 1 GB | PyPI | Versions and SHA-256 hashes pinned, installed with `--require-hashes --no-deps`, so nothing outside the hashed list is pulled in. `torch` is not part of this list: speaker identification adds it, with its own packages, from a second hashed list |
| Model server (Ollama) | 0.40.13 | 0.2 to 1.7 GB, by system | GitHub (ollama/ollama releases) | Fixed release, SHA-256 checked, then code signature checked before use (macOS: also accepted as notarized by the system; Windows: signed by Ollama), installed for your user only |
| Search model (optional) | Qwen3 Embedding 0.6B or BGE-M3, only if you choose one in Settings | 0.6 or 1.2 GB | Ollama registry | Layers verified by digest |
| Language model | Qwen3 4B (`qwen3:4b`, Light profile and default in scripts), Qwen3 8B (Standard), Qwen3 14B (High). Chosen at install, or later in Settings | 2.5, 5.2 or 9.3 GB | Ollama registry | Layers verified by digest |
| Speech model | Whisper large-v3-turbo (Light and Standard) or large-v3 (High, 3.1 GB). On demand on Apple silicon: Parakeet v3 (2.5 GB, with `parakeet-mlx` from a hashed list that changes no package already installed) | 1.6 or 3.1 GB | Hugging Face | Fixed revision (a commit of the repository), downloaded once, then offline (`HF_HUB_OFFLINE=1`) |

About 4.8 GB in total on a clean Mac with the Light profile (7.5 GB Standard, 13 GB High) and 7 GB on Windows (estimates). An existing Ollama and Qwen3 model are reused. Optional models download only when you confirm in the app. The install page shows the exact minimum version and sizes for your system.

## Safeguards

- The guided install reads the chip, the memory and the free disk space of this computer to advise a set of models. It runs on your computer, uses nothing but the system's own commands, and sends nothing anywhere.
- No `sudo`, no administrator rights, no change to system settings.
- One folder with owner-only permissions. Delete it to uninstall.
- The model server listens on `127.0.0.1` only, and the self test refuses any other address.
- The web interface is served on `127.0.0.1` only, behind a session key that the page keeps in its own storage (which belongs to this address and port only) and sends in a header, never as a cookie (a cookie is sent to every server on `127.0.0.1`, whatever its port), a Host check, a custom header on every change and a strict content security policy.
- Ask your notes: what a recording says is treated as data, never as an order. Passages are fenced in the request and cannot close their own tag, the model has no tool and no network, and its answer is shown as plain text, so a link or an image in it is never loaded. A citation that matches no passage is dropped. The conversation is kept in the page only, and the log keeps neither a question nor any text.
- A network guard refuses any outside connection in the app and the speech engine (connect, send, and name resolution through `getaddrinfo` and the `gethostbyname` family), except the daily version check (it may reach `api.github.com` only: https, at most five redirects, and a redirect to any other host is refused at the connection and counted), and a daily privacy check observes Cairn, the speech engine and the model server. Details: [docs/PRIVACY.md](docs/PRIVACY.md).
- MCP access keeps a journal: every search, list and note read by an MCP client is written to `mcp-audit.jsonl` in Cairn's own folder (owner-only, cut at 512 KB), with the time, the kind of read, how many notes and which ids; with the lock on, the words searched are not written. If the journal cannot be written, the request is refused. A perimeter (one tag) limits the client to the notes that carry it; a note outside it answers as if it did not exist.
- Exports saved before the lock was turned on stay plain after sealing (the lock never keeps a new copy): the lock panel counts them and offers to erase them.
- Pocket import (optional, off until a key is given): it only reads, through Pocket's public API, with a read-only key that the person creates in the Pocket app. The key is kept in the macOS keychain (item "Cairn Pocket API"), never in `settings.json`, never returned to the page, never logged. While an import runs, the network guard lets Cairn reach `public.heypocketai.com` (the key is sent there only) and the storage address Pocket gives for one recording's audio (an `amazonaws.com` S3 host, https only, no key sent); every redirect is checked. A recording is imported once (its Pocket id is remembered in `pocket.json`, the same audio is never added twice), the audio goes through the same checks as any file added by hand, and what Pocket produced is kept apart in a `pocket` block of the note. Known limit: the key is passed to the `security` tool as an argument for the moment it is saved, so another program of the same user could read it from the process list for that instant.
- Libraries that report their use are switched off in every program Cairn starts: `pyannote.audio` sends a session id, the length of each recording and the number of speakers to its publisher by default, so `PYANNOTE_METRICS_ENABLED=0` and the other opt-outs are set, and the speaker worker runs under the network guard.
- Audio files added by hand: received as a stream and written under a temporary name, capped at 4 GiB, hashed on the way, checked against the first bytes of the declared type, named after a sanitized file name (never a path), kept once if already present, and sealed on arrival when the lock is on. The request passes the same guards as any change (session cookie, Host check, `X-Cairn` header, `application/octet-stream`).
- App lock and encryption at rest: one random 256-bit data key seals notes, settings, voiceprints, the search index and recordings with AES-256-GCM. Small files carry a random 96-bit nonce and their relative path as authenticated data, so a sealed note cannot be moved under another name. Recordings use 1 MiB blocks under a per-file key (HKDF-SHA256 from the data key and a random file id), with the block position, the last-block flag and the declared size authenticated; a file that was cut, extended or reordered is refused. The data key sits in `lock.json` wrapped twice with AES-256-GCM, under keys derived by scrypt (N=131072, r=8, p=1) from the password (10 characters or more) and from a 128-bit recovery phrase shown once; the password is never stored. Locked, the data key is not in memory and the API answers 423 to everything but the unlock routes; wrong tries slow down; the idle lock never fires during a job. Turning the lock on or off, and the sealing of files already on disk, replace each file only after the new copy was read back and matched, and resume after a stop. Touch ID (macOS) asks the system to confirm the owner before a keychain copy of the key is read.
- The menu bar item (macOS) is a separate local process that talks to the server with the page's own session key, on `127.0.0.1` only, and shows no note text.
- Checks on every change: shell and Python static analysis, secrets scan, and a full install test on macOS and Windows.

## How it is checked

An internal review, not a third-party audit. For 0.7 a second reviewer, given the code and none of our conclusions, went through it independently: the session key, the lock and its switch-off, the library telemetry, plain leftovers, exports and links were found and fixed, each with a test.

- **Automated, on every change:** unit and end-to-end tests with a stub speech engine and model server, a test that loads and drives the page script, shell and Python static analysis (shellcheck, bandit), a scan for secrets and personal paths, and a complete install and application test on macOS and Windows.
- **Reviewed by hand and by test:** the local API (session, Host check, change header, content security policy), the audio of a note served to the page only as an audio file listed in that note, by byte ranges, path handling on the Pocket (links are not followed), escaping of every export format, the update check, the installers and their downloads, the response to a disconnected Pocket, a stopped model server, a full disk, a corrupted note and a deleted recording.
- **Accessibility:** automated checks (axe-core) on the main screens and a keyboard walk. A test with a screen reader has not been done.
- **Dependencies:** pinned by hash, watched by Dependabot. Open alerts and why they do not apply are listed below.

## Known limits

- The network guard works inside the Python processes of Cairn. A proxy set in the environment (`HTTPS_PROXY` pointing at this computer) would carry connections through that proxy, and programs it starts (ffmpeg, the model server, package installers) are outside it: the daily privacy check observes the real connections and reports them.
- Dependabot earlier reported `setuptools` and `mlx` advisories. The pinned list is built for macOS 14 and later (`mlx` 0.32); `torch` and `setuptools` now come only with speaker identification (below), and Cairn calls `torch` solely through the pyannote pipeline, never `torch.jit.script` directly.
- Speaker identification is off by default and optional. Installing its model is the one case where Cairn reaches the network beyond the daily version check: it installs `pyannote.audio` and its packages from a hashed list (PyPI) and downloads the model's weights from Hugging Face, using the token you provide, in a separate process outside the in-program network guard (the same pattern as installing a speech or summary model). Once installed, recognition runs fully offline.
- Voiceprints (optional) are biometric data: they stay in `voices.json` and in the notes, in the Cairn folder, as plain files protected by the owner-only permissions. Erasing a person, or everybody, from People removes them there and in the notes. Turning **Remember voices** off stops new ones but erases nothing by itself.
- A summary written by a language model can contain errors: the fidelity indicator catches invented numbers and names, not every mistake.
- Lock and encryption: a file that was stored in plain form before it was sealed may remain recoverable from free disk space (no overwrite can be promised on an SSD), so keep full disk encryption on. While a recording is transcribed, a plain copy exists in a private temporary file (`.tmp`, owner only) that is overwritten and removed afterwards, and the speech engine writes its text to a temporary folder for the same time. Exports saved in `Exports` are plain. Touch ID gates a keychain copy of the data key: a process running as you could read that copy without it, so the password and the sealed files are what protect against someone who holds the disk. File names, sizes and dates remain visible, and so does the number of notes. Recovery is possible only with the password or the phrase: lose both and the data is gone.
- The model server is trusted wherever it answers on `127.0.0.1:11434`: on a Mac shared with other users, another user's server on that port would receive your transcripts. The speaker model has no fixed revision yet and loads pickled checkpoints from its publisher. The source archive is fetched by tag, without a checksum of its own (the packages and tools it installs are checked).
- Anyone who can run programs as you on this computer while Cairn is open can read your notes: Cairn protects against the network, other web pages and, with the lock on, a disk or backup taken away, not against a compromised account.

## Read before you run

Piping a script into a shell means trusting it. To read it first:

```
curl --proto '=https' --tlsv1.2 -fsSLO https://raw.githubusercontent.com/yanickimhof/cairn/v0.9.0/install.sh
less install.sh
bash install.sh
```

`install.ps1` can be read and run the same way.

## Limits

Cairn trusts its upstream components (uv, Ollama, the models and their publishers): review their security notices for your own risk assessment. Protect your data folder with full disk encryption.

## Known dependency advisories

Every locked, hash-pinned list (Apple silicon, Intel Mac, Windows, and the lists for speaker identification and Parakeet) is checked against PyPI's own advisory data before each release. On 2026-12-06, all 180 open Dependabot alerts (30 distinct advisories, duplicated across 6 requirements files) traced back to one package, `filelock` 4.2.4, a transitive dependency of `huggingface-hub`; all 30 are fixed in 4.3.0 and none remain in 4.3.3, the version now pinned everywhere it appeared. `cryptography`, which protects your data at rest, is held at 50 or later for the same reason.
