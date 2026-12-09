"""Brand tokens and HTML snippets shared by every scene (same values as marketing/social/brand-kit/build.mjs)."""
from __future__ import annotations

from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
FONTS = REPO / "node_modules/geist/dist/fonts"
BRAND = REPO / "public/brand"

INK, GRAPHITE, EDGE, FOG = "#0A0A0B", "#161618", "#26262A", "#A1A1AA"
PAPER, SIGNAL, SIGNAL_INK = "#F6F6F4", "#3046FF", "#7C8CFF"


def font_css() -> str:
    """@font-face rules for Geist and Geist Mono from the repo's node_modules (no network)."""
    sans = (FONTS / "geist-sans/Geist-Variable.woff2").as_uri()
    mono = (FONTS / "geist-mono/GeistMono-Variable.woff2").as_uri()
    return (f"@font-face{{font-family:Geist;src:url('{sans}') format('woff2');font-weight:100 900}}"
            f"@font-face{{font-family:'Geist Mono';src:url('{mono}') format('woff2');font-weight:100 900}}")


BASE_CSS = f"""
*{{box-sizing:border-box}}
html,body{{margin:0;overflow:hidden;background:{INK};color:{PAPER};font-family:Geist,system-ui,sans-serif;
  -webkit-font-smoothing:antialiased;text-rendering:geometricPrecision;font-feature-settings:"ss01"}}
.abs{{position:absolute}}
.mono{{font-family:'Geist Mono',ui-monospace,monospace;font-weight:500;letter-spacing:.12em;text-transform:uppercase}}
.eyebrow{{font-family:'Geist Mono',ui-monospace,monospace;font-weight:500;letter-spacing:.12em;color:{SIGNAL_INK};text-transform:uppercase}}
.h{{font-weight:600;letter-spacing:-.03em;line-height:1.06}}
.fog{{color:{FOG}}}
.hl{{position:relative;display:inline-block;padding:0 .16em;margin:0 -.04em;z-index:0;white-space:nowrap}}
.hl::before{{content:"";position:absolute;inset:.04em 0 -.02em 0;background:{SIGNAL};border-radius:.12em;z-index:-1;
  transform-origin:0 50%;animation:hlwipe 520ms cubic-bezier(.65,0,.35,1) var(--d,0s) both}}
@keyframes hlwipe{{from{{transform:scaleX(0)}}to{{transform:scaleX(1)}}}}
.chip{{position:absolute;z-index:30;font-family:'Geist Mono',ui-monospace,monospace;font-weight:500;letter-spacing:.08em;
  color:{PAPER};background:rgba(10,10,11,.86);border-radius:999px;white-space:nowrap;line-height:1;
  box-shadow:0 0 0 1px rgba(246,246,244,.14)}}
/* motion primitives: every animation is paused and stepped by the renderer, so delays are exact */
.rise{{animation:rise 700ms cubic-bezier(.16,1,.3,1) var(--d,0s) both}}
@keyframes rise{{from{{opacity:0;transform:translateY(46px)}}to{{opacity:1;transform:none}}}}
.fade{{animation:fade 600ms cubic-bezier(.4,0,.2,1) var(--d,0s) both}}
@keyframes fade{{from{{opacity:0}}to{{opacity:1}}}}
.pop{{animation:pop 520ms cubic-bezier(.34,1.56,.64,1) var(--d,0s) both}}
@keyframes pop{{from{{opacity:0;transform:scale(.6)}}to{{opacity:1;transform:none}}}}
.slidein{{animation:slidein 640ms cubic-bezier(.16,1,.3,1) var(--d,0s) both}}
@keyframes slidein{{from{{opacity:0;transform:translateX(-70px)}}to{{opacity:1;transform:none}}}}
.still,.still *,.still *::before{{animation:none!important}}
.word{{display:inline-block;animation:word 620ms cubic-bezier(.16,1,.3,1) var(--d,0s) both}}
@keyframes word{{from{{opacity:0;transform:translateY(.5em)}}to{{opacity:1;transform:none}}}}
"""


def mark_svg(size: float, color: str = PAPER, centre: str = SIGNAL, cls: str = "") -> str:
    """The 8-square mark as inline SVG (64-unit grid, as public/brand/mark.svg)."""
    tiles = []
    for r in range(3):
        for c in range(3):
            if r == 2 and c == 2:
                continue
            fill = centre if (r, c) == (1, 1) else color
            tiles.append(f'<rect x="{c * 23}" y="{r * 23}" width="18" height="18" rx="4.5" fill="{fill}"/>')
    return f'<svg class="{cls}" width="{size}" height="{size}" viewBox="0 0 64 64">{"".join(tiles)}</svg>'


def mark_tiles(size: float, delay: float = 0.0, stagger: float = 0.07, color: str = PAPER) -> str:
    """The mark built from 8 separate divs that assemble one by one (class .tile, keyframes 'tilein')."""
    u = size / 64
    order = [(0, 0), (0, 1), (0, 2), (1, 2), (2, 1), (2, 0), (1, 0), (1, 1)]  # centre tile last
    out = []
    for k, (r, c) in enumerate(order):
        fill = SIGNAL if (r, c) == (1, 1) else color
        dx, dy = (c - 1) * 60, (r - 1) * 60
        out.append(f'<i class="tile" style="left:{c * 23 * u:.1f}px;top:{r * 23 * u:.1f}px;width:{18 * u:.1f}px;height:{18 * u:.1f}px;'
                   f'border-radius:{4.5 * u:.1f}px;background:{fill};--dx:{dx}px;--dy:{dy}px;--d:{delay + k * stagger:.3f}s"></i>')
    return (f'<div class="markbuild" style="position:relative;width:{size}px;height:{size}px">{"".join(out)}</div>')


TILE_CSS = """.tile{position:absolute;display:block;animation:tilein 760ms cubic-bezier(.16,1,.3,1) var(--d,0s) both}
@keyframes tilein{from{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.2) rotate(-25deg)}to{opacity:1;transform:none}}"""


def logo_svg(height: float, light: bool = True) -> str:
    """Full logo (mark + wordmark) from public/brand, inline."""
    src = (BRAND / ("logo-light.svg" if light else "logo.svg")).read_text()
    import re
    inner = re.sub(r"^<svg[^>]*>", "", src.strip())
    inner = re.sub(r"</svg>\s*$", "", inner)
    inner = re.sub(r"<title>.*?</title>", "", inner)
    return f'<svg width="{height * 401 / 64:.1f}" height="{height}" viewBox="0 0 401 64">{inner}</svg>'


def chip(label: str, left: float, top: float, size: float = 22, extra: str = "") -> str:
    """The EXAMPLE chip every demo shot carries (brand kit: Geist Mono on ink, 0.86 opacity)."""
    return (f'<div class="chip" style="left:{left}px;top:{top}px;font-size:{size}px;padding:{size * .45:.1f}px {size * .7:.1f}px;{extra}">'
            f'{label}</div>')
