"""Listening audit for music: is it happy, energetic, instrumental and clean? (owner, 2026-12-10: "all musics should
be more energetic", "need to be happier", "all musics and bg musics should be improved").

Measured from the audio, per take, then used to pick the take and the stretch of it each video gets:
- Mood: LAION CLAP (laion/clap-htsat-unfused, Apache 2.0), an audio-text model, scores the audio against descriptions
  (happy and upbeat vs calm, sad, dark, aggressive). Independent of the model that made the music.
- Vocals: Demucs separates the voice part; it must sit 25 dB under the track (CLAP and Whisper proved unreliable).
- Tempo (librosa beat tracking) near the brief's BPM; key and mode from the chroma (Krumhansl-Kessler profiles):
  major keys only.
- Drive: onsets per second and onset strength; brightness: spectral centroid.
- Steadiness: no drop-out (a half-second 12 dB under the stretch's median), no clipping.
"""
from __future__ import annotations

import json
from functools import lru_cache
from pathlib import Path

import numpy as np
import soundfile as sf

CLAP = "laion/clap-htsat-unfused"
MOODS = {
    "happy": ["happy, upbeat, energetic music", "cheerful, bright, feel-good pop music"],
    "calm": ["calm, relaxing, slow ambient music"],
    "sad": ["sad, melancholic music"],
    "dark": ["dark, tense, ominous music"],
    "aggressive": ["aggressive, heavy, intense music"],
}
VOCAL = ["instrumental music with no singing", "music with a person singing"]

# thresholds
HAPPY_MIN = 0.55        # CLAP probability mass on the happy descriptions (of all mood descriptions)
SINGING_MAX = 0.35      # CLAP probability of "a person singing"
TEMPO_TOL = 0.05        # ±5 % of the brief's BPM (half and double time accepted)
ONSETS_MIN = 2.5        # onsets per second: below this it doesn't feel energetic
DROPOUT_DB = 12.0
MAJOR_MARGIN = 0.0      # best major-key correlation minus best minor-key correlation must be above this

MAJ = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88])
MIN = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17])
NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]


@lru_cache(maxsize=1)
def _clap():
    import torch
    from transformers import ClapModel, ClapProcessor
    torch.set_grad_enabled(False)
    return ClapModel.from_pretrained(CLAP).eval(), ClapProcessor.from_pretrained(CLAP)


def clap_scores(y48: np.ndarray, sr: int, texts: list[str]) -> np.ndarray:
    """Softmax over `texts` of CLAP's audio-text similarity, averaged over 10 s windows."""
    import torch
    from math import gcd
    from scipy.signal import resample_poly
    model, proc = _clap()
    g = gcd(sr, 48000)
    y = resample_poly(y48, 48000 // g, sr // g).astype("float32") if sr != 48000 else y48.astype("float32")
    win = 48000 * 10
    chunks = [y[i:i + win] for i in range(0, max(1, len(y) - win // 2), win)] or [y]
    probs = []
    for c in chunks:
        if len(c) < 48000 * 3:
            continue
        inp = proc(text=texts, audio=[c], sampling_rate=48000, return_tensors="pt", padding=True)
        out = model(**inp)
        probs.append(torch.softmax(out.logits_per_audio[0], -1).numpy())
    return np.mean(probs, axis=0) if probs else np.full(len(texts), 1 / len(texts))


def key_mode(y: np.ndarray, sr: int) -> dict:
    import librosa
    chroma = librosa.feature.chroma_cqt(y=y, sr=sr).mean(axis=1)
    best = {"major": (-2.0, 0), "minor": (-2.0, 0)}
    for k in range(12):
        for name, prof in (("major", MAJ), ("minor", MIN)):
            r = float(np.corrcoef(chroma, np.roll(prof, k))[0, 1])
            if r > best[name][0]:
                best[name] = (r, k)
    mode = "major" if best["major"][0] >= best["minor"][0] else "minor"
    return {"key": f"{NOTES[best[mode][1]]} {mode}", "major_margin": round(best["major"][0] - best["minor"][0], 3)}


def features(y: np.ndarray, sr: int) -> dict:
    import librosa
    tempo, beats = librosa.beat.beat_track(y=y, sr=sr)
    on = librosa.onset.onset_detect(y=y, sr=sr, units="time")
    env = librosa.onset.onset_strength(y=y, sr=sr)
    cent = librosa.feature.spectral_centroid(y=y, sr=sr)[0]
    hop = int(0.5 * sr)
    rms = np.array([np.sqrt(np.mean(y[i:i + hop] ** 2) + 1e-12) for i in range(0, len(y) - hop, hop)])
    db = 20 * np.log10(rms)
    return {"tempo": round(float(np.atleast_1d(tempo)[0]), 1), "beats": librosa.frames_to_time(beats, sr=sr).tolist(),
            "onsets_per_s": round(len(on) / (len(y) / sr), 2), "onset_strength": round(float(env.mean()), 3),
            "centroid_hz": round(float(np.median(cent)), 0),
            "dropout_db": round(float(np.median(db) - db.min()), 1) if len(db) else 0.0,
            "peak": round(float(np.abs(y).max()), 3)}


DEMUCS = Path.home() / ".cache/stationbyte-social/demucs-venv/bin/python"
VOCAL_DB_MAX = -35.0    # dB: the separated vocal part must stay this far under the whole track. Clean takes measure
                        # -39 to -53 dB; -25 let a take with voice-like chops (-28.8 dB) through (2026-12-10).


def vocal_db(path, start: float = 0.0, seconds: float | None = None) -> float:
    """Separate the stretch with Demucs (htdemucs, MIT) and return vocal-part level minus whole-track level, in dB.
    Instrumental tracks measure about -45 dB; a narrated mix 0 dB (2026-12-10 calibration). CLAP's "singing" score
    and Whisper both called yesterday's instrumental beds sung, so they don't decide this."""
    import subprocess
    import tempfile
    with tempfile.TemporaryDirectory() as td:
        y, sr = sf.read(str(path), dtype="float32", always_2d=True)
        a, b = int(start * sr), int((start + seconds) * sr) if seconds else len(y)
        src = Path(td) / "stretch.wav"
        sf.write(str(src), y[a:b], sr)
        subprocess.run([str(DEMUCS), "-m", "demucs", "--two-stems=vocals", "-n", "htdemucs", "-d", "mps", "-o", td,
                        str(src)], check=True, capture_output=True)
        v, _ = sf.read(str(Path(td) / "htdemucs/stretch/vocals.wav"), dtype="float64", always_2d=True)
        n, _ = sf.read(str(Path(td) / "htdemucs/stretch/no_vocals.wav"), dtype="float64", always_2d=True)
    db = lambda x: 20 * np.log10(np.sqrt(np.mean(np.square(x))) + 1e-12)
    return round(db(v.mean(axis=1)) - db((v + n).mean(axis=1)), 1)


def whisper_words(y: np.ndarray, sr: int) -> list[tuple[str, float]]:
    from math import gcd
    from scipy.signal import resample_poly
    from . import sound
    g = gcd(sr, 16000)
    a = resample_poly(y, 16000 // g, sr // g).astype("float32")
    segs, _ = sound._whisper().transcribe(a, language="en", beam_size=5, word_timestamps=True, vad_filter=True)
    return [(w.word.strip(), round(w.probability, 2)) for s in segs if s.no_speech_prob < 0.6 for w in (s.words or [])
            if w.probability >= 0.5]


def judge(path, bpm: int, start: float = 0.0, seconds: float | None = None) -> dict:
    """Every measure on one stretch of a take, with pass/fail findings."""
    y2, sr = sf.read(str(path), dtype="float32", always_2d=True)
    a, b = int(start * sr), int((start + seconds) * sr) if seconds else len(y2)
    y2 = y2[a:b]
    y = y2.mean(axis=1)
    moods = sum(MOODS.values(), [])
    p = clap_scores(y, sr, moods)
    mood = {}
    i = 0
    for k, v in MOODS.items():
        mood[k] = round(float(p[i:i + len(v)].sum()), 3)
        i += len(v)
    sing = float(clap_scores(y, sr, VOCAL)[1])  # reported only: it called instrumental beds sung
    vdb = vocal_db(path, start, seconds)
    f = features(y, sr)
    km = key_mode(y, sr)
    t = f["tempo"]
    tempo_ok = any(abs(t * m - bpm) / bpm <= TEMPO_TOL for m in (1, 2, 0.5))
    find = []
    if mood["happy"] < HAPPY_MIN:
        find.append({"level": "fail", "check": "mood", "detail": f"happy {mood['happy']:.2f} (needs {HAPPY_MIN})"})
    if vdb > VOCAL_DB_MAX:
        find.append({"level": "fail", "check": "vocals", "detail": f"a voice part at {vdb} dB (max {VOCAL_DB_MAX})"})
    if not tempo_ok:
        find.append({"level": "fail", "check": "tempo", "detail": f"{t} BPM, brief {bpm}"})
    if km["major_margin"] <= MAJOR_MARGIN:
        find.append({"level": "fail", "check": "key", "detail": f"sounds {km['key']} (margin {km['major_margin']})"})
    if f["onsets_per_s"] < ONSETS_MIN:
        find.append({"level": "fail", "check": "drive", "detail": f"{f['onsets_per_s']} onsets a second"})
    if f["dropout_db"] > DROPOUT_DB:
        find.append({"level": "fail", "check": "drop-out", "detail": f"a stretch {f['dropout_db']} dB under the median"})
    if f["peak"] >= 0.999:
        find.append({"level": "fail", "check": "clipping", "detail": f"peak {f['peak']}"})
    score = (mood["happy"] * 2 + min(f["onsets_per_s"], 8) / 8 + min(f["onset_strength"], 3) / 3
             + max(-0.3, min(0.3, km["major_margin"])))
    return {"file": Path(path).name, "start": start, "seconds": round(len(y) / sr, 2), "mood": mood,
            "clap_singing": round(sing, 3), "vocal_db": vdb, **km, **{k: v for k, v in f.items() if k != "beats"},
            "score": round(score, 3), "findings": find, "ok": not find}


def best_stretch(path, bpm: int, need: float, step_beats: int = 4) -> tuple[float, list[float]]:
    """Downbeat-aligned start candidates for a `need`-second stretch (skipping a soft first bar)."""
    import librosa
    y2, sr = sf.read(str(path), dtype="float32", always_2d=True)
    y = y2.mean(axis=1)
    _, beats = librosa.beat.beat_track(y=y, sr=sr, start_bpm=bpm)
    bt = librosa.frames_to_time(beats, sr=sr)
    total = len(y) / sr
    starts = [float(t) for t in bt[::step_beats] if t + need <= total - 0.2]
    return total, starts or [0.0]


def report(rows: list[dict], path) -> None:
    Path(path).write_text(json.dumps(rows, indent=2, ensure_ascii=False, default=float))
