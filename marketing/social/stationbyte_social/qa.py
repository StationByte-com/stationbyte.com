"""Automated checks for rendered social media: stream specs, blank/black/frozen frames, OCR of on-screen text and of the
EXAMPLE chip, and a forbidden-word scan (the old product name)."""
from __future__ import annotations

import difflib
import json
import re
import subprocess
import tempfile
import unicodedata
from pathlib import Path

import numpy as np


def probe(path) -> dict:
    out = subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)],
                         check=True, capture_output=True, text=True).stdout
    data = json.loads(out)
    v = next(s for s in data["streams"] if s["codec_type"] == "video")
    audio = [s for s in data["streams"] if s["codec_type"] == "audio"]
    num, den = v["r_frame_rate"].split("/")
    head = Path(path).read_bytes()[:4096]
    moov, mdat = head.find(b"moov"), head.find(b"mdat")
    return {"width": v["width"], "height": v["height"], "fps": round(int(num) / int(den), 3), "codec": v["codec_name"],
            "profile": v.get("profile"), "pix_fmt": v.get("pix_fmt"),
            "color": {"space": v.get("color_space"), "primaries": v.get("color_primaries"), "transfer": v.get("color_transfer"),
                      "range": v.get("color_range")},
            "duration": round(float(data["format"]["duration"]), 3), "frames": int(v.get("nb_frames", 0)),
            "audio_tracks": [{"codec": a["codec_name"]} for a in audio],
            "faststart": moov != -1 and (mdat == -1 or moov < mdat), "size_mb": round(int(data["format"]["size"]) / 1e6, 2)}


def _filter_log(path, vf) -> str:
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-vf", vf, "-an", "-f", "null", "-"],
                       capture_output=True, text=True)
    return r.stderr


def black_spans(path, pix_th=0.02, min_d=0.04):
    """True black (below the ink background), e.g. an empty or failed frame. Ink #0A0A0B is above this threshold."""
    log = _filter_log(path, f"blackdetect=d={min_d}:pix_th={pix_th}:pic_th=0.98")
    return [(float(a), float(b)) for a, b in re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", log)]


def freeze_spans(path, min_d=2.0, noise=0.0008):
    log = _filter_log(path, f"freezedetect=n={noise}:d={min_d}")
    starts = [float(x) for x in re.findall(r"freeze_start: ([\d.]+)", log)]
    ends = [float(x) for x in re.findall(r"freeze_end: ([\d.]+)", log)]
    dur = probe(path)["duration"]
    return [(s, ends[i] if i < len(ends) else dur) for i, s in enumerate(starts)]


def blank_frames(path, fps=10, w=360):
    """Frames with nothing on them: almost every pixel within a few levels of the frame's median (an empty background)."""
    p = probe(path)
    h = round(p["height"] * w / p["width"])
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(path), "-vf", f"fps={fps},scale={w}:{h}:flags=area,format=gray",
                          "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
    frames = np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(np.int16)
    out = []
    for i, f in enumerate(frames):
        med = np.median(f)
        if (np.abs(f - med) > 6).mean() < 0.002:
            out.append(round(i / fps, 2))
    return out


def frame_at(path, t, out_png):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{t:.3f}", "-i", str(path), "-frames:v", "1", "-update", "1",
                    str(out_png)], check=True)
    return out_png


def _prep(png, crop=None, scale=1.0, mode="auto"):
    """Grey image for tesseract. mode "light": light text (paper on ink or on signal blue) becomes black on white:
    the per-pixel minimum channel keeps white text bright while blue and ink go dark, then it is thresholded."""
    from PIL import Image, ImageOps
    im = Image.open(png).convert("RGB")
    if crop:
        x, y, w, h = crop
        im = im.crop((x, y, x + w, y + h))
    if scale != 1.0:
        im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    a = np.asarray(im)
    if mode == "light":
        m = a.min(axis=2)
        g = Image.fromarray(np.where(m > 150, 0, 255).astype(np.uint8))
    elif mode == "bright":   # any bright text on the ink background (signal-ink eyebrows, fog lines)
        m = a.max(axis=2)
        g = Image.fromarray(np.where(m > 110, 0, 255).astype(np.uint8))
    else:
        g = im.convert("L")
        if np.asarray(g).mean() < 110:
            g = ImageOps.invert(g)
    tmp = Path(tempfile.mkstemp(suffix=".png")[1])
    g.save(tmp)
    return tmp


def ocr(png, crop=None, psm=11, scale=1.0, mode="auto") -> str:
    src = _prep(png, crop, scale, mode) if (crop or scale != 1.0 or mode != "auto") else Path(png)
    return subprocess.run(["tesseract", str(src), "-", "--psm", str(psm), "-l", "eng"], capture_output=True, text=True).stdout


def ocr_all(png) -> str:
    """Several passes over one frame, joined: plain sparse text, page layout, light-text-only and bright-text-only."""
    return "\n".join([ocr(png, psm=11), ocr(png, psm=3), ocr(png, psm=11, mode="light"), ocr(png, psm=3, mode="light"),
                      ocr(png, psm=11, mode="bright")])


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKC", s).replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')
    s = s.replace("—", "-").replace("–", "-").replace("⇄", " ")
    s = re.sub(r"[·•«»*+|]", " ", s)   # separators: OCR reads the middle dot as any of these
    return re.sub(r"\s+", " ", s).strip().lower()


def match(expected: str, text: str) -> float:
    """Best similarity (0-1) of `expected` against any same-length window of the OCR text."""
    e, t = norm(expected), norm(text)
    if not e:
        return 1.0
    if e in t:
        return 1.0
    best = 0.0
    n = len(e)
    for i in range(0, max(1, len(t) - n + 1)):
        r = difflib.SequenceMatcher(None, e, t[i:i + n]).ratio()
        if r > best:
            best = r
            if best > 0.98:
                break
    return round(best, 3)


def ocr_scan(path, fps=1.0, pattern=r"sked\s*ez"):
    """OCR every 1/fps seconds; returns times whose text matches `pattern` (case-insensitive)."""
    hits = []
    with tempfile.TemporaryDirectory() as td:
        subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(path), "-vf", f"fps={fps}", f"{td}/f-%04d.png"], check=True)
        for k, p in enumerate(sorted(Path(td).glob("f-*.png"))):
            if re.search(pattern, ocr(p, psm=11), re.I):
                hits.append(round(k / fps, 2))
    return hits
