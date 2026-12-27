#!/usr/bin/env python3
"""Narration with Chatterbox Turbo (MIT), run inside .venv-voice on GitHub Actions.
  speak.py <shard> <shards>    speaks its share of every waiting lesson into spoken/<lesson>/<id>.flac
The speaker is voice/narrator.wav if Uzair ever records himself, otherwise voice/approved.wav (the synthetic voice he approved).
Whisper checks every line; a line with wrong words is spoken again, up to 5 times."""
import difflib, glob, json, os, re, sys
import numpy as np, soundfile as sf, torch, sherpa_onnx
from huggingface_hub import snapshot_download
from chatterbox.tts_turbo import ChatterboxTurboTTS
k, n = int(sys.argv[1]), int(sys.argv[2]); torch.set_num_threads(os.cpu_count() or 2)
want = {"ready", "preview"} | ({"failed"} if os.environ.get("RETRY") == "true" else set())
jobs = []
for p in sorted(glob.glob("lessons/*/lesson.json")):
    les = json.load(open(p))
    if les.get("status") in want: jobs += [(p.split("/")[1], l) for l in les["lines"]]
jobs = jobs[k::n]
if not jobs: sys.exit(0)
m = ChatterboxTurboTTS.from_local(snapshot_download("ResembleAI/chatterbox-turbo", token=False, allow_patterns=["*.safetensors", "*.json", "*.txt", "*.pt", "*.model"]), "cpu")
ref = "voice/narrator.wav" if os.path.exists("voice/narrator.wav") else "voice/approved.wav"; m.prepare_conditionals(ref); print("speaker:", ref)
d = "models/sherpa-onnx-whisper-base.en"
r = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f"{d}/base.en-encoder.int8.onnx", decoder=f"{d}/base.en-decoder.int8.onnx", tokens=f"{d}/base.en-tokens.txt")
NUM = dict(zip("zero one two three four five six seven eight nine ten eleven twelve".split(), map(str, range(13))))
def norm(s):
    s = re.sub(r"[^a-z0-9 ]", "", s.lower().replace("-", " ").replace("+", " plus ").replace("=", " equals ").replace("%", " percent"))
    return "".join(NUM.get(w, w) for w in s.split())   # compare letters: spacing and spelling of numbers matter less
bad = []
for name, ln in jobs:
    parts = []   # long lines are spoken a few sentences at a time: steadier voice, easier check
    for s in re.split(r"(?<=[.?!:]) +", ln["text"]):
        if parts and len(parts[-1]) + len(s) < 170: parts[-1] += " " + s
        else: parts.append(s)
    out, low = [], 1
    for t in parts:
        best = (-1, None, "")
        for a in range(5):
            torch.manual_seed(100 + a); x = m.generate(t, temperature=.7).squeeze(0).numpy().astype("float32")
            b = np.interp(np.arange(int(len(x) * 16000 / m.sr)) * m.sr / 16000, np.arange(len(x)), x).astype("float32")
            s = r.create_stream(); s.accept_waveform(16000, np.pad(b, 1600)); r.decode_stream(s); h = s.result.text.strip()
            q = difflib.SequenceMatcher(None, norm(h), norm(t), autojunk=False).ratio()
            if len(x) / m.sr > len(t) / 7 + 1.5: q -= .3   # rambling or long silence
            if q > best[0]: best = (q, x, h)
            if q >= .96: break
        i = np.where(abs(best[1]) > .01)[0]; x = best[1][max(0, i[0] - 300):i[-1] + 1200]
        out += ([np.zeros(int(.28 * m.sr), "float32")] if out else []) + [x]; low = min(low, best[0])
        if best[0] < .96: print(f"{name} {ln['id']} {best[0]:.2f}\n   script: {t}\n   heard:  {best[2]}", flush=True)
    os.makedirs(f"spoken/{name}", exist_ok=True); sf.write(f"spoken/{name}/{ln['id']}.flac", np.concatenate(out), m.sr); print("ok" if low >= .8 else "BAD", name, ln["id"], flush=True)
    if low < .8: bad.append(ln["id"])
if bad: sys.exit("VOICE CHECK FAILED, reword these lines: " + ", ".join(bad))
