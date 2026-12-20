# Architecture

![How Cairn is built](brand/architecture.png)

Cairn is one local program. Everything inside the blue frame runs on your computer and answers on `127.0.0.1` only. The orange dashed boxes are the only connections that ever leave it, and each one is optional or one-off.

## Parts

| Part | Role | Where |
|---|---|---|
| Page | The interface in your browser; no tracker, session key in the address | `cairn/web/` |
| Server | The API and the page, on `127.0.0.1:8731`, plus the menu bar item on macOS | `cairn/server.py`, `cairn/menubar.py` |
| Network guard | Opens a connection only to the host and for the reason an action names, and checks every redirect | `cairn/netguard.py` |
| Import | Copies, verifies and hashes audio; the optional Pocket import reads your account with a read-only key and recognises duplicates | `cairn/upload.py`, `cairn/pocket.py` |
| Job queue and watcher | Waits for you or processes automatically; daily privacy check | `cairn/jobs.py`, `cairn/watch.py` |
| Speech | Whisper or Parakeet, run locally | `cairn/speech.py` |
| Speakers | Optional pyannote model; voiceprints are 256 numbers, not audio | `cairn/diarize.py`, `cairn/voices.py` |
| Model server | Ollama on `127.0.0.1:11434`: Qwen writes titles, summaries and answers, BGE-M3 finds by meaning | `cairn/llm.py`, `cairn/embed.py` |
| Search and ask | Words and meaning, answers with the passage behind them; the model has no tool | `cairn/search.py`, `cairn/ask.py` |
| MCP, read only | Lets an assistant search and read notes, within an optional tag perimeter, with a journal of every read | `cairn/mcp.py`, `cairn/audit.py` |
| Lock | AES-256-GCM over notes, settings, voiceprints, index and recordings | `cairn/lock.py`, `cairn/seal.py` |
| Storage | One folder: audio, one JSON file per note, index, exports, settings | `cairn/notes.py`, `cairn/config.py` |

## What leaves the computer

| Connection | When | What is sent |
|---|---|---|
| GitHub | Once a day, if update checks are on | A request for the latest version; nothing about you |
| Pocket | Only while an import runs | Your read-only key to the Pocket API; then a download of the audio from a temporary address, without the key |
| Model sources | Install, or when you ask | Downloads of engines and models, after your confirmation |

Claude Desktop, if you connect it, runs on the same computer and reads through the MCP part. What it reads is passed to the assistant: see [PRIVACY.md](PRIVACY.md).

## Regenerating the images

`scripts/demo_home.py` builds a folder of invented notes, `scripts/screenshots.mjs` takes the screenshots and `scripts/brand.mjs` draws the feature and architecture images, all with headless Chrome. No real note is ever shown.
