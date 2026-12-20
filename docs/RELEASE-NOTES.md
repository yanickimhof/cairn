# Release notes

## 0.9.1

**Your Pocket again, through its read-only API.**
In **Settings, Pocket**, paste a key that can only read recordings (macOS). Cairn keeps it in the Mac keychain, imports your recordings with their audio, transcribes them again on your computer and keeps what Pocket wrote apart in the note. A recording already in Cairn is recognised, never added twice. Automatic import is off until you turn it on, then takes only what is recorded afterwards. Cairn never writes to Pocket.

**Models that sort themselves out.**
Cairn picks an installed search model by itself and never downloads a model that is already there. **Settings, Models** shows what is really installed and in use, and says plainly when the model server must be restarted. The old Ollama server is reported instead of failing silently.

**Safer connections.**
The network guard now checks each address a download is redirected to, and opens a connection only for the host and the reason at hand.

**Claude Desktop access under control.**
Limit the read-only MCP access to the notes carrying one tag, and read every search, list and read in a journal on your computer. If the journal cannot be written, nothing is read.

**Lock and plain exports.**
When you turn the lock on, Cairn lists the exports saved in plain form and offers to wipe them.

**Fixes.**
The page no longer stays blank when the browser kept an old session key: it asks you to open Cairn again. The guide explains API keys and MCP step by step, **About** mentions the optional Pocket connection, and the repository gains an architecture page with a diagram, a new feature image and screenshots redone from invented data (`scripts/demo_home.py`, `scripts/screenshots.mjs`, `scripts/brand.mjs`).

## 0.9

**No more Pocket over USB.**
Pocket dropped USB sync from its own app, so Cairn no longer looks for a Pocket drive: drop any audio file on the page, or use Add audio files, and it is processed the same as before. The battery indicator, the Pocket session key and the Secure my Pocket vault are gone with it; none of them had anything left to talk to.

**A cleaner look.**
The import button is a plain bar instead of a ring, and the Home screen, empty state, note summaries and Settings carry the same quieter design throughout.

**A real installer, at last.**
Cairn.dmg and the new Cairn-Setup.exe for Windows open a small window with a progress bar, no Terminal and no console: pick a memory profile and watch it install.

**Two lighter speech models.**
Whisper medium and small join large-v3(-turbo) for an older Mac or PC.

**Quietly more secure.**
An optional key file for a second factor next to the password, read-only MCP access for your own local tools, a privacy mode that removes the audio from this computer once the note is written (keeping it on the Pocket), and start at login you can turn off. Every open Dependabot alert is fixed too: all 180 traced back to one pinned dependency, filelock, now current.

## 0.8

**An install that fits your Mac.**
The installer advises Light, Standard or High models for your memory and disk space, and lets you choose. An update keeps the models you have.

**A disk image for the Mac.**
Download Cairn.dmg, double-click Install Cairn, and the same guided install runs. The models come afterwards.

**Opens when it is ready.**
At the end of the install, Cairn opens in your browser by itself.

**Updates while Cairn runs.**
Replacing a running Cairn no longer fails with an input/output error. An update keeps the Python environment when nothing in it changes, and a slow self test warns instead of stopping it.

**A search that understands a sentence.**
Filler words and plurals no longer get in the way, and the search by meaning says "nothing" when nothing is close. The menu bar icon, which did not start, now does, with a tip on hover.

**Settings at a glance.**
One icon per setting, blue when on, grey when off, a tip on hover. What needs more opens below, one panel at a time.

## 0.7

**Any recording, with or without a Pocket.**
Drop audio files on Cairn, or pick them with the icon at the top: they become notes like the rest.

**Locked, and sealed.**
A password or Touch ID, and your notes, recordings and settings are encrypted on this Mac. Cairn locks itself when you step away.

**Ready to go.**
A first-steps list says what is ready, what is missing and how to fix it, Pocket included.

**Faster, if you want.**
Parakeet v3 is an optional speech model on Apple silicon, and `cairn bench` measures your models on your own recordings.

**Quiet in the menu bar.**
A small icon shows what Cairn is doing, what waits and when notes are ready. Off in one tap.

**A lighter, verified install.**
About 700 MB less on Apple silicon, and every download is checked against a fixed checksum.

**Independently reviewed.**
The session key never travels in a cookie, libraries are kept from sending any telemetry, and turning the lock off cannot lose a note.

## 0.6

**Ask your notes.**
Ask in your own words and get the answer, with the note and the minute behind every statement, even when the wording differs. Ask what is still open and the list is there at once. It runs on your Mac and nothing is kept.

## 0.5

**Lose your Pocket, not your privacy.**
One password and every recording on it is unreadable to anyone else. Turn on automatic securing and every new recording is protected the moment you plug it in.

**Hear it, fix it, once.**
Tap a time stamp to hear the passage, then correct the word in the transcript: every note that has it follows, or only this one, your choice.

**Every word, found.**
Search every word of every note, accents ignored.

**Names spelled right, without the hunt.**
Teach Cairn your names and places. It also lists the names it saw written several ways and the words it was unsure of: pick the spelling once and all your notes agree.

**Everyone you talk to, remembered.**
Cairn tells speakers apart on your Mac. Name a voice once and, if you want, it recognises it in your next notes. Rename or merge people in one place.

## 0.4

**All your actions, one list.**
Every action from every note, by person, newest first. Tick them, correct them, copy them.

**The follow-up email, written.**
One tap drafts a short email from the note, in its language, ready for your mail app. Cairn sends nothing.

**Notes in your own format.**
Write a template once, a name and an instruction, and every note follows it, sections included. A star makes it the default.

**Tags, not folders.**
Free words to organize your notes, a filter above the list, tagging by the dozen, and suggestions drawn from your own tags.

## 0.3

**It keeps going without you.**
With automatic processing on, Cairn starts as soon as your recordings are copied, keeps your Mac awake, and tries again if something fails. Your notes are ready when you are.

**Easy on your Mac.**
Memory is freed between steps, so even a 16 GB Mac stays quick.

## 0.2

**Your Pocket at a glance.**
Add your own session key to see its firmware, state and storage, read only.

## 0.1

**Install in one line.**
One command sets up everything on macOS or Windows, then checks that it works.

**Plug in your Pocket.**
Recordings are copied and verified, and pick up where they stopped if you unplug.

**Notes that get to the point.**
A title, a summary, the actions and the key points, in the format that fits: meeting, call, presentation or idea.

**Know how far to trust it.**
Every note shows how close it is to what was said.

**Your language, your level of detail.**
Choose for each recording, and redo a note any time.

**Share in one click.**
Copy it, or export to Markdown or HTML.

**You stay in control.**
Process, skip or stop any recording. Delete once and it is gone from the Pocket and your Mac.

**Light to install, powerful on demand.**
Start small, add bigger models when you want them, remove them whenever you like.

**Private, and provably.**
No account, no cloud, no telemetry. Cairn checks every day that nothing leaves your Mac.
