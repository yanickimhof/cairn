"""The models Cairn can use. Only models that do a good job are listed.

A speech model is downloaded at a fixed revision (a commit of its Hugging Face repository), so what is
downloaded is what was reviewed, not whatever the repository holds on the day."""

GB = 1_000_000_000

LLM = [
    {"id": "qwen3:4b", "label": "Qwen3 4B", "bytes": int(2.5 * GB), "ram": 8, "tier": "light"},
    {"id": "qwen3:8b", "label": "Qwen3 8B", "bytes": int(5.2 * GB), "ram": 16, "tier": "standard"},
    {"id": "qwen3:14b", "label": "Qwen3 14B", "bytes": int(9.3 * GB), "ram": 32, "tier": "high"},
    # Apple silicon only. Structured notes need an Ollama that supports it for MLX models: 0.40.11 refuses
    # ("structured output is unavailable"), 0.40.25 answers. Tested on a short note only, not on a long meeting.
    {"id": "qwen3.5:9b-mlx", "label": "Qwen3.5 9B (MLX)", "bytes": int(8.9 * GB), "ram": 16, "tier": "standard",
     "min_ollama": "0.40.25", "os": "darwin"},
]

# Optional: finds notes by meaning, not only by the words used. Installed on request, kept in the model server's own folder.
EMBED = [
    {"id": "qwen3-embedding:0.6b", "label": "Qwen3 Embedding 0.6B", "bytes": int(0.64 * GB), "ram": 4, "tier": "light"},
    {"id": "bge-m3", "label": "BGE-M3", "bytes": int(1.2 * GB), "ram": 8, "tier": "standard"},
]

# Speech quality: the word-error-rate figures below (wer_fr) are from a public French benchmark
# (Multilingual LibriSpeech, short-form test set, French), not a measurement of the person's own voice.
# "quality" groups models for the badge shown in Settings, Models; "wer_fr" feeds its tooltip when known.
SPEECH = {
    "mlx": [
        {"id": "turbo", "label": "Whisper large-v3-turbo", "repo": "mlx-community/whisper-large-v3-turbo", "revision": "a4aaeec0636e6fef84abdcbe3544cb2bf7e9f6fb", "bytes": int(1.61 * GB), "ram": 8, "tier": "standard", "quality": "high", "quality_note": "Close to Whisper large-v3 in quality, noticeably faster."},
        {"id": "large", "label": "Whisper large-v3", "repo": "mlx-community/whisper-large-v3-mlx", "revision": "49e6aa286ad60c14352c404340ded53710378a11", "bytes": int(3.08 * GB), "ram": 16, "tier": "high", "quality": "high", "wer_fr": 7.8},
        # Much faster than Whisper on a recording in one language; it cannot be told which language to hear, so it is offered, never the default.
        {"id": "parakeet", "label": "Parakeet v3 (fast)", "repo": "mlx-community/parakeet-tdt-0.6b-v3", "revision": "ed2b7e8c15f9aaa0b5772e2efb986255eaef7e15", "bytes": int(2.51 * GB), "ram": 8, "tier": "standard", "engine": "parakeet", "quality": "unknown", "quality_note": "Very fast; French-language accuracy not measured in our sources."},
        # Lighter alternatives to turbo/large, for a Mac short on RAM or disk: meaningfully less accurate, not a free upgrade.
        {"id": "medium", "label": "Whisper medium (light)", "repo": "mlx-community/whisper-medium-mlx", "revision": "7fc08c4eac4c316526498f147dfdee6f6303f975", "bytes": 1524927044, "ram": 6, "tier": "light", "quality": "good", "wer_fr": 11.7},
        {"id": "small", "label": "Whisper small (light)", "repo": "mlx-community/whisper-small-mlx", "revision": "45f3915923c7a79a5a5b5a7d909d39aeb0e5630e", "bytes": 481309720, "ram": 4, "tier": "light", "quality": "fair", "wer_fr": 16.2},
    ],
    "faster": [
        {"id": "turbo", "label": "Whisper large-v3-turbo", "repo": "deepdml/faster-whisper-large-v3-turbo-ct2", "revision": "4df90f75321148c3a29a9e2351b7ddf8f5b115a8", "bytes": int(1.62 * GB), "ram": 8, "tier": "standard", "quality": "high", "quality_note": "Close to Whisper large-v3 in quality, noticeably faster."},
        {"id": "large", "label": "Whisper large-v3", "repo": "Systran/faster-whisper-large-v3", "revision": "edaa852ec7e145841d8ffdb056a99866b5f0a478", "bytes": int(3.09 * GB), "ram": 16, "tier": "high", "quality": "high", "wer_fr": 7.8},
        {"id": "medium", "label": "Whisper medium (light)", "repo": "Systran/faster-whisper-medium", "revision": "08e178d48790749d25932bbc082711ddcfdfbc4f", "bytes": 1530575217, "ram": 6, "tier": "light", "quality": "good", "wer_fr": 11.7},
        {"id": "small", "label": "Whisper small (light)", "repo": "Systran/faster-whisper-small", "revision": "536b0662742c02347bc0e980a01041f333bce120", "bytes": 486215847, "ram": 4, "tier": "light", "quality": "fair", "wer_fr": 16.2},
    ],
}

DIAR = [
    {"id": "pyannote-3.1", "label": "Diarisation (pyannote 3.1)", "repo": "pyannote/speaker-diarization-3.1",
     "bytes": int(0.032 * GB), "ram": 4, "tier": "light", "gated": True},
]

LLM_IDS = tuple(m["id"] for m in LLM)
EMBED_IDS = tuple(m["id"] for m in EMBED)
SPEECH_IDS = ("turbo", "large", "parakeet", "medium", "small")
DIAR_IDS = tuple(m["id"] for m in DIAR)

# Profiles: one choice that sets the speech and the language model together, by the memory of the computer.
# install.sh holds the same table (a test keeps the two identical); Settings, Models can still mix freely.
PROFILES = [
    {"id": "light", "llm": "qwen3:4b", "speech": "turbo", "ram": 8},
    {"id": "standard", "llm": "qwen3:8b", "speech": "turbo", "ram": 16},
    {"id": "high", "llm": "qwen3:14b", "speech": "large", "ram": 32},
]
PROFILE_IDS = tuple(p["id"] for p in PROFILES)
PROFILE_MARGIN_GB = 5   # room kept beside the models: Python packages, the model server, working files


def profile_bytes(profile, engine="mlx"):
    """What the models of a profile take on disk (catalog estimates)."""
    llm = next(m for m in LLM if m["id"] == profile["llm"])
    speech = next(m for m in SPEECH.get(engine, SPEECH["mlx"]) if m["id"] == profile["speech"])
    return llm["bytes"] + speech["bytes"]


def advised_profile(ram_gb, free_gb=None, engine="mlx"):
    """The largest profile that this memory is made for and that fits the free disk space; light as a last resort."""
    best = PROFILES[0]
    for entry in PROFILES:
        fits_ram = ram_gb >= entry["ram"] - 0.5
        fits_disk = free_gb is None or free_gb >= profile_bytes(entry, engine) / GB + PROFILE_MARGIN_GB
        if fits_ram and fits_disk:
            best = entry
    return best


def current_profile(llm_id, speech_id):
    """The profile whose models are the ones in use, or None when they are mixed."""
    for entry in PROFILES:
        if entry["llm"] == llm_id and entry["speech"] == speech_id:
            return entry["id"]
    return None
