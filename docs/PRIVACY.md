# Privacy and sovereignty

One rule: **your recordings never leave your computer.** The only link to the outside that touches them is optional and goes the other way: reading your own Pocket account, with a key that cannot write.

## What Cairn does

- Takes audio files you drop on the page, or add with the button, and keeps them in `Audio/Imported` on this computer. Pocket's own app no longer syncs recordings to a computer over USB, so a recording arrives either by this manual import or, if you choose, through the optional Pocket connection described below.
- Optionally, on macOS, if you paste a read-only Pocket API key (scope `recordings:read`) in **Settings, Pocket**, fetches your recordings from your own Pocket account: the key is kept in the Mac keychain, sent only to `public.heypocketai.com` and never shown again. Cairn downloads the audio from the temporary address Pocket gives it (an Amazon S3 address, without the key), transcribes it again on your computer and keeps what Pocket made as a separate block in the note. It only reads: nothing is written, changed or deleted at Pocket. Automatic import is off until you turn it on and then takes only what is recorded afterwards.
- Optionally, if you turn on the MCP access for Claude Desktop, offers it your notes read only. You can limit it to the notes carrying one tag, and every read is written to a journal on this computer (`mcp-audit.jsonl`, search words left out when the lock is on). If the journal cannot be written, nothing is read.
- Transcribes, titles and summarizes them on your computer, with models that run offline.
- Optionally, if you turn on speaker identification and install its model, runs it fully offline on your computer: your own Hugging Face token is used only once, to download the model, and never sent anywhere afterward. The recording's audio is never sent anywhere either.
- Optionally, if you turn on the lock, encrypts your notes, settings, search index and recordings on this computer with a key that only your password, your recovery phrase or (on a Mac) Touch ID can open. The password is never stored, and none of it goes anywhere. Exports you save are not encrypted.
- On macOS, shows a small menu bar item that talks to Cairn on this computer only and shows no text of a note. A notification says when notes are ready.
- Searches your notes, plays the recording of a note in your browser and lists your actions, all on your computer. Writing a follow-up email, suggesting tags and applying your own note templates use the same local model: the text of a note never goes anywhere else.
- Optionally, if you install a search model, finds your notes by meaning and answers your questions about them. The model runs in your local model server and the index of your notes (`Index` folder) stays on this computer. The passages go to your local model server only. That model has no tool: it cannot open a file, a link or the network. The conversation lives in the page and is never written to disk or to the log: it is gone when you clear it or close Cairn.
- Optionally, if you turn on voice memory, keeps a voiceprint for each person you name: 256 numbers computed by the speaker model, not the audio and not the words. They stay in `voices.json` and in the notes on this computer, are used only to name the next recordings, and are erased with one click per person or for everybody (turning the option off does not erase them).
- Keeps the Hugging Face token, if you entered one, in `settings.json` in that folder (never sent back to the page, never logged). Stores everything in that folder: audio, transcripts, summaries, exports, tags, templates and vocabulary (in `settings.json`), plus, only if you use these options, `voices.json` and `Index`.

## What Cairn never does

- No cloud service, no account, no sign-in.
- No telemetry, analytics or crash reports.
- No call to a hosted AI service.
- No listening on the network. The interface and the model server answer on `127.0.0.1` only (this computer), so no other device can reach them. Technical safeguards: [SECURITY.md](../SECURITY.md).

## Network use

| When | Connections |
|---|---|
| Installation (once) | Downloads of the engines and models (see [SECURITY.md](../SECURITY.md)) |
| Everyday use | One request a day to GitHub to look for a new version (nothing about you is sent; turn it off in **Settings, Check for updates**) |
| When you connect your Pocket (optional, macOS) | Requests to `public.heypocketai.com` with your read-only key, then a download of each recording's audio from the temporary S3 address that Pocket returns (no key sent). Only while an import runs: by hand, or every ten minutes if you turned on automatic import. Every address is checked by the network guard, redirects included |
| When you ask for it | An optional model or package download (Ollama registry or Hugging Face for models, a search model and Parakeet included; PyPI for the packages of speaker identification and Parakeet), after your confirmation. The referral link in **About** opens a website in your browser only if you click them; Cairn sends nothing and attaches nothing. |

The runtime sets `HF_HUB_OFFLINE=1` and `DO_NOT_TRACK=1`.

## The contact page

The project's contact page (docs/contact.html, on GitHub Pages) is a separate web page, not part of Cairn. It sends what you type through Formspree, a form service, from your browser, only when you press Send. Cairn never opens it by itself and attaches nothing.

## Sharing is your decision

Cairn offers export (Markdown, HTML) and copy with formatting. What you do with an exported note is up to you. **Open in the Mail app** hands the draft of a follow-up email to your mail program, which Cairn then has no part in: Cairn sends nothing itself. A button copies the doubtful passages of a transcript to your clipboard so you can have them checked elsewhere. That step is manual, optional and happens outside Cairn.

## Verify it yourself

1. Disconnect the Internet and run an import. It must work the same.
2. List open connections during processing: `lsof -i -n -P | grep -i -E "ollama|python"`. You should see only `127.0.0.1`.
3. Block all outgoing connections for Cairn and its models with a firewall.

Cairn also checks for you. Once a day, when idle, it runs a small local test and lists every connection that leaves this computer (expected: none). The shield next to **Local** shows the result: hover it for the date. The model server (Ollama) is a third party program: the check observes it but Cairn does not block it, so a firewall remains the absolute guarantee.

## Where your data lives

Under `~/Cairn` by default (audio, texts, exports). The audio folder can be changed in Settings. With the lock on, audio, texts, settings and the index are encrypted there; exports are not. Use full disk encryption too, in case the computer is lost or stolen: it also covers what was stored before the lock was turned on.

Deleting a recording in the app removes it for good from this computer: the audio, transcript and summary. Nothing is kept: deleting cannot be undone. Cairn never deletes anything at your Pocket, in its app or in its cloud account (its key is read only); a recording you still want gone from the device itself is yours to delete there.
