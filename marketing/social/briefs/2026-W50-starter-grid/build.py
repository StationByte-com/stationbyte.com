"""2026-W50 starter grid for StationByte: 6 Instagram/Facebook grid posts (3 Reels, 3 animated carousels; the Reels
are also the YouTube Shorts and TikToks) and 2 LinkedIn posts (studio track, spec D12). Silent masters: the owner adds
music from Meta's licensed library at publish time.

    python build.py all                 # takes (if missing) + every render + posters + batch.json + QA
    python build.py reel1 reel3 reel5   # single items: reel1 reel3 reel5 car2 car4 car6 li7 li8
    python build.py batch               # rewrite batch.json from brief.json
    python build.py --retake ...        # record the demo takes again first

Claims: messages/en.json (pages.websites, process), src/content/websites.ts (USD prices), live
stationbyte.com/work/calenspot (case study). Demo footage: the live demo sites, recorded by takes.py.
"""
from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SOCIAL = HERE.parents[1]
sys.path.insert(0, str(SOCIAL))

from stationbyte_social import brand, camera, clips, devices, render  # noqa: E402
from stationbyte_social.brand import EDGE, FOG, GRAPHITE, INK, PAPER, SIGNAL, SIGNAL_INK  # noqa: E402

OUT = SOCIAL / "out/2026-W50-starter-grid"
PAGES = OUT / "pages"
TAKES = OUT / "takes"
CLIPS = OUT / "clips"
SHELL = (HERE / "scenes/shell.html").read_text()
esc = lambda s: html.escape(str(s), quote=False)  # noqa: E731
FPS = 30


# ------------------------------------------------------------------------------------------------ helpers
def page(name: str, w: int, h: int, css: str, body: str) -> Path:
    PAGES.mkdir(parents=True, exist_ok=True)
    p = PAGES / f"{name}.html"
    p.write_text(render.fill(SHELL, {"title": name, "width": w, "height": h, "fonts": brand.font_css(),
                                     "base": brand.BASE_CSS + brand.TILE_CSS, "css": css, "body": body},
                             raw_keys=("fonts", "base", "css", "body")))
    return p


def rich(text: str, d0: float = 0.0, step: float = 0.07, cls: str = "word") -> str:
    """Words that rise one by one; [bracketed] phrases get the signal-blue highlight box (local-business style)."""
    out, k = [], 0
    for tok in re.findall(r"\[[^\]]+\]\S*|\S+", text):
        d = d0 + k * step
        if tok.startswith("["):
            inner, tail = tok[1:].split("]", 1)
            out.append(f'<span class="{cls}" style="--d:{d:.2f}s"><span class="hl" style="--d:{d + 0.18:.2f}s">{esc(inner)}</span>{esc(tail)}</span>')
        else:
            out.append(f'<span class="{cls}" style="--d:{d:.2f}s">{esc(tok)}</span>')
        k += 1
    return " ".join(out)


def lines(rows, d0=0.0, step=0.07, gap=0.12):
    """Several headline lines; a row may be (text, css-class)."""
    html_rows, d = [], d0
    for r in rows:
        text, cls = (r if isinstance(r, tuple) else (r, ""))
        html_rows.append(f'<div class="{cls}">{rich(text, d, step)}</div>')
        d += len(re.findall(r"\[[^\]]+\]\S*|\S+", text)) * step + gap
    return "".join(html_rows)


def take(name):
    d = TAKES / name
    if not (d / "raw.mp4").exists():
        raise SystemExit(f"missing take {name}: run python takes.py")
    return d, json.loads((d / "events.json").read_text())


def phone_rec(cls, clip, ev, width, left, top, start, frm=0.0, cam=None, extra_cls="", bar="#ffffff"):
    """iPhone frame playing a phone take; `cam` = (keys, total) moves a virtual camera from `start`."""
    g = devices.iphone_geometry(width)
    rw, rh = ev["size"]
    css = devices.iphone_css(cls, width, left, top, bar=bar)
    cam_style, cam_css = "", ""
    if cam:
        keys, total = cam
        cam_css = camera.css(keys, total, (rw, rh), name=f"cam_{cls}")
        cam_style = f"animation:cam_{cls} {total}s linear {start}s both"
    css += (f".{cls} .fitl{{position:absolute;left:0;top:0;width:{rw}px;height:{rh}px;transform:scale({g['fit']:.5f});transform-origin:0 0}}"
            f".{cls} .cam{{position:absolute;left:0;top:0;width:{rw}px;height:{rh}px;transform-origin:0 0;{cam_style}}}"
            f".{cls} video{{display:block;width:{rw}px;height:{rh}px}}{cam_css}")
    body = (devices.iphone_open(cls, extra_cls) + f'<div class="fitl"><div class="cam"><video src="{Path(clip).as_uri()}" '
            f'data-start="{start}" data-from="{frm}" muted playsinline preload="auto"></video></div></div>' + devices.iphone_close())
    return css, body, g


def mac_rec(cls, clip, ev, screen_w, left, top, start, frm=0.0, host="", extra_cls="", push=None):
    """MacBook frame playing a desktop take; `push` = (scale, seconds) slow push-in for polish."""
    g = devices.mac_geometry(screen_w)
    rw, rh = ev["size"]
    css = devices.mac_css(cls, screen_w, left, top)
    push_css = ""
    if push:
        s, secs = push
        dx = -(s - 1) * g["content_w"] / 2
        push_css = (f"@keyframes push_{cls}{{from{{transform:scale({g['fit']:.5f})}}to{{transform:translateX({dx:.1f}px) scale({g['fit'] * s:.5f})}}}}"
                    f".{cls} .fitl{{animation:push_{cls} {secs}s cubic-bezier(.4,0,.2,1) {start}s both}}")
    css += (f".{cls} .fitl{{position:absolute;left:0;top:0;width:{rw}px;height:{rh}px;transform:scale({g['fit']:.5f});transform-origin:0 0}}"
            f".{cls} video{{display:block;width:{rw}px;height:{rh}px}}{push_css}")
    body = (devices.mac_open(cls, host, extra_cls) + f'<div class="fitl"><video src="{Path(clip).as_uri()}" data-start="{start}" '
            f'data-from="{frm}" muted playsinline preload="auto"></video></div>' + devices.mac_close())
    return css, body, g


def footer(right: str, h: int = 1350, d: float = 0.2) -> str:
    return (f'<div class="abs" style="left:90px;top:{h - 128}px">{brand.mark_svg(52)}</div>'
            f'<div class="abs mono" style="right:90px;top:{h - 112}px;font-size:24px;color:{FOG}">{esc(right)}</div>')


def eyebrow(text, top, size=26, d=0.05, left=90):
    return f'<div class="abs eyebrow" style="left:{left}px;top:{top}px;font-size:{size}px">{esc(text)}</div>'


ICON = {
    "check": '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="#F6F6F4" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    "info": '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 10.5v7M12 6.6v.2" fill="none" stroke="#F6F6F4" stroke-width="3.2" stroke-linecap="round"/></svg>',
}


def row_list(items, top, d0=0.9, step=0.28, size=36, gap=26, icon="check", w=900, pad=30):
    """Feature rows: graphite cards with a signal-blue square that pops and draws its check (brand-kit slide style)."""
    out = []
    for k, it in enumerate(items):
        ic = icon[k] if isinstance(icon, list) else icon
        d = d0 + k * step
        out.append(f'<div class="row slidein" style="--d:{d:.2f}s"><i class="sq pop" style="--d:{d + .15:.2f}s">{ICON[ic]}</i>'
                   f'<span>{esc(it)}</span></div>')
    css = (f".rows{{position:absolute;left:90px;top:{top}px;width:{w}px;display:flex;flex-direction:column;gap:{gap}px}}"
           f".row{{display:flex;align-items:center;gap:30px;padding:{pad}px 34px;border-radius:22px;background:{GRAPHITE};"
           f"box-shadow:inset 0 0 0 2px {EDGE};font-size:{size}px;line-height:1.25;letter-spacing:-.01em}}"
           f".row .sq{{flex:none;width:44px;height:44px;border-radius:11px;background:{SIGNAL};padding:6px;display:block}}")
    return css, f'<div class="rows">{"".join(out)}</div>'


def url_box(text, d, size=50, top=None, left=90, center=False):
    pos = f"left:0;right:0;display:flex;justify-content:center;" if center else f"left:{left}px;"
    return (f'<div class="abs" style="{pos}top:{top}px"><div class="pop" style="--d:{d}s;display:inline-block;background:{SIGNAL};'
            f'color:{PAPER};font-weight:600;font-size:{size}px;letter-spacing:-.02em;padding:{size * .42:.0f}px {size * .62:.0f}px;'
            f'border-radius:{size * .36:.0f}px;box-shadow:0 30px 60px rgba(48,70,255,.28)">{esc(text)}</div></div>')


# ------------------------------------------------------------------------------------------------ Reel 1
def reel1():
    """Brand intro: mark assembles, headline, three highlighted chips, MacBook + iPhone duo, end card. ~16.5 s."""
    W, H, T = 1080, 1920, 16.5
    dsk, dev = take("reformas-b-desk")
    phn, pev = take("reformas-b-phone")
    D0 = 8.0  # devices scene start
    mcss, mhtml, mg = mac_rec("mac", dsk / "raw.mp4", dev, 860, 68, 760, D0, frm=0.8, host="tabbyandpine.com",
                              extra_cls="macin", push=(1.04, 5.4))
    pcss, phtml, pg = phone_rec("ph", phn / "raw.mp4", pev, 290, 742, 1010, D0 + 0.3, frm=0.6, extra_cls="phin")
    chips = ["No hidden fees", "Live in 48 hours", "From $29/month"]
    chip_rows = "".join(
        f'<div class="bigchip" style="--d:{5.0 + k * 0.45:.2f}s"><i style="--d:{5.0 + k * 0.45:.2f}s"></i><span>{esc(c)}</span></div>'
        for k, c in enumerate(chips))
    css = f"""
.sc{{position:absolute;inset:0}}
.markwrap{{position:absolute;left:390px;top:640px}}
.word2{{position:absolute;left:0;right:0;top:1030px;text-align:center;font-size:92px;font-weight:600;letter-spacing:-.035em}}
.bigchips{{position:absolute;left:90px;top:1000px;display:flex;flex-direction:column;gap:30px;align-items:flex-start}}
.bigchip{{position:relative;font-size:76px;font-weight:600;letter-spacing:-.03em;padding:22px 40px 26px;animation:rise 700ms cubic-bezier(.16,1,.3,1) var(--d) both}}
.bigchip i{{position:absolute;inset:0;border-radius:22px;background:{SIGNAL};transform-origin:0 50%;animation:hlwipe 560ms cubic-bezier(.65,0,.35,1) var(--d) both}}
.bigchip span{{position:relative}}
.macin{{animation:devin 900ms cubic-bezier(.16,1,.3,1) {D0}s both}}
.phin{{animation:devin 900ms cubic-bezier(.16,1,.3,1) {D0 + 0.25}s both}}
@keyframes devin{{from{{opacity:0;transform:translateY(140px) scale(.94)}}to{{opacity:1;transform:none}}}}
.end .markwrap2{{position:absolute;left:465px;top:430px}}
{mcss}{pcss}
{render.windows_css({".s1": (0, 3.0), ".s2": (2.9, 8.0), ".s3": (7.9, 13.45), ".end": (13.05, T)}, T, fade=0.3)}
"""
    body = f"""
<div class="sc s1"><div class="markwrap">{brand.mark_tiles(300, -0.25, 0.08)}</div>
  <div class="word2"><span class="word" style="--d:1.15s">StationByte</span></div></div>
<div class="sc s2">
  <div class="abs eyebrow" style="left:90px;top:500px;font-size:30px"><span class="word" style="--d:3.0s">Websites for local businesses</span></div>
  <div class="abs h" style="left:90px;top:570px;font-size:124px">{lines(["Your website.", ("No hidden fees.", "fog")], 3.15, 0.09)}</div>
  <div class="bigchips">{chip_rows}</div>
</div>
<div class="sc s3">
  <div class="abs eyebrow" style="left:90px;top:300px;font-size:30px"><span class="word" style="--d:{D0 + .05}s">Example site · Remodeling</span></div>
  <div class="abs h" style="left:90px;top:370px;font-size:92px">{lines(["Built with your logo,", ("[photos] and [services].", "")], D0 + .15, 0.08)}</div>
  {mhtml}{phtml}
  {brand.chip("EXAMPLE", 96, 742, 26, "animation:pop 420ms cubic-bezier(.34,1.56,.64,1) " + str(D0 + .1) + "s both")}
</div>
<div class="sc end">
  <div class="markwrap2">{brand.mark_tiles(150, 12.95, 0.05)}</div>
  <div class="abs h" style="left:0;right:0;top:680px;text-align:center;font-size:104px">{lines(["Your website.", ("No hidden fees.", "fog")], 13.5, 0.08)}</div>
  {url_box("stationbyte.com/websites", 14.2, 58, top=1000, center=True)}
  <div class="abs mono fade" style="left:0;right:0;top:1180px;text-align:center;font-size:30px;color:{FOG};--d:14.5s">Live in 48 hours · From $29/month</div>
</div>
"""
    return page("reel1", W, H, css, body), T, {"cover_t": 7.4}


# ------------------------------------------------------------------------------------------------ Reel 3
def reel3():
    """A plumber's website, quick tour: real-usage iPhone take of fontaneria-a/en with camera, captions burned in."""
    W, H = 1080, 1920
    tdir, raw = take("plumber-tour-phone")
    c = {e.get("label"): e["t"] for e in raw["events"] if e.get("label")}
    end = clips.duration(tdir / "raw.mp4")
    spans = [(0.0, c["long-scroll"], 1.0), (c["long-scroll"], c["form"], 2.2), (c["form"], c["form-tap"] + 0.5, 1.0),
             (c["form-tap"] + 0.5, c["to-top"], 1.5), (c["to-top"], c["lang-es"] - 0.5, 2.0), (c["lang-es"] - 0.5, min(end, c["es"] + 2.6), 1.0)]
    clip, ev, cd = clips.ramp(tdir, CLIPS / "plumber-tour.mp4", spans, hold=1.0)
    ct = {e.get("label"): e["t"] for e in ev["events"] if e.get("label")}
    S = 1.0                       # clip starts under the hook
    clip_end = S + cd
    T = round(clip_end + 3.6, 2)
    # camera: zoom on each tap; hold on the form while typing (synthetic focus keys)
    fe = next(e for e in ev["events"] if e.get("label") == "form-tap")
    extra = [dict(fe, kind="focus", t=round(fe["t"] + k * 0.6, 3)) for k in range(1, 5)]
    evc = dict(ev, events=sorted(ev["events"] + extra, key=lambda e: e["t"]))
    keys = camera.keyframes(evc, cd, zoom=1.3, lead=0.5, hold=0.9, far=0.35)
    pcss, phtml, g = phone_rec("ph", clip, ev, 560, 260, 610, S, cam=(keys, cd), extra_cls="phin")
    caps = [  # (start, end, eyebrow, text)
        (2.2, S + ct["call"] - 0.25, "01 · Your brand", "Your logo, colors [and photos]."),
        (S + ct["call"] - 0.25, S + ct["services"], "02 · Call button", "One tap [to call you]."),
        (S + ct["services"], S + ct["long-scroll"], "03 · WhatsApp", "WhatsApp on [every service]."),
        (S + ct["long-scroll"], S + ct["to-top"], "04 · Estimate form", "Requests come [straight to you]."),
        (S + ct["to-top"], clip_end + 0.2, "Extra · Second language", "English ⇄ Español, [one tap]."),
    ]
    win = {".hook": (0, 2.2), ".phwrap": (0, clip_end + 0.35), ".end": (clip_end - 0.1, T)}
    cap_html = []
    for k, (a, b, eb, tx) in enumerate(caps):
        win[f".cap{k}"] = (a, b)
        cap_html.append(f'<div class="cap cap{k}"><div class="eyebrow" style="font-size:28px">'
                        f'<span class="word" style="--d:{a:.2f}s">{esc(eb)}</span></div>'
                        f'<div class="h" style="font-size:80px;margin-top:22px">{rich(tx, a + 0.08, 0.07)}</div></div>')
    css = f"""
.cap,.hook{{position:absolute;left:90px;right:90px;top:250px}}
.phin{{animation:devin 1000ms cubic-bezier(.16,1,.3,1) 0.6s both}}
@keyframes devin{{from{{opacity:0;transform:translateY(260px)}}to{{opacity:1;transform:none}}}}
.phwrap{{position:absolute;inset:0}}
.end{{position:absolute;inset:0}}
{pcss}
{render.windows_css(win, T, fade=0.22)}
"""
    body = f"""
<div class="hook"><div class="eyebrow" style="font-size:28px">Quick tour · Example site</div>
  <div class="h" style="font-size:88px;margin-top:22px">{lines(["A plumber’s website,", ("live in [48 hours].", "")], 0.2, 0.07)}</div></div>
{''.join(cap_html)}
<div class="phwrap">{phtml}{brand.chip("EXAMPLE", 196, 720, 26, "animation:pop 420ms cubic-bezier(.34,1.56,.64,1) 0.6s both")}</div>
<div class="end">
  <div class="abs" style="left:90px;top:420px">{brand.mark_tiles(120, clip_end - .25, 0.05)}</div>
  <div class="abs eyebrow" style="left:90px;top:620px;font-size:30px"><span class="word" style="--d:{clip_end + .2:.2f}s">Websites for local businesses</span></div>
  <div class="abs h" style="left:90px;top:690px;font-size:112px">{lines(["Want yours", ("live this week?", "fog")], clip_end + .3, 0.08)}</div>
  {url_box("stationbyte.com/websites", round(clip_end + 1.0, 2), 58, top=1010)}
  <div class="abs mono fade" style="left:90px;top:1190px;font-size:30px;color:{FOG};--d:{clip_end + 1.3:.2f}s">From $29/month · No hidden fees</div>
</div>
"""
    meta = {"cover_t": 2.0, "clip": str(clip), "clip_seconds": cd, "cues": ct, "spans": spans, "clip_end": clip_end,
            "captions": [(a, b, eb, tx.replace("[", "").replace("]", "")) for a, b, eb, tx in caps]}
    return page("reel3", W, H, css, body), T, meta


# ------------------------------------------------------------------------------------------------ Reel 5
LOOKS = [("reformas-a", "ledgerlineremodeling.stationbyte.com", "Design 1", "Ledgerline Remodeling · Austin"),
         ("reformas-b", "tabbyandpine.com", "Design 2", "Tabby & Pine · Charleston"),
         ("reformas-c", "salalremodeling.com", "Design 3", "Salal Remodeling · Portland")]


def reel5():
    """Pick a look: the three remodeling designs flipping on MacBook + iPhone, recorded from the live demos. ~20 s."""
    W, H = 1080, 1920
    starts = [2.0, 6.9, 11.8]
    end_t = 16.7
    T = 20.2
    css_parts, groups, labels = [], [], []
    win = {".intro": (0, end_t + 0.3), ".end": (end_t - 0.1, T)}
    for k, (slug, host, dname, biz) in enumerate(LOOKS):
        a = starts[k]
        b = starts[k + 1] if k + 1 < len(starts) else end_t
        dsk, dev = take(f"{slug}-desk")
        phn, pev = take(f"{slug}-phone")
        mcss, mhtml, _ = mac_rec(f"m{k}", dsk / "raw.mp4", dev, 860, 68, 720, a, frm=0.9, host=host, push=(1.035, 5.0))
        pcss, phtml, _ = phone_rec(f"p{k}", phn / "raw.mp4", pev, 290, 742, 960, a, frm=0.9)
        reveal = "" if k == 0 else f"animation:wipe 700ms cubic-bezier(.65,0,.35,1) {a - 0.35:.2f}s both;"
        enter = "animation:devin 900ms cubic-bezier(.16,1,.3,1) 1.6s both;" if k == 0 else ""
        css_parts += [mcss, pcss]
        groups.append(f'<div class="grp" style="{reveal}{enter}">{mhtml}{phtml}</div>')
        if k:
            groups.append(f'<div class="edge" style="animation:edge 700ms cubic-bezier(.65,0,.35,1) {a - 0.35:.2f}s both"></div>')
        win[f".lab{k}"] = (a - 0.2 if k else 1.8, b - 0.15 if k + 1 < len(starts) else end_t)
        labels.append(f'<div class="lab lab{k}"><span class="pill pop" style="--d:{(a if k else 1.9):.2f}s">{dname}</span>'
                      f'<span class="biz fade" style="--d:{(a if k else 1.9) + .15:.2f}s">{esc(biz)}</span></div>')
    css = f"""
.intro,.end{{position:absolute;inset:0}}
.grp{{position:absolute;inset:0}}
@keyframes wipe{{from{{clip-path:inset(0 0 0 100%)}}to{{clip-path:inset(0 0 0 0)}}}}
.edge{{position:absolute;top:660px;height:1000px;width:14px;left:0;background:{SIGNAL};border-radius:7px;box-shadow:0 0 40px rgba(48,70,255,.8);opacity:0}}
@keyframes edge{{0%{{transform:translateX(1080px);opacity:0}}2%{{transform:translateX(1060px);opacity:1}}99%{{transform:translateX(-14px);opacity:1}}100%{{transform:translateX(-14px);opacity:0}}}}
@keyframes devin{{from{{opacity:0;transform:translateY(160px) scale(.95)}}to{{opacity:1;transform:none}}}}
.lab{{position:absolute;left:90px;top:560px;display:flex;align-items:center;gap:22px}}
.lab .pill{{display:inline-block;background:{SIGNAL};color:{PAPER};font-size:40px;font-weight:600;letter-spacing:-.02em;padding:12px 24px 14px;border-radius:14px}}
.lab .biz{{font-size:34px;color:{FOG};letter-spacing:-.01em}}
{''.join(css_parts)}
{render.windows_css(win, T, fade=0.25)}
"""
    body = f"""
<div class="intro">
  <div class="abs eyebrow" style="left:90px;top:250px;font-size:30px">Remodeling · 3 example designs</div>
  <div class="abs h" style="left:90px;top:320px;font-size:112px">{lines(["Pick a look.", ("We make it yours.", "fog")], 0.2, 0.09)}</div>
  {''.join(labels)}
  {''.join(groups)}
  {brand.chip("EXAMPLE", 96, 702, 26, "animation:pop 420ms cubic-bezier(.34,1.56,.64,1) 1.6s both")}
</div>
<div class="end">
  <div class="abs" style="left:90px;top:400px">{brand.mark_tiles(120, end_t - .25, 0.05)}</div>
  <div class="abs eyebrow" style="left:90px;top:600px;font-size:30px"><span class="word" style="--d:{end_t + .2:.2f}s">Three designs per trade</span></div>
  <div class="abs h" style="left:90px;top:670px;font-size:96px">{lines(["Your name, logo,", "colors and photos.", ("Live in [48 hours].", "")], end_t + .3, 0.07)}</div>
  {url_box("stationbyte.com/websites", round(end_t + 1.1, 2), 58, top=1080)}
  <div class="abs mono fade" style="left:90px;top:1260px;font-size:28px;color:{FOG};--d:{end_t + 1.4:.2f}s">Live demos: stationbyte.com/demos</div>
</div>
"""
    return page("reel5", W, H, css, body), T, {"cover_t": 4.6, "starts": starts}


# ------------------------------------------------------------------------------------------------ carousels
CW, CH = 1080, 1350


def cta_slide(name):
    body = (f'<div class="abs" style="left:90px;top:250px">{brand.mark_tiles(120, -0.3, 0.05)}</div>'
            f'<div class="abs h" style="left:90px;top:440px;font-size:108px">{lines(["Want yours", ("live this week?", "fog")], 0.45, 0.08)}</div>'
            f'<div class="abs fog rise" style="left:90px;top:710px;width:880px;font-size:40px;line-height:1.38;--d:1.1s">'
            f'Say yes on WhatsApp and we’ll ask for whatever’s missing. No hidden fees.</div>'
            + url_box("stationbyte.com/websites", 1.6, 56, top=900) +
            f'<div class="abs mono fade" style="left:90px;top:1070px;font-size:26px;color:{FOG};--d:2.0s">From $29/month · Live in 48 hours</div>'
            + footer("5 / 5"))
    return page(name, CW, CH, "", body), 6.0


def car2():
    """What a $29/month website includes (and what it doesn't)."""
    slides = []
    d, ev = take("pintura-a-desk")
    mcss, mhtml, mg = mac_rec("mac", d / "raw.mp4", ev, 820, 70, 560, 0.0, frm=0.6, host="bluetapepaintingco.stationbyte.com",
                              push=(1.04, 7.0))
    css = mcss
    body = (eyebrow("Websites for local businesses", 120) +
            f'<div class="abs h still" style="left:90px;top:186px;font-size:82px">{lines(["What a [$29/month]", "website includes", ("(and what it doesn’t).", "fog")], 0.15, 0.07)}</div>'
            + mhtml + brand.chip("EXAMPLE", 96, 584, 22) + footer("Swipe →"))
    slides.append((page("car2-1", CW, CH, css, body), 7.0))

    rcss, rows = row_list(["Full website with your logo, colors, and photos", "Call and WhatsApp buttons", "Estimate request form",
                           "Hosting, SSL certificate, and legal pages", "One small change every month"], 380, d0=0.8, size=35, pad=26)
    body = (eyebrow("Essential plan", 120) +
            f'<div class="abs h" style="left:90px;top:186px;font-size:92px">{rich("[$29/month] includes", 0.15, 0.08)}</div>' + rows +
            f'<div class="abs fog fade" style="left:90px;top:1128px;font-size:28px;--d:2.4s">Your address: yourbusiness.stationbyte.com</div>' + footer("2 / 5"))
    slides.append((page("car2-2", CW, CH, rcss, body), 6.0))

    rcss, rows = row_list(["Everything in Essential", "Your own domain, in your name", "Domain renewal included",
                           "More credibility on business cards, trucks, and estimates"], 720, d0=2.4, size=34, pad=24, gap=20)
    css = rcss + f"""
.addr{{position:absolute;left:90px;top:420px;width:900px;height:120px;border-radius:26px;background:{GRAPHITE};box-shadow:inset 0 0 0 2px {EDGE};
  display:flex;align-items:center;padding:0 36px;gap:22px;font-size:44px;letter-spacing:-.02em;overflow:hidden}}
.addr svg{{flex:none}}
.a1,.a2{{position:absolute;left:104px;white-space:nowrap}}
.a1 b{{font-weight:500;color:{FOG}}}
.a1{{animation:aout 500ms cubic-bezier(.65,0,.35,1) 1.5s both}}
@keyframes aout{{to{{opacity:0;transform:translateY(-60px)}}}}
.a2{{animation:ain 600ms cubic-bezier(.16,1,.3,1) 1.75s both}}
@keyframes ain{{from{{opacity:0;transform:translateY(60px)}}to{{opacity:1;transform:none}}}}
.tag{{position:absolute;left:90px;top:580px;font-size:28px}}
.t1{{animation:aout 400ms ease 1.5s both}}
.t2{{animation:ain 500ms ease 1.85s both}}
"""
    lock = '<svg width="30" height="36" viewBox="0 0 10 12"><path fill="#A1A1AA" d="M2 5V3.5a3 3 0 0 1 6 0V5h.5A1.5 1.5 0 0 1 10 6.5v4A1.5 1.5 0 0 1 8.5 12h-7A1.5 1.5 0 0 1 0 10.5v-4A1.5 1.5 0 0 1 1.5 5H2zm1.3 0h3.4V3.5a1.7 1.7 0 0 0-3.4 0V5z"/></svg>'
    body = (eyebrow("Professional plan · $35/month", 120) +
            f'<div class="abs h" style="left:90px;top:186px;font-size:84px">{lines(["For [$6 more],", ("your own domain.", "fog")], 0.15, 0.08)}</div>'
            f'<div class="addr fade" style="--d:.6s">{lock}<span class="a1">yourbusiness<b>.stationbyte.com</b></span>'
            f'<span class="a2">yourbusiness<b style="color:{SIGNAL_INK};font-weight:500">.com</b></span></div>'
            f'<div class="tag mono t1" style="color:{FOG}">Essential</div><div class="tag mono t2" style="color:{SIGNAL_INK}">Professional · registered in your name</div>'
            + rows + footer("3 / 5"))
    slides.append((page("car2-3", CW, CH, css, body), 6.5))

    rcss, rows = row_list(["No setup fee for the website itself", "First monthly payment only after you approve your live site",
                           "12-month minimum, then month to month", "Cancel early: the remaining months are paid in monthly installments",
                           "US sales tax may apply depending on your state"], 430, d0=1.0, size=33, pad=24, gap=20,
                          icon=["check", "check", "info", "info", "info"])
    body = (eyebrow("The terms, in plain words", 120) +
            f'<div class="abs h" style="left:90px;top:186px;font-size:88px">{lines(["[No setup fee.]", ("12-month minimum.", "fog")], 0.15, 0.08)}</div>'
            + rows + footer("4 / 5"))
    slides.append((page("car2-4", CW, CH, rcss, body), 7.0))
    slides.append(cta_slide("car2-5"))
    return slides


def chat_css():
    return f"""
.chat{{position:absolute;left:90px;top:640px;width:900px;height:560px;border-radius:34px;background:{GRAPHITE};box-shadow:inset 0 0 0 2px {EDGE};overflow:hidden}}
.chat .top{{display:flex;align-items:center;gap:18px;padding:24px 30px;border-bottom:2px solid {EDGE};font-size:28px;font-weight:600}}
.chat .top .av{{width:54px;height:54px;border-radius:50%;background:{INK};display:grid;place-items:center}}
.chat .top small{{display:block;font-size:22px;font-weight:400;color:{FOG};margin-top:4px}}
.bub{{position:absolute;max-width:640px;font-size:30px;line-height:1.3;padding:20px 26px;border-radius:26px}}
.bin{{left:30px;background:#232327;border-bottom-left-radius:8px}}
.bout{{right:30px;background:{SIGNAL};border-bottom-right-radius:8px}}
.lnk{{position:absolute;left:30px;border-radius:22px;overflow:hidden;background:#232327}}
.lnk .cap{{padding:14px 20px;font-size:24px;color:{FOG}}}
.lnk .cap b{{color:{PAPER};font-weight:600}}
"""


def step_head(n, title, body_text, top=420, d=0.35):
    return (f'<div class="abs" style="left:90px;top:{top}px;width:900px">'
            f'<div class="mono rise" style="font-size:30px;color:{SIGNAL_INK};--d:{d}s">Step {n} of 4</div>'
            f'<div class="h" style="font-size:64px;margin-top:14px">{rich(title, d + .1, 0.07)}</div>'
            f'<div class="fog rise" style="font-size:34px;line-height:1.35;margin-top:16px;--d:{d + .5}s">{esc(body_text)}</div></div>')


def car4():
    """How it works: the 4 steps from /websites (pages.websites.steps), plus CTA."""
    slides = []
    avatar = f'<span class="av">{brand.mark_svg(30)}</span>'
    chat_top = f'<div class="top">{avatar}<div>Pablo · StationByte<small>WhatsApp</small></div></div>'
    d, ev = take("reformas-c-desk")
    # link preview: a live desktop take of a demo inside the chat, scaled into a 16:10 card
    fit = 460 / ev["size"][0]
    vid = (f'<div style="width:460px;height:272px;overflow:hidden;position:relative"><video src="{(d / "raw.mp4").as_uri()}" data-start="0" data-from="0.6" muted '
           f'style="width:{ev["size"][0]}px;height:{ev["size"][1]}px;transform:scale({fit:.4f});transform-origin:0 0;display:block"></video></div>')
    css = chat_css() + ".s1b{top:118px;max-width:820px}.s1l{top:214px}"
    body = (eyebrow("How it works · 4 steps", 120) +
            f'<div class="still"><div class="abs h" style="left:90px;top:186px;font-size:72px">{lines(["From example", ("to live site.", "fog")], 0.1, 0.08)}</div>'
            + step_head(1, "See your example", "We send you an example website made for your business. No commitment.", top=380, d=0.5) + '</div>'
            + f'<div class="chat" style="top:640px;height:550px">{chat_top}'
            f'<div class="bub bin s1b">Here’s the example we made for your business:</div>'
            f'<div class="lnk s1l">{vid}<div class="cap"><b>Example site</b> · salalremodeling.com</div></div></div>'
            + brand.chip("EXAMPLE", 136, 870, 20) + footer("Swipe →"))
    slides.append((page("car4-1", CW, CH, css, body), 7.0))

    files = ["Logo", "Photos", "Services", "Areas"]
    file_html = "".join(f'<span class="file pop" style="--d:{1.9 + k * .22:.2f}s"><i></i>{f}</span>' for k, f in enumerate(files))
    css = chat_css() + f""".s2a{{top:120px}}.s2b{{top:236px}}
.files{{position:absolute;right:30px;top:340px;display:flex;gap:14px;flex-wrap:wrap;justify-content:flex-end;width:820px}}
.file{{display:inline-flex;align-items:center;gap:12px;font-size:28px;padding:16px 22px;border-radius:18px;background:#2b2f6b;box-shadow:inset 0 0 0 2px {SIGNAL}}}
.file i{{width:22px;height:26px;border-radius:5px;background:{SIGNAL_INK};display:block}}"""
    body = (eyebrow("How it works", 120) +
            step_head(2, "Say yes on [WhatsApp]", "Send your logo, a few photos of your work, your services, and the areas you serve.", top=190, d=0.15)
            + f'<div class="chat rise" style="top:640px;height:480px;--d:.6s">{chat_top}'
            f'<div class="bub bin s2a fade" style="--d:.8s;opacity:.55">Here’s the example we made for your business:</div>'
            f'<div class="bub bout s2b pop" style="--d:1.3s">Looks great. Let’s do it.</div>'
            f'<div class="files">{file_html}</div></div>' + footer("2 / 5"))
    slides.append((page("car4-2", CW, CH, css, body), 6.0))

    css = f"""
.ring{{position:absolute;left:90px;top:600px;width:420px;height:420px}}
.ring circle{{fill:none;stroke-width:26}}
.ring .bg{{stroke:{GRAPHITE}}}
.ring .fg{{stroke:{SIGNAL};stroke-linecap:round;stroke-dasharray:1131;stroke-dashoffset:1131;transform:rotate(-90deg);transform-origin:50% 50%;
  animation:fill 2.2s cubic-bezier(.65,0,.35,1) .8s both}}
@keyframes fill{{to{{stroke-dashoffset:0}}}}
.ringtxt{{position:absolute;left:90px;top:600px;width:420px;height:420px;display:flex;flex-direction:column;align-items:center;justify-content:center}}
.live{{position:absolute;left:580px;top:700px;display:flex;flex-direction:column;gap:22px}}
.livepill{{display:inline-flex;align-items:center;gap:16px;font-size:48px;font-weight:600;padding:18px 32px;border-radius:999px;background:{SIGNAL}}}
.livepill i{{width:20px;height:20px;border-radius:50%;background:{PAPER};display:block;animation:blink 1.2s ease-in-out 3.2s infinite}}
@keyframes blink{{50%{{opacity:.25}}}}
"""
    body = (eyebrow("How it works", 120) +
            step_head(3, "Live in [48 hours]", "We tailor it to your brand and launch it. You get a link to share.", top=190, d=0.15)
            + '<svg class="ring" viewBox="0 0 420 420"><circle class="bg" cx="210" cy="210" r="180"/><circle class="fg" cx="210" cy="210" r="180"/></svg>'
            f'<div class="ringtxt"><div class="h" style="font-size:110px">48</div><div class="mono" style="font-size:28px;color:{FOG};margin-top:6px">hours</div></div>'
            f'<div class="live"><div class="pop" style="--d:3.0s"><span class="livepill"><i></i>Live</span></div>'
            f'<div class="fog fade" style="font-size:30px;line-height:1.4;--d:3.3s;width:410px">48 business hours from when we get your logo and photos.</div></div>'
            + footer("3 / 5"))
    slides.append((page("car4-3", CW, CH, css, body), 6.0))

    rcss, rows = row_list(["Hosting and security", "One change every month", "Backups"], 560, d0=1.2, size=44, pad=36, gap=28)
    body = (eyebrow("How it works", 120) +
            step_head(4, "We take care of it", "Hosting, security, and one change a month. Add extras anytime.", top=190, d=0.15) + rows
            + f'<div class="abs fog fade" style="left:90px;top:1010px;font-size:30px;--d:2.6s">Extras are one-time payments. They never raise your monthly fee.</div>'
            + footer("4 / 5"))
    slides.append((page("car4-4", CW, CH, rcss, body), 6.0))
    slides.append(cta_slide("car4-5"))
    return slides


PROMISES = [
    ("No hidden fees", "Every price is shown before you choose. Your first monthly payment isn’t due until your site is live and you’ve approved it.", "tag"),
    ("Live in 48 hours", "48 business hours from when we get your logo and photos. If we design your logo, the site goes live once you approve it.", "clock"),
    ("Your own domain", "Included with Professional and the pack, registered in your name. If you ever leave, you keep it.", "globe"),
    ("One person, on WhatsApp", "You always deal with the same person. No call centers.", "chat"),
]
PICON = {
    "tag": '<path d="M40 110 L110 40 H190 V120 L120 190 Z" /><circle cx="155" cy="75" r="14" fill="#3046FF" stroke="none"/>',
    "clock": '<circle cx="115" cy="115" r="80"/><path d="M115 70 V115 L148 136"/>',
    "globe": '<circle cx="115" cy="115" r="80"/><path d="M35 115 H195 M115 35 C80 75 80 155 115 195 M115 35 C150 75 150 155 115 195"/>',
    "chat": '<path d="M45 55 H185 A20 20 0 0 1 205 75 V145 A20 20 0 0 1 185 165 H95 L55 200 V165 H45 A20 20 0 0 1 25 145 V75 A20 20 0 0 1 45 55 Z"/><circle cx="80" cy="110" r="9" fill="#F6F6F4" stroke="none"/><circle cx="115" cy="110" r="9" fill="#3046FF" stroke="none"/><circle cx="150" cy="110" r="9" fill="#F6F6F4" stroke="none"/>',
}


def car6():
    """Our promises: the 4 promises from pages.websites.promises, plus CTA."""
    slides = []
    css = f"""
.pic{{position:absolute;right:90px;width:230px;height:230px;animation:pop 700ms cubic-bezier(.34,1.56,.64,1) var(--d) both}}
.pic svg{{width:100%;height:100%;fill:none;stroke:{PAPER};stroke-width:12;stroke-linecap:round;stroke-linejoin:round}}
.num{{position:absolute;left:90px;font-family:'Geist Mono',monospace;font-weight:500;color:{SIGNAL_INK};letter-spacing:.04em}}
.dots{{position:absolute;left:90px;display:flex;gap:12px}}
.dots i{{width:46px;height:8px;border-radius:4px;background:{EDGE};display:block}}
.dots i.on{{background:{SIGNAL}}}
"""
    for k, (title, body_text, icon) in enumerate(PROMISES):
        cover = k == 0
        top = 430 if cover else 300
        dots = "".join(f'<i class="{"on" if j == k else ""}"></i>' for j in range(4))
        head = (f'<div class="abs h still" style="left:90px;top:186px;font-size:120px">{rich("Our promises.", 0.1, 0.1)}</div>' if cover else "")
        hl = {"One person, on WhatsApp": "One person, on [WhatsApp]"}.get(title, "[" + title + "]")
        two = len(title) > 18
        title_top = top + (70 if cover else 100)
        body_top = title_top + (130 if cover else 140) + (110 if two else 0) + 40
        b = (eyebrow("Websites for local businesses" if cover else "Our promises", 120) + head +
             f'<div class="num rise" style="top:{top}px;font-size:{40 if cover else 60}px;--d:{-1 if cover else 0.15}s">{k + 1:02d} / 04</div>'
             f'<div class="abs h" style="left:90px;top:{title_top}px;width:900px;font-size:{96 if cover else 104}px;line-height:1.1">'
             f'{rich(hl, -1.5 if cover else 0.3, 0.08)}</div>'
             f'<div class="abs fog rise" style="left:90px;top:{body_top}px;width:880px;font-size:42px;line-height:1.38;--d:{1.3 if cover else 1.0}s">{esc(body_text)}</div>'
             f'<div class="pic" style="top:{860 if not cover else 900}px;--d:{1.6 if cover else 1.3}s"><svg viewBox="0 0 230 230">{PICON[icon]}</svg></div>'
             f'<div class="dots fade" style="top:1100px;--d:.4s">{dots}</div>'
             + footer("Swipe →" if cover else f"{k + 1} / 5"))
        slides.append((page(f"car6-{k + 1}", CW, CH, css, b), 6.5 if cover else 6.0))
    slides.append(cta_slide("car6-5"))
    return slides


# ------------------------------------------------------------------------------------------------ LinkedIn
STAGES = [
    ("01", "Discover", "Scope, risks and what done looks like"),
    ("02", "Design", "A prototype you can tap through"),
    ("03", "Build", "Weekly releases to a staging link"),
    ("04", "Operate", "Launch, monitoring, iteration"),
]
LI_CSS = f"""
.li{{position:relative;width:1080px;height:1350px;overflow:hidden;background:{INK}}}
.li .ey{{position:absolute;left:96px;top:120px;font-size:24px}}
.li .foot{{position:absolute;left:96px;right:96px;bottom:96px;display:flex;justify-content:space-between;align-items:center;font-size:22px;color:{FOG}}}
.stg{{position:absolute;left:96px;width:888px;height:118px;border-top:1px solid {EDGE};display:flex;align-items:center;gap:36px}}
.stg .n{{font-family:'Geist Mono',monospace;font-size:26px;color:{SIGNAL_INK};width:56px}}
.stg b{{font-weight:600;font-size:40px;letter-spacing:-.02em;width:230px}}
.stg span{{font-size:28px;color:{FOG}}}
.track{{position:absolute;left:96px;top:200px;width:888px;display:flex;gap:12px}}
.track div{{flex:1;padding-top:18px;border-top:3px solid {EDGE};font-family:'Geist Mono',monospace;font-size:20px;letter-spacing:.08em;color:{FOG};text-transform:uppercase}}
.track div.on{{border-color:{SIGNAL};color:{PAPER}}}
.li h2{{position:absolute;left:96px;margin:0;font-weight:600;letter-spacing:-.035em;line-height:1.04}}
.li .lede{{position:absolute;left:96px;width:860px;font-size:36px;line-height:1.4;color:{PAPER}}}
.li .lbl{{position:absolute;left:96px;font-family:'Geist Mono',monospace;font-size:22px;letter-spacing:.12em;color:{SIGNAL_INK};text-transform:uppercase}}
.li .txt{{position:absolute;left:96px;width:860px;font-size:30px;line-height:1.45;color:{FOG}}}
.li ul{{position:absolute;left:96px;width:888px;margin:0;padding:0;list-style:none}}
.li li{{display:flex;gap:24px;align-items:baseline;font-size:31px;line-height:1.35;padding:18px 0;border-top:1px solid {EDGE}}}
.li li::before{{content:"";flex:none;width:12px;height:12px;border-radius:3px;background:{SIGNAL};transform:translateY(-4px)}}
.slow{{animation:slow 1400ms cubic-bezier(.22,1,.36,1) var(--d,0s) both}}
@keyframes slow{{from{{opacity:0;transform:translateY(28px)}}to{{opacity:1;transform:none}}}}
.line{{position:absolute;height:1px;background:{EDGE};transform-origin:0 50%;animation:linein 1600ms cubic-bezier(.65,0,.35,1) var(--d,0s) both}}
@keyframes linein{{from{{transform:scaleX(0)}}to{{transform:scaleX(1)}}}}
"""


def li_cover(animated: bool) -> str:
    rows = ""
    for i, (n, t, d) in enumerate(STAGES):
        st = f"top:{620 + i * 130}px;" + (f"--d:{1.6 + i * .35:.2f}s" if animated else "")
        rows += f'<div class="stg{" slow" if animated else ""}" style="{st}"><span class="n">{n}</span><b>{t}</b><span>{d}</span></div>'
    line = f'<div class="line" style="left:96px;top:{620 + 4 * 130}px;width:888px;--d:3.2s"></div>' if animated else \
        f'<div style="position:absolute;left:96px;top:{620 + 4 * 130}px;width:888px;height:1px;background:{EDGE}"></div>'
    cls = lambda d: f'class="slow" style="--d:{d}s"' if animated else ""  # noqa: E731
    return (f'<div class="li"><div class="ey eyebrow">How we build · StationByte</div>'
            f'<h2 style="top:200px;font-size:84px"><div {cls(0.4)}>From idea to running</div><div class="fog"><span {cls(0.7)}>software in four stages.</span></div></h2>'
            f'<div class="lede fog" style="top:440px;font-size:32px"><span {cls(1.1)}>How a product goes from first conversation to production, and who does what at each step.</span></div>'
            f'{rows}{line}'
            f'<div class="foot"><span>{brand.mark_svg(40)}</span><span class="mono" style="letter-spacing:.12em">Swipe →</span></div></div>')


def li_doc_pages():
    msgs = json.loads((brand.REPO / "messages/en.json").read_text())
    proc = msgs["process"]
    pages = [li_cover(False)]
    for i, st in enumerate(proc["stages"]):
        track = "".join(f'<div class="{"on" if j == i else ""}">{STAGES[j][0]} {STAGES[j][1]}</div>' for j in range(4))
        gets = "".join(f"<li>{esc(g)}</li>" for g in st["get"])
        pages.append(
            f'<div class="li"><div class="ey eyebrow">Stage {i + 1} of 4</div><div class="track">{track}</div>'
            f'<h2 style="top:300px;font-size:120px">{esc(st["title"])}.</h2>'
            f'<div class="lede" style="top:455px">{esc(st["body"])}</div>'
            f'<div class="lbl" style="top:640px">What happens</div><div class="txt" style="top:684px">{esc(st["happens"])}</div>'
            f'<div class="lbl" style="top:880px">What you get</div><ul style="top:922px">{gets}</ul>'
            f'<div class="foot"><span>{brand.mark_svg(40)}</span><span class="mono" style="letter-spacing:.12em">{i + 2} / 7</span></div></div>')
    rh = "".join(f'<li><span><b style="color:{PAPER};font-weight:600">{esc(r["when"])}.</b> {esc(r["what"])}</span></li>' for r in proc["rhythm"])
    pages.append(
        f'<div class="li"><div class="ey eyebrow">Every week of a build</div>'
        f'<h2 style="top:200px;font-size:92px">A rhythm you<div class="fog">can plan around.</div></h2>'
        f'<ul style="top:520px">{rh}</ul>'
        f'<div class="lbl" style="top:1000px">What we need from you</div><div class="txt" style="top:1044px">{esc(proc["stages"][2]["need"])}</div>'
        f'<div class="foot"><span>{brand.mark_svg(40)}</span><span class="mono" style="letter-spacing:.12em">6 / 7</span></div></div>')
    ag = "".join(f'<li><span><b style="color:{PAPER};font-weight:600">{esc(a["title"])}.</b> {esc(a["body"])}</span></li>' for a in proc["agreements"])
    pages.append(
        f'<div class="li"><div class="ey eyebrow">What stays yours</div>'
        f'<h2 style="top:200px;font-size:92px">Your accounts,<div class="fog">your code.</div></h2>'
        f'<ul style="top:500px">{ag}</ul>'
        f'<div class="lbl" style="top:1010px">Read the full process</div>'
        f'<div style="position:absolute;left:96px;top:1052px;font-size:44px;font-weight:600;letter-spacing:-.02em">stationbyte.com/process</div>'
        f'<div class="foot"><span>{brand.logo_svg(40)}</span><span class="mono" style="letter-spacing:.12em">7 / 7</span></div></div>')
    return pages


def li7():
    pages = li_doc_pages()
    doc_css = LI_CSS + "@page{size:1080px 1350px;margin:0}.li{page-break-after:always;break-after:page}"
    doc = page("li7-document", 1080, 1350, doc_css + "html,body{height:auto!important;overflow:visible!important}", "".join(pages))
    cover = page("li7-cover", 1080, 1350, LI_CSS, li_cover(True))
    return doc, len(pages), cover


def li8():
    """Calenspot case study, premium: the booking flow as a diagram with one booking travelling through it. ~20 s."""
    T = 20.0
    steps = [("Choose a service", "From a link in a bio, a Google profile, or a website."),
             ("Pick a free time", "Only real free slots show, from each person’s hours and bookings."),
             ("Booked", "Confirmed right away. On paid plans it lands in Google Calendar."),
             ("Reminded", "Email 24 hours and 1 hour before. WhatsApp on paid plans.")]
    notes = [("Billing tested like it’s money, because it is", "Checkout, plan changes, and failed payments are covered by end-to-end tests."),
             ("One codebase for the app", "The web app and the iPhone, iPad, and Android apps share one cross-platform codebase."),
             ("Self-serve from the first minute", "A business creates its booking page, adds services and shares the link on its own.")]
    y0, gap = 560, 172
    nodes = "".join(
        f'<div class="node" style="top:{y0 + i * gap}px"><i class="dot" style="--d:{4.0 + i * 1.4:.2f}s"></i>'
        f'<div class="nt slow" style="--d:{2.6 + i * .25:.2f}s"><b>{esc(t)}</b><span>{esc(d)}</span></div></div>'
        for i, (t, d) in enumerate(steps))
    note_html = "".join(
        f'<div class="note slow" style="top:{560 + i * 190}px;--d:{12.0 + i * .5:.2f}s"><span class="n">{i + 1:02d}</span><div><b>{esc(t)}</b><span>{esc(d)}</span></div></div>'
        for i, (t, d) in enumerate(notes))
    css = LI_CSS + f"""
.rail{{position:absolute;left:118px;top:{y0 + 22}px;width:2px;height:{gap * 3}px;background:{EDGE};transform-origin:50% 0;animation:railin 1800ms cubic-bezier(.65,0,.35,1) 2.4s both}}
@keyframes railin{{from{{transform:scaleY(0)}}to{{transform:scaleY(1)}}}}
.runner{{position:absolute;left:111px;top:{y0 + 15}px;width:16px;height:16px;border-radius:50%;background:{SIGNAL};box-shadow:0 0 0 8px rgba(48,70,255,.18),0 0 30px rgba(48,70,255,.7);
  animation:run 4.2s linear 4.0s both}}
@keyframes run{{0%{{opacity:0;transform:translateY(0)}}4%{{opacity:1}}100%{{opacity:1;transform:translateY({gap * 3}px)}}}}
.node{{position:absolute;left:96px;width:888px}}
.node .dot{{position:absolute;left:10px;top:12px;width:24px;height:24px;border-radius:50%;background:{INK};box-shadow:inset 0 0 0 2px {FOG};animation:lit 600ms ease var(--d) both}}
@keyframes lit{{from{{background:{INK};box-shadow:inset 0 0 0 2px {EDGE}}}to{{background:{SIGNAL};box-shadow:inset 0 0 0 2px {SIGNAL}}}}}
.nt{{position:absolute;left:80px;top:0;width:800px}}
.nt b{{display:block;font-size:42px;font-weight:600;letter-spacing:-.02em}}
.nt span{{display:block;font-size:28px;color:{FOG};margin-top:8px;line-height:1.35}}
.note{{position:absolute;left:96px;width:888px;display:flex;gap:36px;border-top:1px solid {EDGE};padding-top:30px}}
.note .n{{font-family:'Geist Mono',monospace;font-size:26px;color:{SIGNAL_INK};width:50px;padding-top:6px}}
.note b{{display:block;font-size:38px;font-weight:600;letter-spacing:-.02em;line-height:1.15}}
.note span{{display:block;font-size:28px;color:{FOG};margin-top:10px;line-height:1.4}}
.ph1,.ph2,.ph3{{position:absolute;inset:0}}
{render.windows_css({".ph1": (0, 11.4), ".ph2": (11.3, 16.6), ".ph3": (16.5, T)}, T, fade=0.6)}
"""
    body = f"""<div class="li">
<div class="ey eyebrow">Case study · Calenspot</div>
<h2 style="top:200px;font-size:96px"><div class="slow" style="--d:.4s">Booking that</div><div class="fog"><span class="slow" style="--d:.75s">runs itself.</span></div></h2>
<div class="ph1">
  <div class="lede fog" style="top:430px;font-size:32px"><span class="slow" style="--d:1.3s">Online booking for service businesses. We designed, built, and run it.</span></div>
  <div class="rail"></div>{nodes}<div class="runner"></div>
</div>
<div class="ph2"><div class="lbl" style="top:470px">How it’s built</div>{note_html}</div>
<div class="ph3">
  <div class="lede" style="top:500px;font-size:40px;line-height:1.35"><span class="slow" style="--d:16.8s">Web app and booking pages, plus apps for iPhone, iPad, and Android. From the database to the reminders.</span></div>
  <div class="lbl" style="top:800px"><span class="slow" style="--d:17.4s">Live at</span></div>
  <div style="position:absolute;left:96px;top:840px;font-size:60px;font-weight:600;letter-spacing:-.03em"><span class="slow" style="--d:17.6s;display:inline-block">calenspot.com</span></div>
  <div class="txt" style="top:960px"><span class="slow" style="--d:18.0s">Designed, built, and run by StationByte.</span></div>
</div>
<div class="foot"><span>{brand.logo_svg(36)}</span><span class="mono" style="letter-spacing:.12em">stationbyte.com/work</span></div>
</div>"""
    return page("li8-calenspot", 1080, 1350, css, body), T


# ------------------------------------------------------------------------------------------------ build
def still(pg, out_png, w, h, t):
    render.render_still(pg, out_png, w, h, t=t)


def chip_check(t0, t1, x, y, size):
    """Where the EXAMPLE chip sits (inside its pill, so only the chip's own text is read) and when footage is on screen."""
    return {"t0": round(t0, 2), "t1": round(t1, 2), "region": [round(x + size * .35), round(y + size * .2), round(size * 5.9), round(size * 1.5)]}


def build(what):
    """Render the chosen items. Each item writes its entry in out/.../manifest.json: files, the windows where demo
    footage is on screen with the EXAMPLE chip's region, and the text expected on screen at chosen times (QA)."""
    mf_path = OUT / "manifest.json"
    manifest = json.loads(mf_path.read_text()) if mf_path.exists() else {}
    rel = lambda p: str(Path(p).relative_to(brand.REPO))  # noqa: E731
    if "reel1" in what:
        pg, T, meta = reel1()
        d = OUT / "01-reel-no-hidden-fees"
        d.mkdir(parents=True, exist_ok=True)
        mp4 = render.render_video(pg, d / "reel-no-hidden-fees.1080x1920.mp4", 1080, 1920, T)
        still(pg, d / "cover.png", 1080, 1920, meta["cover_t"])
        manifest["W50-01"] = {"kind": "reel", "files": [rel(mp4), rel(d / "cover.png")], "duration": T,
                              "chips": {rel(mp4): [chip_check(8.4, 13.2, 96, 742, 26)]},
                              "ocr": {rel(mp4): [(1.8, ["StationByte"]),
                                                 (7.6, ["Websites for local businesses", "Your website.", "No hidden fees.", "Live in 48 hours", "From $29/month"]),
                                                 (12.0, ["Example site · Remodeling", "Built with your logo,", "photos and services."]),
                                                 (16.3, ["Your website.", "No hidden fees.", "stationbyte.com/websites", "Live in 48 hours · From $29/month"])]}}
    if "reel3" in what:
        pg, T, meta = reel3()
        d = OUT / "03-reel-plumber-tour"
        d.mkdir(parents=True, exist_ok=True)
        mp4 = render.render_video(pg, d / "reel-plumber-tour.1080x1920.mp4", 1080, 1920, T)
        still(pg, d / "cover.png", 1080, 1920, meta["cover_t"])
        (d / "timeline.json").write_text(json.dumps(dict(meta, total=T), indent=2, ensure_ascii=False))
        checks = [(2.0, ["Quick tour · Example site", "A plumber’s website,", "live in 48 hours."])]
        checks += [(round(b - 0.35, 2), [eb, tx]) for a, b, eb, tx in meta["captions"]]
        checks += [(round(T - 0.3, 2), ["Want yours", "live this week?", "stationbyte.com/websites", "From $29/month · No hidden fees"])]
        manifest["W50-03"] = {"kind": "reel", "files": [rel(mp4), rel(d / "cover.png")], "duration": T,
                              "chips": {rel(mp4): [chip_check(1.0, meta["clip_end"], 196, 720, 26)]}, "ocr": {rel(mp4): checks}}
    if "reel5" in what:
        pg, T, meta = reel5()
        d = OUT / "05-reel-pick-a-look"
        d.mkdir(parents=True, exist_ok=True)
        mp4 = render.render_video(pg, d / "reel-pick-a-look.1080x1920.mp4", 1080, 1920, T)
        still(pg, d / "cover.png", 1080, 1920, meta["cover_t"])
        ocr = [(4.6, ["Pick a look.", "We make it yours.", "Design 1", "Ledgerline Remodeling · Austin"]),
               (9.6, ["Design 2", "Tabby & Pine · Charleston"]), (14.5, ["Design 3", "Salal Remodeling · Portland"]),
               (19.9, ["Three designs per trade", "Your name, logo,", "colors and photos.", "Live in 48 hours.", "stationbyte.com/websites",
                       "Live demos: stationbyte.com/demos"])]
        manifest["W50-05"] = {"kind": "reel", "files": [rel(mp4), rel(d / "cover.png")], "duration": T,
                              "chips": {rel(mp4): [chip_check(2.0, 16.5, 96, 702, 26)]}, "ocr": {rel(mp4): ocr}}
    car_text = {
        "car2": [["Websites for local businesses", "What a $29/month", "website includes", "(and what it doesn’t)."],
                 ["Essential plan", "$29/month includes", "Full website with your logo, colors, and photos", "Call and WhatsApp buttons",
                  "Estimate request form", "Hosting, SSL certificate, and legal pages", "One small change every month"],
                 ["Professional plan · $35/month", "For $6 more,", "your own domain.", "yourbusiness.com", "Your own domain, in your name",
                  "Domain renewal included"],
                 ["No setup fee.", "12-month minimum.", "No setup fee for the website itself", "12-month minimum, then month to month",
                  "US sales tax may apply depending on your state"],
                 ["Want yours", "live this week?", "stationbyte.com/websites", "From $29/month · Live in 48 hours"]],
        "car4": [["How it works · 4 steps", "From example", "to live site.", "See your example", "Here’s the example we made for your business:"],
                 ["Say yes on WhatsApp", "Looks great. Let’s do it.", "Logo", "Photos", "Services", "Areas"],
                 ["Live in 48 hours", "We tailor it to your brand and launch it.", "Live", "48 business hours from when we get your logo and photos."],
                 ["We take care of it", "Hosting and security", "One change every month", "Backups"],
                 ["Want yours", "live this week?", "stationbyte.com/websites"]],
        "car6": [["Our promises.", "No hidden fees", "Every price is shown before you choose."],
                 ["Live in 48 hours", "48 business hours from when we get your logo and photos."],
                 ["Your own domain", "registered in your name. If you ever leave, you keep it."],
                 ["One person, on", "WhatsApp", "You always deal with the same person. No call centers."],
                 ["Want yours", "live this week?", "stationbyte.com/websites"]],
    }
    car_chips = {"car2": {1: (0.0, 6.8, 96, 584, 22)}, "car4": {1: (0.0, 6.8, 136, 870, 20)}, "car6": {}}
    ids = {"car2": "W50-02", "car4": "W50-04", "car6": "W50-06"}
    for key, fn, folder in (("car2", car2, "02-carousel-what-29-includes"), ("car4", car4, "04-carousel-how-it-works"),
                            ("car6", car6, "06-carousel-our-promises")):
        if key in what:
            d = OUT / folder
            d.mkdir(parents=True, exist_ok=True)
            entry = {"kind": "carousel", "files": [], "chips": {}, "ocr": {}, "durations": []}
            for i, (pg, T) in enumerate(fn(), 1):
                mp4 = render.render_video(pg, d / f"slide-{i}.1080x1350.mp4", 1080, 1350, T)
                still(pg, d / f"slide-{i}.png", 1080, 1350, round(T - 0.2, 2))
                entry["files"] += [rel(mp4), rel(d / f"slide-{i}.png")]
                entry["durations"].append(T)
                entry["ocr"][rel(mp4)] = [(round(T - 0.2, 2), car_text[key][i - 1])]
                if i in car_chips[key]:
                    entry["chips"][rel(mp4)] = [chip_check(*car_chips[key][i])]
                print("ok", key, "slide", i, T, flush=True)
            manifest[ids[key]] = entry
    if "li7" in what:
        doc, n, cover = li7()
        d = OUT / "07-linkedin-document-four-stages"
        d.mkdir(parents=True, exist_ok=True)
        pdf = render.render_pdf(doc, d / "from-idea-to-running-software.1080x1350.pdf", 1080, 1350)
        mp4 = render.render_video(cover, d / "cover.1080x1350.mp4", 1080, 1350, 8.0)
        still(cover, d / "cover.png", 1080, 1350, 7.8)
        manifest["W50-07"] = {"kind": "linkedin-document", "files": [rel(pdf), rel(mp4), rel(d / "cover.png")], "pages": n,
                              "chips": {}, "ocr": {rel(mp4): [(7.8, ["How we build · StationByte", "From idea to running", "software in four stages.",
                                                                      "Discover", "Design", "Build", "Operate"])]},
                              "pdf_text": ["From idea to running", "Discover.", "Design.", "Build.", "Operate.", "A rhythm you",
                                           "Your accounts,", "stationbyte.com/process"]}
    if "li8" in what:
        pg, T = li8()
        d = OUT / "08-linkedin-calenspot-case"
        d.mkdir(parents=True, exist_ok=True)
        mp4 = render.render_video(pg, d / "calenspot-booking-that-runs-itself.1080x1350.mp4", 1080, 1350, T)
        still(pg, d / "poster.png", 1080, 1350, 10.2)
        manifest["W50-08"] = {"kind": "linkedin-video", "files": [rel(mp4), rel(d / "poster.png")], "duration": T, "chips": {},
                              "ocr": {rel(mp4): [(10.2, ["Case study · Calenspot", "Booking that", "runs itself.", "Choose a service", "Pick a free time",
                                                         "Booked", "Reminded"]),
                                                 (16.0, ["How it’s built", "Billing tested like it’s money, because it is", "One codebase for the app",
                                                         "Self-serve from the first minute"]),
                                                 (19.8, ["Live at", "calenspot.com", "Designed, built, and run by StationByte."])]}}
    mf_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False))
    return manifest


ALL = ["reel1", "car2", "reel3", "car4", "reel5", "car6", "li7", "li8"]

if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    what = ALL if (not args or "all" in args) else args
    if "--retake" in sys.argv or "all" in args or not args:
        import takes
        takes.ensure(retake="--retake" in sys.argv)
    if any(w in ALL for w in what):
        build(what)
    if "all" in args or not args:
        import qa
        qa.main()
    if "all" in args or "batch" in args or not args:
        import batch
        batch.write()
