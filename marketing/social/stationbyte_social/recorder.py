"""Real-usage screen recorder for the live demo sites (owner motion rule, spec D13; method from Calenspot's recorder.py).

Drives the live page with Playwright while Chrome's screencast streams real frames, so the site's own transitions
are captured. Desktop takes get a macOS-style cursor that glides on eased, slightly curved paths with a ripple on each
click; phone takes get a touch indicator that presses on taps and drags along with each swipe. Every action is logged
with its time and target box (events.json) so the compositor can zoom and pan the camera to follow it.

Demo sites show sample star ratings: COVER_RATINGS_JS blurs them in the page and labels them "Sample rating", so no
rating is ever readable in a recording (owner rule: no review numbers on social).
"""
from __future__ import annotations

import base64
import json
import math
import queue
import shutil
import subprocess
import tempfile
import threading
import time
from collections import Counter
from pathlib import Path

from playwright.sync_api import sync_playwright

POINTER_JS = r"""
(() => {
  if (window.__sbPointer) return; window.__sbPointer = true;
  const TOUCH = !!window.__sbTouchMode;
  const mk = () => {
    if (document.getElementById('sb-pointer')) return;
    const st = document.createElement('style');
    st.textContent = `*{cursor:none!important}
      #sb-pointer{position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;transform:translate(-200px,-200px);will-change:transform}
      #sb-pointer .arrow{filter:drop-shadow(0 2px 3px rgba(0,0,0,.35));transform-origin:3px 3px;transition:transform .08s}
      #sb-pointer.down .arrow{transform:scale(.86)}
      #sb-pointer .dot{width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(255,255,255,.55);
        box-shadow:0 0 0 2px rgba(10,10,11,.55),0 6px 16px rgba(0,0,0,.3);opacity:0;transform:scale(1.25);transition:opacity .14s,transform .14s}
      #sb-pointer.on .dot{opacity:1;transform:scale(1)}
      #sb-pointer.down .dot{transform:scale(.84);background:rgba(255,255,255,.75)}
      .sb-ripple{position:fixed;z-index:2147483646;pointer-events:none;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;
        border:3px solid rgba(48,70,255,.9);animation:sbr .6s cubic-bezier(.2,.8,.2,1) forwards}
      @keyframes sbr{from{transform:scale(.4);opacity:1}to{transform:scale(3.4);opacity:0}}`;
    document.documentElement.appendChild(st);
    const c = document.createElement('div'); c.id = 'sb-pointer';
    c.innerHTML = TOUCH ? '<div class="dot"></div>'
      : '<svg class="arrow" width="28" height="28" viewBox="0 0 26 26"><path d="M3 2.5 L3 21 L8 16.4 L11.4 23.6 L14.6 22.1 L11.3 15.1 L18.2 15.1 Z" fill="#111111" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    document.documentElement.appendChild(c);
  };
  const ready = () => mk();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
  window.__sbTouch = (on) => { mk(); document.getElementById('sb-pointer').classList.toggle('on', !!on); };
  window.addEventListener('mousemove', e => { mk(); const c = document.getElementById('sb-pointer');
    c.style.transform = `translate(${e.clientX - (TOUCH ? 0 : 3)}px, ${e.clientY - (TOUCH ? 0 : 3)}px)`; }, true);
  window.addEventListener('mousedown', e => { const c = document.getElementById('sb-pointer'); if (c) c.classList.add('down');
    const r = document.createElement('div'); r.className = 'sb-ripple'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
    document.documentElement.appendChild(r); setTimeout(() => r.remove(), 800); }, true);
  window.addEventListener('mouseup', () => { const c = document.getElementById('sb-pointer'); if (c) c.classList.remove('down'); }, true);
  // Demo call/WhatsApp buttons lead to stationbyte.com/websites; in a take the tap shows, the page stays put.
  window.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href]');
    if (a && window.__sbBlockNav && new RegExp(window.__sbBlockNav).test(a.getAttribute('href'))) { e.preventDefault(); } }, true);
})();
"""

COVER_RATINGS_JS = r"""
(() => {
  if (window.__sbRatings) return; window.__sbRatings = true;
  const RX = /★|google reviews|reseñas|avaliaç|opiniones en google|\b[1-5][.,]\d\s*(·|★|\/\s*5)/i;
  const LABEL = window.__sbRatingLabel || 'SAMPLE RATING';
  const SECTION_LABEL = 'SAMPLE REVIEWS';
  const labels = new Map();
  const css = document.createElement('style');
  css.textContent = `.sb-rated{filter:blur(7px)!important}
    .sb-cover{position:fixed;z-index:2147483600;pointer-events:none;display:flex;align-items:center;justify-content:center;box-sizing:border-box}
    .sb-cover span{font:500 11px/1 'Geist Mono',ui-monospace,Menlo,monospace;letter-spacing:.08em;color:#F6F6F4;background:rgba(10,10,11,.88);
      padding:5px 8px;border-radius:999px;white-space:nowrap;box-shadow:0 0 0 1px rgba(246,246,244,.16)}`;
  const rows = new Set(); const covers = new Map();
  const scan = () => {
    if (!css.isConnected && document.documentElement) document.documentElement.appendChild(css);
    if (!document.body) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      const t = n.textContent; if (!t || !(RX.test(t) || /^\s*[1-5][.,]\d\s*$/.test(t))) continue;
      let el = n.parentElement; if (!el || el.closest('script,style,#sb-pointer,.sb-cover')) continue;
      // the row holding the rating: climb while the text stays short (a rating line, not the whole section)
      while (el.parentElement && el.parentElement !== document.body && (el.parentElement.innerText || '').length < 48) el = el.parentElement;
      if ((el.innerText || '').length > 120) continue;
      if (!rows.has(el)) { rows.add(el); el.classList.add('sb-rated'); }
    }
    // whole review sections (sample testimonials with star icons): blurred and labelled
    const SEC = /^\s*(sample reviews|reseñas de ejemplo|opiniones de ejemplo|avaliações de exemplo|depoimentos de exemplo)/i;
    const cands = [...document.querySelectorAll('#reviews, #opiniones, #avaliacoes, #depoimentos, section, div')]
      .filter(e => !e.closest('.sb-cover') && SEC.test((e.innerText || '').slice(0, 120)) && (e.innerText || '').length < 4000);
    const outer = cands.filter(e => !cands.some(o => o !== e && o.contains(e)));
    for (const sec of outer) if (!rows.has(sec)) { rows.add(sec); sec.classList.add('sb-rated'); labels.set(sec, SECTION_LABEL); }
  };
  const place = () => {
    for (const el of rows) {
      let c = covers.get(el);
      if (!c) { if (!document.documentElement) break; c = document.createElement('div'); c.className = 'sb-cover'; c.innerHTML = `<span>${labels.get(el) || LABEL}</span>`; document.documentElement.appendChild(c); covers.set(el, c); }
      const r = el.getBoundingClientRect();
      const vis = r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
      c.style.display = vis ? 'flex' : 'none';
      c.style.left = r.left + 'px'; c.style.top = r.top + 'px'; c.style.width = r.width + 'px'; c.style.height = r.height + 'px';
      // compact rows (a hero chip) keep the label left-aligned like the chip itself
      c.style.justifyContent = r.width > 260 ? 'flex-start' : 'center';
      c.style.alignItems = r.height > 120 ? 'flex-start' : 'center';
      c.style.padding = r.height > 120 ? '28px 20px' : '0';
    }
    requestAnimationFrame(place);
  };
  // scan as the parser inserts nodes, so a rating is blurred before the first paint
  let queued = false;
  new MutationObserver(() => { if (!queued) { queued = true; queueMicrotask(() => { queued = false; scan(); }); } })
    .observe(document, { childList: true, subtree: true, characterData: true });
  setInterval(scan, 400); requestAnimationFrame(place);
})();
"""


def eased_path(a, b, steps=40, curve=0.10):
    (x0, y0), (x1, y1) = a, b
    dx, dy = x1 - x0, y1 - y0
    dist = math.hypot(dx, dy) or 1.0
    nx, ny = -dy / dist, dx / dist
    pts = []
    for i in range(steps + 1):
        u = i / steps
        e = u * u * u * (u * (6 * u - 15) + 10)
        bow = math.sin(math.pi * e) * curve * dist
        pts.append((x0 + dx * e + nx * bow, y0 + dy * e + ny * bow))
    pts[0], pts[-1] = (x0, y0), (x1, y1)
    return pts


class Session:
    """Context manager: record a real-usage take to <out>/raw.mp4 + <out>/events.json."""

    def __init__(self, out_dir, width=1512, height=893, scale=2, fps=30, mobile=False, locale="en-US",
                 timezone="America/Phoenix", block_nav: str | None = r"^/websites", prepare=None):
        self.out = Path(out_dir)
        self.w, self.h, self.scale, self.fps, self.mobile = width, height, scale, fps, mobile
        self.locale, self.tz, self.block_nav, self.prepare = locale, timezone, block_nav, prepare
        self.events, self.frames = [], []
        self.pos = (width * 0.62, height * 0.72)

    def __enter__(self):
        self.out.mkdir(parents=True, exist_ok=True)
        self.tmp = Path(tempfile.mkdtemp(prefix="sb-rec-"))
        self.pw = sync_playwright().start()
        self.browser = self.pw.chromium.launch(channel="chrome", args=[f"--force-device-scale-factor={self.scale}", "--hide-scrollbars"])
        self.ctx = self.browser.new_context(viewport={"width": self.w, "height": self.h}, device_scale_factor=self.scale,
                                            locale=self.locale, timezone_id=self.tz, is_mobile=self.mobile, has_touch=False,
                                            user_agent=("Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 "
                                                        "(KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1") if self.mobile else None)
        pre = f"window.__sbTouchMode = {str(self.mobile).lower()}; window.__sbBlockNav = {json.dumps(self.block_nav)};"
        self.ctx.add_init_script(pre)
        self.ctx.add_init_script(POINTER_JS)
        self.ctx.add_init_script(COVER_RATINGS_JS)
        self.page = self.ctx.new_page()
        self.cdp = self.ctx.new_cdp_session(self.page)
        self.cdp.on("Page.screencastFrame", self._on_frame)
        self.t0 = None
        self.q = queue.Queue()
        self.writer = threading.Thread(target=self._write_frames, daemon=True)
        self.writer.start()
        return self

    def _start_capture(self):
        if self.t0 is None:
            self.cdp.send("Page.startScreencast", {"format": "jpeg", "quality": 94, "everyNthFrame": 1,
                                                   "maxWidth": self.w * self.scale, "maxHeight": self.h * self.scale})
            self.t0 = time.time()

    def navigated(self, settle=0.6):
        """After a tap that loads another page. Chrome may move the page to a new renderer on a cross-document
        navigation and the old screencast goes quiet, so a fresh CDP session takes over the capture."""
        self.page.wait_for_load_state("networkidle")
        try:
            self.cdp.send("Page.stopScreencast")
        except Exception:
            pass
        self.cdp = self.ctx.new_cdp_session(self.page)
        self.cdp.on("Page.screencastFrame", self._on_frame)
        n = len(self.frames)
        self.cdp.send("Page.startScreencast", {"format": "jpeg", "quality": 94, "everyNthFrame": 1,
                                               "maxWidth": self.w * self.scale, "maxHeight": self.h * self.scale})
        self.page.mouse.move(self.pos[0] + 1, self.pos[1])
        self.page.wait_for_timeout(int(settle * 1000) + 200)
        if len(self.frames) == n:
            print("warning: no screencast frames after navigation", flush=True)

    def _on_frame(self, ev):
        try:
            self.cdp.send("Page.screencastFrameAck", {"sessionId": ev["sessionId"]})
        except Exception:
            pass
        self.q.put((ev["metadata"].get("timestamp", time.time()), ev["data"]))

    def _write_frames(self):
        while True:
            item = self.q.get()
            if item is None:
                return
            ts, data = item
            p = self.tmp / f"f{len(self.frames):06d}.jpg"
            p.write_bytes(base64.b64decode(data))
            self.frames.append((ts, p))

    def __exit__(self, *exc):
        if exc[0] is not None:
            try:
                self.page.screenshot(path=str(self.out / "failed.png"))
            except Exception:
                pass
        self.t_end = time.time()
        try:
            self.page.wait_for_timeout(300)
            self.cdp.send("Page.stopScreencast")
        except Exception:
            pass
        self.ctx.close()
        self.browser.close()
        self.pw.stop()
        self.q.put(None)
        self.writer.join()
        if exc[0] is None:
            self._encode()
        shutil.rmtree(self.tmp, ignore_errors=True)
        return False

    # -- time / log
    def now(self):
        return 0.0 if self.t0 is None else time.time() - self.t0

    def log(self, kind, box=None, **extra):
        e = {"kind": kind, "t": round(self.now(), 3), **extra}
        if box:
            e.update({"x": round(box["x"] + box["width"] / 2, 1), "y": round(box["y"] + box["height"] / 2, 1),
                      "box": [round(box["x"], 1), round(box["y"], 1), round(box["width"], 1), round(box["height"], 1)]})
        self.events.append(e)

    def mark(self, label):
        """A named cue on the timeline (captions are timed from these)."""
        self.log("mark", label=label)

    # -- actions
    def goto(self, url, settle=1.2):
        self.page.goto(url, wait_until="networkidle")
        self.page.evaluate("document.fonts.ready")
        self.page.wait_for_timeout(int(settle * 1000))  # entrance animations finish before the take starts
        if self.prepare:
            self.prepare(self.page)
        self._start_capture()
        self.page.mouse.move(*self.pos)
        self.log("goto", url=url)

    def pause(self, seconds):
        self._start_capture()
        self.page.wait_for_timeout(int(seconds * 1000))

    def _paced(self, seconds, fn):
        start = time.time()
        while True:
            u = min(1.0, (time.time() - start) / seconds) if seconds > 0 else 1.0
            fn(u)
            if u >= 1.0:
                return
            self.page.wait_for_timeout(8)

    def glide(self, x, y, seconds=None):
        dist = math.hypot(x - self.pos[0], y - self.pos[1])
        seconds = seconds if seconds is not None else min(1.0, max(0.35, dist / 900))
        path = eased_path(self.pos, (x, y), steps=240)
        self._paced(seconds, lambda u: self.page.mouse.move(*path[round(u * 240)]))
        self.pos = (x, y)

    def box(self, selector):
        loc = self.page.locator(selector).first
        loc.wait_for(state="visible", timeout=15000)
        return loc, loc.bounding_box()

    def bring(self, selector, at=0.5, seconds=None):
        """Scroll so the target's centre sits at `at` of the viewport height, like a person would."""
        loc, b = self.box(selector)
        dy = b["y"] + b["height"] / 2 - self.h * at
        if abs(dy) > 4:
            self.scroll(dy, seconds if seconds is not None else min(2.2, max(0.7, abs(dy) / 900)))
            self.page.wait_for_timeout(120)
        return self.box(selector)

    def tap(self, selector, at=None, settle=0.5, seconds=None, mark=None):
        """Desktop: glide the cursor and click. Phone: the finger lands on the target and taps."""
        self._start_capture()
        if at is not None:
            _, b = self.bring(selector, at)
        else:
            _, b = self.box(selector)
        tx, ty = b["x"] + b["width"] * 0.5, b["y"] + b["height"] * 0.55
        if self.mobile:
            self.page.mouse.move(tx + 30, ty + 70)
            self.page.evaluate("window.__sbTouch && window.__sbTouch(true)")
            self.glide(tx, ty, seconds or 0.32)
        else:
            self.glide(tx, ty, seconds)
            self.page.wait_for_timeout(110)
        self.log("click", b, selector=selector, label=mark)
        self.page.mouse.down()
        self.page.wait_for_timeout(90)
        self.page.mouse.up()
        if self.mobile:
            self.page.wait_for_timeout(160)
            self.page.evaluate("window.__sbTouch && window.__sbTouch(false)")
        self.page.wait_for_timeout(int(settle * 1000))

    def hover(self, selector, seconds=None):
        _, b = self.box(selector)
        self.glide(b["x"] + b["width"] / 2, b["y"] + b["height"] / 2, seconds)
        self.log("hover", b, selector=selector)

    def type_text(self, text, cps=11.0):
        due = time.time()
        for ch in text:
            due += (0.7 + 0.6 * ((ord(ch) * 37) % 10) / 10) / cps
            self.page.keyboard.type(ch)
            wait = due - time.time()
            if wait > 0:
                self.page.wait_for_timeout(int(wait * 1000))

    def scroll(self, dy, seconds=0.9):
        """Eased wheel scroll. On a phone the finger drags along (up for a downward scroll), as in a swipe."""
        self._start_capture()
        self.log("scroll", dy=round(dy, 1), dur=seconds)
        done = [0.0]
        x0, y0 = self.w * 0.62, self.h * (0.72 if dy > 0 else 0.3)
        travel = max(-self.h * 0.42, min(self.h * 0.42, -dy * 0.35))
        if self.mobile:
            self.page.mouse.move(x0, y0)
            self.page.evaluate("window.__sbTouch && window.__sbTouch(true)")
            self.page.wait_for_timeout(90)

        # main-thread scrollTo steps: every captured frame is one fully rastered scroll position (wheel scrolling
        # runs on the compositor thread and the screencast can catch a frame torn between two positions)
        y_start = self.page.evaluate("scrollY")

        def step(u):
            e = u * u * (3 - 2 * u)
            target = dy * e
            if self.mobile:
                self.page.mouse.move(x0, y0 + travel * min(1.0, u * 1.25))
            if abs(target - done[0]) >= 0.5 or u >= 1.0:
                self.page.evaluate("y => window.scrollTo({top: y, behavior: 'instant'})", y_start + target)
                done[0] = target
        self._paced(seconds, step)
        if self.mobile:
            self.page.wait_for_timeout(60)
            self.page.evaluate("window.__sbTouch && window.__sbTouch(false)")
            self.pos = (x0, y0 + travel)

    def scroll_top(self, seconds=1.4):
        y = self.page.evaluate("scrollY")
        if y > 2:
            self.scroll(-y, seconds)

    # -- output
    def _encode(self):
        if not self.frames:
            raise RuntimeError("no frames captured")
        from PIL import Image
        frames = sorted(self.frames)
        sizes = [Image.open(p).size for _, p in frames]
        common = Counter(sizes).most_common(1)[0][0]
        dropped = [(round(f[0] - frames[0][0], 2), s) for f, s in zip(frames, sizes) if s != common]
        if dropped:
            print(f"recorder: dropped {len(dropped)} frames of another size, e.g. {dropped[:3]}", flush=True)
        frames = [f for f, s in zip(frames, sizes) if s == common]
        end_ts = max(frames[-1][0] + 1 / self.fps, getattr(self, "t_end", 0))
        lst = self.tmp / "frames.txt"
        with lst.open("w") as f:
            for (ts, p), nxt in zip(frames, [x[0] for x in frames[1:]] + [end_ts]):
                f.write(f"file '{p}'\nduration {max(0.001, nxt - ts):.4f}\n")
            f.write(f"file '{frames[-1][1]}'\n")
        W, H = common
        # all-intra so the compositor can seek any frame exactly and fast
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst),
                        "-vf", f"fps={self.fps},crop=trunc(iw/2)*2:trunc(ih/2)*2:0:0,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "14", "-g", "1",
                        "-movflags", "+faststart", str(self.out / "raw.mp4")], check=True)
        offset = max(0.0, frames[0][0] - (self.t0 or frames[0][0]))
        gaps = [b[0] - a[0] for a, b in zip(frames, frames[1:])]
        (self.out / "events.json").write_text(json.dumps({
            "size": [self.w, self.h], "pixels": [W, H], "scale": self.scale, "fps": self.fps, "video_offset": round(offset, 3),
            "frames": len(frames), "max_frame_gap": round(max(gaps) if gaps else 0, 3),
            "events": [dict(e, t=round(e["t"] - offset, 3)) for e in self.events]}, ensure_ascii=False, indent=2))
