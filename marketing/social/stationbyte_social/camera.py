"""Virtual camera for real-usage recordings: zoom and pan that follow the action (method from Calenspot's camera.py).

keyframes() builds (t, scale, cx, cy) keys from a recording's events: ease in before each tap/click, hold on it, pull
back wide between distant actions, never show beyond the recorded frame. css() turns them into @keyframes for a layer
with transform-origin 0 0.
"""
from __future__ import annotations

ACTIONS = ("click", "type", "focus")


def _clamp(cx, cy, s, w, h, vw, vh):
    hw, hh = vw / 2 / s, vh / 2 / s
    return min(max(cx, hw), w - hw), min(max(cy, hh), h - hh)


def keyframes(events, total, zoom=1.5, lead=0.6, hold=1.0, far=0.4, step=1 / 30, x_follow=1.0, view=None, kinds=ACTIONS,
              ramp=0.8):
    w, h = events["size"]
    vw, vh = view or (w, h)
    acts = [e for e in events["events"] if e["kind"] in kinds and "x" in e and 0 <= e["t"] <= total]
    acts = [dict(e, x=w / 2 + (e["x"] - w / 2) * x_follow) for e in acts]
    keys = [(0.0, 1.0, w / 2, h / 2)]
    for i, a in enumerate(acts):
        start = max(keys[-1][0] + 0.25, a["t"] - lead)
        if start - ramp > keys[-1][0] + 0.05:
            keys.append((start - ramp, *keys[-1][1:]))   # stay put until the move towards this action
        keys.append((start, zoom, a["x"], a["y"]))
        keys.append((a["t"] + hold, zoom, a["x"], a["y"]))
        nxt = acts[i + 1] if i + 1 < len(acts) else None
        if nxt is None or (((nxt["x"] - a["x"]) / w) ** 2 + ((nxt["y"] - a["y"]) / h) ** 2) ** .5 > far or nxt["t"] - lead - (a["t"] + hold) > 1.2:
            back = min(total, a["t"] + hold + 0.7)
            if nxt is None or back < nxt["t"] - lead - 0.2:
                keys.append((back, 1.0, w / 2, h / 2))
    keys.append((total, 1.0, w / 2, h / 2))
    keys = sorted({round(k[0], 3): k for k in keys if k[0] <= total}.values())

    def at(t):
        for (t0, s0, x0, y0), (t1, s1, x1, y1) in zip(keys, keys[1:]):
            if t0 <= t <= t1:
                u = 0.0 if t1 == t0 else (t - t0) / (t1 - t0)
                e = u * u * u * (u * (6 * u - 15) + 10)
                return s0 + (s1 - s0) * e, x0 + (x1 - x0) * e, y0 + (y1 - y0) * e
        return keys[-1][1:]

    out, t = [], 0.0
    while t <= total + 1e-9:
        s, cx, cy = at(t)
        cx, cy = _clamp(cx, cy, s, w, h, vw, vh)
        out.append((round(t, 3), round(s, 4), round(cx, 2), round(cy, 2)))
        t += step
    return out


def css(keys, total, view, name="cam"):
    """@keyframes that put (cx, cy) at the centre of a `view`-sized window at scale s (transform-origin 0 0)."""
    w, h = view
    parts = [f"{round(100 * t / total, 3):g}%{{transform:translate({w / 2 - s * cx:.1f}px,{h / 2 - s * cy:.1f}px) scale({s:g})}}"
             for t, s, cx, cy in keys]
    return f"@keyframes {name}{{{''.join(parts)}}}"
