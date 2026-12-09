"""Deterministic renderer: HTML/CSS scene -> PNG frames -> H.264 MP4 (method from Calenspot's render.py).

Every CSS/Web animation and <video> on the page is paused and stepped to the exact frame time, so a render is
reproducible frame for frame. Uses the installed Google Chrome through Playwright (H.264 <video> needs Chrome).
"""
from __future__ import annotations

import html
import multiprocessing as mp
import os
import shutil
import subprocess
import tempfile
from pathlib import Path
from string import Template

from playwright.sync_api import sync_playwright

_SEEK_JS = """async (t) => {
  for (const a of document.getAnimations()) { a.pause(); a.currentTime = t * 1000; }
  const vids = [...document.querySelectorAll('video')].filter(v => (v.getAttribute('src') || '').trim() !== '' && !v.error && v.readyState >= 1);
  await Promise.all(vids.map(v => new Promise(res => {
    const timer = setTimeout(res, 5000);
    v.pause(); v.muted = true;
    const start = parseFloat(v.dataset.start || '0');
    const rate = parseFloat(v.dataset.rate || '1');
    const from = parseFloat(v.dataset.from || '0');
    const dur = v.duration || 0;
    let target = from + Math.max(0, t - start) * rate;
    if (dur > 0) target = Math.min(target, dur - 0.04);
    if (Math.abs(v.currentTime - target) < 0.001) return res();
    v.addEventListener('seeked', () => { clearTimeout(timer); res(); }, { once: true });
    v.currentTime = target;
  })));
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
}"""

_READY_JS = """async () => {
  const within = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
  await within(document.fonts.ready, 10000);
  await within(Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))), 15000);
  const vids = [...document.querySelectorAll('video')].filter(v => (v.getAttribute('src') || '').trim() !== '');
  await within(Promise.all(vids.map(v => v.readyState >= 2 || v.error ? 0 :
    new Promise(r => { v.addEventListener('loadeddata', r, { once: true }); v.addEventListener('error', r, { once: true }); v.load(); }))), 15000);
  const bad = vids.filter(v => v.error).map(v => v.getAttribute('src'));
  if (bad.length) throw new Error('video failed to load: ' + bad.join(', '));
}"""


def fill(template: str, values: dict, raw_keys: tuple = ()) -> str:
    """Substitute $name placeholders with HTML-escaped values (except raw_keys). Missing keys raise KeyError."""
    return Template(template).substitute(
        {k: (str(v) if k in raw_keys else html.escape(str(v), quote=True)) for k, v in values.items()})


def windows_css(windows: dict, total: float, fade: float = 0.3) -> str:
    """CSS showing each selector only inside its (start, end) window; cross-fades of `fade` seconds."""
    rules, frames = [], []
    pct = lambda t: f"{max(0.0, min(100.0, round(100 * t / total, 4))):g}%"  # noqa: E731
    for i, (sel, (start, end)) in enumerate(windows.items()):
        name = f"win{i}"
        rules.append(f"{sel}{{animation:{name} {total:g}s linear 0s 1 both}}")
        parts = []
        if start > 0:
            parts.append(f"0%,{pct(start)}{{opacity:0;visibility:hidden}}")
            parts.append(f"{pct(start + 0.001)}{{opacity:0;visibility:visible}}")
            parts.append(f"{pct(start + fade)}{{opacity:1;visibility:visible}}")
        else:
            parts.append("0%{opacity:1;visibility:visible}")
        if end < total:
            parts.append(f"{pct(end - fade)}{{opacity:1;visibility:visible}}")
            parts.append(f"{pct(end)},100%{{opacity:0;visibility:hidden}}")
        else:
            parts.append("100%{opacity:1;visibility:visible}")
        frames.append(f"@keyframes {name}{{{''.join(parts)}}}")
    return "\n".join(rules + frames)


def _browser(p):
    return p.chromium.launch(channel="chrome", args=["--autoplay-policy=no-user-gesture-required"])


def _open(page_path, width, height, browser, scale=1):
    pg = browser.new_page(viewport={"width": width, "height": height}, device_scale_factor=scale)
    pg.goto(Path(page_path).resolve().as_uri())
    pg.wait_for_load_state("load")
    pg.evaluate(_READY_JS)
    return pg


def render_still(page_path, out_png, width: int, height: int, t: float = 0.0, scale: float = 1) -> Path:
    out_png = Path(out_png)
    with sync_playwright() as p:
        b = _browser(p)
        pg = _open(page_path, width, height, b, scale)
        pg.evaluate(_SEEK_JS, t)
        pg.screenshot(path=str(out_png))
        b.close()
    return out_png


def render_pdf(page_path, out_pdf, width: int, height: int) -> Path:
    """Vector PDF of a multi-page HTML document (one .page per sheet), at the exact pixel size."""
    out_pdf = Path(out_pdf)
    with sync_playwright() as p:
        b = _browser(p)
        pg = _open(page_path, width, height, b)
        pg.evaluate(_SEEK_JS, 60.0)  # every entrance animation finished
        pg.emulate_media(media="print")
        pg.pdf(path=str(out_pdf), width=f"{width / 96:g}in", height=f"{height / 96:g}in", print_background=True,
               margin={"top": "0", "right": "0", "bottom": "0", "left": "0"}, prefer_css_page_size=True)
        b.close()
    _exact_mediabox(out_pdf, width * 0.75, height * 0.75)
    return out_pdf


def _exact_mediabox(pdf: Path, w_pt: float, h_pt: float):
    """Chrome rounds the page height up by about half a point (1080x1350 px comes out as 810 x 1013.04 pt). Rewrite each
    /MediaBox to the exact size in place with same-length numbers, so every byte offset stays valid."""
    import re

    def same_len(value: float, old: bytes) -> bytes | None:
        new = f"{value:.6f}".encode()[:len(old)].ljust(len(old), b"0")
        return new if b"." in new or len(new) == len(old) and abs(float(new) - value) < 0.01 else None

    def fix(m):
        w, h = same_len(w_pt, m.group(1)), same_len(h_pt, m.group(2))
        if not w or not h or abs(float(w) - w_pt) > 0.01 or abs(float(h) - h_pt) > 0.01:
            return m.group(0)
        return b"/MediaBox [0 0 " + w + b" " + h + b"]"

    pdf.write_bytes(re.sub(rb"/MediaBox \[0 0 ([\d.]+) ([\d.]+)\]", fix, pdf.read_bytes()))


def _capture_range(page_path, out_dir, width, height, indices, fps, scale=1):
    with sync_playwright() as p:
        b = _browser(p)
        pg = _open(page_path, width, height, b, scale)
        for i in indices:
            pg.evaluate(_SEEK_JS, i / fps)
            pg.screenshot(path=str(Path(out_dir) / f"f{i:05d}.png"))
        b.close()


def default_workers() -> int:
    return int(os.environ.get("SB_WORKERS", max(1, min(5, (os.cpu_count() or 2) // 3))))


def capture_frames(page_path, out_dir, width, height, frames, fps, workers=None, scale=1):
    out_dir = Path(out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    workers = max(1, min(workers or default_workers(), frames))
    # contiguous chunks: each worker seeks its videos forward, which decodes faster than jumping around
    size = -(-frames // workers)
    chunks = [list(range(k * size, min(frames, (k + 1) * size))) for k in range(workers)]
    chunks = [c for c in chunks if c]
    if len(chunks) == 1:
        _capture_range(page_path, out_dir, width, height, chunks[0], fps, scale)
    else:
        ctx = mp.get_context("spawn")
        procs = [ctx.Process(target=_capture_range, args=(str(page_path), str(out_dir), width, height, c, fps, scale)) for c in chunks]
        for pr in procs:
            pr.start()
        for pr in procs:
            pr.join()
        if any(pr.exitcode != 0 for pr in procs):
            raise RuntimeError("frame capture worker failed")


# Delivery masters: BT.709 converted and tagged, H.264 High, yuv420p, short GOP, faststart.
MASTER_VIDEO = ["-c:v", "libx264", "-preset", "slow", "-crf", "17", "-profile:v", "high", "-level", "4.2", "-g", "30", "-bf", "2",
                "-x264-params", "colorprim=bt709:transfer=bt709:colormatrix=bt709:range=tv",
                "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"]
BT709_VF = "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p"


def render_video(page_path, out_mp4, width: int, height: int, duration_s: float, fps: int = 30, workers=None,
                 scale: float = 1, keep_frames: Path | None = None) -> Path:
    """Render an HTML scene to a silent delivery master (no audio track: music is added at publish time)."""
    out_mp4 = Path(out_mp4)
    frames = max(1, round(duration_s * fps))
    tmp = Path(tempfile.mkdtemp(prefix="sb-frames-"))
    try:
        capture_frames(page_path, tmp, width, height, frames, fps, workers, scale)
        vf = BT709_VF if scale == 1 else f"scale={width}:{height}:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p"
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", str(fps), "-i", str(tmp / "f%05d.png"),
                        "-vf", vf, *MASTER_VIDEO, "-an", "-movflags", "+faststart", str(out_mp4)], check=True)
        if keep_frames:
            keep_frames.mkdir(parents=True, exist_ok=True)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    return out_mp4
