"""Automated QA of the 2026-W50 starter grid (reads out/2026-W50-starter-grid/manifest.json written by build.py).

    python qa.py        ->  qa.json (this folder)

Checks per video: 1080x1920 (Reels) or 1080x1350 (slides, LinkedIn), 30 fps, H.264 High, yuv420p, BT.709 tags,
faststart, no audio track (the masters stay silent; sound.py writes the .audio.mp4 versions that get posted and
checks them in sound.json: Whisper on every line alone and in the final mix, -14 LUFS), duration in range; true-black frames (blackdetect below the ink
background), blank frames (nothing on screen), freezes (Reels: none over 2.5 s); OCR of the intended text at set
times; the EXAMPLE chip on every frame with demo footage (OCR of the chip region every 0.5 s); the old product name
never on screen (OCR at 1 fps, posters, PDF text); and a layout check in the scene pages (no text outside the safe
margin or overflowing its box). PDF: page count, page size, text.
"""
from __future__ import annotations

import json
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
SOCIAL = HERE.parents[1]
sys.path.insert(0, str(SOCIAL))

from stationbyte_social import qa  # noqa: E402
from stationbyte_social.brand import REPO  # noqa: E402

OUT = SOCIAL / "out/2026-W50-starter-grid"
OCR_MIN = 0.85
PAGES = {  # scene page -> rendered file (layout check)
    "reel1": "01-reel-no-hidden-fees/reel-no-hidden-fees.1080x1920.mp4",
    "reel3": "03-reel-plumber-tour/reel-plumber-tour.1080x1920.mp4",
    "reel5": "05-reel-pick-a-look/reel-pick-a-look.1080x1920.mp4",
    **{f"car2-{i}": f"02-carousel-what-29-includes/slide-{i}.1080x1350.mp4" for i in range(1, 6)},
    **{f"car4-{i}": f"04-carousel-how-it-works/slide-{i}.1080x1350.mp4" for i in range(1, 6)},
    **{f"car6-{i}": f"06-carousel-our-promises/slide-{i}.1080x1350.mp4" for i in range(1, 6)},
    "li7-cover": "07-linkedin-document-four-stages/cover.1080x1350.mp4",
    "li8-calenspot": "08-linkedin-calenspot-case/calenspot-booking-that-runs-itself.1080x1350.mp4",
}

LAYOUT_JS = """([W, H, M]) => {
  const bad = [];
  for (const el of document.querySelectorAll('body *')) {
    if (el.closest('.content, .lnk, .screen, svg, .chip')) continue;
    const nodes = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim());
    if (!nodes.length) continue;
    let o = 1, hidden = false;
    for (let e = el; e && e !== document.documentElement; e = e.parentElement) {
      const cs = getComputedStyle(e); o *= parseFloat(cs.opacity); if (cs.visibility === 'hidden' || cs.display === 'none') hidden = true; }
    if (hidden || o < 0.6) continue;
    // the text's own extent (a centred full-width box is fine; its glyphs must sit inside the margin)
    const rg = document.createRange(); rg.setStartBefore(nodes[0]); rg.setEndAfter(nodes[nodes.length - 1]);
    const r = rg.getBoundingClientRect();
    const t = el.textContent.trim().slice(0, 50);
    if (r.left < M || r.top < M || r.right > W - M || r.bottom > H - M) bad.push({text: t, rect: [r.left, r.top, r.right, r.bottom].map(Math.round), why: 'outside safe margin'});
    if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== 'visible') bad.push({text: t, why: 'overflows its box'});
  }
  return bad;
}"""


def layout_checks():
    from playwright.sync_api import sync_playwright
    from stationbyte_social.render import _READY_JS, _SEEK_JS
    res = {}
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome")
        for name, rel in PAGES.items():
            mp4 = OUT / rel
            page = OUT / "pages" / f"{name}.html"
            if not mp4.exists() or not page.exists():
                continue
            pr = qa.probe(mp4)
            W, H, T = pr["width"], pr["height"], pr["duration"]
            pg = b.new_page(viewport={"width": W, "height": H})
            pg.goto(page.as_uri())
            pg.evaluate(_READY_JS)
            issues = {}
            for k in range(1, 9):
                t = round(T * k / 8 - 0.15, 2)
                pg.evaluate(_SEEK_JS, t)
                bad = pg.evaluate(LAYOUT_JS, [W, H, 40])
                if bad:
                    issues[str(t)] = bad
            res[name] = {"ok": not issues, "issues": issues}
            pg.close()
        b.close()
    return res


def check_video(path: Path, kind: str, entry: dict, rel: str):
    pr = qa.probe(path)
    want = (1080, 1920) if kind == "reel" else (1080, 1350)
    dur_ok = {"reel": (12, 40), "carousel": (5, 8), "linkedin-document": (5, 15), "linkedin-video": (10, 60)}[kind]
    spec = {
        "size": (pr["width"], pr["height"]) == want, "fps_30": pr["fps"] == 30, "h264_high": pr["codec"] == "h264" and pr["profile"] == "High",
        "yuv420p": pr["pix_fmt"] == "yuv420p",
        "bt709": all(v == "bt709" for v in (pr["color"]["space"], pr["color"]["primaries"], pr["color"]["transfer"])) and pr["color"]["range"] == "tv",
        "faststart": pr["faststart"], "silent": not pr["audio_tracks"], "duration": dur_ok[0] <= pr["duration"] <= dur_ok[1],
    }
    black = qa.black_spans(path)
    blank = qa.blank_frames(path)
    freezes = qa.freeze_spans(path, 2.5 if kind == "reel" else 6.0)
    row = {"probe": pr, "spec": spec, "black_spans": black, "blank_frames_s": blank, "freezes": freezes}
    # OCR of intended text
    texts = []
    with tempfile.TemporaryDirectory() as td:
        for t, phrases in entry.get("ocr", {}).get(rel, []):
            png = qa.frame_at(path, t, Path(td) / f"t{t}.png")
            txt = qa.ocr_all(png)
            scores = {ph: qa.match(ph, txt) for ph in phrases}
            texts.append({"t": t, "scores": scores, "ok": all(v >= OCR_MIN for v in scores.values())})
        # EXAMPLE chip during demo footage
        chips = []
        for c in entry.get("chips", {}).get(rel, []):
            t, seen, missed = c["t0"] + 0.3, 0, []
            while t <= c["t1"] - 0.2:
                png = qa.frame_at(path, t, Path(td) / "chip.png")
                txt = qa.ocr(png, crop=c["region"], psm=7, scale=2.0, mode="light")
                if qa.match("EXAMPLE", txt) >= 0.85:
                    seen += 1
                else:
                    missed.append(round(t, 2))
                t += 0.5
            chips.append({"window": [c["t0"], c["t1"]], "frames_checked": seen + len(missed), "missing_at": missed, "ok": not missed})
    row["ocr"] = texts
    row["example_chip"] = chips
    row["old_name_frames_s"] = qa.ocr_scan(path, fps=1.0)
    row["ok"] = (all(spec.values()) and not black and not blank and (kind != "reel" or not freezes)
                 and all(x["ok"] for x in texts) and all(c["ok"] for c in chips) and not row["old_name_frames_s"])
    return row


def check_pdf(path: Path, entry: dict):
    info = subprocess.run(["pdfinfo", str(path)], capture_output=True, text=True).stdout
    pages = int(next(l.split(":")[1] for l in info.splitlines() if l.startswith("Pages")))
    size = next(l.split(":", 1)[1].strip() for l in info.splitlines() if l.startswith("Page size"))
    text = subprocess.run(["pdftotext", "-layout", str(path), "-"], capture_output=True, text=True).stdout
    found = {s: qa.norm(s) in qa.norm(text) for s in entry.get("pdf_text", [])}
    old = "skedez" in qa.norm(text).replace(" ", "")
    ok = 6 <= pages <= 8 and size.startswith("810 x 1012.5") and all(found.values()) and not old
    return {"pages": pages, "page_size_pt": size, "page_size_px": "1080x1350" if size.startswith("810 x 1012.5") else size,
            "text_found": found, "old_name": old, "ok": ok}


def check_png(path: Path, kind: str):
    from PIL import Image
    im = Image.open(path)
    want = (1080, 1920) if kind == "reel" else (1080, 1350)
    txt = qa.ocr(path, psm=11)
    return {"size": list(im.size), "ok": im.size == want and "skedez" not in qa.norm(txt).replace(" ", ""), "old_name": "skedez" in qa.norm(txt).replace(" ", "")}


def main():
    manifest = json.loads((OUT / "manifest.json").read_text())
    report = {"batch": "2026-W50-starter-grid", "items": {}}
    for item_id in sorted(manifest):
        entry = manifest[item_id]
        kind = entry["kind"]
        rows = {}
        for rel in entry["files"]:
            path = REPO / rel
            print("qa", rel, flush=True)
            if rel.endswith(".mp4"):
                rows[rel] = check_video(path, "carousel" if kind == "carousel" else kind if kind != "linkedin-document" else "linkedin-document", entry, rel)
                if kind == "linkedin-document":
                    rows[rel]["spec"]["size"] = (rows[rel]["probe"]["width"], rows[rel]["probe"]["height"]) == (1080, 1350)
            elif rel.endswith(".pdf"):
                rows[rel] = check_pdf(path, entry)
            elif rel.endswith(".png"):
                rows[rel] = check_png(path, "reel" if kind == "reel" else "slide")
        report["items"][item_id] = {"kind": kind, "ok": all(r["ok"] for r in rows.values()), "files": rows}
    report["layout"] = layout_checks()
    report["all_ok"] = all(i["ok"] for i in report["items"].values()) and all(v["ok"] for v in report["layout"].values())
    (HERE / "qa.json").write_text(json.dumps(report, indent=2, ensure_ascii=False))
    for k, v in report["items"].items():
        print(k, "OK" if v["ok"] else "FAIL")
    print("layout", "OK" if all(v["ok"] for v in report["layout"].values()) else "FAIL")
    print("all_ok", report["all_ok"])
    return report


if __name__ == "__main__":
    main()
