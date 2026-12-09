"""Device frames for real-usage recordings: iPhone 16 and MacBook Pro 14" with Safari (geometry from
src/content/websites.ts `devices`). Recordings play inside `.content`; a camera layer can pan inside it.

    css  = devices.iphone_css("ph", width=620, left=230, top=420, bar="#ffffff")
    html = devices.iphone_open("ph") + layers + devices.iphone_close()
"""
from __future__ import annotations

IPHONE_PT = (393, 852)
IPHONE_STATUS = 54
IPHONE_CONTENT = (393, 798)          # the recording viewport, below the status bar
MAC_PT = (1512, 982)
MAC_MENU, MAC_TOOLBAR = 37, 52
MAC_CONTENT = (1512, 893)            # the recording viewport, below the menu bar and Safari's toolbar
RIM, BEZEL = 0.012, 0.026            # of the iPhone's outer width
STATUS_TIME = "9:41"

_SIGNAL = ('<svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/>'
           '<rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>')
_WIFI = ('<svg viewBox="0 0 16 12"><path d="M8 2.2c2.4 0 4.6.9 6.3 2.5l1.2-1.3C13.4 1.3 10.8.2 8 .2S2.6 1.3.5 3.4l1.2 1.3C3.4 3.1 5.6 2.2 8 2.2z"/>'
         '<path d="M8 5.6c1.5 0 2.8.5 3.9 1.5l1.2-1.3C11.7 4.4 9.9 3.6 8 3.6s-3.7.8-5.1 2.2l1.2 1.3C5.2 6.1 6.5 5.6 8 5.6z"/>'
         '<path d="M8 9.1c.6 0 1.1.2 1.5.6L8 11.4 6.5 9.7c.4-.4.9-.6 1.5-.6z"/></svg>')
_BATTERY = ('<svg viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.6" fill="none" stroke="currentColor" opacity=".38"/>'
            '<rect x="2" y="2" width="20" height="9" rx="2.2"/><path d="M25 4.4v4.2c.8-.3 1.4-1.1 1.4-2.1S25.8 4.7 25 4.4z" opacity=".4"/></svg>')


def iphone_geometry(width: float) -> dict:
    w = float(width)
    rim, bezel = w * RIM, w * BEZEL
    edge = rim + bezel
    sw = w - 2 * edge
    u = sw / IPHONE_PT[0]
    sh = IPHONE_PT[1] * u
    return {"width": round(w, 1), "height": round(sh + 2 * edge, 1), "rim": rim, "edge": edge, "screen_w": sw, "screen_h": sh,
            "unit": u, "status_h": IPHONE_STATUS * u, "content_w": sw, "content_h": sh - IPHONE_STATUS * u,
            "fit": sw / IPHONE_CONTENT[0]}


def iphone_css(cls: str, width: float, left: float, top: float, bar: str = "#ffffff", dark_bar: bool = False,
               shadow: str = "0 60px 120px rgba(0,0,0,.55)") -> str:
    g = iphone_geometry(width)
    u, h, w = g["unit"], g["height"], g["width"]
    p = f".{cls}"
    bt = round(w * 0.0075, 2)
    fg = "#ffffff" if dark_bar else "#111111"

    def btn(side, y, ln):
        return (f"{p} .btn.{side}{round(y * 1000)}{{{'left' if side == 'l' else 'right'}:{-bt}px;top:{h * y:.1f}px;height:{h * ln:.1f}px}}")
    return "".join([
        f"{p}{{position:absolute;left:{left}px;top:{top}px;width:{w}px;height:{h}px;isolation:isolate}}",
        f"{p} .body{{position:absolute;inset:0;border-radius:{55 * u + g['edge']:.1f}px;padding:{g['edge']:.2f}px;"
        f"background:#0b0b0c;box-shadow:{shadow},inset 0 0 0 {g['rim']:.2f}px #4a4a4e,inset 0 0 0 {g['rim'] * 1.7:.2f}px #1c1c1e}}",
        f"{p} .btn{{position:absolute;width:{bt * 1.6}px;border-radius:{bt}px;background:linear-gradient(90deg,#2a2a2c,#55555a 60%,#2a2a2c)}}",
        btn("l", 0.205, 0.040), btn("l", 0.28, 0.072), btn("l", 0.37, 0.072), btn("r", 0.30, 0.115),
        f"{p} .screen{{position:relative;width:{g['screen_w']:.2f}px;height:{g['screen_h']:.2f}px;overflow:hidden;border-radius:{55 * u:.2f}px;background:{bar}}}",
        f"{p} .status{{position:absolute;left:0;right:0;top:0;height:{g['status_h']:.2f}px;background:{bar};z-index:3;color:{fg};"
        f"font-family:-apple-system,'SF Pro Text',Geist,system-ui,sans-serif;font-weight:600;font-size:{17 * u:.2f}px}}",
        f"{p} .status .time{{position:absolute;left:{32 * u:.2f}px;width:{78 * u:.2f}px;text-align:center;top:{19 * u:.2f}px;line-height:{17 * u:.2f}px}}",
        f"{p} .status .icons{{position:absolute;right:{28 * u:.2f}px;top:{21 * u:.2f}px;display:flex;align-items:center;gap:{6 * u:.2f}px}}",
        f"{p} .status svg{{display:block;fill:currentColor;height:{12 * u:.2f}px}}",
        f"{p} .status svg:last-child{{height:{13 * u:.2f}px}}",
        f"{p} .island{{position:absolute;left:50%;top:{11 * u:.2f}px;width:{126 * u:.2f}px;height:{37 * u:.2f}px;margin-left:{-63 * u:.2f}px;"
        f"border-radius:{37 * u:.2f}px;background:#000;z-index:4}}",
        f"{p} .content{{position:absolute;left:0;top:{g['status_h']:.2f}px;width:{g['content_w']:.2f}px;height:{g['content_h']:.2f}px;overflow:hidden;background:{bar}}}",
        f"{p} .home{{position:absolute;left:50%;bottom:{8 * u:.2f}px;width:{134 * u:.2f}px;height:{5 * u:.2f}px;margin-left:{-67 * u:.2f}px;"
        f"border-radius:{5 * u:.2f}px;background:#111;opacity:.85;z-index:4}}",
    ])


def iphone_open(cls: str, extra_cls: str = "") -> str:
    return (f'<div class="{cls} {extra_cls}"><i class="btn l205"></i><i class="btn l280"></i><i class="btn l370"></i><i class="btn r300"></i>'
            f'<div class="body"><div class="screen"><div class="status"><span class="time">{STATUS_TIME}</span>'
            f'<span class="icons">{_SIGNAL}{_WIFI}{_BATTERY}</span></div><div class="island"></div><div class="content">')


def iphone_close() -> str:
    return '</div><div class="home"></div></div></div></div>'


def mac_geometry(screen_w: float) -> dict:
    u = screen_w / MAC_PT[0]
    bez = 14 * u
    sh = MAC_PT[1] * u
    lid_w, lid_h = screen_w + 2 * bez, sh + bez + 16 * u
    base_w = lid_w * 1.115
    return {"unit": u, "bezel": bez, "screen_w": screen_w, "screen_h": sh, "lid_w": lid_w, "lid_h": lid_h,
            "base_w": base_w, "base_h": 22 * u, "width": base_w, "height": lid_h + 22 * u,
            "content_top": (MAC_MENU + MAC_TOOLBAR) * u, "content_w": screen_w, "content_h": MAC_CONTENT[1] * u,
            "fit": screen_w / MAC_CONTENT[0]}


def mac_css(cls: str, screen_w: float, left: float, top: float, shadow: str = "0 70px 120px rgba(0,0,0,.6)") -> str:
    """MacBook Pro: black bezel with notch, macOS menu bar, Safari toolbar with the site's address, aluminium base."""
    g = mac_geometry(screen_w)
    u = g["unit"]
    p = f".{cls}"
    off = (g["base_w"] - g["lid_w"]) / 2
    return "".join([
        f"{p}{{position:absolute;left:{left}px;top:{top}px;width:{g['width']:.1f}px;height:{g['height']:.1f}px;isolation:isolate}}",
        f"{p} .lid{{position:absolute;left:{off:.1f}px;top:0;width:{g['lid_w']:.1f}px;height:{g['lid_h']:.1f}px;border-radius:{30 * u:.1f}px {30 * u:.1f}px {6 * u:.1f}px {6 * u:.1f}px;"
        f"background:#0c0c0d;box-shadow:{shadow},inset 0 0 0 {2.2 * u:.2f}px #3c3c40;padding:{g['bezel']:.2f}px {g['bezel']:.2f}px 0}}",
        f"{p} .screen{{position:relative;width:{g['screen_w']:.2f}px;height:{g['screen_h']:.2f}px;overflow:hidden;border-radius:{12 * u:.1f}px {12 * u:.1f}px 0 0;background:#fff}}",
        f"{p} .notch{{position:absolute;left:50%;top:0;width:{200 * u:.1f}px;height:{32 * u:.1f}px;margin-left:{-100 * u:.1f}px;background:#0c0c0d;"
        f"border-radius:0 0 {10 * u:.1f}px {10 * u:.1f}px;z-index:5}}",
        f"{p} .menubar{{position:absolute;left:0;right:0;top:0;height:{MAC_MENU * u:.2f}px;background:#ececee;z-index:4;display:flex;align-items:center;"
        f"gap:{20 * u:.1f}px;padding:0 {18 * u:.1f}px;font:600 {13 * u:.2f}px/1 -apple-system,Geist,system-ui,sans-serif;color:#1d1d1f}}",
        f"{p} .menubar span{{font-weight:400}} {p} .menubar b{{font-weight:700}}",
        f"{p} .toolbar{{position:absolute;left:0;right:0;top:{MAC_MENU * u:.2f}px;height:{MAC_TOOLBAR * u:.2f}px;background:#f6f6f7;z-index:4;"
        f"border-bottom:{1 * u:.2f}px solid #d8d8dc}}",
        f"{p} .lights{{position:absolute;left:{18 * u:.1f}px;top:50%;margin-top:{-6 * u:.1f}px;display:flex;gap:{8 * u:.1f}px}}",
        f"{p} .lights i{{display:block;width:{12 * u:.1f}px;height:{12 * u:.1f}px;border-radius:50%}}",
        f"{p} .addr{{position:absolute;left:50%;top:50%;width:{520 * u:.1f}px;height:{32 * u:.1f}px;margin:{-16 * u:.1f}px 0 0 {-260 * u:.1f}px;"
        f"border-radius:{9 * u:.1f}px;background:#e6e6ea;display:flex;align-items:center;justify-content:center;gap:{6 * u:.1f}px;"
        f"font:500 {13.5 * u:.2f}px/1 -apple-system,Geist,system-ui,sans-serif;color:#3a3a3c}}",
        f"{p} .addr svg{{width:{10 * u:.1f}px;height:{12 * u:.1f}px;fill:#6e6e73}}",
        f"{p} .content{{position:absolute;left:0;top:{g['content_top']:.2f}px;width:{g['content_w']:.2f}px;height:{g['content_h']:.2f}px;overflow:hidden;background:#fff}}",
        f"{p} .base{{position:absolute;left:0;top:{g['lid_h'] - 1:.1f}px;width:{g['base_w']:.1f}px;height:{g['base_h']:.1f}px;"
        f"border-radius:{2 * u:.1f}px {2 * u:.1f}px {30 * u:.1f}px {30 * u:.1f}px;background:linear-gradient(180deg,#d9dadd 0%,#a9abb0 55%,#6f7176 100%)}}",
        f"{p} .base i{{position:absolute;left:50%;top:0;width:{230 * u:.1f}px;height:{9 * u:.1f}px;margin-left:{-115 * u:.1f}px;"
        f"border-radius:0 0 {9 * u:.1f}px {9 * u:.1f}px;background:linear-gradient(180deg,#9b9da2,#c4c6ca)}}",
    ])


_LOCK = '<svg viewBox="0 0 10 12"><path d="M2 5V3.5a3 3 0 0 1 6 0V5h.5A1.5 1.5 0 0 1 10 6.5v4A1.5 1.5 0 0 1 8.5 12h-7A1.5 1.5 0 0 1 0 10.5v-4A1.5 1.5 0 0 1 1.5 5H2zm1.3 0h3.4V3.5a1.7 1.7 0 0 0-3.4 0V5z"/></svg>'


def mac_open(cls: str, host: str, extra_cls: str = "", host_html: str | None = None) -> str:
    addr = host_html if host_html is not None else host
    return (f'<div class="{cls} {extra_cls}"><div class="lid"><div class="screen"><div class="notch"></div>'
            '<div class="menubar"><b>&#63743;</b><b>Safari</b><span>File</span><span>Edit</span><span>View</span><span>History</span>'
            '<span>Bookmarks</span><span>Window</span><span>Help</span></div>'
            '<div class="toolbar"><div class="lights"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i></div>'
            f'<div class="addr">{_LOCK}<span class="host">{addr}</span></div></div><div class="content">')


def mac_close() -> str:
    return '</div></div></div><div class="base"><i></i></div></div>'
