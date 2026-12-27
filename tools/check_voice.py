#!/usr/bin/env python3
"""Listen to the narration with Whisper and compare it with the script: python3 tools/check_voice.py <lesson>
Prints every line that differs. Spelling, numbers and homophones are fine; reword a line that was really misread."""
import difflib, json, os, re, subprocess, sys
import numpy as np, soundfile as sf
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
try: import sherpa_onnx
except ImportError: subprocess.run("pip install -q sherpa-onnx || pip install -q --break-system-packages sherpa-onnx", shell=True, check=True); import sherpa_onnx
d = "models/sherpa-onnx-whisper-base.en"
if not os.path.exists(d):
    subprocess.run("curl -fsSL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 | tar xj -C models", shell=True, check=True)
r = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f"{d}/base.en-encoder.int8.onnx", decoder=f"{d}/base.en-decoder.int8.onnx", tokens=f"{d}/base.en-tokens.txt")
o = f"out/{sys.argv[1]}"; v, sr = sf.read(f"{o}/voice.wav", dtype="float32"); tl = json.load(open(f"{o}/timeline.json"))["l"]; n = 0
norm = lambda s: re.sub(r"[^a-z0-9 ]", "", s.lower().replace("-", " ")).split()
for i, l in tl.items():
    a = v[int(max(0, l["t"] - .15) * sr):int((l["t"] + l["d"] + .15) * sr)]; a = np.interp(np.arange(int(len(a) / 3)) * 3, np.arange(len(a)), a).astype("float32")
    s = r.create_stream(); s.accept_waveform(16000, a); r.decode_stream(s); h = s.result.text.strip()
    if norm(h) != norm(l["x"]): n += 1; print(f"{i} {difflib.SequenceMatcher(None, norm(h), norm(l['x'])).ratio():.2f}\n   script: {l['x']}\n   heard:  {h}")
print(f"{len(tl) - n} of {len(tl)} lines match exactly")
