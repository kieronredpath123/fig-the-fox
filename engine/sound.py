"""Mix one episode: python engine/sound.py <episode>.

Reads script.json and the recordings made by voices.py, adds music and effects, and writes
out/<episode>/mix.wav and timing.json.
"""
import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

from voices import clip

ROOT = Path(__file__).resolve().parent.parent
SR = 24000
PITCH = {"parrot": 1.45, "hoover": .6}   # played faster or slower than recorded
rng = np.random.default_rng(3)


def speak(ep, line):
    path = clip(ep, line)
    if not path.exists():
        sys.exit(f"{ep}: not recorded yet: {line['text']!r}. Run engine/voices.py {ep}")
    a, sr = sf.read(path)
    assert sr == SR
    loud = np.where(np.abs(a) > .02 * np.abs(a).max())[0]
    a = a[max(0, loud[0] - 400):loud[-1] + 1800]
    pitch = PITCH.get(line["who"], 1)
    if pitch != 1:
        a = np.interp(np.linspace(0, len(a) - 1, int(len(a) / pitch)), np.arange(len(a)), a)
    a[-600:] *= np.linspace(1, 0, 600)
    # even loudness between lines, without clipping
    level = np.sqrt(np.mean(a[np.abs(a) > .02] ** 2))
    return np.clip(a * .16 / level, -.95, .95)


def pauses(a, shortest=.14):
    """Silences inside a line as [start, end] seconds, so captions can wait for the voice."""
    n = SR // 50
    level = np.sqrt(np.mean(a[:len(a) // n * n].reshape(-1, n) ** 2, axis=1))
    quiet = np.concatenate([[False], level < .05 * level.max(), [False]]).astype(int)
    edges = np.flatnonzero(np.diff(quiet)).reshape(-1, 2) / 50
    return [[round(float(x), 2), round(float(y), 2)] for x, y in edges if y - x >= shortest and x > 0 and y < len(a) / SR - .1]


def mouth(a):
    """How open the speaker's mouth is, 0 to 1, 24 times a second."""
    n = SR // 24
    level = np.sqrt(np.mean(np.pad(a, (0, -len(a) % n)).reshape(-1, n) ** 2, axis=1))
    return [round(float(x), 2) for x in np.clip(level / np.percentile(level, 92), 0, 1)]


def put(buf, t, x):
    i = int(t * SR)
    buf[i:i + len(x)] += x[:max(0, len(buf) - i)]


def pluck(midi, d, amp):
    t = np.arange(int(d * SR)) / SR
    w = 2 * np.pi * 440 * 2 ** ((midi - 69) / 12) * t
    return amp * np.exp(-t * 7) * np.minimum(1, t * 300) * (
        np.sin(w) + .4 * np.sin(2 * w) * np.exp(-t * 9) + .15 * np.sin(3 * w) * np.exp(-t * 14))


def tone(f0, f1, d, amp):
    n = int(d * SR)
    return amp * np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, n)) / SR) * np.sqrt(np.sin(np.pi * np.linspace(0, 1, n)))


def noise(d, amp):
    n = int(d * SR)
    return amp * np.convolve(rng.normal(size=n), np.ones(12) / 12, "same") * np.sin(np.pi * np.linspace(0, 1, n))


def meow(d, f, amp):
    p = np.linspace(0, 1, int(d * SR), endpoint=False)
    freq = f * (.85 + .45 * np.sin(np.pi * p ** .7)) * (1 + .03 * np.sin(2 * np.pi * 7 * p * d))
    phase = 2 * np.pi * np.cumsum(freq) / SR
    formant = 700 + 1300 * np.sin(np.pi * p)
    return amp * np.sin(np.pi * p) ** .6 * sum(
        (np.exp(-((h * freq - formant) / 650) ** 2) + .12 / h) * np.sin(h * phase) for h in range(1, 9))


FX = {"pop": lambda: tone(300, 900, .09, .3), "thud": lambda: tone(150, 60, .16, .7),
      "clang": lambda: tone(1320, 1180, .32, .3), "click": lambda: noise(.05, .45),
      "ding": lambda: tone(2200, 1800, .12, .2), "chirp": lambda: tone(1500, 900, .12, .15),
      "rise": lambda: tone(300, 1500, .6, .14), "rustle": lambda: noise(.35, .5), "hiss": lambda: noise(1.4, .3),
      "scribble": lambda: noise(.11, .4), "mew": lambda: meow(.6, 440, .14), "yowl": lambda: meow(1.15, 560, .34)}

# original sneaky pizzicato tune: Am F Dm E
BASS = [(45, [69, 72, 76]), (41, [69, 72, 77]), (38, [69, 74, 77]), (40, [68, 71, 76])]
TUNE = [76, 0, 75, 76, 72, 0, 69, 0, 77, 0, 76, 77, 72, 0, 69, 0, 74, 0, 77, 76, 74, 0, 69, 0, 71, 0, 74, 72, 71, 0, 68, 0]


def music(n, hush, bpm=104):
    out = np.zeros(n)
    half = 30 / bpm
    for k in range(int((n / SR - 1.2) / half)):
        t, step, (root, chord) = k * half, k % 8, BASS[k // 8 % 4]
        if any(a <= t <= b for a, b in hush):
            continue
        if step in (0, 4):
            put(out, t, pluck(root + (7 if step else 0), .6, .9))
        if step in (2, 6):
            for x in chord:
                put(out, t, pluck(x - 12, .35, .22))
        if TUNE[k % 32] and k // 32 % 2 == 0:
            put(out, t, pluck(TUNE[k % 32], .4, .3))
    return out


# how loud each room is; voices sit near 0.16, so these stay well under them but are still heard on a phone
LOUD = {"flat": .016, "kitchen": .02, "bath": .028, "night": .018, "road": .025, "garden": .022}


def lowpass(x, k):
    return np.convolve(x, np.ones(k) / k, "same")


def room(name, n):
    """Background sound that never stops (Kieron: every video needs it). One per place, picked by `rooms` in script.json."""
    t = np.arange(n) / SR
    air = lowpass(rng.normal(size=n), 60) * 1.1 * (1 + .25 * np.sin(2 * np.pi * .13 * t))   # soft room air
    out = air.copy()
    if name == "flat":      # a clock ticking on the wall
        for k in range(int(n / SR)):
            put(out, k + .2, tone(2600 if k % 2 else 2100, 1500, .03, 1.6))
    elif name == "kitchen":  # fridge hum
        out += .5 * np.sin(2 * np.pi * 50 * t) + .3 * np.sin(2 * np.pi * 100 * t) * (1 + .2 * np.sin(2 * np.pi * .4 * t)) + .2 * np.sin(2 * np.pi * 200 * t) + .1 * np.sin(2 * np.pi * 300 * t)
    elif name == "bath":     # shower running, drips
        w = rng.normal(size=n)
        out += (w - lowpass(w, 6)) * .45 * (1 + .15 * np.sin(2 * np.pi * .7 * t)) + lowpass(w, 4) * .35
        for at in np.arange(.5, n / SR - .3, .83):
            put(out, at + rng.uniform(0, .3), tone(1900, 1100, .05, .5))
    elif name == "night":    # crickets outside, fridge far off
        out += .35 * np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 31 * t) > .2) * (np.sin(2 * np.pi * .9 * t) > -.2) + .2 * np.sin(2 * np.pi * 50 * t)
    elif name == "garden":   # night outside: crickets, the city far off, a little wind
        out += .3 * np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 31 * t) > .2) * (np.sin(2 * np.pi * .9 * t) > -.2) + lowpass(rng.normal(size=n), 500) * 7 + lowpass(rng.normal(size=n), 30) * .5 * (1 + .6 * np.sin(2 * np.pi * .11 * t))
    elif name == "road":     # car and street rumble
        out += lowpass(rng.normal(size=n), 400) * 9 + .35 * np.sin(2 * np.pi * 82 * t + 2 * np.sin(2 * np.pi * .3 * t))
    else:
        sys.exit(f"no such room: {name}")
    return out * LOUD[name] / np.sqrt(np.mean(out ** 2))


def bed(script, timing, n):
    """Cross-fade between the rooms the shots are in."""
    rooms, out, edge = script.get("rooms", {}), np.zeros(n), SR // 4
    names = [rooms.get(x["shot"], script.get("room", "flat")) for x in timing]
    for name in set(names):
        on = np.zeros(n)
        for x, y in zip(timing, names):
            if y == name:
                on[int(x["t"] * SR):int((x["t"] + x["d"] + x["g"]) * SR) + 1] = 1
        out += room(name, n) * np.sqrt(lowpass(on, edge))
    return out


def build(ep):
    script = json.loads((ROOT / "episodes" / ep / "script.json").read_text())
    out = ROOT / "out" / ep
    out.mkdir(parents=True, exist_ok=True)
    t, parts, timing, hush, cues = 0, [], [], [], []
    for line in script["lines"]:
        a, gap = speak(ep, line), line.get("gap", .12)
        d = len(a) / SR
        timing.append({"shot": line["shot"], "who": line["who"], "text": line["text"], "t": round(t, 3), "d": round(d, 3), "g": gap,
                       "pauses": pauses(a), "mouth": mouth(a)})
        cues += [(name, t + at) for name, at in line.get("fx", [])]
        if line.get("hush"):
            hush.append((t - .3, t + d + gap))
        parts += [a, np.zeros(int(gap * SR))]
        t += d + gap
    voice = np.concatenate(parts)
    n = len(voice)
    fx = np.zeros(n + SR * 2)
    for name, at in cues:
        put(fx, at, FX[name]())
    level = np.convolve(np.abs(voice), np.ones(4800) / 4800, "same")
    mix = np.tanh(1.05 * (voice + music(n, hush) * .2 * (1 - .4 * np.minimum(1, level / .06)) + bed(script, timing, n) + fx[:n] * .8))
    mix[-SR // 4:] *= np.linspace(1, 0, SR // 4)
    sf.write(out / "mix.wav", mix, SR)
    (out / "timing.json").write_text(json.dumps(timing, indent=1))
    print(f"{ep}: {n / SR:.1f}s")
    return n / SR


if __name__ == "__main__":
    for name in sys.argv[1:]:
        if build(name) < 61:
            print(f"WARNING {name} is under 61s: TikTok only pays for videos over a minute")
