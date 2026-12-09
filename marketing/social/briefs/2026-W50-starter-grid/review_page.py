"""Write the owner review page for the W50 starter grid from batch.json.

Run from anywhere: python3 review_page.py
Output: marketing/social/out/review-2026-W50-grid/index.html (media copied into m/ beforehand).
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parent.parent / "out" / "review-2026-W50-grid"
batch = json.loads((HERE / "batch.json").read_text())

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
        "media": MEDIA[it["id"]],
    })

data = json.dumps(items, ensure_ascii=False).replace("</", "<\\/")
html = (HERE / "review_page.html").read_text().replace("/*DATA*/[]", data)
(OUT / "index.html").write_text(html)
print("wrote", OUT / "index.html", len(html), "bytes")
