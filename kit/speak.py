#!/usr/bin/env python3
"""Natural narration with Chatterbox (MIT), run inside .venv-voice by kit/build.py.
  speak.py <lines.json> <out dir>      writes <id>.wav for every line
Uses voice/narrator.wav (Uzair's own recorded voice, with his consent) as the speaker; without it, the model's built-in voice.
Every line is checked by Whisper and spoken again (up to 5 times) until the words are right."""
import difflib, json, os, re, sys
import numpy as np, soundfile as sf, torch, sherpa_onnx
from chatterbox.tts import ChatterboxTTS
torch.set_num_threads(os.cpu_count() or 2)
lines, out = json.load(open(sys.argv[1])), sys.argv[2]
m = ChatterboxTTS.from_pretrained(device="cpu")
if os.path.exists("voice/narrator.wav"): m.prepare_conditionals("voice/narrator.wav", exaggeration=.5); print("speaker: voice/narrator.wav")
else: print("speaker: built-in voice")
d = "models/sherpa-onnx-whisper-base.en"
r = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f"{d}/base.en-encoder.int8.onnx", decoder=f"{d}/base.en-decoder.int8.onnx", tokens=f"{d}/base.en-tokens.txt")
NUM = dict(zip("zero one two three four five six seven eight nine ten eleven twelve".split(), map(str, range(13))))
norm = lambda s: [NUM.get(w, w) for w in re.sub(r"[^a-z0-9 ]", "", s.lower().replace("-", " ").replace("+", " plus ").replace("=", " equals ")).split()]
bad = []
for ln in lines:
    best = (-1, None, "")
    for k in range(5):
        torch.manual_seed(100 + k)
        a = m.generate(ln["text"], exaggeration=.5, cfg_weight=.4, temperature=.7).squeeze(0).numpy().astype("float32")
        b = np.interp(np.arange(int(len(a) * 16000 / m.sr)) * m.sr / 16000, np.arange(len(a)), a).astype("float32")
        s = r.create_stream(); s.accept_waveform(16000, np.pad(b, 1600)); r.decode_stream(s); h = s.result.text.strip()
        q = difflib.SequenceMatcher(None, norm(h), norm(ln["text"])).ratio()
        if q > best[0]: best = (q, a, h)
        if q >= .97: break
    sf.write(f"{out}/{ln['id']}.wav", best[1], m.sr)
    print(f"{ln['id']} {best[0]:.2f} tries {k + 1} {len(best[1]) / m.sr:.1f}s" + ("" if best[0] >= .97 else f"  heard: {best[2]}"), flush=True)
    if best[0] < .8: bad.append(ln["id"])
if bad: sys.exit("VOICE CHECK FAILED, reword these lines: " + ", ".join(bad))
