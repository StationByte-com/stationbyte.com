# 2026-W50 starter grid

StationByte's first social batch (spec `docs/specs/2026-12-09-social-launch.md`, D13 style rule, D14 starter grid):
three Reels and three animated carousels for the Instagram/Facebook grid (the Reels are also the YouTube Shorts and
TikToks), plus a LinkedIn document post and a LinkedIn case-study video. Status: **draft** until the owner approves
it on the review page (D7). Nothing here publishes, schedules or uploads anything.

## Run

One command, from this folder, with the Calenspot toolkit's Python (Playwright with Google Chrome, numpy, Pillow;
needs ffmpeg, ffprobe, tesseract and poppler's pdfinfo/pdftotext):

```sh
~/.cache/calenspot-social/venv/bin/python build.py all
```

`all` records any missing demo takes, renders every item, writes `batch.json`, then runs QA into `qa.json`.
Pieces: `build.py reel1 car2 reel3 car4 reel5 car6 li7 li8` (single items), `takes.py [--retake]` (demo
recordings), `batch.py [--approved-on YYYY-MM-DD]` (captions and slots), `qa.py`.

Renders go to `marketing/social/out/2026-W50-starter-grid/` (gitignored; `out` must be a link to the Kingston SSD,
`/Volumes/Kingston/Media/Squad/stationbyte/toolkit-out`, see AGENTS.md): one folder per item, plus `takes/`
(raw recordings), `clips/`, `pages/` (the generated scene HTML) and `manifest.json` (what QA checks).

## Files

| Path | What |
| --- | --- |
| `brief.json` | The creative brief: items, sources, captions (EN/ES/PT), hashtags, notes. Edit captions here. |
| `batch.json` | Generated: files, per-platform captions, slots, QA flag. `status: "draft"`. |
| `build.py` | Scene builders for every item and the render loop. |
| `takes.py` | Real-usage recordings of the live demo sites (headless, logged into nothing). |
| `batch.py`, `qa.py` | Batch file and automated QA. |
| `scenes/shell.html` | The HTML shell every scene renders in (fonts, brand CSS). |
| `../../stationbyte_social/` | Reusable toolkit: `render` (deterministic frame capture to H.264), `recorder` (cursor/touch takes, rating cover), `camera`, `devices` (iPhone, MacBook with Safari), `clips` (speed ramps), `brand`, `qa`. |

## How it's made

- Scenes are HTML/CSS in the brand kit's style (ink, paper, signal blue, Geist). Every animation and video is paused
  and stepped frame by frame, so a render is reproducible.
- Demo footage is recorded from `https://stationbyte.com/demos/<slug>/<lang>` with a visible cursor (Mac) or touch
  indicator (iPhone); the camera zooms on taps. The demos' sample star ratings are blurred in the page and labelled
  "Sample rating"; every demo shot carries the EXAMPLE chip. Demo Call/WhatsApp buttons lead to `/websites`, so in a
  take the tap shows and the page stays put.
- Masters are silent; `sound.py` writes the `.audio.mp4` versions that get posted (original music on every video,
  AI narration on Reels 1, 3, 5 and the LinkedIn video) and audits every line from the audio itself
  (`audit.json`, `audit.md`). Run it with `~/.cache/calenspot-social/venv/bin/python sound.py`.
- Music: ACE-Step 1.5 takes (installed at `~/.cache/stationbyte-social/ACE-Step-1.5`, brief in
  `out/2026-W50-starter-grid/music/spec.json`) made with
  `cd ~/.cache/stationbyte-social/ACE-Step-1.5 && uv run python <repo>/marketing/social/stationbyte_social/acemusic.py <spec.json> <out dir>`.
  `music.py` checks every take from the audio and picks one stretch per post (`music.json`); `sound.py` mixes it.
  Demucs (for the voice-part check) lives in `~/.cache/stationbyte-social/demucs-venv`.
- Owner review round 1 (2026-12-10) is in `review.json` and merged into `batch.json`; the batch stays draft.
