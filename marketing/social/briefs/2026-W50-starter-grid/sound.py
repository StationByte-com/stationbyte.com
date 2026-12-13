"""Sound for the W50 starter grid: AI voiceover on the Reels and the LinkedIn video, original music on every video,
a soft click on each tap in the plumber tour. Owner, 2026-12-09: "we need real audios. generate voice for some
videos that are good to have it", then "make a really deep and meticulous validation on the sound. Itself."

    ~/.cache/calenspot-social/venv/bin/python sound.py            # everything
    ~/.cache/calenspot-social/venv/bin/python sound.py 03 08      # some items

Each line is voiced from hand-checked phonemes (stationbyte_social.sound.LEXICON), up to four takes; a take is kept
only if the listening audit (stationbyte_social.audit) finds no failure: vowels and consonants heard by a phoneme
recognizer, pauses inside words, stress on brand words, clicks, clipping, artifacts. Then the mix is audited too:
voice over music, loudness, mono fold-down, AAC, length, the pronunciation again with the music, Whisper, and sync
with the scene on screen. Writes <master>.audio.mp4 next to each silent master, sound.json, audit.json and audit.md.
Voices (owner, 2026-12-09): Heart for the local-business Reels, Michael for LinkedIn.
"""
from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SOCIAL = HERE.parent.parent
sys.path.insert(0, str(SOCIAL))
from stationbyte_social import audit, sound  # noqa: E402

OUT = SOCIAL / "out/2026-W50-starter-grid"
WORK = OUT / "sound"
LOCAL_VOICE = "af_heart"     # owner's pick: Heart (American, female, warm) for the local-business Reels
STUDIO_VOICE = "am_michael"  # owner's pick: Michael (American, male, calm) for the LinkedIn studio track
SPEEDS = (1.0, 0.96, 1.04, 0.92, 0.88)  # 0.88: Heart keeps the r of a phrase-final "yours" when slower
# Warnings a new take can fix: keep trying the other speeds and keep the best take (fewest fails, then warnings).
RETAKE = {"vowel (near)", "phones heard", "pace", "pause", "unclear word (Whisper)", "click inside", "pitch glitch"}

# (start on the video's clock, line, (scene start, scene end) of what is on screen when it is said; from build.py)
ITEMS = {
    "01": {"video": "01-reel-no-hidden-fees/reel-no-hidden-fees.1080x1920.mp4", "mood": "upbeat", "voice": LOCAL_VOICE,
           "lines": [(0.9, "StationByte.", (0.0, 3.0)),
                     (3.2, "Your website. No hidden fees.", (2.9, 8.0)),
                     (5.3, "Live in 48 hours, from $29 a month.", (2.9, 8.0)),
                     (8.6, "Built with your logo, your photos and your services.", (7.9, 13.45)),
                     (13.6, "Get yours at stationbyte.com.", (13.05, 16.5))]},
    "03": {"video": "03-reel-plumber-tour/reel-plumber-tour.1080x1920.mp4", "mood": "upbeat", "voice": LOCAL_VOICE,
           "lines": [(0.25, "A plumber's website, live in 48 hours.", (0.0, 2.2)),  # the hook on screen, word for word
                     (4.05, "One tap, and they're calling you.", (3.94, 7.66)),
                     (7.8, "WhatsApp on every service.", (7.66, 10.47)),
                     (10.7, "Estimate requests come straight to you.", (10.47, 15.7)),
                     (15.9, "And a second language is one tap away.", (15.7, 19.84)),
                     (19.7, "Want yours live this week? Go to stationbyte.com.", (19.54, 23.23))],
           "taps": "timeline"},
    "05": {"video": "05-reel-pick-a-look/reel-pick-a-look.1080x1920.mp4", "mood": "upbeat", "voice": LOCAL_VOICE,
           "lines": [(0.3, "Pick a look. We make it yours.", (0.0, 2.0)),
                     (2.6, "Three designs for every trade.", (2.0, 6.9)),
                     (7.1, "Each one ready for your name, logo, colors and photos.", (6.9, 11.8)),
                     (12.0, "And every design has a live demo you can try.", (11.8, 16.7)),
                     (17.0, "Get yours at stationbyte.com.", (16.6, 20.2))]},
    # 08: 18 dB under the voice, not 14: Michael's short "it" was masked by the brighter LinkedIn track (audit, 2026-12-10)
    "08": {"video": "08-linkedin-calenspot-case/calenspot-booking-that-runs-itself.1080x1350.mp4", "mood": "calm", "vmr": 18.0,
           "voice": STUDIO_VOICE,
           "lines": [(0.5, "Calenspot. Booking that runs itself.", (0.0, 11.4)),
                     (3.4, "A client picks a service, then a real free time.", (2.6, 11.4)),
                     (6.7, "It's booked right away, and the reminders go out on their own.", (2.6, 11.4)),
                     (11.6, "Billing is tested like it's money, because it is.", (11.3, 16.6)),  # note 1 on screen; Michael said "in-to-end"
                     (16.8, "StationByte designed it, built it and runs it.", (16.5, 20.0))]},  # brand first: Michael
                     # faded the final t of a line-ending "StationByte." ("Station Bye"); site: "We designed, built, and run it"
}
# TikTok cuts (owner, 2026-12-13): the same Reels with their original music and tap clicks, no AI narration, so
# nothing in them needs TikTok's AI label (squad gate 3: no AI labels, so no post that would need one). The burned-in
# text carries every line. Written as <master>.tiktok.mp4.
for key in ("01", "03"):
    ITEMS["t" + key] = {**{k: v for k, v in ITEMS[key].items() if k not in ("voice", "lines")}, "lines": [],
                        "suffix": ".tiktok.mp4"}

for car in ("02-carousel-what-29-includes", "04-carousel-how-it-works", "06-carousel-our-promises"):
    for i in range(1, 6):
        ITEMS[f"{car[:2]}-{i}"] = {"video": f"{car}/slide-{i}.1080x1350.mp4", "mood": "calm", "lines": []}

GAP = 0.15  # seconds a line may run into the next one's start before we call it an overlap
VMR, SWELL = 14.0, 8.0  # music 14 dB under each line of narration, back up 8 dB between lines (owner, 2026-12-10)

# Music: ACE-Step takes picked by music.py (music.json). video -> {take, start, seconds, offset, last, track}
MUSIC_USE = {}
if (HERE / "music.json").exists():
    for tid, m in json.loads((HERE / "music.json").read_text()).items():
        for k, u in enumerate(m["uses"]):
            MUSIC_USE[u["video"]] = {"track": tid, "take": m["take"], "start": m["start"] + u["offset"],
                                     "seconds": u["seconds"], "last": k == len(m["uses"]) - 1,
                                     "first": k == 0, "ok": m["ok"]}


def music_for(video: str, total: float, out: Path) -> Path:
    """This video's stretch of its track; carousel slides continue the same track, with a fade only at the end."""
    u = MUSIC_USE[video]
    return sound.cut(OUT / u["take"], out, u["start"], total, fade_in=0.03 if u["first"] else 0.012,
                     fade_out=1.2 if u["last"] else 0.012)


def duration(p: Path) -> float:
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
                       capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


def tap_times() -> list[float]:
    tl = json.loads((OUT / "03-reel-plumber-tour/timeline.json").read_text())
    S = 1.0  # build.reel3: the clip starts 1 s in
    return [round(S + tl["cues"][k] + 0.09, 3) for k in ("call", "whatsapp", "form-tap", "lang-es")]


def fails(a: dict) -> list[dict]:
    return [f for f in a["findings"] if f["level"] == "fail"]


def voice_line(d: Path, k: int, text: str, voice: str) -> tuple[dict, dict]:
    """Best take of one line: first with no audit failure and a clean Whisper read, else the fewest failures."""
    best = None
    for n, sp in enumerate(SPEEDS, 1):
        wav = d / f"line-{k}.take-{n}.wav"
        r = sound.say(text, wav, voice=voice, speed=sp, takes=1)
        a = audit.audit_line(wav, text)
        if not r["ok"]:
            a["findings"].append({"level": "fail", "stage": "voice", "check": "words (Whisper)",
                                  "detail": f"heard “{r['heard']}”"})
        near = max([c["margin"] for c in a["pronunciation"]["choices"] if c["kind"] == "vowel" and c["stress"] != "U"],
                   default=-9.0)
        score = (len(fails(a)), sum(f["level"] == "warn" for f in a["findings"]), round(near, 2))
        print(f"   line {k} take {n} (speed {sp}): {score[0]} fail, {score[1]} warn, closest wrong vowel {score[2]:+}"
              + "".join(f"\n      {f['level']} {f['check']}: {f.get('word', '')} {f['detail']}" for f in a["findings"]),
              flush=True)
        if best is None or score < best[0]:
            best = (score, wav, r, a, n)
        retake = [f for f in a["findings"] if f["level"] == "warn" and f["check"] in RETAKE]
        if not score[0] and not retake:
            break
    _, wav, r, a, n = best
    shutil.copy(wav, d / f"line-{k}.wav")
    r["take"], a["take"] = n, n
    return r, a


def build(key: str, spec: dict) -> tuple[dict, dict]:
    video = OUT / spec["video"]
    total = duration(video)
    d = WORK / key
    if d.exists():
        shutil.rmtree(d)
    d.mkdir(parents=True)
    print(f"== {key} {spec['video']}", flush=True)
    rep = {"video": spec["video"], "total": round(total, 3), "mood": spec["mood"], "voice": spec.get("voice"), "lines": []}
    aud = {"video": spec["video"], "lines": [], "mix": None}
    placed = []
    for k, (at, text, win) in enumerate(spec["lines"], 1):
        r, a = voice_line(d, k, text, spec["voice"])
        placed.append({"wav": d / f"line-{k}.wav", "at": at})
        rep["lines"].append({"at": at, "end": round(at + r["seconds"], 3), "window": win, **r})
        aud["lines"].append(a)
    for a, b in zip(rep["lines"], rep["lines"][1:]):
        if a["end"] > b["at"] + GAP:
            a["overlap"] = round(a["end"] - b["at"], 3)
    if rep["lines"] and rep["lines"][-1]["end"] > total - 0.1:
        rep["lines"][-1]["past_end"] = round(rep["lines"][-1]["end"] - total, 3)
    vo = sound.voice_track(placed, total, d / "voice.wav") if placed else None
    bed = music_for(spec["video"], total, d / "music.wav")
    rep["music"] = {k: v for k, v in MUSIC_USE[spec["video"]].items() if k != "audit"}
    fx = sound.taps(tap_times(), total, d / "taps.wav") if spec.get("taps") else None
    ducked = d / "music-ducked.wav"
    mixed = sound.mix_measured(total, d / "mix.wav", voice=vo, music=bed, fx=fx,
                               lines=[(l["at"], l["end"]) for l in rep["lines"]], vmr=spec.get("vmr", VMR), swell=SWELL,
                               stem_out=ducked)
    ducked = ducked if vo else None
    out = video.with_name(video.name.replace(".mp4", spec.get("suffix", ".audio.mp4")))
    sound.mux(video, mixed, out)
    rep["out"] = str(out.relative_to(OUT))
    rep["loudness"] = sound.loudness(out)
    lines = [{"at": l["at"], "end": l["end"], "text": l["text"], "window": l["window"]} for l in rep["lines"]]
    aud["mix"] = audit.audit_mix(out, mixed, vo, ducked, lines, total)
    for l in rep["lines"]:
        if "overlap" in l or "past_end" in l:
            aud["mix"]["findings"].append({"level": "fail", "stage": "sync", "check": "overlap", "word": l["text"],
                                           "detail": f"runs {l.get('overlap', l.get('past_end'))} s into the next line or past the end"})
    allf = [f for a in aud["lines"] for f in a["findings"]] + aud["mix"]["findings"]
    aud["fails"] = sum(f["level"] == "fail" for f in allf)
    aud["warns"] = sum(f["level"] == "warn" for f in allf)
    rep["ok"] = aud["fails"] == 0
    print(f"   {key}: {aud['fails']} fail, {aud['warns']} warn · {json.dumps(rep['loudness'])} · mono {aud['mix']['mono']}"
          + "".join(f"\n      mix {f['level']} {f['check']}: {f.get('word', '')} {f['detail']}" for f in aud["mix"]["findings"]),
          flush=True)
    return rep, aud


def report_md(audits: dict) -> str:
    out = ["# W50 starter grid: sound audit", "",
           "Every line was heard by a phoneme recognizer (wav2vec2-lv-60-espeak-cv-ft) and by Whisper, alone and in "
           "the final mix; see stationbyte_social/audit.py for each check and its threshold.", ""]
    for key, a in audits.items():
        out.append(f"## {key} · {a['video']} · {a['fails']} fail, {a['warns']} warn")
        m = a["mix"]
        out.append(f"Loudness {m['loudness']['lufs']} LUFS, true peak {m['loudness']['true_peak']} dBTP; mono fold-down "
                   f"ripple {m['mono']['comb_db']} dB, level {m['mono']['level_db']:+} dB; AAC vs mix {m['aac_residual_db']} dB.")
        for ln, ml in zip(a["lines"], m["lines"] or [None] * len(a["lines"])):
            p = ln["prosody"]
            out.append(f"- **{ln['text']}** (take {ln.get('take')}) `{ln['phonemes']}`  ")
            out.append(f"  heard alone: `{ln['pronunciation']['heard']}`  ")
            if ml:
                out.append(f"  heard in the mix: `{ml['heard']}` · voice {ml['vmr_db']} dB over the music  ")
            out.append(f"  pace {p['pace_syl_s']} syl/s, pitch {p['f0_median']} Hz over {p['f0_range_st']} semitones, "
                       f"peak {ln['signal']['peak_dbfs']} dBFS, above 12.5 kHz {ln['signal']['hf_db']} dB")
            for f in ln["findings"]:
                out.append(f"  - {f['level']}: {f['check']} · {f.get('word', '')} · {f['detail']}")
        for f in m["findings"]:
            out.append(f"- mix {f['level']}: {f['check']} · {f.get('word', '')} · {f['detail']}")
        out.append("")
    return "\n".join(out) + "\n"


def main(keys: list[str]) -> int:
    WORK.mkdir(parents=True, exist_ok=True)
    texts = [t for it in ITEMS.values() for _, t, _ in it["lines"]]
    lex = audit.lexicon_review(texts)
    for f in lex:
        print("LEXICON", f["word"], f["detail"])
    if lex:
        return 1
    rpath, apath = HERE / "sound.json", HERE / "audit.json"
    report = json.loads(rpath.read_text()) if rpath.exists() else {}
    audits = json.loads(apath.read_text()) if apath.exists() else {}
    for key, spec in ITEMS.items():
        if keys and not any(key == k or key.startswith(k + "-") for k in keys):
            continue
        report[key], audits[key] = build(key, spec)
        rpath.write_text(json.dumps(report, ensure_ascii=False, indent=2, default=str))
        apath.write_text(json.dumps(audits, ensure_ascii=False, indent=2, default=str))
    (HERE / "audit.md").write_text(report_md(audits))
    bad = [k for k, r in report.items() if not r.get("ok")]
    print("all ok" if not bad else f"check: {bad}")
    return 0 if not bad else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
