"""Pick the music for each W50 video from the ACE-Step takes in out/2026-W50-starter-grid/music (owner, 2026-12-10:
"all musics should be more energetic", "all musics, including the bg sounds need to be happier").

    ~/.cache/calenspot-social/venv/bin/python music.py              # all tracks -> music.json (this folder)
    ~/.cache/calenspot-social/venv/bin/python music.py linkedin-8   # one track, keeping the others' picks

For every take: bar-aligned start points, a quick drive score for each, then the full listening audit
(stationbyte_social.music_audit: CLAP mood, Demucs vocals, tempo, key and mode, drive, drop-outs, clipping) on the
best three stretches. Each track gets the highest-scoring stretch that passes everything. A carousel's track runs on
across its slides, so slide k starts where slide k-1 ended.
"""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

HERE = Path(__file__).resolve().parent
SOCIAL = HERE.parent.parent
sys.path.insert(0, str(SOCIAL))
from stationbyte_social import music_audit as M  # noqa: E402

OUT = SOCIAL / "out/2026-W50-starter-grid"
TAKES = OUT / "music"


def dur(p: Path) -> float:
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
                       capture_output=True, text=True, check=True)
    return float(r.stdout)


# track -> the videos it plays under, in order (one for a Reel, five slides for a carousel)
USES = {
    "reel-1": ["01-reel-no-hidden-fees/reel-no-hidden-fees.1080x1920.mp4"],
    "reel-3": ["03-reel-plumber-tour/reel-plumber-tour.1080x1920.mp4"],
    "reel-5": ["05-reel-pick-a-look/reel-pick-a-look.1080x1920.mp4"],
    "linkedin-8": ["08-linkedin-calenspot-case/calenspot-booking-that-runs-itself.1080x1350.mp4"],
    "carousel-2": [f"02-carousel-what-29-includes/slide-{i}.1080x1350.mp4" for i in range(1, 6)],
    "carousel-4": [f"04-carousel-how-it-works/slide-{i}.1080x1350.mp4" for i in range(1, 6)],
    "carousel-6": [f"06-carousel-our-promises/slide-{i}.1080x1350.mp4" for i in range(1, 6)],
}


def quick(y: np.ndarray, sr: int, start: float, need: float) -> float:
    """Cheap pre-score of a stretch: loudness steadiness and onset strength."""
    import librosa
    seg = y[int(start * sr):int((start + need) * sr)]
    env = librosa.onset.onset_strength(y=seg, sr=sr)
    hop = int(0.5 * sr)
    rms = np.array([np.sqrt(np.mean(seg[i:i + hop] ** 2) + 1e-12) for i in range(0, len(seg) - hop, hop)])
    db = 20 * np.log10(rms)
    return float(env.mean()) - 0.15 * float(np.median(db) - db.min())


def main(only: list[str]) -> int:
    spec = {t["id"]: t for t in json.loads((TAKES / "spec.json").read_text())}
    mpath = HERE / "music.json"
    out = json.loads(mpath.read_text()) if only and mpath.exists() else {}
    ok_all = True
    for tid, uses in USES.items():
        if only and tid not in only:
            ok_all &= out.get(tid, {}).get("ok", False)
            continue
        lens = [dur(OUT / u) for u in uses]
        need = round(sum(lens), 3)
        bpm = spec[tid]["bpm"]
        cands = []
        for take in sorted(TAKES.glob(f"{tid}.seed-*.wav")):
            y2, sr = sf.read(str(take), dtype="float32", always_2d=True)
            y = y2.mean(axis=1)
            _, starts = M.best_stretch(take, bpm, need)
            pre = sorted(((quick(y, sr, s, need), s) for s in starts), reverse=True)[:3]
            for _, s in pre:
                j = M.judge(take, bpm, s, need)
                cands.append((j["ok"], j["score"], str(take.relative_to(OUT)), s, j))
                print(f"  {tid} {take.name} @{s:5.2f}s: {'ok ' if j['ok'] else 'NO '} score {j['score']:.2f} "
                      f"happy {j['mood']['happy']:.2f} vocal {j['vocal_db']} dB tempo {j['tempo']} {j['key']} "
                      f"onsets {j['onsets_per_s']}/s bright {j['centroid_hz']:.0f} Hz"
                      + "".join(f" · {f['check']}: {f['detail']}" for f in j["findings"]), flush=True)
        if not cands:
            print(f"{tid}: no takes")
            ok_all = False
            continue
        cands.sort(key=lambda c: (c[0], c[1]), reverse=True)
        ok, score, take, start, j = cands[0]
        ok_all &= ok
        offs = np.concatenate([[0.0], np.cumsum(lens)[:-1]]).tolist()
        out[tid] = {"take": take, "start": round(start, 3), "seconds": need, "ok": ok, "audit": j,
                    "brief": spec[tid]["caption"], "bpm": bpm, "key": spec[tid]["key"],
                    "uses": [{"video": u, "offset": round(o, 3), "seconds": round(l, 3)} for u, o, l in zip(uses, offs, lens)],
                    "candidates": [{"take": c[2], "start": c[3], "ok": c[0], "score": c[1]} for c in cands]}
        print(f"{tid}: {'PICKED' if ok else 'BEST (FAILS)'} {take} @{start:.2f}s score {score:.2f}", flush=True)
    (HERE / "music.json").write_text(json.dumps(out, indent=2, ensure_ascii=False, default=float))
    return 0 if ok_all else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
