"""Builds a Cairn folder filled with invented data, for the screenshots in docs/ and for trying the page without touching your own notes.

Usage: python scripts/demo_home.py <new folder> [--like <a Cairn folder>]

  --like  borrows the engine settings (config.json), the choice of models (three keys of settings.json) and links the models
          folder of an installed Cairn, so the page shows real, installed models. None of its notes or recordings is read.

Then start it on its own port: CAIRN_HOME=<new folder> python -m cairn --no-browser --port 18765
Every name, date and sentence below is made up."""
import json
import os
import shutil
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

NOTES = [
    ("demo-1", "Budget review for 2027", "2026-12-14T10:00:00", ["Finance", "Planning"], 2400,
     "The 2027 budget is agreed with one open point: the cost of the new test bench.",
     ["Maya opened with the three scenarios for next year.", "The second scenario keeps the team at its current size and moves the bench purchase to spring."]),
    ("demo-2", "Candidate interview, platform engineer", "2026-12-12T15:30:00", ["Hiring"], 3300,
     "A strong profile on embedded software; the team wants a second round on system design.",
     ["Leo walked through the last project and its constraints.", "The panel agreed to schedule a design exercise."]),
    ("demo-3", "Supplier call, enclosures", "2026-12-10T09:15:00", ["Suppliers"], 1500,
     "Delivery slips by two weeks; the supplier offers a partial shipment first.",
     ["Nora confirmed the revised tooling date.", "A partial shipment of two hundred units is possible before the holidays."]),
]
TERMS = ["Brandt", "Okafor", "Lindqvist", "Nakamura", "Valdez", "Moreau", "Haddad", "Kowalski", "Fontaine", "Ishikawa", "Marchetti", "Delacroix"]


def main():
    args = sys.argv[1:]
    if not args:
        print(__doc__)
        return 2
    target = Path(args[0]).resolve()
    like = Path(args[args.index("--like") + 1]).resolve() if "--like" in args else None
    if target.exists() and any(target.iterdir()):
        print("The folder is not empty: choose a new one.")
        return 1
    target.mkdir(parents=True, exist_ok=True)
    os.environ["CAIRN_HOME"] = str(target)
    from cairn import audit, config, notes

    if like is not None:
        source = json.loads((like / "config.json").read_text(encoding="utf-8"))
        for key in ("whisper_model", "whisper_dir"):
            if isinstance(source.get(key), str):
                source[key] = str(like / "models" / Path(source[key]).name)
        (target / "config.json").write_text(json.dumps(source, indent=2), encoding="utf-8")
        if (like / "models").is_dir():
            os.symlink(like / "models", target / "models")
    store = notes.Store(target / "Texts")
    for ident, title, date, tags, seconds, tldr, lines in NOTES:
        store.save({"id": ident, "title": title, "date": date, "status": "done", "tags": tags, "duration": seconds,
                    "summary": {"tldr": tldr, "decisions": [], "actions": [], "key_points": []},
                    "segments": [{"start": 10.0 * i, "end": 10.0 * i + 9, "text": line} for i, line in enumerate(lines)]})
    config.save_settings({"ui": "en", "setup_done": True, "menubar": False, "autocheck": True, "autoprocess": True, "tags_suggest": True, "mcp": True, "mcp_tag": "shared",
                          "vocabulary": TERMS, "diarize": True, "voices": True, "hf_token": "hf_demo_not_a_real_token", "pocket_auto": True})
    (target / "pocket.json").write_text(json.dumps({"imported": {"demo-pocket-%d" % i: "demo-%d" % (i % 3 + 1) for i in range(12)},
                                                    "last": {"imported": 3, "duplicates": 0, "failed": 0, "error": "", "at": "2026-12-20T09:41:00+00:00"}}), encoding="utf-8")
    if like is not None:  # only the choice of models, so that the Models panel shows what is really in use
        chosen = json.loads((like / "settings.json").read_text(encoding="utf-8"))
        config.save_settings({k: chosen[k] for k in ("llm", "speech", "embed") if chosen.get(k)})
    for what, query, ids in (("search", "budget scenarios", ["demo-1"]), ("list", "since=2026-12-01 tag=", ["demo-1", "demo-2", "demo-3"]),
                             ("read", "demo-1", ["demo-1"]), ("search", "supplier delivery", ["demo-3"])):
        audit.record(what, query, ids)
    if like is not None:  # shown in Settings: the same short path as an installed Cairn, not the temporary folder
        path = target / "settings.json"
        saved = json.loads(path.read_text(encoding="utf-8"))
        saved["audio_dir"] = str(like / "Audio")
        path.write_text(json.dumps(saved, indent=2), encoding="utf-8")
    print("Demo folder ready:", target)
    return 0


if __name__ == "__main__":
    sys.exit(main())
