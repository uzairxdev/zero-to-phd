#!/usr/bin/env bash
# Prepare a Linux machine (GitHub Actions or a cloud session) to build lessons. Safe to run again.
set -euo pipefail; cd "$(dirname "$0")/.."
SUDO=""; [ "$(id -u)" -ne 0 ] && SUDO=sudo
command -v ffmpeg >/dev/null || { $SUDO apt-get update -qq; $SUDO apt-get install -y -qq ffmpeg >/dev/null; }
pip install -q kokoro-onnx soundfile numpy playwright 2>/dev/null || pip install -q --break-system-packages kokoro-onnx soundfile numpy playwright
command -v google-chrome >/dev/null || command -v chromium >/dev/null || python3 -m playwright install --with-deps chromium
mkdir -p models; [ -n "${SKIP_MODELS:-}" ] ||
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s "models/$f" ] || curl -fsSL -o "models/$f" "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f"; done
echo "SETUP DONE"
