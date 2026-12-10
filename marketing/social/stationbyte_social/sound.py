"""Voiceover, music and UI sounds for StationByte videos (owner, 2026-12-09: "we need real audios").

- Voice: Kokoro v1.0 (Apache 2.0) run locally with onnxruntime, fed hand-checked phonemes (misaki + LEXICON),, the same model files as the Calenspot toolkit
  (~/.cache/calenspot-social/models). Every line goes through a Whisper round trip (faster-whisper large-v3-turbo):
  a take whose words don't match the script is redone with another seed-like speed nudge, up to `takes` times.
- Music: original, generated in code (numpy), so there is no licence or Content ID risk on any platform. Two moods:
  "upbeat" for the local-business Reels (D13: highlighted, quick cuts) and "calm" for carousels and LinkedIn (premium).
- Taps: a soft click on every recorded tap or click (from the take's events.json), placed at the video time.
- Mix: voice on top, music ducks under it, loudness normalised to -14 LUFS (Instagram/TikTok/YouTube practice).
"""
from __future__ import annotations

import json
import re
import subprocess
from functools import lru_cache
from pathlib import Path

import numpy as np
import soundfile as sf

SR = 48000
MODELS = Path.home() / ".cache/calenspot-social/models"
# Spoken forms: Kokoro reads digits and the brand better when written out.
SAY = [
    (r"stationbyte\.com", "station byte dot com"),
    (r"StationByte", "Station Byte"),
    (r"\.com/demos", " dot com slash demos"),
    (r"calenspot\.com", "Calen spot dot com"),
    (r"Calenspot", "Calen spot"),
    (r"\$29", "twenty-nine dollars"),
    (r"\b48\b", "forty-eight"),
]


# Pronunciations decided by hand (owner, 2026-12-09: "leave" was heard for "live"; StationByte must sound right).
# misaki notation (Kokoro v1.0 was trained on it): A=eɪ I=aɪ O=oʊ W=aʊ T=flap ᵊ=ə; ˈ primary, ˌ secondary stress.
# Keys are the token as misaki splits it, lower case. Every word misaki and espeak disagree on must be here or in
# REVIEWED, so no word reaches the voice without a decision (audit.py enforces this).
LEXICON = {
    "live": "lˈIv",                       # adjective, "live in 48 hours" / "see them live": rhymes with five, never "liv"
    "stationbyte": "stˈAʃənbˌIt",          # one word, STAY-shun-byte, no break between station and byte
    "stationbyte.com": "stˈAʃənbˌIt dˈɑt kˈɑm",
    "calenspot": "kˈælənspˌɑt",            # KAL-en-spot, as the Calenspot toolkit's lexicon (/ˈkælənspɒt/), US vowel
    "whatsapp": "wˈʌtsˌæp",                # WHATS-app, stress on the first syllable (espeak and misaki stress "app")
    "end-to-end": "ˌɛnd tə ˈɛnd",
    "demos": "dˈɛmOz",                     # misaki says "dee-moss"
    "every": "ˈɛvɹi",                      # EV-ree, the natural American two syllables (misaki: ev-uh-ree)
    "your": "jɔɹ",                         # "yor": misaki's jʊɹ drifted towards "yar" in Heart's voice (A/B 2026-12-09)
}
# Words where misaki and espeak differ and misaki's form was checked and kept. word -> note.
REVIEWED: dict[str, str] = {
    "they're": "misaki ðɛɹ (= there) is right; espeak's ðeɪɚ reads 'they-er'",
    "service": "same word: misaki ɜɹ/ə, espeak ɜː/ɪ are two spellings of the same American vowels",
    "services": "as service",
    "estimate": "noun ˈɛstəmət (ESS-tuh-mut), both agree; the vowel spelling ə/ᵻ differs only",
    "requests": "reduced first vowel, ə vs ᵻ is notation only",
    "designs": "reduced first vowel, ə vs ɪ is notation only", "design": "as designs", "designed": "as designs",
    "reminders": "reduced first vowel and -ers, notation only",
    "to": "unstressed tə in a phrase; espeak gives the citation form tuː for the word alone",
    "29": "token is '$29': misaki adds 'dollars', espeak saw only the number",
    "a": "unstressed ɐ in a phrase; espeak gives the letter name for the word alone",
    "because": "bəkˈʌz (buh-KUZ): weak first vowel, ə vs ɪ is notation only",
}


@lru_cache(maxsize=1)
def _g2p():
    from misaki import en
    return en.G2P(trf=False, british=False, fallback=None)


def phonemize(text: str) -> tuple[str, list[dict]]:
    """misaki US phonemes for `text`, with LEXICON applied. Returns (phoneme string, per-token list).
    Raises if any word has no pronunciation."""
    _, toks = _g2p()(text)
    out, words = [], []
    for t in toks:
        key = t.text.lower()
        ph, src = (LEXICON[key], "lexicon") if key in LEXICON else (t.phonemes, "misaki")
        if ph is None or "❓" in ph:
            raise ValueError(f"no pronunciation for {t.text!r} in {text!r}: add it to LEXICON")
        out.append(ph + (" " if t.whitespace else ""))
        if any(c.isalnum() for c in t.text):
            words.append({"text": t.text, "phonemes": ph, "source": src, "tag": t.tag})
    return "".join(out).strip(), words


def spoken(text: str) -> str:
    for a, b in SAY:
        text = re.sub(a, b, text)
    return text


@lru_cache(maxsize=1)
def _kokoro():
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    model = str(MODELS / "kokoro-v1.0.onnx")
    sess = ort.InferenceSession(model, providers=["CPUExecutionProvider"])
    return Kokoro.from_session(sess, str(MODELS / "voices-v1.0.bin"))


@lru_cache(maxsize=1)
def _whisper():
    from faster_whisper import WhisperModel
    return WhisperModel("mobiuslabsgmbh/faster-whisper-large-v3-turbo", device="cpu", compute_type="int8")


def _norm(s: str) -> list[str]:
    s = s.lower().replace("’", "'").replace("-", " ")
    s = re.sub(r"[^a-z0-9' ]+", " ", s)
    words = s.split()
    joined = " ".join(words)
    # Whisper spells a correct KAL-en-spot several ways (same list as the Calenspot toolkit's voice gate);
    # "calendar spot" / "calendspot" are wrong reads and stay unmatched.
    # "cal and spot": casual "and" is /ən/, so a correct KAL-en-spot is the same sound; Whisper doesn't know the
    # brand and splits it that way. The phoneme recognizer in audit.py confirms /kælənspɑt/ (2026-12-09 A/B test).
    for a, b in (("station byte", "stationbyte"), ("calen spot", "calenspot"), ("callan spot", "calenspot"),
                 ("cal and spot", "calenspot"), ("cal n spot", "calenspot"), ("cal 'n spot", "calenspot"),
                 ("callen spot", "calenspot"), ("kalen spot", "calenspot"), ("calenspots", "calenspot"),
                 ("kalenspot", "calenspot"), ("callenspot", "calenspot"), ("calenspot's", "calenspot"),
                 ("dot com", "com"), ("forty eight", "48"), ("twenty nine dollars", "29"), ("29 dollars", "29"),
                 ("e mail", "email"), (" slash ", " ")):
        joined = joined.replace(a, b)
    return joined.split()


def _wer(ref: list[str], hyp: list[str]) -> float:
    d = list(range(len(hyp) + 1))
    for i, r in enumerate(ref, 1):
        prev, d[0] = d[0], i
        for j, h in enumerate(hyp, 1):
            cur = min(d[j] + 1, d[j - 1] + 1, prev + (r != h))
            prev, d[j] = d[j], cur
    return d[len(hyp)] / max(1, len(ref))


def hear(wav) -> str:
    a, sr = sf.read(str(wav), dtype="float32")
    if a.ndim > 1:
        a = a.mean(axis=1)
    a = np.interp(np.arange(0, len(a), sr / 16000), np.arange(len(a)), a).astype("float32")  # Whisper wants 16 kHz
    segs, _ = _whisper().transcribe(a, language="en", beam_size=5, vad_filter=False)
    return " ".join(s.text.strip() for s in segs)


def _trim(x: np.ndarray, sr: int, db: float = -55.0, pad: float = 0.04) -> np.ndarray:
    frame = int(0.01 * sr)
    rms = np.array([np.sqrt(np.mean(x[i:i + frame] ** 2) + 1e-12) for i in range(0, len(x), frame)])
    on = np.where(20 * np.log10(rms) > db)[0]
    if not len(on):
        return x
    a = max(0, on[0] * frame - int(pad * sr))
    b = min(len(x), (on[-1] + 1) * frame + int(pad * sr))
    return x[a:b]


def upsample(audio: np.ndarray, sr: int) -> np.ndarray:
    """Polyphase resampling with a steep anti-imaging filter. Linear interpolation (first version) and scipy's
    default kaiser(5) filter both left a mirror image of the 8-11.5 kHz band above 12 kHz (-20 to -45 dB): a hiss
    the voice model never made. This filter puts it below -120 dB and keeps the voice band flat."""
    from math import gcd
    from scipy.signal import firwin, resample_poly
    g = gcd(SR, sr)
    up, down = SR // g, sr // g
    h = firwin(255 * max(up, down) + 1, 0.483 * min(sr, SR), fs=sr * up, window=("kaiser", 12.0)) * up
    return resample_poly(audio, up, down, window=h).astype("float32")


def say(text: str, out, voice: str = "af_heart", speed: float = 1.0, takes: int = 4, max_wer: float = 0.0) -> dict:
    """Synthesize one line to a 48 kHz mono WAV and check it with Whisper. Returns the take report."""
    k = _kokoro()
    report = {}
    for take in range(1, takes + 1):
        sp = speed * (1.0, 0.97, 1.03, 0.94)[(take - 1) % 4]
        ps, _ = phonemize(text)
        # trim=False: Kokoro's own trim cut the release of a final "t" ("StationByte" -> "Station Bye")
        audio, sr = k.create(ps, voice=voice, speed=sp, lang="en-us", is_phonemes=True, trim=False)
        audio = _trim(np.asarray(audio, dtype="float32"), sr, db=-60.0, pad=0.10)
        if sr != SR:
            audio = upsample(audio, sr)
        # 50 Hz high-pass (Kokoro leaves a small DC offset), then peak at -1 dBFS: the steep resampling filter
        # overshoots Kokoro's near-full-scale peaks, which clipped when written to 16-bit WAV.
        from scipy.signal import butter, sosfiltfilt
        audio = sosfiltfilt(butter(2, 50.0, "highpass", fs=SR, output="sos"), audio).astype("float32")
        audio *= np.float32(10 ** (-1.0 / 20) / (np.abs(audio).max() or 1.0))
        f = int(0.008 * SR)  # 8 ms fades: the trim cuts mid-waveform, which clicks
        audio[:f] *= np.linspace(0, 1, f, dtype="float32")
        audio[-f:] *= np.linspace(1, 0, f, dtype="float32")
        sf.write(str(out), audio, SR)
        heard = hear(out)
        w = _wer(_norm(text), _norm(heard))
        report = {"text": text, "phonemes": ps, "voice": voice, "speed": round(sp, 3), "take": take, "heard": heard,
                  "wer": round(w, 3), "seconds": round(len(audio) / SR, 3), "ok": w <= max_wer}
        if report["ok"]:
            break
    Path(out).with_suffix(".json").write_text(json.dumps(report, ensure_ascii=False, indent=2))
    return report


def voice_track(lines: list[dict], total: float, out) -> Path:
    """Place rendered line WAVs at their start times on one mono track of `total` seconds."""
    n = int(round(total * SR))
    x = np.zeros(n, dtype="float32")
    for ln in lines:
        a, _ = sf.read(ln["wav"], dtype="float32")
        i = int(ln["at"] * SR)
        m = min(len(a), n - i)
        if m > 0:
            x[i:i + m] += a[:m]
    sf.write(str(out), x, SR)
    return Path(out)


# ---------------------------------------------------------------------------------------------------- music
def _hz(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def _onepole(x, cutoff):
    from scipy.signal import lfilter
    a = np.exp(-2 * np.pi * cutoff / SR)
    return lfilter([1 - a], [1, -a], x)


def _env(n, attack, release):
    e = np.ones(n)
    a, r = min(int(attack * SR), n // 2), min(int(release * SR), n // 2)
    if a:
        e[:a] = np.linspace(0, 1, a)
    if r:
        e[-r:] *= np.linspace(1, 0, r)
    return e


MOODS = {
    # Bright, confident pop progression with a four-on-the-floor kick and claps: I–V–vi–IV in D.
    "upbeat": {"bpm": 112, "prog": [(50, [62, 66, 69, 73]), (45, [61, 64, 69, 73]), (47, [62, 66, 69, 71]),
                                    (43, [62, 67, 71, 74])], "bars_per_chord": 1, "kick": "four", "clap": True,
               "pluck": 0.26, "pad": 0.7, "lp": 3200},
    # Calm, warm progression (Cmaj9, Am9, Fmaj7, G6/9), soft kick on 1 and 3, no claps.
    "calm": {"bpm": 92, "prog": [(48, [60, 64, 67, 71, 74]), (45, [57, 60, 64, 67, 71]), (41, [57, 60, 64, 65, 67]),
                                  (43, [59, 62, 64, 67, 69])], "bars_per_chord": 2, "kick": "half", "clap": False,
             "pluck": 0.18, "pad": 0.95, "lp": 2400},
}


def music(total: float, out, mood: str = "calm", seed: int = 7, level: float = 0.5) -> Path:
    """An original music bed of `total` seconds: pad, pluck arpeggio with echo, bass, drums."""
    M = MOODS[mood]
    rng = np.random.default_rng(seed)
    n = int(round(total * SR))
    beat = 60.0 / M["bpm"]
    chord_len = 4 * beat * M["bars_per_chord"]
    pad, pluck, bass, drums = (np.zeros(n) for _ in range(4))
    k = 0
    while k * chord_len < total:
        root, notes = M["prog"][k % len(M["prog"])]
        s0 = int(k * chord_len * SR)
        s1 = min(n, int((k + 1) * chord_len * SR) + int(0.3 * SR))
        seg = np.arange(s1 - s0) / SR
        chord = np.zeros(s1 - s0)
        for note in notes:
            f = _hz(note)
            for det in (-0.1, 0.0, 0.1):
                ph = rng.uniform(0, 2 * np.pi)
                chord += np.sin(2 * np.pi * f * (1 + det / 100) * seg + ph) + 0.2 * np.sin(4 * np.pi * f * seg + ph)
        pad[s0:s1] += chord * _env(s1 - s0, 0.25 if mood == "upbeat" else 0.8, 0.5) / (len(notes) * 3)
        beats = int(round(chord_len / beat))
        for b in range(beats):
            b0 = s0 + int(b * beat * SR)
            if b0 >= n:
                break
            if mood == "upbeat" or b % 2 == 0:  # bass
                m = min(int(beat * (0.9 if mood == "upbeat" else 1.6) * SR), n - b0)
                tt = np.arange(m) / SR
                bass[b0:b0 + m] += np.sin(2 * np.pi * _hz(root) * tt) * np.exp(-tt * (4.0 if mood == "upbeat" else 2.2)) * 0.6
            if M["kick"] == "four" or b % 2 == 0:  # kick
                m = min(int(0.25 * SR), n - b0)
                tt = np.arange(m) / SR
                drums[b0:b0 + m] += 0.6 * np.sin(2 * np.pi * (45 + 80 * np.exp(-tt * 32)) * tt) * np.exp(-tt * 13)
            if M["clap"] and b % 2 == 1:  # clap on 2 and 4
                m = min(int(0.18 * SR), n - b0)
                noise = rng.standard_normal(m)
                noise = noise - _onepole(noise, 900)
                tt = np.arange(m) / SR
                drums[b0:b0 + m] += 0.22 * noise * (np.exp(-tt * 30) + 0.5 * np.exp(-np.maximum(tt - 0.012, 0) * 30) * (tt > 0.012))
            h0 = b0 + int(beat / 2 * SR)  # hat on the off-beat
            if h0 < n:
                m = min(int(0.05 * SR), n - h0)
                noise = rng.standard_normal(m)
                drums[h0:h0 + m] += (0.07 if mood == "upbeat" else 0.045) * (noise - _onepole(noise, 7000)) * np.exp(-np.arange(m) / SR * 70)
        order = notes + notes[-2:0:-1]
        for e8 in range(beats * 2):
            p0 = s0 + int(e8 * beat / 2 * SR)
            if p0 >= n:
                break
            note = order[e8 % len(order)] + 12
            m = min(int(0.5 * SR), n - p0)
            tt = np.arange(m) / SR
            vel = M["pluck"] if e8 % 2 == 0 else M["pluck"] * 0.7
            pluck[p0:p0 + m] += vel * np.exp(-tt * 8.0) * (np.sin(2 * np.pi * _hz(note) * tt) + 0.3 * np.sin(4 * np.pi * _hz(note) * tt))
        k += 1
    pad = _onepole(pad, M["lp"])
    d = int(0.75 * beat * SR)
    echo = np.zeros(n)
    echo[d:] += 0.33 * pluck[:-d]
    echo[2 * d:] += 0.14 * pluck[:-2 * d]
    mix = M["pad"] * pad + 0.7 * (pluck + echo) + 0.6 * bass + 0.6 * drums
    mix *= _env(n, 0.4, 1.2)
    mix = np.tanh(mix * 1.3) / np.tanh(1.3)
    mix = (mix / (np.abs(mix).max() or 1.0) * level).astype("float32")
    # Width without a delay: a delayed copy (Haas) comb-filters when phones play the sum in mono. Mid = the mix,
    # side = a quiet, decorrelated, high-passed copy of the pluck echo, which cancels exactly in the mono sum.
    side = _onepole(np.roll(echo, int(0.37 * beat * SR)), 300.0)
    side = side - _onepole(side, 300.0)
    side = (side / (np.abs(side).max() or 1.0) * level * 0.18).astype("float32")
    sf.write(str(out), np.stack([mix + side, mix - side], axis=1), SR)
    return Path(out)


def taps(times: list[float], total: float, out, seed: int = 3) -> Path:
    """A soft click at each time (seconds on the video's clock)."""
    rng = np.random.default_rng(seed)
    n = int(round(total * SR))
    x = np.zeros(n)
    m = int(0.05 * SR)
    tt = np.arange(m) / SR
    for t in times:
        i = int(t * SR)
        if 0 <= i < n:
            noise = rng.standard_normal(m)
            s = (noise - _onepole(noise, 2500)) * np.exp(-tt * 180) * 0.5 + np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 90) * 0.35
            k = min(m, n - i)
            x[i:i + k] += s[:k]
    sf.write(str(out), x.astype("float32"), SR)
    return Path(out)


def duck_key(voice, total: float, out, hold: float = 0.25) -> Path:
    """The signal the music ducks under: the voice's envelope held for `hold` s on each side, so the music stays
    down through a whole line, including the near-silence before a final "t" (the music swelling back there
    masked "StationByte."'s last consonant in the 2026-12-09 audit)."""
    from scipy.ndimage import maximum_filter1d
    v, sr = sf.read(str(voice), dtype="float32", always_2d=True)
    env = maximum_filter1d(np.abs(v.mean(axis=1)), size=max(1, int(2 * hold * sr)))
    from scipy.signal import butter, sosfiltfilt
    env = np.clip(sosfiltfilt(butter(2, 20.0, fs=sr, output="sos"), env), 0, None).astype("float32")
    n = int(round(total * sr))
    env = np.pad(env, (0, max(0, n - len(env))))[:n]
    sf.write(str(out), env, sr)
    return Path(out)


def _chain(ins_voice: bool, bed: bool, fx: bool, bed_db: float, fx_db: float) -> tuple[list[str], str, int]:
    f, parts, idx = [], "", 0
    if ins_voice:
        f.append(f"[{idx}:a]aresample={SR},aformat=channel_layouts=stereo[vo]")
        parts += "[vo]"
        idx += 1
        f.append(f"[{idx}:a]aresample={SR},aformat=channel_layouts=stereo[sc]")
        idx += 1
    if bed:
        f.append(f"[{idx}:a]aresample={SR},aformat=channel_layouts=stereo,volume={bed_db}dB[mu0]")
        f.append("[mu0][sc]sidechaincompress=threshold=0.02:ratio=6:attack=20:release=400:makeup=1[mu]" if ins_voice
                 else "[mu0]anull[mu]")
        parts += "[mu]"
        idx += 1
    if fx:
        f.append(f"[{idx}:a]aresample={SR},aformat=channel_layouts=stereo,volume={fx_db}dB[fx]")
        parts += "[fx]"
        idx += 1
    return f, parts, idx - (1 if ins_voice else 0)


def mix(total: float, out, voice=None, bed=None, fx=None, bed_db: float = -17.0, fx_db: float = -12.0,
        lufs: float = -14.0) -> Path:
    """Voice on top; the music ducks under the voice (held through each line) and comes back between lines; taps
    stay subtle. Loudness in two passes (measure, then a linear gain), so every video lands on `lufs`."""
    ins = []
    key = None
    if voice:
        key = duck_key(voice, total, Path(out).with_name(Path(out).stem + "-key.wav"))
        ins += ["-i", str(voice), "-i", str(key)]
    if bed:
        ins += ["-i", str(bed)]
    if fx:
        ins += ["-i", str(fx)]
    f, parts, count = _chain(bool(voice), bool(bed), bool(fx), bed_db, fx_db)
    pre = f"{parts}amix=inputs={count}:normalize=0,apad,atrim=0:{total:.3f}"
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *ins, "-filter_complex",
                        ";".join(f + [pre + f",loudnorm=I={lufs}:TP=-1.5:LRA=11:print_format=json[out]"]),
                        "-map", "[out]", "-f", "null", "-"], capture_output=True, text=True, check=True)
    m = json.loads(r.stderr[r.stderr.rindex("{"):r.stderr.rindex("}") + 1])
    ln = (f",loudnorm=I={lufs}:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
          f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *ins, "-filter_complex", ";".join(f + [pre + ln + "[out]"]),
                    "-map", "[out]", "-ar", str(SR), str(out)], check=True)
    return Path(out)


def _rms_db(x: np.ndarray) -> float:
    return float(20 * np.log10(np.sqrt(np.mean(np.square(x))) + 1e-12))


def _hp100(x: np.ndarray) -> np.ndarray:
    from scipy.signal import butter, sosfilt
    return sosfilt(butter(2, 100.0, "highpass", fs=SR, output="sos"), x)


def mix_measured(total: float, out, voice=None, music=None, fx=None, lines=(), vmr: float = 14.0, swell: float = 8.0,
                 fx_db: float = -12.0, lufs: float = -14.0, stem_out=None) -> Path:
    """Owner, 2026-12-10: the music under the narration must be heard ("bg sounds need to be happier").
    The first mixes ducked it 30-44 dB under the voice, nearly silent. Here the music's level is set from
    measurements: under each line it sits `vmr` dB below that line's voice (both high-passed at 100 Hz), and between
    lines it comes back up by `swell` dB, with 120 ms ramps held 250 ms around the speech. Then two-pass loudness.
    `lines`: [(start, end)] in seconds. Writes the music exactly as mixed to `stem_out` (for the audit)."""
    n = int(round(total * SR))

    def load(p, ch=2):
        x, sr = sf.read(str(p), dtype="float64", always_2d=True)
        if sr != SR:
            raise ValueError(f"{p}: {sr} Hz, expected {SR}")
        x = x if x.shape[1] == ch else np.repeat(x.mean(axis=1, keepdims=True), ch, axis=1)
        return np.pad(x, ((0, max(0, n - len(x))), (0, 0)))[:n]
    v = load(voice) if voice else np.zeros((n, 2))
    m = load(music) if music else np.zeros((n, 2))
    gain = np.ones(n)
    if voice and len(lines):
        under = []
        for a, b in lines:
            i0, i1 = int(a * SR), int(b * SR)
            g = _rms_db(_hp100(v[i0:i1].mean(axis=1))) - _rms_db(_hp100(m[i0:i1].mean(axis=1))) - vmr
            under.append((i0, i1, g))
        g_free = 10 ** ((np.median([g for *_, g in under]) + swell) / 20)
        target = np.full(n, g_free)
        hold, ramp = int(0.25 * SR), int(0.12 * SR)
        for i0, i1, g in under:
            target[max(0, i0 - hold):min(n, i1 + hold)] = 10 ** (g / 20)
        # smooth the steps into ramps (moving average of `ramp` samples, twice: an S-curve)
        k = np.ones(ramp) / ramp
        gain = np.convolve(np.convolve(target, k, mode="same"), k, mode="same")
    else:
        gain[:] = 1.0
    music_mixed = m * gain[:, None]
    y = v + music_mixed
    if fx:
        y += load(fx) * 10 ** (fx_db / 20)
    if stem_out:
        sf.write(str(stem_out), music_mixed.astype("float32"), SR)
    raw = Path(out).with_name(Path(out).stem + "-raw.wav")
    sf.write(str(raw), (y / max(1.0, np.abs(y).max())).astype("float32"), SR, subtype="FLOAT")
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(raw), "-af",
                        f"loudnorm=I={lufs}:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True, check=True)
    meas = json.loads(r.stderr[r.stderr.rindex("{"):r.stderr.rindex("}") + 1])
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(raw), "-af",
                    f"loudnorm=I={lufs}:TP=-1.5:LRA=11:measured_I={meas['input_i']}:measured_TP={meas['input_tp']}:"
                    f"measured_LRA={meas['input_lra']}:measured_thresh={meas['input_thresh']}:"
                    f"offset={meas['target_offset']}:linear=true", "-ar", str(SR), str(out)], check=True)
    return Path(out)


def cut(src, out, start: float, seconds: float, fade_in: float = 0.03, fade_out: float = 1.0,
        width: float = 0.6) -> Path:
    """A stretch of a music take, resampled to 48 kHz stereo, with short fades (a long one at the very end).
    `width` scales the side (L-R) part: the generated tracks are wide enough to lose up to 2.2 dB and ripple 1 dB when
    a phone speaker folds them to mono (audit, 2026-12-10); 0.6 keeps the stereo feel and survives the fold-down."""
    x, sr = sf.read(str(src), dtype="float64", always_2d=True)
    if sr != SR:
        from math import gcd
        from scipy.signal import resample_poly
        g = gcd(SR, sr)
        x = resample_poly(x, SR // g, sr // g, axis=0)
        sr = SR
    if x.shape[1] == 1:
        x = np.repeat(x, 2, axis=1)
    mid, side = (x[:, 0] + x[:, 1]) / 2, (x[:, 0] - x[:, 1]) / 2 * width
    x = np.stack([mid + side, mid - side], axis=1)
    a = int(start * sr)
    y = x[a:a + int(round(seconds * sr))]
    y = np.pad(y, ((0, max(0, int(round(seconds * sr)) - len(y))), (0, 0)))
    fi, fo = int(fade_in * sr), int(fade_out * sr)
    if fi:
        y[:fi] *= np.linspace(0, 1, fi)[:, None]
    if fo:
        y[-fo:] *= (np.cos(np.linspace(0, np.pi / 2, fo)) ** 2)[:, None] ** 0.5
    sf.write(str(out), y.astype("float32"), sr)
    return Path(out)


def ducked_music(total: float, out, voice, bed, bed_db: float = -17.0) -> Path:
    """The music exactly as it sits in the mix (same gain and ducking), before loudness normalisation."""
    key = Path(out).with_name(Path(out).stem + "-key.wav")
    duck_key(voice, total, key)
    f = [f"[0:a]aresample={SR},aformat=channel_layouts=stereo[sc]",
         f"[1:a]aresample={SR},aformat=channel_layouts=stereo,volume={bed_db}dB[mu0]",
         f"[mu0][sc]sidechaincompress=threshold=0.02:ratio=6:attack=20:release=400:makeup=1,apad,atrim=0:{total:.3f}[out]"]
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(key), "-i", str(bed), "-filter_complex", ";".join(f),
                    "-map", "[out]", "-ar", str(SR), str(out)], check=True)
    return Path(out)


def mux(video, audio, out) -> Path:
    """Copy the video stream and add the mix as AAC 192k; keeps faststart."""
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(video), "-i", str(audio), "-map", "0:v:0",
                    "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", str(SR), "-shortest",
                    "-movflags", "+faststart", str(out)], check=True)
    return Path(out)


def loudness(path) -> dict:
    """Integrated loudness and true peak of a file's audio (ffmpeg ebur128)."""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-filter_complex", "ebur128=peak=true",
                        "-f", "null", "-"], capture_output=True, text=True)
    i = re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)
    p = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r.stderr)
    return {"lufs": float(i[-1]) if i else None, "true_peak": float(p[-1]) if p else None}
