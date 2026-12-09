"""Sound for the W50 starter grid: AI voiceover on the Reels and the LinkedIn video, original music on every video,
a soft click on each tap in the plumber tour. Owner, 2026-12-09: "we need real audios. generate voice for some
videos that are good to have it".

    ~/.cache/calenspot-social/venv/bin/python sound.py            # everything
    ~/.cache/calenspot-social/venv/bin/python sound.py 03 08      # some items

Writes <master>.audio.mp4 next to each silent master (video stream copied, AAC 192k, -14 LUFS) and sound.json with
every line's Whisper check, start, length and the final loudness. Narration only says what is on screen or on the
site (brief rule: claims from messages/en.json and src/content/websites.ts).
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SOCIAL = HERE.parent.parent
sys.path.insert(0, str(SOCIAL))
from stationbyte_social import sound  # noqa: E402

OUT = SOCIAL / "out/2026-W50-starter-grid"
WORK = OUT / "sound"
LOCAL_VOICE = "af_heart"    # Kokoro's top-graded American voice: warm and clear, for the local-business Reels
STUDIO_VOICE = "am_michael"  # calmer American male for the LinkedIn studio track (D12/D13: clean and premium)

# (start in seconds on the video's clock, line). Starts follow the on-screen scenes in build.py.
ITEMS = {
    "01": {"video": "01-reel-no-hidden-fees/reel-no-hidden-fees.1080x1920.mp4", "mood": "upbeat", "voice": LOCAL_VOICE,
           "lines": [(0.9, "StationByte."),
                     (3.2, "Your website. No hidden fees."),
                     (5.3, "Live in 48 hours, from $29 a month."),
                     (8.6, "Built with your logo, your photos and your services."),
                     (13.6, "Get yours at stationbyte.com.")]},
    "03": {"video": "03-reel-plumber-tour/reel-plumber-tour.1080x1920.mp4", "mood": "upbeat", "voice": LOCAL_VOICE,
           "lines": [(0.25, "Here's a plumber's website, live in 48 hours."),
                     (4.05, "One tap, and they're calling you."),
                     (7.8, "WhatsApp on every service."),
                     (10.7, "Estimate requests come straight to you."),
                     (15.9, "And a second language is one tap away."),
                     (21.15, "Want yours live this week? Go to stationbyte.com.")],
           "taps": "timeline"},
    "05": {"video": "05-reel-pick-a-look/reel-pick-a-look.1080x1920.mp4", "mood": "upbeat", "voice": LOCAL_VOICE,
           "lines": [(0.3, "Pick a look. We make it yours."),
                     (2.6, "Three designs for every trade."),
                     (7.1, "Each one ready for your name, logo, colors and photos."),
                     (12.0, "Try them live at stationbyte.com/demos."),
                     (17.0, "Get yours at stationbyte.com.")]},
    "08": {"video": "08-linkedin-calenspot-case/calenspot-booking-that-runs-itself.1080x1350.mp4", "mood": "calm",
           "voice": STUDIO_VOICE,
           "lines": [(0.5, "Calenspot. Booking that runs itself."),
                     (3.4, "A client picks a service, then a real free time."),
                     (6.7, "It's booked right away, and the reminders go out on their own."),
                     (11.6, "Checkout, plan changes and failed payments are covered by end-to-end tests."),
                     (16.8, "Designed, built and run by StationByte.")]},
}
for car in ("02-carousel-what-29-includes", "04-carousel-how-it-works", "06-carousel-our-promises"):
    for i in range(1, 6):
        ITEMS[f"{car[:2]}-{i}"] = {"video": f"{car}/slide-{i}.1080x1350.mp4", "mood": "calm", "lines": []}

GAP = 0.15  # seconds a line may run into the next one's start before we call it an overlap


def duration(p: Path) -> float:
    import subprocess
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
                       capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


def tap_times() -> list[float]:
    tl = json.loads((OUT / "03-reel-plumber-tour/timeline.json").read_text())
    S = 1.0  # build.reel3: the clip starts 1 s in
    return [round(S + tl["cues"][k] + 0.09, 3) for k in ("call", "whatsapp", "form-tap", "lang-es")]


def build(key: str, spec: dict) -> dict:
    video = OUT / spec["video"]
    total = duration(video)
    d = WORK / key
    d.mkdir(parents=True, exist_ok=True)
    rep = {"video": spec["video"], "total": round(total, 3), "mood": spec["mood"], "voice": spec.get("voice"), "lines": []}
    placed = []
    for k, (at, text) in enumerate(spec["lines"]):
        wav = d / f"line-{k + 1}.wav"
        r = sound.say(text, wav, voice=spec["voice"])
        placed.append({"wav": wav, "at": at})
        rep["lines"].append({"at": at, "end": round(at + r["seconds"], 3), **r})
    for a, b in zip(rep["lines"], rep["lines"][1:]):
        if a["end"] > b["at"] + GAP:
            a["overlap"] = round(a["end"] - b["at"], 3)
    if rep["lines"] and rep["lines"][-1]["end"] > total - 0.1:
        rep["lines"][-1]["past_end"] = round(rep["lines"][-1]["end"] - total, 3)
    vo = sound.voice_track(placed, total, d / "voice.wav") if placed else None
    bed = sound.music(total, d / "music.wav", mood=spec["mood"], seed=7)
    fx = sound.taps(tap_times(), total, d / "taps.wav") if spec.get("taps") else None
    mixed = sound.mix(total, d / "mix.wav", voice=vo, bed=bed, fx=fx, bed_db=-17.0 if vo else -6.0)
    out = video.with_name(video.name.replace(".mp4", ".audio.mp4"))
    sound.mux(video, mixed, out)
    rep["out"] = str(out.relative_to(OUT))
    rep["loudness"] = sound.loudness(out)
    rep["ok"] = all(l["ok"] for l in rep["lines"]) and not any("overlap" in l or "past_end" in l for l in rep["lines"])
    print(key, "ok" if rep["ok"] else "CHECK", json.dumps(rep["loudness"]),
          [(l["at"], l["end"], l["wer"]) for l in rep["lines"]], flush=True)
    return rep


def main(keys: list[str]) -> int:
    WORK.mkdir(parents=True, exist_ok=True)
    rpath = HERE / "sound.json"
    report = json.loads(rpath.read_text()) if rpath.exists() else {}
    for key, spec in ITEMS.items():
        if keys and not any(key == k or key.startswith(k + "-") for k in keys):
            continue
        report[key] = build(key, spec)
    rpath.write_text(json.dumps(report, ensure_ascii=False, indent=2, default=str))
    bad = [k for k, r in report.items() if not r["ok"]]
    print("all ok" if not bad else f"check: {bad}")
    return 0 if not bad else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
