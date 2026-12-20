# Install

Four ways to install, the same installer underneath: the disk image `Cairn.dmg` of the [latest release](https://github.com/yanickimhof/cairn/releases/latest) (macOS: double-click **Install Cairn**, choose a profile in the window that opens and watch its progress bar; no Terminal involved. Not notarized, so macOS asks once, see "Read me first" in the image), the Windows installer `Cairn-Setup.exe` from the same release (same progress window, no console), the command in the [README](../README.md), or `bash install.sh` (`.\install.ps1` on Windows) from a clone of the repository. It detects your system, installs everything in the Cairn folder of your home folder, then runs a self test. No administrator rights, nothing to install beforehand.

## Requirements

| | Minimum | Recommended |
|---|---|---|
| Processor | 64-bit, 4 cores (Intel Mac or Windows PC: slower) | Apple silicon (M1 or later), or a recent 8-core PC |
| Memory | 8 GB | 16 GB or more (larger models) |
| Disk space | 12 GB free | 20 GB free (High profile: 18 GB at least) |
| System | macOS 14, Windows 10 22H2 | Latest version |
| Internet | Installation only: about 4.8 GB (Mac, Light), 7.5 GB (Standard), 13 GB (High), 7 GB (Windows); about 2.5 GB less if Ollama and the Qwen3 model are already installed (estimates) | |
| Pocket (optional) | A way to get its recordings onto this computer (AirDrop, a file export), or a Pocket account and a read-only API key (macOS) | A Pocket is not required: any audio file can be dropped on the page |

No graphics card needed. Everything works offline once installed.

## Connecting your Pocket (optional)

Mac only for now. Pocket removed USB sync ("Web Sync") in its last firmware update, but it offers a read-only API.

1. In the Pocket app, open **Settings, API keys** and create a key that can only read recordings (scope `recordings:read`). An API key is a password made for a program: this one lets Cairn read your recordings and nothing else. Never give Cairn a key that can write.
2. In Cairn, open **Settings, Pocket**, paste the key and confirm. Cairn stores it in the Mac keychain, tells you how many recordings the account holds, and never displays it again.
3. Import by hand (refresh button: the latest ones; list button: everything not yet here), or turn on **Import new recordings automatically** (every ten minutes, only what is recorded after you turned it on).

To stop, press the trash icon: the key is removed from the keychain. You can also revoke it in the Pocket app.

## Getting recordings off your Pocket without the connection

Get the audio files onto this computer by whatever route the Pocket app offers (AirDrop, its own export, a cloud folder), then drop them on the Cairn page or use the **Add audio files** button. Turn off any automatic cloud sync on the Pocket app first if you want to keep a local copy yourself; otherwise it may remove recordings from the phone once they are synced.

## Choosing your models (macOS)

In a terminal, the installer reads your Mac (chip, memory, free disk space), advises a profile and asks which one to install. Enter takes the advised one. It works with the piped command too: the question is read from the keyboard, not from the script.

| Profile | Made for | Speech | Notes | Models to download |
|---|---|---|---|---|
| Light | 8 GB of memory | Whisper large-v3-turbo | Qwen3 4B | about 4.1 GB |
| Standard | 16 GB | Whisper large-v3-turbo | Qwen3 8B | about 6.8 GB |
| High | 32 GB or more | Whisper large-v3 | Qwen3 14B | about 12.4 GB |

- A profile needs its models plus about 5 GB of room (packages, model server, working files). One that does not fit the free space is not offered.
- On an update, a copy that is already installed keeps its models: Enter keeps them, `k` says so, and a number changes them. Models you added in Settings, Models stay in place.
- Nothing is final. Settings, Models adds, switches and removes models at any time, and **About, Check the installation** shows which profile is advised for this computer and which one is in use.
- Optional models (a search model, Parakeet, speaker identification) are never part of the install: they come from Settings, Models, when you ask.

Windows keeps one set of choices for now (the Light models); change them afterwards in Settings, Models, or name them with `CAIRN_LLM` and `CAIRN_WHISPER_REPO`.

## Options

Set before the command.

| Variable | Effect |
|---|---|
| `CAIRN_HOME` | Install folder (default `~/Cairn`) |
| `CAIRN_PROFILE` | `light`, `standard` or `high`: that profile, no question asked |
| `CAIRN_YES=1` | Never ask: keep what is installed, or take the Light models |
| `CAIRN_LLM`, `CAIRN_WHISPER_REPO` | Name the models yourself; nothing is asked. Models too small to be useful (Whisper tiny or base, language models under 3B) are refused |
| `CAIRN_REF` | Branch or tag to install (default: the release the script belongs to) |
| `CAIRN_NO_SERVICE=1` | macOS: no background mode (see below) |
| `CAIRN_NO_OPEN=1` | macOS: do not open the app in the browser when the install is done |
| `CAIRN_FRESH=1` | macOS: rebuild the Python environment even if it is up to date |

In a script, in CI or without a keyboard, nothing is asked: an update keeps what is installed and a first install gets the Light models. An existing Ollama and its models are reused.

### A second copy, next to the one you use

On macOS the installer sets up the background mode, a small login item named `io.github.cairn` that keeps Cairn running. There is one per Mac: a second install would replace it and take its place. To try an install in another folder without touching yours, set `CAIRN_NO_SERVICE=1` before the command, and give the folder a name of its own:

```
CAIRN_HOME=~/CairnTest CAIRN_NO_SERVICE=1 bash install.sh
CAIRN_PORT=8741 ~/CairnTest/bin/cairn
```

Nothing is registered, so nothing starts by itself. Cairn listens on port 8731, or the next free one; `CAIRN_PORT` picks the first port to try, so both copies can run side by side. Delete the folder to remove the copy.

## Update

Cairn looks for a new version once a day (switch in **Settings, Check for updates**) and puts a dot on the info icon when one exists. To update, run the install command again (from a clone: `git pull`, then `bash install.sh`): it replaces the Cairn files, keeps your notes, settings and models, and offers to keep the models you have. The Python environment is kept when nothing in it changes (the pinned lists are compared), a model that is already there is not downloaded again, and the end of the install says what was kept. If the language model is slow to answer the self test, a warning explains why (often another model held in memory) and the install goes on. If speaker identification was installed, it is put back from its own hashed list. The version it replaces stays in `~/Cairn/src.previous`, in case you need to go back.

## Troubleshooting

| Symptom | Answer |
|---|---|
| An audio file is refused | Cairn only accepts `.wav`, `.mp3`, `.m4a`, `.opus`, `.ogg` and `.flac`; export or convert from the Pocket app in one of these |
| Recordings are missing | A recording already synced to Pocket's cloud by the phone app may no longer be on the device to export: turn off automatic sync before you record, if you want a local copy too |
| Ollama is blocked at launch | Allow it in your system security settings |
| Downloads fail | Check that the network allows the sources listed in [SECURITY.md](../SECURITY.md) |
| Not enough memory | Keep the default model (`qwen3:4b`) and close other large applications |
| The page does not open | See the background mode section of the [guide](GUIDE.md) |

## Uninstall

On macOS, run `~/Cairn/bin/cairn service uninstall`, then delete the `Cairn` folder in your home folder. If Cairn installed Ollama for you outside that folder, remove it like any other app.
