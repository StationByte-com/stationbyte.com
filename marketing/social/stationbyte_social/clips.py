"""Turn a recorded take into a composition clip: trim and speed-ramp (long scrolls and typing play faster, taps stay
at real time), with the take's events moved onto the new timeline."""
from __future__ import annotations

import json
import subprocess
from pathlib import Path


def duration(path) -> float:
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                         check=True, capture_output=True, text=True).stdout
    return round(float(out), 3)


def ramp(take_dir, out_mp4, spans, hold: float = 0.0):
    """spans: [(start, end, speed), ...] on the take's timeline, played in order. Returns (clip, events, duration)."""
    take_dir, out_mp4 = Path(take_dir), Path(out_mp4)
    out_mp4.parent.mkdir(parents=True, exist_ok=True)
    ev = json.loads((take_dir / "events.json").read_text())
    total = duration(take_dir / "raw.mp4")
    spans = [(a, min(b, total), sp) for a, b, sp in spans if a < total]
    chains, labels = [], []
    for k, (a, b, sp) in enumerate(spans):
        chains.append(f"[0:v]trim=start={a:.3f}:end={b:.3f},setpts=(PTS-STARTPTS)/{sp}[s{k}]")
        labels.append(f"[s{k}]")
    chains.append(f"{''.join(labels)}concat=n={len(spans)}:v=1:a=0,fps=30,tpad=stop_mode=clone:stop_duration={hold}[v]")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(take_dir / "raw.mp4"), "-filter_complex", ";".join(chains),
                    "-map", "[v]", "-c:v", "libx264", "-preset", "medium", "-crf", "14", "-g", "1", "-pix_fmt", "yuv420p",
                    "-movflags", "+faststart", str(out_mp4)], check=True)

    def new_t(t):
        acc = 0.0
        for a, b, sp in spans:
            if a <= t <= b:
                return round(acc + (t - a) / sp, 3)
            acc += (b - a) / sp
        return None

    moved = []
    for e in ev["events"]:
        t = new_t(e["t"])
        if t is not None:
            moved.append(dict(e, t=t))
    dur = round(sum((b - a) / sp for a, b, sp in spans), 3)
    return out_mp4, dict(ev, events=moved), dur


def cue(events, label):
    for e in events["events"]:
        if e.get("label") == label:
            return e["t"]
    raise KeyError(f"no event labelled {label!r}")
