"""Write batch.json (status "draft", or "approved" once approval.json records the owner's words) from brief.json and the rendered files listed in out/.../manifest.json.

    python batch.py                         # slots shown relative to the approval day, with an example
    python batch.py --approved-on 2026-12-12 # example dates from that approval day

Captions are assembled per platform: English, the link line (Instagram: "Link in bio"; Facebook, TikTok and YouTube:
the UTM link), a Spanish and a Portuguese block with their own link line, the disclosure, then the hashtags.
Grid order: item 1 is the newest (top-left), so it is posted last; local posts go out one per day from the day after
approval (Reels 13:00, carousels 10:00, Madrid), LinkedIn on the next Tuesday and Thursday at 09:00.
"""
from __future__ import annotations

import datetime as dt
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SOCIAL = HERE.parents[1]
OUT = SOCIAL / "out/2026-W50-starter-grid"
TZ_NOTE = "Europe/Madrid"
# Items with AI narration (sound.py); their captions say so (owner 2026-12-09 asked for real audio and voices).
VOICED = {"W50-01", "W50-03", "W50-05", "W50-08"}


def utm(tpl: str, platform: str, path: str = "") -> str:
    return tpl.replace("{platform}", platform).replace("{path}", path)


def assemble(brief: dict, item: dict, platform: str) -> str:
    c, links, disc = item["captions"], brief["links"], brief["disclosure"]
    tags = " ".join(item["hashtags"][:5])
    if platform == "linkedin":
        voice = "\n\nNarration: AI voice." if item["id"] in VOICED else ""
        return f"{c['en']}\n{utm(links['linkedin'], 'linkedin', item['linkedin_path'])}{voice}\n\n{tags}"
    if platform == "instagram":
        en_link, es_link, pt_link = "Link in bio.", "Enlace en la bio.", "Link na bio."
    else:
        src = "youtube" if platform == "youtube_shorts" else platform
        en_link = f"Get your website: {utm(links['utm'], src)}"
        es_link = f"Tu web: {utm(links['utm_es'], src)}"
        pt_link = f"Seu site: {utm(links['utm_pt'], src)}"
    return (f"{c['en']}\n\n{en_link}\n\n—\n\nES · {c['es']}\n{es_link}\n\nPT · {c['pt']}\n{pt_link}\n\n"
            f"{disclosure(disc, item['id'] in VOICED)}\n\n{tags}")


def disclosure(disc: dict, voiced: bool) -> str:
    if not voiced:
        return f"{disc['en']} / {disc['es']} / {disc['pt']}"
    return (f"{disc['en']} AI voice. / {disc['es']} Voz generada con IA. / "
            f"{disc['pt']} Voz gerada por IA.")


def slots(items, approved_on: dt.date | None):
    """Local grid: item 6 first ... item 1 last (newest top-left). LinkedIn: next Tuesday, then the Thursday after it."""
    out = {}
    local = [i for i in items if i["track"] == "local-business"]
    order = sorted(local, key=lambda i: -i["grid_position"])
    for day, it in enumerate(order, 1):
        time = "13:00" if it["type"] == "reel" else "10:00"
        s = {"rule": f"approval day + {day}, {time} {TZ_NOTE}", "day_offset": day, "time": time, "tz": TZ_NOTE}
        if approved_on:
            s["example"] = f"{(approved_on + dt.timedelta(days=day)).isoformat()}T{time}:00+01:00"
        out[it["id"]] = s
    li = [i for i in items if i["track"] == "studio"]
    if approved_on:
        d = approved_on + dt.timedelta(days=1)
        while d.weekday() != 1:
            d += dt.timedelta(days=1)
        tue, thu = d, d + dt.timedelta(days=2)
    for it, (rule, day) in zip(li, (("first Tuesday after approval", "tue"), ("the Thursday after it", "thu"))):
        s = {"rule": f"{rule}, 09:00 {TZ_NOTE}", "time": "09:00", "tz": TZ_NOTE}
        if approved_on:
            s["example"] = f"{(tue if day == 'tue' else thu).isoformat()}T09:00:00+01:00"
        out[it["id"]] = s
    return out


def write(approved_on: dt.date | None = None):
    brief = json.loads((HERE / "brief.json").read_text())
    manifest = json.loads((OUT / "manifest.json").read_text()) if (OUT / "manifest.json").exists() else {}
    qa = json.loads((HERE / "qa.json").read_text()) if (HERE / "qa.json").exists() else {}
    example_day = approved_on or dt.date(2026, 12, 10)
    sl = slots(brief["items"], example_day)
    items = []
    for it in brief["items"]:
        plats = it["platforms"]
        entry = {
            "id": it["id"], "title": it["title"], "type": it["type"], "track": it["track"], "grid_position": it["grid_position"],
            "platforms": plats,
            "files": manifest.get(it["id"], {}).get("files", []),
            "captions": {"en": it["captions"]["en"], **({"es": it["captions"]["es"], "pt": it["captions"]["pt"]} if "es" in it["captions"] else {})},
            "captions_by_platform": {p: assemble(brief, it, p) for p in plats},
            "hashtags": it["hashtags"][:5],
            "slot": sl[it["id"]],
            "notes": it.get("notes", ""),
            "qa": qa.get("items", {}).get(it["id"], {}).get("ok"),
        }
        if "youtube_title" in it:
            entry["youtube_title"] = it["youtube_title"]
        if "reshare" in it:
            entry["reshare_personal_profile"] = it["reshare"]
        if it.get("demo"):
            entry["demo_footage"] = it["demo"]
        audio = [f.replace(".mp4", ".audio.mp4") for f in entry["files"] if f.endswith(".mp4") and "/cover." not in f
                 and "07-linkedin-document" not in f]
        if audio and all((SOCIAL.parents[1] / f).exists() for f in audio):
            entry["silent_masters"] = [f for f in entry["files"] if f.endswith(".mp4")]
            entry["files"] = [f.replace(".mp4", ".audio.mp4") if f.replace(".mp4", ".audio.mp4") in audio else f for f in entry["files"]]
            entry["sound"] = ("Original music made for this post with ACE-Step 1.5 (MIT licence, run locally; happy, "
                              "energetic, instrumental, checked from the audio), "
                              "-14 LUFS" + (", AI narration (Kokoro, phoneme-checked from the audio, see audit.md)" if it["id"] in VOICED else "")
                              + ". Post the .audio.mp4 files; keep the platform's own music off.")
        items.append(entry)
    sched = json.loads((HERE / "schedule.json").read_text()) if (HERE / "schedule.json").exists() else None
    if sched:
        for entry in items:
            if entry["id"] in sched["items"]:
                entry["scheduled"] = sched["items"][entry["id"]]
    review =json.loads((HERE / "review.json").read_text()) if (HERE / "review.json").exists() else None
    appr = json.loads((HERE / "approval.json").read_text()) if (HERE / "approval.json").exists() else None
    batch = {
        "batch": brief["batch"],
        "status": ("scheduled" if sched and all(p["status"] == "scheduled" for v in sched["items"].values() for p in v.values())
                   else "partly scheduled" if sched else "approved" if appr else "draft"),
        "created": brief["created"],
        **({"schedule_note": sched["note"], "schedule_settings": sched["settings"]} if sched else {}),
        **({"review": review} if review else {}),
        **({"approved": appr} if appr else {"approval": "Not approved. Nothing is published or scheduled until the owner approves this batch on its review page (spec D7); then status becomes \"approved\" with an \"approved\" object quoting the owner."}),
        "slot_example_assumes_approval_on": example_day.isoformat(),
        "posting_order_note": "Grid order is newest top-left: post W50-06 first and W50-01 last so the grid reads 1-6 from the top left.",
        "links_note": "TikTok captions don't make links clickable; the profile link carries the same UTM.",
        "items": items,
    }
    (HERE / "batch.json").write_text(json.dumps(batch, indent=2, ensure_ascii=False) + "\n")
    print("wrote", HERE / "batch.json")
    return batch


if __name__ == "__main__":
    day = None
    if (HERE / "approval.json").exists():  # the owner's approval fixes the dates
        day = dt.date.fromisoformat(json.loads((HERE / "approval.json").read_text())["date"])
    if "--approved-on" in sys.argv:
        day = dt.date.fromisoformat(sys.argv[sys.argv.index("--approved-on") + 1])
    write(day)
