"""Record an episode's lines with the show's own voices: python engine/voices.py <episode> [...]

The results are committed as episodes/<id>/voice/<hash>.flac and only new or changed lines are recorded.
engine/sound.py then mixes from those files. A line's `say` can hold [sigh], [laugh], [chuckle], [gasp], [groan], [cough].
Voices are cloned with Chatterbox Turbo from engine/voices/<who>.flac: made-up voices, not real people.
Needs: pip install -r requirements-voices.txt
"""
import hashlib
import json
import sys
import time
from pathlib import Path

import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent
REFS = ROOT / "engine" / "voices"
ENGINE = "turbo"   # part of each recording's name, so a new voice tool means new recordings


def cast():
    return json.loads((REFS / "cast.json").read_text())


def voice_of(who):
    return cast()["aliases"].get(who, who)


def clip(ep, line):
    """Where this line's recording lives: the name changes when the words or the voice change."""
    words = line.get("say", line["text"])
    key = hashlib.sha1(f"{ENGINE}|{voice_of(line['who'])}|{words}|{line.get('take', 1)}".encode()).hexdigest()[:12]
    return ROOT / "episodes" / ep / "voice" / f"{key}.flac"


def main(eps):
    todo = {}
    for ep in eps:
        for line in json.loads((ROOT / "episodes" / ep / "script.json").read_text())["lines"]:
            path = clip(ep, line)
            if voice_of(line["who"]) in cast()["words"] and not path.exists():
                todo.setdefault(voice_of(line["who"]), {})[path] = line
    if not todo:
        return print("nothing to record")
    import torch
    from huggingface_hub import snapshot_download
    from chatterbox.tts_turbo import ChatterboxTurboTTS
    model = ChatterboxTurboTTS.from_local(
        snapshot_download("ResembleAI/chatterbox-turbo", allow_patterns=["*.safetensors", "*.json", "*.txt", "*.pt", "*.model"]), "cpu")
    for who, lines in todo.items():
        model.prepare_conditionals(str(REFS / f"{who}.flac"), norm_loudness=False)
        for path, line in lines.items():
            words, t = line.get("say", line["text"]), time.time()
            torch.manual_seed(line.get("take", 1))
            wav = model.generate(words)[0].numpy()
            path.parent.mkdir(exist_ok=True)
            sf.write(path, wav, model.sr)
            print(f"{who}: {len(wav) / model.sr:.1f}s in {time.time() - t:.0f}s: {words}", flush=True)


if __name__ == "__main__":
    main(sys.argv[1:])
