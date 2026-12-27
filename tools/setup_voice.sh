#!/usr/bin/env bash
# Natural voice (Chatterbox) in its own Python environment, plus Whisper to check every line. Needs huggingface.co.
set -euo pipefail; cd "$(dirname "$0")/.."
[ -d models/sherpa-onnx-whisper-base.en ] || curl -fsSL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 | tar xj -C models
pip install -q uv 2>/dev/null || pip install -q --break-system-packages uv
[ -x .venv-voice/bin/python ] || uv venv -q --python 3.11 .venv-voice
uv pip install -q --python .venv-voice/bin/python --index-strategy unsafe-best-match --extra-index-url https://download.pytorch.org/whl/cpu chatterbox-tts==0.1.7 "setuptools<81" soundfile sherpa-onnx num2words
echo "VOICE READY"
