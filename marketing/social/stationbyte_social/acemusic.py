"""Original instrumental music with ACE-Step 1.5 (MIT licence, run locally; outputs are ours to use commercially).

Owner, 2026-12-10: "all musics should be more energetic", "all musics, including the bg sounds need to be happier".
The numpy beds in sound.py were thin and slow; this generates real arrangements from a text brief, tempo and key.

Runs in ACE-Step's own environment (it needs its pinned torch), from its folder so it finds its checkpoints:

    cd ~/.cache/stationbyte-social/ACE-Step-1.5
    uv run python <repo>/marketing/social/stationbyte_social/acemusic.py spec.json out_dir

spec.json: [{"id": "local-1", "caption": "...", "bpm": 124, "key": "D major", "seconds": 36, "seeds": [11, 12, 13]}]
Writes out_dir/<id>.seed-<n>.wav (48 kHz stereo) and out_dir/generated.json (every take's settings).
Choosing between takes is music_audit.py's job (it listens; this only generates).
"""
from __future__ import annotations

import json
import os
import shutil
import sys
import time
from pathlib import Path

ACE = Path.home() / ".cache/stationbyte-social/ACE-Step-1.5"


def main(spec_path: str, out_dir: str) -> None:
    os.chdir(ACE)
    sys.path.insert(0, str(ACE))
    from acestep.handler import AceStepHandler
    from acestep.inference import GenerationConfig, GenerationParams, generate_music
    from acestep.llm_inference import LLMHandler

    spec = json.loads(Path(spec_path).read_text())
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    dit, llm = AceStepHandler(), LLMHandler()
    dit.initialize_service(project_root=str(ACE), config_path="acestep-v15-turbo", device="mps")
    llm.initialize(checkpoint_dir=str(ACE / "checkpoints"), lm_model_path="acestep-5Hz-lm-1.7B", backend="mlx",
                   device="mps")
    log = []
    for t in spec:
        for seed in t["seeds"]:
            dest = out / f"{t['id']}.seed-{seed}.wav"
            if dest.exists():
                continue
            t0 = time.time()
            params = GenerationParams(caption=t["caption"], lyrics="[Instrumental]", instrumental=True, bpm=t["bpm"],
                                      keyscale=t["key"], timesignature="4", duration=t["seconds"], seed=seed,
                                      inference_steps=8, thinking=True, use_cot_caption=False)
            cfg = GenerationConfig(batch_size=1, audio_format="wav", use_random_seed=False, seeds=[seed])
            res = generate_music(dit, llm, params, cfg, save_dir=str(out / "_raw"))
            if not res.success:
                print("FAILED", t["id"], seed, res.error, flush=True)
                log.append({"id": t["id"], "seed": seed, "error": str(res.error)})
                continue
            src = Path(res.audios[0]["path"])
            shutil.move(str(src), dest)
            log.append({"id": t["id"], "seed": seed, "file": dest.name, "caption": t["caption"], "bpm": t["bpm"],
                        "key": t["key"], "seconds": t["seconds"], "took_s": round(time.time() - t0, 1)})
            print("made", dest.name, f"{time.time() - t0:.0f}s", flush=True)
            (out / "generated.json").write_text(json.dumps(log, indent=2, ensure_ascii=False))
    shutil.rmtree(out / "_raw", ignore_errors=True)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
