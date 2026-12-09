"""Real-usage takes of the LIVE demo sites (https://stationbyte.com/demos/<slug>/<lang>), recorded headless with a
fresh browser that is logged into nothing. Output: out/2026-W50-starter-grid/takes/<name>/{raw.mp4,events.json}.

    python takes.py            # record the takes that don't exist yet
    python takes.py --retake   # record every take again
"""
from __future__ import annotations

import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SOCIAL = HERE.parents[1]
sys.path.insert(0, str(SOCIAL))

from stationbyte_social.recorder import Session  # noqa: E402

SITE = "https://stationbyte.com/demos"
TAKES = SOCIAL / "out/2026-W50-starter-grid/takes"
PHONE = dict(width=393, height=798, scale=3, mobile=True)
DESK = dict(width=1512, height=893, scale=1, mobile=False)


def plumber_tour(s: Session):
    """Reel 3: fontaneria-a (Sundog Plumbing, Phoenix) on iPhone: hero, Call, WhatsApp on a service, form, EN -> ES."""
    s.goto(f"{SITE}/fontaneria-a/en")
    s.mark("hero")
    s.pause(1.8)
    s.tap("#inicio a.full-m >> nth=0", at=0.56, mark="call")
    s.pause(1.0)
    s.bring("#averias a.fa-tile >> nth=0", at=0.42, seconds=1.4)
    s.mark("services")
    s.pause(0.7)
    s.tap("#averias a.fa-tile >> nth=0", mark="whatsapp")
    s.pause(1.0)
    s.mark("long-scroll")
    s.bring("textarea[name=message]", at=0.40, seconds=3.2)
    s.mark("form")
    s.pause(0.4)
    s.tap("textarea[name=message]", mark="form-tap", settle=0.3)
    s.type_text("Water heater leaking in the garage", cps=14)
    s.page.evaluate("document.activeElement && document.activeElement.blur()")
    s.pause(1.0)
    s.mark("to-top")
    s.scroll_top(2.4)
    s.pause(0.5)
    s.tap("a[href='/demos/fontaneria-a/es']", mark="lang-es", settle=0.2)
    s.navigated(0.1)
    s.mark("es")
    s.pause(2.6)


def browse_desktop(slug: str, lang: str = "en"):
    def run(s: Session):
        s.goto(f"{SITE}/{slug}/{lang}", settle=1.6)
        s.pause(0.6)
        btn = s.page.locator("a:has-text('WhatsApp'):visible").first
        b = btn.bounding_box()
        if b and b["y"] < s.h * 0.9:
            s.glide(b["x"] + b["width"] / 2, b["y"] + b["height"] / 2, 0.9)
            s.log("hover", b, selector="whatsapp")
            s.pause(0.6)
        s.scroll(620, 2.0)
        s.pause(0.5)
        s.glide(s.w * 0.55, s.h * 0.55, 0.8)
        s.scroll(640, 2.0)
        s.pause(0.8)
    return run


def browse_phone(slug: str, lang: str = "en"):
    def run(s: Session):
        s.goto(f"{SITE}/{slug}/{lang}", settle=1.6)
        s.pause(1.1)
        s.scroll(520, 1.5)
        s.pause(0.6)
        s.scroll(560, 1.5)
        s.pause(0.9)
    return run


PLAN = {
    "plumber-tour-phone": (plumber_tour, PHONE),
    **{f"{k}-desk": (browse_desktop(k), DESK) for k in ("reformas-a", "reformas-b", "reformas-c", "pintura-a")},
    **{f"{k}-phone": (browse_phone(k), PHONE) for k in ("reformas-a", "reformas-b", "reformas-c")},
}


def ensure(names=None, retake=False):
    for name, (fn, kw) in PLAN.items():
        if names and name not in names:
            continue
        d = TAKES / name
        if (d / "raw.mp4").exists() and not retake:
            continue
        print("recording", name, flush=True)
        with Session(d, **kw) as s:
            fn(s)
    return TAKES


if __name__ == "__main__":
    only = [a for a in sys.argv[1:] if not a.startswith("--")]
    ensure(only or None, retake="--retake" in sys.argv)
