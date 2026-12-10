"""Listening audit for narration and final mixes: checks the sound itself, not only the words.

Owner, 2026-12-09: "make a really deep and meticulous validation on the sound. Itself. Not just using text."
A text round trip (Whisper) cannot hear that "live" was said as "liv": both spell the same. So this module listens
with a second, independent ear that writes down sounds, not words, and measures the signal:

1. Lexicon: every word's phonemes come from misaki or the hand-made LEXICON; words where misaki and espeak disagree
   must have a written decision (sound.LEXICON or sound.REVIEWED).
2. Phones heard: wav2vec2-lv-60-espeak-cv-ft (a phoneme recognizer trained on Common Voice, outputs IPA) decodes
   each line; the phones are aligned to the intended ones and every word gets a phone error rate.
3. Forced choice, every vowel: the recognizer scores the whole line with the intended vowel and with each other
   English vowel in its place (CTC likelihood). If another vowel explains the audio better, the word is flagged:
   this is the test that catches "liv" for "live", "dee-mos" for "demos", "bit" for "byte".
4. Consonants: same forced choice against near neighbours (s/z, t/d, m/n, ...) and against dropping the consonant.
5. Timing from a forced alignment: pauses inside a word (StationByte must not split into "Station. Byte"),
   which syllable carries the stress (duration, loudness, pitch), speaking pace.
6. Signal: clipping, DC offset, clicks at the edges and inside, energy above 12.5 kHz (Kokoro is 24 kHz; anything
   up there is a resampling artifact), pitch glitches (octave jumps), monotone.
7. Mix: voice-to-music ratio under every line, loudness and true peak, mono fold-down (phones play mono), AAC
   damage (decoded file vs the mix), audio vs video length, and steps 2-3 again on the final mix with the music.
8. Whisper on each line's stretch of the final mix: every word's confidence, and the words against the script.
9. Sync: each line starts in its on-screen scene and doesn't run far past it.

Thresholds are at the top; every number lands in the report so a borderline call can be read, not guessed.
"""
from __future__ import annotations

import json
import re
import subprocess
from functools import lru_cache
from pathlib import Path

import numpy as np
import soundfile as sf

from . import sound

W2V = "facebook/wav2vec2-lv-60-espeak-cv-ft"
SR16 = 16000
HOP = 0.02  # wav2vec2 frame: 320 samples at 16 kHz

# ---- thresholds
TAU_VOWEL = 1.0         # nats: an alternative vowel that beats the intended one by more than this fails
TAU_VOWEL_WARN = -1.0   # within this of the intended one: reported as a near miss for a look
TAU_CONS = 2.5          # nats, consonant substitutions (stressed words fail, others warn)
TAU_DROP = 2.5          # nats, dropping a consonant explains the audio better
TAU_FINAL = -2.0        # nats: the last sound of a brand word at the end of a line must be clearly there, not just
                        # slightly more likely than nothing (Michael's faint "StationByte." t read as "Station Bye")
WORD_PER_FAIL = 0.34    # free-decoding phone error rate per word (after equivalences)
GAP_IN_WORD = 0.10      # s of silence inside one word
GAP_IN_PHRASE = 0.35    # s of silence between two words with no punctuation between them
PACE = (2.6, 6.2)       # syllables per second
VMR_FAIL, VMR_WARN = 9.0, 12.0  # dB voice over the ducked music while a line plays
VMR_HIGH = 20.0                 # dB: above this the music under the voice is too quiet to hear (owner, 2026-12-10)
LUFS, LUFS_TOL, TRUE_PEAK = -14.0, 1.0, -1.0
MONO_COMB_DB = 1.0      # std of the mono-vs-stereo spectrum difference, 100 Hz to 8 kHz
HF_DB = -50.0           # energy above 12.5 kHz relative to the whole line
EDGE = 0.005            # peak in the first and last millisecond of a line
WHISPER_P = 0.5         # word probability on the final mix

# ---- phone inventory
MTOK = {"ʤ": ["dʒ"], "ʧ": ["tʃ"], "A": ["eɪ"], "I": ["aɪ"], "O": ["oʊ"], "W": ["aʊ"], "Y": ["ɔɪ"], "Q": ["oʊ"],
        "T": ["ɾ"], "ᵊ": ["ə"], "ɜɹ": ["ɜː"], "əɹ": ["ɚ"], "ɔɹ": ["ɔːɹ"], "ɑɹ": ["ɑːɹ"], "ɪɹ": ["ɪɹ"], "ɛɹ": ["ɛɹ"],
        "ʊɹ": ["ʊɹ"], "i": ["iː"], "u": ["uː"], "ɑ": ["ɑː"], "ɔ": ["ɔː"], "ɜ": ["ɜː"], "o": ["oʊ"]}
VOWELS = {"iː", "ɪ", "ᵻ", "ə", "ɐ", "ʌ", "ɛ", "æ", "ɑː", "ɔː", "ʊ", "uː", "eɪ", "aɪ", "oʊ", "aʊ", "ɔɪ", "ɜː", "ɚ",
          "ɑːɹ", "ɔːɹ", "ɪɹ", "ɛɹ", "ʊɹ"}
ALT_PLAIN = ["iː", "ɪ", "ə", "ʌ", "ɛ", "æ", "ɑː", "ɔː", "ʊ", "uː", "eɪ", "aɪ", "oʊ", "aʊ", "ɔɪ", "ɚ"]
ALT_R = ["ɑːɹ", "ɔːɹ", "ɪɹ", "ɛɹ", "ʊɹ", "ɚ"]
CONS_ALT = {"s": ["z", "ʃ", "θ"], "z": ["s", "ʒ", "ð"], "t": ["d", "k", "p"], "d": ["t", "ɡ", "b"], "p": ["b", "t"],
            "b": ["p", "d", "v"], "k": ["ɡ", "t"], "ɡ": ["k", "d"], "f": ["v", "θ", "s"], "v": ["f", "b", "ð"],
            "θ": ["f", "s", "t"], "ð": ["d", "z", "v"], "ʃ": ["s", "tʃ"], "tʃ": ["ʃ", "dʒ", "t"], "dʒ": ["tʃ", "ʒ", "d"],
            "m": ["n"], "n": ["m", "ŋ"], "ŋ": ["n"], "l": ["ɹ", "w"], "ɹ": ["l", "w"], "w": ["v", "ɹ"], "j": ["dʒ"]}
# recognizer token -> comparison units
CLS = {"iː": ["i"], "i": ["i"], "ɪ": ["ɪ"], "ᵻ": ["ə"], "ə": ["ə"], "ɐ": ["ə"], "ʌ": ["ʌ"], "ɛ": ["ɛ"], "e": ["ɛ"],
       "æ": ["æ"], "ɑː": ["ɑ"], "ɑ": ["ɑ"], "ɒ": ["ɑ"], "ɔː": ["ɑ"], "ɔ": ["ɑ"], "ʊ": ["ʊ"], "uː": ["u"], "u": ["u"],
       "eɪ": ["eɪ"], "aɪ": ["aɪ"], "oʊ": ["oʊ"], "o": ["oʊ"], "əʊ": ["oʊ"], "aʊ": ["aʊ"], "ɔɪ": ["ɔɪ"], "ɜː": ["ɚ"],
       "ɜ": ["ɚ"], "ɚ": ["ɚ"], "ɑːɹ": ["ɑɹ"], "ɔːɹ": ["ɔɹ"], "oːɹ": ["ɔɹ"], "ɪɹ": ["ɪɹ"],
       "ɛɹ": ["ɛɹ"], "ʊɹ": ["ʊɹ"], "aɪɚ": ["aɪ", "ɚ"], "aɪə": ["aɪ", "ə"], "iə": ["i", "ə"], "əl": ["ə", "l"],
       "ɾ": ["t"], "ʔ": ["t"], "ɫ": ["l"], "r": ["ɹ"], "n̩": ["n"], "l̩": ["l"], "ts": ["t", "s"]}
REDUCED = {"ə", "ɪ", "ʌ", "ʊ"}


def vowel_class(tok: str) -> str:
    return "".join(CLS.get(tok, [tok]))


SHORT = ["ɑ", "ɔ", "ɒ", "e", "o", "i", "u", "ɜ", "ᵻ", "ɐ"]  # the recognizer's other spellings of the same vowels
# Accepted American variants for one word: word (lower case) -> {intended vowel class: accepted classes}.
ACCEPT = {"want": {"ɑ": {"ʌ"}}, "on": {"ɑ": {"ɔ"}}, "calling": {"ɑ": {"ɔ"}}, "a": {"ə": {"eɪ"}},
          "the": {"ə": {"i", "ɪ"}}, "to": {"ə": {"u", "ʊ"}}, "for": {"ɔɹ": {"ɚ"}}, "your": {"ʊɹ": {"ɔɹ", "ɚ"}},
          "yours": {"ɔɹ": {"ʊɹ"}}, "their": {"ɛɹ": {"ɚ"}}, "they're": {"ɛɹ": {"ɚ"}}}


def vowel_ok(intended: str, alt: str, stress: str, word: str = "") -> bool:
    """True if `alt` in place of `intended` is still a correct (if casual) American pronunciation."""
    a, b = vowel_class(intended), vowel_class(alt)
    if a == b or {a, b} <= {"ɑ", "ɔ"}:
        return True
    if b in ACCEPT.get(word.lower(), {}).get(a, set()):
        return True
    if stress == "U":  # unstressed: reductions are normal speech
        if a.endswith("ɹ") or a == "ɚ":
            return b in ("ɚ", "ʊɹ", "ɔɹ") or b == a
        return b in REDUCED or (a == "i" and b == "ɪ") or (a == "u" and b == "ʊ")
    return False


def cons_ok(intended: str, alt: str, word_final: bool) -> bool:
    pair = {intended, alt}
    return pair <= {"t", "d", "ɾ"} or (word_final and pair <= {"s", "z"})


def tokenize_word(ph: str, vocab: dict) -> list[dict]:
    """misaki phonemes of one word (may hold spaces) -> recognizer tokens with stress for vowels."""
    out, pending, i = [], None, 0
    ph = ph.strip()
    while i < len(ph):
        c = ph[i]
        if c == " ":  # a word boundary inside one token ("stationbyte.com" = station byte dot com)
            if out:
                out[-1]["sub_last"] = True
            i += 1
            continue
        if c in "ˈˌ":
            pending = "P" if c == "ˈ" else "S"
            i += 1
            continue
        two = ph[i:i + 2]
        if two in MTOK:
            toks, i = MTOK[two], i + 2
        elif c in MTOK:
            toks, i = MTOK[c], i + 1
        else:
            toks, i = [c], i + 1
        for t in toks:
            if t not in vocab:
                raise ValueError(f"phone {t!r} from {ph!r} is not in the recognizer's inventory")
            v = t in VOWELS
            out.append({"tok": t, "vowel": v, "stress": (pending or "U") if v else None})
            if v:
                pending = None
    return out


# ---------------------------------------------------------------------------------------------- recognizer
@lru_cache(maxsize=1)
def _w2v():
    import torch
    from huggingface_hub import snapshot_download
    from transformers import Wav2Vec2ForCTC
    p = Path(snapshot_download(W2V, allow_patterns=["*.json", "*.bin"]))
    model = Wav2Vec2ForCTC.from_pretrained(str(p)).eval()
    vocab = json.loads((p / "vocab.json").read_text())
    if isinstance(next(iter(vocab.values())), dict):
        vocab = vocab.get("en") or next(iter(vocab.values()))
    torch.set_grad_enabled(False)
    return model, vocab, {v: k for k, v in vocab.items()}


def load16(path, t0: float | None = None, t1: float | None = None) -> np.ndarray:
    a, sr = sf.read(str(path), dtype="float32", always_2d=True)
    a = a.mean(axis=1)
    if t0 is not None:
        a = a[max(0, int(t0 * sr)):int(t1 * sr)]
    from math import gcd
    from scipy.signal import resample_poly
    g = gcd(sr, SR16)
    return resample_poly(a, SR16 // g, sr // g).astype("float32")


def logprobs(a16: np.ndarray):
    import torch
    model, _, _ = _w2v()
    x = (a16 - a16.mean()) / (a16.std() + 1e-7)
    logits = model(torch.from_numpy(x)[None]).logits[0]
    return torch.log_softmax(logits.float(), dim=-1)


def greedy(lp) -> list[str]:
    _, _, inv = _w2v()
    ids = lp.argmax(-1).tolist()
    out, prev = [], None
    for i in ids:
        if i != prev and i != 0:
            out.append(inv[i])
        prev = i
    return [t for t in out if t not in ("<s>", "</s>", "<unk>", "<pad>")]


def nll(lp, seqs: list[list[str]]) -> list[float]:
    """CTC negative log-likelihood of the audio under each phone sequence (one batch)."""
    import torch
    import torch.nn.functional as F
    _, vocab, _ = _w2v()
    T, V = lp.shape
    ids = [[vocab[t] for t in s] for s in seqs]
    L = max(len(s) for s in ids)
    tgt = torch.zeros((len(ids), L), dtype=torch.long)
    for k, s in enumerate(ids):
        tgt[k, :len(s)] = torch.tensor(s)
    out = []
    B = 64
    for s0 in range(0, len(ids), B):
        b = ids[s0:s0 + B]
        x = lp[:, None, :].expand(T, len(b), V)
        loss = F.ctc_loss(x, tgt[s0:s0 + len(b)], torch.full((len(b),), T, dtype=torch.long),
                          torch.tensor([len(s) for s in b]), blank=0, reduction="none", zero_infinity=True)
        out += loss.tolist()
    return out


def force_align(lp, seq: list[str]) -> list[tuple[int, int]]:
    """Viterbi CTC alignment: (first frame, last frame + 1) for each token of `seq`."""
    _, vocab, _ = _w2v()
    E = lp.numpy()
    ids = [vocab[t] for t in seq]
    S = 2 * len(ids) + 1
    lab = [0 if s % 2 == 0 else ids[s // 2] for s in range(S)]
    T = E.shape[0]
    D = np.full((T, S), -np.inf)
    B = np.zeros((T, S), dtype=np.int8)
    D[0, 0] = E[0, lab[0]]
    if S > 1:
        D[0, 1] = E[0, lab[1]]
    for t in range(1, T):
        for s in range(S):
            cands = [D[t - 1, s]]
            if s >= 1:
                cands.append(D[t - 1, s - 1])
            if s >= 2 and lab[s] != 0 and lab[s] != lab[s - 2]:
                cands.append(D[t - 1, s - 2])
            k = int(np.argmax(cands))
            D[t, s] = cands[k] + E[t, lab[s]]
            B[t, s] = k
    s = S - 1 if D[T - 1, S - 1] >= D[T - 1, S - 2] else S - 2
    path = [0] * T
    for t in range(T - 1, -1, -1):
        path[t] = s
        s -= B[t, s]
    spans = [[None, None] for _ in ids]
    for t, s in enumerate(path):
        if s % 2 == 1:
            j = s // 2
            spans[j][0] = t if spans[j][0] is None else spans[j][0]
            spans[j][1] = t + 1
    # tokens the path skipped can't happen in CTC (every label state is visited) but guard anyway
    last = 0
    for sp in spans:
        if sp[0] is None:
            sp[0] = sp[1] = last
        last = sp[1]
    return [tuple(sp) for sp in spans]


def edit_align(ref: list[str], hyp: list[str], same) -> list[tuple[int | None, int | None]]:
    """Levenshtein alignment: pairs of (ref index, hyp index), None for an insertion or deletion."""
    n, m = len(ref), len(hyp)
    D = np.zeros((n + 1, m + 1))
    D[:, 0] = np.arange(n + 1)
    D[0, :] = np.arange(m + 1)
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            D[i, j] = min(D[i - 1, j] + 1, D[i, j - 1] + 1, D[i - 1, j - 1] + (0 if same(ref[i - 1], hyp[j - 1]) else 1))
    i, j, out = n, m, []
    while i or j:
        if i and j and D[i, j] == D[i - 1, j - 1] + (0 if same(ref[i - 1], hyp[j - 1]) else 1):
            out.append((i - 1, j - 1)); i -= 1; j -= 1
        elif i and D[i, j] == D[i - 1, j] + 1:
            out.append((i - 1, None)); i -= 1
        else:
            out.append((None, j - 1)); j -= 1
    return out[::-1]


def units(toks: list[str]) -> list[str]:
    u = []
    for t in toks:
        for x in CLS.get(t, [t]):
            if x == "ɹ" and u and u[-1] == "ɚ":
                continue
            if x == "ɹ" and u and u[-1] in ("ɑ", "ɔ", "ɪ", "ɛ", "ʊ", "oʊ", "i", "eɪ", "u"):
                u[-1] = {"oʊ": "ɔ", "i": "ɪ", "eɪ": "ɛ", "u": "ʊ"}.get(u[-1], u[-1]) + "ɹ"
            else:
                u.append(x)
    return u


# ---------------------------------------------------------------------------------------------- one line
def intended(text: str) -> tuple[list[dict], list[dict]]:
    _, vocab, _ = _w2v()
    _, words = sound.phonemize(text)
    seq = []
    for wi, w in enumerate(words):
        toks = tokenize_word(w["phonemes"], vocab)
        for k, t in enumerate(toks):
            t.update(word=wi, first=k == 0, last=k == len(toks) - 1)
        w["n"] = len(toks)
        seq += toks
    return words, seq


def pronunciation(lp, words: list[dict], seq: list[dict], stage: str) -> dict:
    """Steps 2-4 on one stretch of audio."""
    toks = [t["tok"] for t in seq]
    base = nll(lp, [toks])[0]
    findings = []
    # 2. free decoding vs intended, per word
    heard = greedy(lp)
    ref_u, ref_w, ref_s = [], [], []
    for t in seq:
        for u in units([t["tok"]]):
            ref_u.append(u); ref_w.append(t["word"]); ref_s.append(t["stress"])
    hyp_u = units(heard)

    def same(a, b):
        return a == b or {a, b} <= {"ɑ", "ɔ"} or {a, b} <= {"t", "d"} or {a, b} <= {"ɑɹ", "ɔɹ"} and False
    pairs = edit_align(ref_u, hyp_u, same)
    err = {i: 0 for i in range(len(words))}
    tot = {i: 0 for i in range(len(words))}
    heard_by_word = {i: [] for i in range(len(words))}
    last_w = 0
    for ri, hi in pairs:
        w = ref_w[ri] if ri is not None else last_w
        if ri is not None:
            tot[w] += 1
            last_w = w
        if hi is not None:
            heard_by_word[w].append(hyp_u[hi])
        if ri is None or hi is None:
            err[w] += 1
        elif not same(ref_u[ri], hyp_u[hi]):
            ok = ref_s[ri] is not None and vowel_ok(ref_u[ri], hyp_u[hi], ref_s[ri], words[ref_w[ri]]["text"])
            err[w] += 0 if ok else 1
    wrows = []
    for i, w in enumerate(words):
        per = err[i] / max(1, tot[i])
        wrows.append({"word": w["text"], "phonemes": w["phonemes"], "source": w["source"],
                      "intended": "".join(ref_u[k] for k in range(len(ref_u)) if ref_w[k] == i),
                      "heard": "".join(heard_by_word[i]), "per": round(per, 2)})
        if per >= WORD_PER_FAIL and tot[i] >= 2:
            stressed = any(t["stress"] in ("P", "S") for t in seq if t["word"] == i)
            findings.append({"level": "fail" if stressed else "warn", "stage": stage, "check": "phones heard",
                             "word": w["text"],
                             "detail": f"intended /{wrows[-1]['intended']}/, heard /{wrows[-1]['heard']}/ "
                                       f"({err[i]} of {tot[i]} phones off)"})
    # 3-4. forced choice: each slot's best correct form against its best wrong one, on the whole line
    variants, meta = [], []

    def add(j, repl, kind, alt, ok):
        variants.append(toks[:j] + repl + toks[j + 1:]); meta.append((kind, j, alt, ok))
    for j, t in enumerate(seq):
        tok, st = t["tok"], t["stress"]
        if t["vowel"]:
            for alt in ALT_PLAIN + ALT_R + SHORT:
                if alt == tok or alt not in _w2v()[1]:
                    continue
                add(j, [alt], "vowel", alt, vowel_ok(tok, alt, st, words[t["word"]]["text"]))
            if tok.endswith("ɹ"):  # the same r-vowel written as vowel + r
                base_v = {"ɑːɹ": ["ɑː", "ɑ"], "ɔːɹ": ["ɔː", "oʊ", "o", "ɔ"], "ɪɹ": ["ɪ", "iː"], "ɛɹ": ["ɛ", "e", "eɪ"],
                          "ʊɹ": ["ʊ", "uː"]}[tok]
                for v in base_v:
                    add(j, [v, "ɹ"], "vowel", v + "ɹ", True)
            if tok in ("ə", "ɐ") and j + 1 < len(seq) and seq[j + 1]["tok"] == "l":  # dark l: "real" = ree-əl
                variants.append(toks[:j] + ["əl"] + toks[j + 2:]); meta.append(("vowel", j, "əl", True))
        else:
            for alt in CONS_ALT.get(tok, []):
                add(j, [alt], "cons", alt, cons_ok(tok, alt, t["last"]))
            for alt in ("ɾ", "ʔ") if tok in ("t", "d") else ():
                add(j, [alt], "cons", alt, True)
            nxt = seq[j + 1] if j + 1 < len(seq) else None
            prv = seq[j - 1] if j else None
            # Normal American speech, not errors: a word-final t/d before a consonant is unreleased or blends in
            # ("want yours", "byte dot com", "and the"); t after n before a weak vowel goes ("twenty" = twenny).
            # A t/d at the end of a phrase (nothing follows) must be heard: "by StationByte." is not "Station Bye".
            elision = tok in ("t", "d") and nxt is not None and (
                (t["last"] or t.get("sub_last")) and not nxt["vowel"]
                or prv is not None and prv["tok"] == "n" and nxt["vowel"] and nxt["stress"] == "U")
            add(j, [], "drop", None, elision)
    scores = nll(lp, variants) if variants else []
    good, bad = {}, {}
    for (kind, j, alt, ok), sc in zip(meta, scores):
        key = (kind if kind != "drop" else "cons", j)
        d = good if ok else bad
        if key not in d or sc < d[key][1]:
            d[key] = (alt if kind != "drop" else None, sc)
    choice = []
    for key in sorted(bad, key=lambda k: k[1]):
        kind, j = key
        t, w = seq[j], words[seq[j]["word"]]
        g = min(base, good[key][1]) if key in good else base
        alt, sc = bad[key]
        margin = g - sc  # > 0: a wrong form explains the audio better than any right one
        row = {"word": w["text"], "kind": kind, "phone": t["tok"], "stress": t["stress"], "best_wrong": alt,
               "best_right": good.get(key, (t["tok"],))[0] if key in good and good[key][1] < base else t["tok"],
               "margin": round(margin, 2)}
        choice.append(row)
        what = f"/{t['tok']}/ sounds like " + (f"/{alt}/" if alt else "nothing (dropped)")
        stressed_word = any(x["stress"] in ("P", "S") for x in seq if x["word"] == t["word"])
        if kind == "vowel":
            if margin > TAU_VOWEL:
                findings.append({"level": "fail", "stage": stage, "check": "vowel", "word": w["text"],
                                 "detail": f"{what} (+{margin:.1f})"})
            elif margin > TAU_VOWEL_WARN and t["stress"] != "U":
                findings.append({"level": "warn", "stage": stage, "check": "vowel (near)", "word": w["text"],
                                 "detail": f"{what}: almost as likely ({margin:+.1f})"})
        elif alt is None and w["source"] == "lexicon" and j == len(seq) - 1 and margin > TAU_FINAL:
            findings.append({"level": "fail", "stage": stage, "check": "weak final sound", "word": w["text"],
                             "detail": f"/{t['tok']}/ at the end of the line is barely there ({margin:+.1f}; needs {TAU_FINAL})"})
        elif margin > (TAU_DROP if alt is None else TAU_CONS):
            lvl = "fail" if w["source"] == "lexicon" or stressed_word else "warn"
            findings.append({"level": lvl, "stage": stage, "check": "dropped sound" if alt is None else "consonant",
                             "word": w["text"], "detail": f"{what} (+{margin:.1f})"})
    return {"heard": " ".join(heard), "nll": round(base, 2), "words": wrows, "choices": choice, "findings": findings}


def prosody(a16: np.ndarray, lp, words: list[dict], seq: list[dict], text: str) -> dict:
    """Step 5 and the voice part of step 6 that needs the alignment."""
    import librosa
    spans = force_align(lp, [t["tok"] for t in seq])
    nfr = lp.shape[0]
    fr = int(HOP * SR16)
    rms = np.array([np.sqrt(np.mean(a16[i * fr:(i + 1) * fr] ** 2) + 1e-12) for i in range(nfr)])
    db = 20 * np.log10(rms)
    silent = db < db.max() - 38
    f0, vflag, _ = librosa.pyin(a16, fmin=65, fmax=420, sr=SR16, frame_length=1024, hop_length=fr)
    f0 = np.where(vflag, f0, np.nan)[:nfr]
    findings = []
    wt = []
    for wi, w in enumerate(words):
        ks = [k for k, t in enumerate(seq) if t["word"] == wi]
        s0, s1 = spans[ks[0]][0], spans[ks[-1]][1]
        wt.append({"word": w["text"], "t0": round(s0 * HOP, 3), "t1": round(s1 * HOP, 3)})
        # pauses inside the word
        gap = max((int(silent[spans[a][1]:spans[b][0]].sum()) for a, b in zip(ks, ks[1:])), default=0) * HOP
        wt[-1]["gap_in_word"] = round(gap, 3)
        if gap > GAP_IN_WORD:
            findings.append({"level": "fail", "stage": "voice", "check": "pause inside word", "word": w["text"],
                             "detail": f"{gap * 1000:.0f} ms of silence splits the word"})
        # stress
        vk = [k for k in ks if seq[k]["vowel"]]
        prim = [k for k in vk if seq[k]["stress"] == "P"]
        if len(vk) >= 2 and len(prim) == 1:
            feats = []
            for n, k in enumerate(vk):  # stress = pitch and loudness peak around the vowel (±60 ms of its frames)
                a = max(0, spans[k][0] - 3)
                b = min(nfr, spans[k][1] + 3)
                seg_f0 = f0[a:b]
                feats.append([0.0, float(db[a:b].max()),
                              float(np.nanmax(seg_f0)) if np.isfinite(seg_f0).any() else np.nan])
            F = np.array(feats, dtype=float)
            z = np.zeros(len(vk))
            for c in range(3):
                col = F[:, c]
                if np.isfinite(col).sum() >= 2 and np.nanstd(col) > 1e-6:
                    zc = (col - np.nanmean(col)) / np.nanstd(col)
                    z += np.nan_to_num(zc)
            top = vk[int(np.argmax(z))]
            want = prim[0]
            wt[-1]["stress"] = {"intended": seq[want]["tok"], "loudest": seq[top]["tok"],
                                "scores": [round(float(v), 2) for v in z]}
            gap_z = float(z.max() - z[vk.index(want)])
            if top != want and (gap_z > 1.5 and w["source"] == "lexicon" or gap_z > 2.5):
                lvl = "fail" if w["source"] == "lexicon" else "warn"
                findings.append({"level": lvl, "stage": "voice", "check": "stress", "word": w["text"],
                                 "detail": f"stress heard on /{seq[top]['tok']}/, meant /{seq[want]['tok']}/"})
    # pauses between words with no punctuation in between
    toks_text = re.findall(r"[\w$'’.\-/]+|[,.;:?!—]", text)
    for a, b in zip(wt, wt[1:]):
        g = int(silent[int(a["t1"] / HOP):int(b["t0"] / HOP)].sum()) * HOP
        between = text[text.find(a["word"]) + len(a["word"]):text.find(b["word"], text.find(a["word"]) + len(a["word"]))]
        if g > GAP_IN_PHRASE and not re.search(r"[,.;:?!—]", between + a["word"][-1:]):
            findings.append({"level": "warn", "stage": "voice", "check": "pause", "word": f"{a['word']} … {b['word']}",
                             "detail": f"{g * 1000:.0f} ms pause with no comma or full stop"})
    del toks_text
    # pace
    speech = (wt[-1]["t1"] - wt[0]["t0"]) - float(silent[int(wt[0]["t0"] / HOP):int(wt[-1]["t1"] / HOP)].sum()) * HOP
    syl = sum(1 for t in seq if t["vowel"])
    pace = syl / max(speech, 0.1)
    if not PACE[0] <= pace <= PACE[1]:
        findings.append({"level": "warn", "stage": "voice", "check": "pace",
                         "detail": f"{pace:.1f} syllables a second (natural: {PACE[0]}–{PACE[1]})"})
    # pitch
    v = f0[np.isfinite(f0)]
    jumps = 0
    prev = None
    for x in f0:
        if np.isfinite(x) and prev is not None and np.isfinite(prev) and abs(np.log2(x / prev)) > 0.6:
            jumps += 1
        prev = x
    st_range = float(12 * np.log2(np.percentile(v, 95) / np.percentile(v, 5))) if len(v) > 10 else 0.0
    if jumps:
        findings.append({"level": "warn", "stage": "voice", "check": "pitch glitch",
                         "detail": f"{jumps} octave jump(s) in the pitch track"})
    if st_range < 3.0:
        findings.append({"level": "warn", "stage": "voice", "check": "monotone",
                         "detail": f"pitch range {st_range:.1f} semitones"})
    return {"words": wt, "pace_syl_s": round(pace, 2), "f0_median": round(float(np.median(v)), 1) if len(v) else None,
            "f0_range_st": round(st_range, 1), "pitch_jumps": jumps, "findings": findings}


def signal(path) -> dict:
    """Step 6: the line's samples."""
    x, sr = sf.read(str(path), dtype="float64", always_2d=True)
    x = x.mean(axis=1)
    f = []
    peak = float(np.abs(x).max())
    clips = int((np.abs(x) >= 0.999).sum())
    dc = float(x.mean())
    ms = int(0.001 * sr)
    edges = (float(np.abs(x[:ms]).max()), float(np.abs(x[-ms:]).max()))
    spec = np.abs(np.fft.rfft(x * np.hanning(len(x)))) ** 2
    freqs = np.fft.rfftfreq(len(x), 1 / sr)
    hf = 10 * np.log10(spec[freqs > 12500].sum() / spec.sum() + 1e-20)
    d2 = np.abs(np.diff(x, 2))
    win = int(0.005 * sr)
    med = np.convolve(d2, np.ones(win) / win, mode="same")
    clicks = int(((d2 > 0.08) & (d2 > 12 * (med + 1e-4))).sum())
    if clips:
        f.append({"level": "fail", "stage": "voice", "check": "clipping", "detail": f"{clips} samples at full scale"})
    if abs(dc) > 1e-3:
        f.append({"level": "warn", "stage": "voice", "check": "DC offset", "detail": f"{dc:.4f}"})
    if max(edges) > EDGE:
        f.append({"level": "fail", "stage": "voice", "check": "edge click",
                  "detail": f"line starts/ends at {edges[0]:.3f}/{edges[1]:.3f} instead of silence"})
    if hf > HF_DB:
        f.append({"level": "fail", "stage": "voice", "check": "artifacts above 12.5 kHz",
                  "detail": f"{hf:.0f} dB (the voice model stops at 12 kHz; this is resampling noise)"})
    if clicks:
        f.append({"level": "warn", "stage": "voice", "check": "click inside", "detail": f"{clicks} sharp sample jumps"})
    return {"peak_dbfs": round(20 * np.log10(peak + 1e-12), 1), "clipped": clips, "dc": round(dc, 5),
            "edges": [round(e, 4) for e in edges], "hf_db": round(float(hf), 1), "clicks": clicks, "findings": f}


def audit_line(wav, text: str) -> dict:
    words, seq = intended(text)
    a16 = load16(wav)
    lp = logprobs(a16)
    pron = pronunciation(lp, words, seq, "voice")
    pros = prosody(a16, lp, words, seq, text)
    sig = signal(wav)
    # Whisper's confidence in each word of the line alone (a low one marks a word that is hard to make out)
    segs, _ = sound._whisper().transcribe(a16, language="en", beam_size=5, word_timestamps=True)
    low = [(w.word.strip(), round(w.probability, 2)) for sg in segs for w in (sg.words or []) if w.probability < WHISPER_P]
    for w, p in low:
        sig["findings"].append({"level": "warn", "stage": "voice", "check": "unclear word (Whisper)", "word": w,
                                "detail": f"confidence {p}"})
    return {"text": text, "phonemes": sound.phonemize(text)[0], "pronunciation": pron, "prosody": pros,
            "signal": sig, "findings": pron["findings"] + pros["findings"] + sig["findings"]}


# ---------------------------------------------------------------------------------------------- the mix
def decode(path) -> np.ndarray:
    r = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(path), "-vn", "-f", "f32le", "-ac", "2", "-ar",
                        str(sound.SR), "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype="float32").reshape(-1, 2).astype("float64")


def _db(x):
    return 20 * np.log10(np.sqrt(np.mean(np.square(x))) + 1e-12)


def _hp(x, hz=100.0):
    from scipy.signal import butter, sosfilt
    return sosfilt(butter(2, hz, "highpass", fs=sound.SR, output="sos"), x)


def probe_durations(mp4) -> dict:
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,duration", "-of", "json", str(mp4)],
                       capture_output=True, text=True, check=True)
    return {s["codec_type"]: float(s["duration"]) for s in json.loads(r.stdout)["streams"]}


def audit_mix(mp4, mix_wav, voice_wav, ducked_wav, lines: list[dict], total: float) -> dict:
    """lines: [{"at", "end", "text", "window": (w0, w1)}] in video time."""
    f = []
    y = decode(mp4)
    L, R = y[:, 0], y[:, 1]
    # loudness and peaks
    lo = sound.loudness(mp4)
    if lo["lufs"] is None or abs(lo["lufs"] - LUFS) > LUFS_TOL:
        f.append({"level": "fail", "stage": "mix", "check": "loudness", "detail": f"{lo['lufs']} LUFS (target {LUFS})"})
    if lo["true_peak"] is None or lo["true_peak"] > TRUE_PEAK:
        f.append({"level": "fail", "stage": "mix", "check": "true peak", "detail": f"{lo['true_peak']} dBTP"})
    clips = int((np.abs(y) >= 0.999).sum())
    if clips:
        f.append({"level": "fail", "stage": "mix", "check": "clipping", "detail": f"{clips} samples"})
    # mono fold-down
    from scipy.signal import welch
    corr = float(np.corrcoef(L, R)[0, 1]) if np.std(L) > 0 and np.std(R) > 0 else 1.0
    fq, pm = welch((L + R) / 2, fs=sound.SR, nperseg=4096)
    _, pl = welch(L, fs=sound.SR, nperseg=4096)
    _, pr = welch(R, fs=sound.SR, nperseg=4096)
    band = (fq > 100) & (fq < 8000)
    diff = 10 * np.log10(pm[band] + 1e-20) - 10 * np.log10((pl[band] + pr[band]) / 2 + 1e-20)
    comb = float(np.std(diff))
    mono_loss = float(np.mean(diff))
    if comb > MONO_COMB_DB or mono_loss < -1.5:
        f.append({"level": "fail", "stage": "mix", "check": "mono fold-down",
                  "detail": f"comb ripple {comb:.2f} dB, level {mono_loss:+.1f} dB when a phone plays it in mono"})
    # AAC damage and lengths
    m, _ = sf.read(str(mix_wav), dtype="float64", always_2d=True)
    n = min(len(m), len(y))
    seg = slice(0, min(n, sound.SR * 6))
    xc = np.correlate(y[seg, 0][:sound.SR * 2], m[seg, 0][:sound.SR * 2 + 4096], mode="full") if n > sound.SR * 2 else None
    lag = 0
    if xc is not None:
        lag = int(np.argmax(np.abs(xc)) - (sound.SR * 2 + 4096 - 1))
    a0, b0 = (lag, 0) if lag >= 0 else (0, -lag)
    k = min(n - abs(lag), len(m) - b0, len(y) - a0)
    resid = _db(y[a0:a0 + k] - m[b0:b0 + k]) - _db(m[b0:b0 + k])
    if resid > -20:
        f.append({"level": "warn", "stage": "mix", "check": "encoding", "detail": f"AAC differs from the mix by {resid:.0f} dB"})
    du = probe_durations(mp4)
    if abs(du.get("audio", 0) - du.get("video", 0)) > 0.1:
        f.append({"level": "fail", "stage": "mix", "check": "length",
                  "detail": f"audio {du.get('audio')} s vs video {du.get('video')} s"})
    rows = []
    if voice_wav:
        v, _ = sf.read(str(voice_wav), dtype="float64", always_2d=True)
        mu, _ = sf.read(str(ducked_wav), dtype="float64", always_2d=True)
        v, mu = _hp(v.mean(axis=1)), _hp(mu.mean(axis=1))
        for n, ln in enumerate(lines):
            nxt = lines[n + 1]["at"] if n + 1 < len(lines) else total
            c0, c1 = max(0.0, ln["at"] - 0.08), min(total, ln["end"] + 0.12, nxt - 0.02)
            i0, i1 = int(ln["at"] * sound.SR), int(ln["end"] * sound.SR)
            vmr = _db(v[i0:i1]) - _db(mu[i0:i1])
            row = {"text": ln["text"], "vmr_db": round(vmr, 1)}
            if vmr < VMR_FAIL:
                f.append({"level": "fail", "stage": "mix", "check": "voice over music", "word": ln["text"],
                          "detail": f"voice only {vmr:.1f} dB above the music"})
            elif vmr > VMR_HIGH:
                f.append({"level": "fail", "stage": "mix", "check": "music under the voice", "word": ln["text"],
                          "detail": f"music {vmr:.1f} dB under the voice: too quiet to hear"})
            elif vmr < VMR_WARN:
                f.append({"level": "warn", "stage": "mix", "check": "voice over music", "word": ln["text"],
                          "detail": f"voice {vmr:.1f} dB above the music"})
            # the same pronunciation checks, on the final mix with the music
            words, seq = intended(ln["text"])
            a16 = load16_array(y, c0, c1)
            lp = logprobs(a16)
            pron = pronunciation(lp, words, seq, "mix")
            row["heard"] = pron["heard"]
            row["findings"] = pron["findings"]
            f += pron["findings"]
            # sync with the scene on screen
            w0, w1 = ln["window"]
            if ln["at"] < w0 - 0.2 or ln["at"] > w1 - 0.5 or ln["end"] > w1 + 1.0:
                f.append({"level": "fail", "stage": "sync", "check": "scene", "word": ln["text"],
                          "detail": f"line {ln['at']:.2f}–{ln['end']:.2f} s, its scene is {w0:.2f}–{w1:.2f} s"})
            # Whisper on this line's stretch of the final mix
            segs, _ = sound._whisper().transcribe(a16, language="en", beam_size=5, word_timestamps=True)
            ws = [w for sg in segs for w in (sg.words or [])]
            hyp = " ".join(w.word.strip() for w in ws)
            wer = sound._wer(sound._norm(ln["text"]), sound._norm(hyp))
            row["whisper"] = hyp
            row["whisper_wer"] = round(wer, 3)
            row["whisper_low"] = [(w.word.strip(), round(w.probability, 2)) for w in ws if w.probability < WHISPER_P]
            if wer > 0:
                f.append({"level": "fail", "stage": "mix", "check": "words (Whisper)", "word": ln["text"],
                          "detail": f"heard “{hyp}” (word error {wer:.2f})"})
            for w, p in row["whisper_low"]:
                f.append({"level": "warn", "stage": "mix", "check": "unclear word (Whisper)", "word": w,
                          "detail": f"confidence {p} in “{ln['text']}”"})
            rows.append(row)
    return {"loudness": lo, "mono": {"corr": round(corr, 3), "comb_db": round(comb, 2), "level_db": round(mono_loss, 2)},
            "aac_residual_db": round(float(resid), 1), "durations": du, "lines": rows, "findings": f}


def load16_array(y: np.ndarray, t0: float, t1: float) -> np.ndarray:
    from math import gcd
    from scipy.signal import resample_poly
    a = y[int(t0 * sound.SR):int(t1 * sound.SR)].mean(axis=1)
    g = gcd(sound.SR, SR16)
    return resample_poly(a, SR16 // g, sound.SR // g).astype("float32")


def whisper_mix(y: np.ndarray, lines: list[dict]) -> list[dict]:
    """Step 8: Whisper hears the final mix; low-confidence words and any word off the script."""
    f = []
    a16 = load16_array(y, 0, len(y) / sound.SR)
    segs, _ = sound._whisper().transcribe(a16, language="en", beam_size=5, word_timestamps=True)
    words = [w for s in segs for w in (s.words or [])]
    for ln in lines:
        got = [w for w in words if ln["at"] - 0.3 <= (w.start + w.end) / 2 <= ln["end"] + 0.3]
        hyp = " ".join(w.word.strip() for w in got)
        wer = sound._wer(sound._norm(ln["text"]), sound._norm(hyp))
        if wer > 0:
            f.append({"level": "fail", "stage": "mix", "check": "words (Whisper)", "word": ln["text"],
                      "detail": f"heard “{hyp}” (word error {wer:.2f})"})
        for w in got:
            if w.probability < WHISPER_P:
                f.append({"level": "warn", "stage": "mix", "check": "unclear word (Whisper)", "word": w.word.strip(),
                          "detail": f"confidence {w.probability:.2f} in “{ln['text']}”"})
    return f


def lexicon_review(texts: list[str]) -> list[dict]:
    """Step 1: words misaki and espeak disagree on, without a written decision."""
    k = sound._kokoro()
    f = []
    for text in texts:
        for w in sound.phonemize(text)[1]:
            key = w["text"].lower()
            if w["source"] == "lexicon" or key in sound.REVIEWED:
                continue
            e = k.tokenizer.phonemize(w["text"], "en-us")
            sm, se = _skeleton(w["phonemes"]), _skeleton(e)
            if len(sm) <= 1 and len(se) <= 1:  # one syllable: stress is the sentence's business, not the word's
                sm, se = [x.strip("ˈ") for x in sm], [x.strip("ˈ") for x in se]
            if sm != se:
                f.append({"level": "fail", "stage": "lexicon", "check": "undecided pronunciation", "word": w["text"],
                          "detail": f"misaki {w['phonemes']} vs espeak {e}: add to LEXICON or REVIEWED"})
    return f


def _skeleton(ph: str) -> list[str]:
    ph = ph.replace("ː", "")
    for a, b in (("A", "eɪ"), ("I", "aɪ"), ("O", "oʊ"), ("W", "aʊ"), ("Y", "ɔɪ"), ("T", "ɾ"), ("ᵊ", "ə")):
        ph = ph.replace(a, b)
    ph = re.sub("ɜɹ|əɹ|ɜ", "ɚ", ph).replace("ᵻ", "ɪ").replace("ɐ", "ə").replace("ɔ", "ɑ")
    out, st = [], ""
    for m in re.finditer(r"[ˈˌ]|eɪ|aɪ|oʊ|aʊ|ɑɪ|[iɪəʌɛæɑʊuɚoe]", ph):
        t = m.group()
        if t in "ˈˌ":
            st = "ˈ" if t == "ˈ" else ""
            continue
        out.append(st + t)
        st = ""
    return out
