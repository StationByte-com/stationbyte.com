"""Write the owner review page for the W50 starter grid from batch.json.

Run from anywhere: ~/.cache/calenspot-social/venv/bin/python review_page.py (imports sound.py for the narration scripts)
Output: marketing/social/out/review-2026-W50-grid/index.html (media copied into m/ beforehand).
"""
import importlib
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parent.parent / "out" / "review-2026-W50-grid"
batch = json.loads((HERE / "batch.json").read_text())
sys.path.insert(0, str(HERE))
SOUND = importlib.import_module("sound")
VOICE_NAMES = {"af_heart": "Heart (American, female)", "af_bella": "Bella (American, female)",
               "am_michael": "Michael (American, male)", "bf_emma": "Emma (British, female)"}

MEDIA = {
    "W50-01": {"kind": "reel", "video": "m/01.mp4", "poster": "m/01.png"},
    "W50-02": {"kind": "carousel", "slides": [f"m/02-{i}" for i in range(1, 6)]},
    "W50-03": {"kind": "reel", "video": "m/03.mp4", "poster": "m/03.png"},
    "W50-04": {"kind": "carousel", "slides": [f"m/04-{i}" for i in range(1, 6)]},
    "W50-05": {"kind": "reel", "video": "m/05.mp4", "poster": "m/05.png"},
    "W50-06": {"kind": "carousel", "slides": [f"m/06-{i}" for i in range(1, 6)]},
    "W50-07": {"kind": "document", "pages": [f"m/07-p-{i}.jpg" for i in range(1, 8)]},
    "W50-08": {"kind": "li-video", "video": "m/08.mp4", "poster": "m/08.png"},
}

PLAT = {"instagram": "Instagram", "facebook": "Facebook", "youtube_shorts": "YouTube Shorts",
        "tiktok": "TikTok", "linkedin": "LinkedIn"}

items = []
for it in batch["items"]:
    items.append({
        "id": it["id"], "title": it["title"], "type": it["type"], "track": it["track"],
        "grid": it.get("grid_position"), "platforms": [PLAT.get(p, p) for p in it["platforms"]],
        "captions": it["captions"], "byPlatform": {PLAT.get(k, k): v for k, v in it["captions_by_platform"].items()},
        "slot": it["slot"]["example"], "slotRule": it["slot"]["rule"], "notes": it.get("notes") or "",
        "yt": it.get("youtube_title"), "reshare": it.get("reshare_personal_profile"),
        "narration": [{"at": at, "text": t} for at, t, *_ in SOUND.ITEMS.get(it["id"][-2:], {}).get("lines", [])],
        "voice": VOICE_NAMES.get(SOUND.ITEMS.get(it["id"][-2:], {}).get("voice")), "sound": it.get("sound"),
        "media": MEDIA[it["id"]],
    })

data = json.dumps(items, ensure_ascii=False).replace("</", "<\\/")
AUDIT = {}
apath = HERE / "audit.json"
if apath.exists():
    for k, a in json.loads(apath.read_text()).items():
        if not a["lines"]:
            continue
        m = a["mix"]
        rows = []
        for ln, ml in zip(a["lines"], m["lines"]):
            notes = [{"level": f["level"], "text": f"{f['check']}: {f.get('word', '')} {f['detail']}".strip()}
                     for f in ln["findings"] + ml["findings"]]
            rows.append({"text": ln["text"], "heard": ml["heard"], "whisper": ml.get("whisper", ""), "vmr": ml["vmr_db"],
                         "notes": notes})
        mono = "clean" if m["mono"]["comb_db"] < 0.5 and m["mono"]["level_db"] > -1 else f"ripple {m['mono']['comb_db']} dB"
        AUDIT[k] = {"fails": a["fails"], "warns": a["warns"], "lufs": m["loudness"]["lufs"],
                    "tp": m["loudness"]["true_peak"], "mono": mono, "lines": rows}
MUSIC = []
mpath = HERE / "music.json"
if mpath.exists():
    USED = {"reel-1": "Reel 1 · No hidden fees", "reel-3": "Reel 3 · Plumber tour", "reel-5": "Reel 5 · Pick a look",
            "carousel-2": "Carousel 2 · What $29 includes (5 slides)", "carousel-4": "Carousel 4 · How it works (5 slides)",
            "carousel-6": "Carousel 6 · Our promises (5 slides)", "linkedin-8": "LinkedIn · Calenspot case"}
    for tid, m in json.loads(mpath.read_text()).items():
        a = m["audit"]
        t = a["tempo"]
        t = t * 2 if abs(t * 2 - m["bpm"]) < abs(t - m["bpm"]) else t  # the beat tracker sometimes counts half time
        MUSIC.append({"name": Path(m["take"]).stem, "used": USED.get(tid, tid), "happy": round(a["mood"]["happy"], 2),
                      "tempo": round(t), "key": a["key"], "onsets": a["onsets_per_s"], "vocal": a["vocal_db"],
                      "brief": m["brief"]})
html = ((HERE / "review_page.html").read_text().replace("/*DATA*/[]", data)
        .replace("/*MUSIC*/[]", json.dumps(MUSIC, ensure_ascii=False).replace("</", "<\\/"))
        .replace("/*AUDIT*/{}", json.dumps(AUDIT, ensure_ascii=False).replace("</", "<\\/")))
(OUT / "index.html").write_text(html)
print("wrote", OUT / "index.html", len(html), "bytes")
