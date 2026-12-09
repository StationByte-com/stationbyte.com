"""Voiceover, music and UI sounds for StationByte videos (owner, 2026-12-09: "we need real audios").

- Voice: Kokoro v1.0 (Apache 2.0) run locally with onnxruntime, the same model files as the Calenspot toolkit
  (~/.cache/calenspot-social/models). Every line goes through a Whisper round trip (faster-whisper large-v3-turbo):
  a take whose words don't match the script is redone with another seed-like speed nudge, up to `takes` times.
- Music: original, generated in code (numpy), so there is no licence or Content ID risk on any platform. Two moods:
  "upbeat" for the local-business Reels (D13: highlighted, quick cuts) and "calm" for carousels and LinkedIn (premium).
- Taps: a soft click on every recorded tap or click (from the take's events.json), placed at the video time.
- Mix: voice on top, music ducks under it, loudness normalised to -14 LUFS (Instagram/TikTok/YouTube practice).
"""
from __future__ import annotations

import json
import re
import subprocess
from functools import lru_cache
from pathlib import Path

import numpy as np
import soundfile as sf

SR = 48000
MODELS = Path.home() / ".cache/calenspot-social/models"
# Spoken forms: Kokoro reads digits and the brand better when written out.
SAY = [
    (r"stationbyte\.com", "station byte dot com"),
    (r"StationByte", "Station Byte"),
    (r"\.com/demos", " dot com slash demos"),
    (r"calenspot\.com", "Calen spot dot com"),
    (r"Calenspot", "Calen spot"),
    (r"\$29", "twenty-nine dollars"),
    (r"\b48\b", "forty-eight"),
]


def spoken(text: str) -> str:
    for a, b in SAY:
        text = re.sub(a, b, text)
    return text


@lru_cache(maxsize=1)
def _kokoro():
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    model = str(MODELS / "kokoro-v1.0.onnx")
    sess = ort.InferenceSession(model, providers=["CPUExecutionProvider"])
    return Kokoro.from_session(sess, str(MODELS / "voices-v1.0.bin"))


@lru_cache(maxsize=1)
def _whisper():
    from faster_whisper import WhisperModel
    return WhisperModel("mobiuslabsgmbh/faster-whisper-large-v3-turbo", device="cpu", compute_type="int8")


def _norm(s: str) -> list[str]:
    s = s.lower().replace("’", "'").replace("-", " ")
    s = re.sub(r"[^a-z0-9' ]+", " ", s)
    words = s.split()
    joined = " ".join(words)
    # Whisper spells a correct KAL-en-spot several ways (same list as the Calenspot toolkit's voice gate);
    # "calendar spot" / "calendspot" are wrong reads and stay unmatched.
    for a, b in (("station byte", "stationbyte"), ("calen spot", "calenspot"), ("callan spot", "calenspot"),
                 ("callen spot", "calenspot"), ("kalen spot", "calenspot"), ("calenspots", "calenspot"),
                 ("kalenspot", "calenspot"), ("callenspot", "calenspot"), ("calenspot's", "calenspot"),
                 ("dot com", "com"), ("forty eight", "48"), ("twenty nine dollars", "29"), ("29 dollars", "29"),
                 ("e mail", "email"), (" slash ", " ")):
        joined = joined.replace(a, b)
    return joined.split()


def _wer(ref: list[str], hyp: list[str]) -> float:
    d = list(range(len(hyp) + 1))
    for i, r in enumerate(ref, 1):
        prev, d[0] = d[0], i
        for j, h in enumerate(hyp, 1):
            cur = min(d[j] + 1, d[j - 1] + 1, prev + (r != h))
            prev, d[j] = d[j], cur
    return d[len(hyp)] / max(1, len(ref))


def hear(wav) -> str:
    a, sr = sf.read(str(wav), dtype="float32")
    if a.ndim > 1:
        a = a.mean(axis=1)
    a = np.interp(np.arange(0, len(a), sr / 16000), np.arange(len(a)), a).astype("float32")  # Whisper wants 16 kHz
    segs, _ = _whisper().transcribe(a, language="en", beam_size=5, vad_filter=False)
    return " ".join(s.text.strip() for s in segs)


def _trim(x: np.ndarray, sr: int, db: float = -55.0, pad: float = 0.04) -> np.ndarray:
    frame = int(0.01 * sr)
    rms = np.array([np.sqrt(np.mean(x[i:i + frame] ** 2) + 1e-12) for i in range(0, len(x), frame)])
    on = np.where(20 * np.log10(rms) > db)[0]
    if not len(on):
        return x
    a = max(0, on[0] * frame - int(pad * sr))
    b = min(len(x), (on[-1] + 1) * frame + int(pad * sr))
    return x[a:b]


def say(text: str, out, voice: str = "af_heart", speed: float = 1.0, takes: int = 4, max_wer: float = 0.0) -> dict:
    """Synthesize one line to a 48 kHz mono WAV and check it with Whisper. Returns the take report."""
    k = _kokoro()
    report = {}
    for take in range(1, takes + 1):
        sp = speed * (1.0, 0.97, 1.03, 0.94)[(take - 1) % 4]
        audio, sr = k.create(spoken(text), voice=voice, speed=sp, lang="en-us")
        audio = _trim(np.asarray(audio, dtype="float32"), sr)
        if sr != SR:
            idx = np.arange(0, len(audio), sr / SR)
            audio = np.interp(idx, np.arange(len(audio)), audio).astype("float32")
        sf.write(str(out), audio, SR)
        heard = hear(out)
        w = _wer(_norm(text), _norm(heard))
        report = {"text": text, "voice": voice, "speed": round(sp, 3), "take": take, "heard": heard,
                  "wer": round(w, 3), "seconds": round(len(audio) / SR, 3), "ok": w <= max_wer}
        if report["ok"]:
            break
    Path(out).with_suffix(".json").write_text(json.dumps(report, ensure_ascii=False, indent=2))
    return report


def voice_track(lines: list[dict], total: float, out) -> Path:
    """Place rendered line WAVs at their start times on one mono track of `total` seconds."""
    n = int(round(total * SR))
    x = np.zeros(n, dtype="float32")
    for ln in lines:
        a, _ = sf.read(ln["wav"], dtype="float32")
        i = int(ln["at"] * SR)
        m = min(len(a), n - i)
        if m > 0:
            x[i:i + m] += a[:m]
    sf.write(str(out), x, SR)
    return Path(out)


# ---------------------------------------------------------------------------------------------------- music
def _hz(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def _onepole(x, cutoff):
    from scipy.signal import lfilter
    a = np.exp(-2 * np.pi * cutoff / SR)
    return lfilter([1 - a], [1, -a], x)


def _env(n, attack, release):
    e = np.ones(n)
    a, r = min(int(attack * SR), n // 2), min(int(release * SR), n // 2)
    if a:
        e[:a] = np.linspace(0, 1, a)
    if r:
        e[-r:] *= np.linspace(1, 0, r)
    return e


MOODS = {
    # Bright, confident pop progression with a four-on-the-floor kick and claps: I–V–vi–IV in D.
    "upbeat": {"bpm": 112, "prog": [(50, [62, 66, 69, 73]), (45, [61, 64, 69, 73]), (47, [62, 66, 69, 71]),
                                    (43, [62, 67, 71, 74])], "bars_per_chord": 1, "kick": "four", "clap": True,
               "pluck": 0.26, "pad": 0.7, "lp": 3200},
    # Calm, warm progression (Cmaj9, Am9, Fmaj7, G6/9), soft kick on 1 and 3, no claps.
    "calm": {"bpm": 92, "prog": [(48, [60, 64, 67, 71, 74]), (45, [57, 60, 64, 67, 71]), (41, [57, 60, 64, 65, 67]),
                                  (43, [59, 62, 64, 67, 69])], "bars_per_chord": 2, "kick": "half", "clap": False,
             "pluck": 0.18, "pad": 0.95, "lp": 2400},
}


def music(total: float, out, mood: str = "calm", seed: int = 7, level: float = 0.5) -> Path:
    """An original music bed of `total` seconds: pad, pluck arpeggio with echo, bass, drums."""
    M = MOODS[mood]
    rng = np.random.default_rng(seed)
    n = int(round(total * SR))
    beat = 60.0 / M["bpm"]
    chord_len = 4 * beat * M["bars_per_chord"]
    pad, pluck, bass, drums = (np.zeros(n) for _ in range(4))
    k = 0
    while k * chord_len < total:
        root, notes = M["prog"][k % len(M["prog"])]
        s0 = int(k * chord_len * SR)
        s1 = min(n, int((k + 1) * chord_len * SR) + int(0.3 * SR))
        seg = np.arange(s1 - s0) / SR
        chord = np.zeros(s1 - s0)
        for note in notes:
            f = _hz(note)
            for det in (-0.1, 0.0, 0.1):
                ph = rng.uniform(0, 2 * np.pi)
                chord += np.sin(2 * np.pi * f * (1 + det / 100) * seg + ph) + 0.2 * np.sin(4 * np.pi * f * seg + ph)
        pad[s0:s1] += chord * _env(s1 - s0, 0.25 if mood == "upbeat" else 0.8, 0.5) / (len(notes) * 3)
        beats = int(round(chord_len / beat))
        for b in range(beats):
            b0 = s0 + int(b * beat * SR)
            if b0 >= n:
                break
            if mood == "upbeat" or b % 2 == 0:  # bass
                m = min(int(beat * (0.9 if mood == "upbeat" else 1.6) * SR), n - b0)
                tt = np.arange(m) / SR
                bass[b0:b0 + m] += np.sin(2 * np.pi * _hz(root) * tt) * np.exp(-tt * (4.0 if mood == "upbeat" else 2.2)) * 0.6
            if M["kick"] == "four" or b % 2 == 0:  # kick
                m = min(int(0.25 * SR), n - b0)
                tt = np.arange(m) / SR
                drums[b0:b0 + m] += 0.6 * np.sin(2 * np.pi * (45 + 80 * np.exp(-tt * 32)) * tt) * np.exp(-tt * 13)
            if M["clap"] and b % 2 == 1:  # clap on 2 and 4
                m = min(int(0.18 * SR), n - b0)
                noise = rng.standard_normal(m)
                noise = noise - _onepole(noise, 900)
                tt = np.arange(m) / SR
                drums[b0:b0 + m] += 0.22 * noise * (np.exp(-tt * 30) + 0.5 * np.exp(-np.maximum(tt - 0.012, 0) * 30) * (tt > 0.012))
            h0 = b0 + int(beat / 2 * SR)  # hat on the off-beat
            if h0 < n:
                m = min(int(0.05 * SR), n - h0)
                noise = rng.standard_normal(m)
                drums[h0:h0 + m] += (0.07 if mood == "upbeat" else 0.045) * (noise - _onepole(noise, 7000)) * np.exp(-np.arange(m) / SR * 70)
        order = notes + notes[-2:0:-1]
        for e8 in range(beats * 2):
            p0 = s0 + int(e8 * beat / 2 * SR)
            if p0 >= n:
                break
            note = order[e8 % len(order)] + 12
            m = min(int(0.5 * SR), n - p0)
            tt = np.arange(m) / SR
            vel = M["pluck"] if e8 % 2 == 0 else M["pluck"] * 0.7
            pluck[p0:p0 + m] += vel * np.exp(-tt * 8.0) * (np.sin(2 * np.pi * _hz(note) * tt) + 0.3 * np.sin(4 * np.pi * _hz(note) * tt))
        k += 1
    pad = _onepole(pad, M["lp"])
    d = int(0.75 * beat * SR)
    echo = np.zeros(n)
    echo[d:] += 0.33 * pluck[:-d]
    echo[2 * d:] += 0.14 * pluck[:-2 * d]
    mix = M["pad"] * pad + 0.7 * (pluck + echo) + 0.6 * bass + 0.6 * drums
    mix *= _env(n, 0.4, 1.2)
    mix = np.tanh(mix * 1.3) / np.tanh(1.3)
    mix = (mix / (np.abs(mix).max() or 1.0) * level).astype("float32")
    sf.write(str(out), np.stack([mix, np.roll(mix, int(0.011 * SR))], axis=1), SR)
    return Path(out)


def taps(times: list[float], total: float, out, seed: int = 3) -> Path:
    """A soft click at each time (seconds on the video's clock)."""
    rng = np.random.default_rng(seed)
    n = int(round(total * SR))
    x = np.zeros(n)
    m = int(0.05 * SR)
    tt = np.arange(m) / SR
    for t in times:
        i = int(t * SR)
        if 0 <= i < n:
            noise = rng.standard_normal(m)
            s = (noise - _onepole(noise, 2500)) * np.exp(-tt * 180) * 0.5 + np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 90) * 0.35
            k = min(m, n - i)
            x[i:i + k] += s[:k]
    sf.write(str(out), x.astype("float32"), SR)
    return Path(out)


def mix(total: float, out, voice=None, bed=None, fx=None, bed_db: float = -17.0, fx_db: float = -12.0,
        lufs: float = -14.0) -> Path:
    """Voice on top; the music ducks under the voice and comes back between lines; taps stay subtle."""
    ins, f, parts = [], [], ""
    idx = 0
    if voice:
        ins += ["-i", str(voice)]
        f.append(f"[{idx}:a]aresample={SR},aformat=channel_layouts=stereo,asplit=2[vo][sc]")
        parts += "[vo]"
        idx += 1
    if bed:
        ins += ["-i", str(bed)]
        f.append(f"[{idx}:a]aresample={SR},aformat=channel_layouts=stereo,volume={bed_db}dB[mu0]")
        if voice:
            f.append("[mu0][sc]sidechaincompress=threshold=0.02:ratio=6:attack=20:release=400:makeup=1[mu]")
        else:
            f.append("[mu0]anull[mu]")
        parts += "[mu]"
        idx += 1
    if fx:
        ins += ["-i", str(fx)]
        f.append(f"[{idx}:a]aresample={SR},aformat=channel_layouts=stereo,volume={fx_db}dB[fx]")
        parts += "[fx]"
        idx += 1
    f.append(f"{parts}amix=inputs={idx}:normalize=0,apad,atrim=0:{total:.3f},loudnorm=I={lufs}:TP=-1.5:LRA=11[out]")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *ins, "-filter_complex", ";".join(f), "-map", "[out]",
                    "-ar", str(SR), str(out)], check=True)
    return Path(out)


def mux(video, audio, out) -> Path:
    """Copy the video stream and add the mix as AAC 192k; keeps faststart."""
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(video), "-i", str(audio), "-map", "0:v:0",
                    "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", str(SR), "-shortest",
                    "-movflags", "+faststart", str(out)], check=True)
    return Path(out)


def loudness(path) -> dict:
    """Integrated loudness and true peak of a file's audio (ffmpeg ebur128)."""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-filter_complex", "ebur128=peak=true",
                        "-f", "null", "-"], capture_output=True, text=True)
    i = re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)
    p = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r.stderr)
    return {"lufs": float(i[-1]) if i else None, "true_peak": float(p[-1]) if p else None}
