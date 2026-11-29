#!/usr/bin/env bash
# Permanent tool home for science reels: ~/reel-tools (override with REEL_TOOLS=/path).
#   tools_check.sh            -> report what is present
#   tools_check.sh --install  -> install only what is missing (run in the background; first full install ~15-25 min, ~22 GB)
# Layout: venv/ (render: playwright, earshot, kokoro, audio libs)  cb/ (Chatterbox + faster-whisper, GPU)
#         uvenv/ + ace/ACE-Step-1.5/ (music, patched for <=4 GB pre-Ampere GPUs, weights in checkpoints/)
#         kokoro/ (model.onnx, voices.bin; only for rebuilding the voice reference)  fonts/ (Inter 600/700/800 woff2)
# Model weights for Chatterbox and Whisper live in ~/.cache/huggingface (permanent). Never install these into the session scratchpad.
RT="${REEL_TOOLS:-$HOME/reel-tools}"; SKILL="$(cd "$(dirname "$0")/.." && pwd)"; INSTALL="${1:-}"
mkdir -p "$RT"; cd "$RT"; ok(){ printf "  %-8s OK  %s\n" "$1" "$2"; }; miss(){ printf "  %-8s MISSING  %s\n" "$1" "$2"; MISSING=1; }
MISSING=0; echo "reel tools in $RT"
if venv/bin/python -c "import playwright,soundfile,pyloudnorm,scipy,PIL,kokoro_onnx,parselmouth" 2>/dev/null && [ -x venv/bin/earshot ]; then ok render "venv/"
else miss render "venv/"; [ "$INSTALL" = --install ] && { python3 -m venv venv && venv/bin/pip install -q playwright soundfile pyloudnorm scipy pillow kokoro-onnx praat-parselmouth "earshot @ git+https://github.com/Leonxlnx/earshot"; }; fi
if cb/bin/python -c "import chatterbox,faster_whisper,pkg_resources" 2>/dev/null; then ok voice "cb/"
else miss voice "cb/"; [ "$INSTALL" = --install ] && { python3 -m venv cb && cb/bin/pip install -q chatterbox-tts faster-whisper "setuptools<81"; }; fi
if [ -x ace/ACE-Step-1.5/.venv/bin/python ] && [ -d ace/ACE-Step-1.5/checkpoints/acestep-v15-turbo ] && grep -q ACESTEP_VAE_DTYPE ace/ACE-Step-1.5/acestep/core/generation/handler/memory_utils.py 2>/dev/null; then ok music "ace/ACE-Step-1.5 (patched, weights present)"
else miss music "ace/ACE-Step-1.5"; [ "$INSTALL" = --install ] && bash "$SKILL/scripts/ace_setup.sh" "$RT"; fi
if [ -s kokoro/model.onnx ] && [ -s kokoro/voices.bin ]; then ok kokoro "kokoro/"
else miss kokoro "kokoro/ (only needed to rebuild the voice reference)"; [ "$INSTALL" = --install ] && { mkdir -p kokoro && curl -sL -o kokoro/voices.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin && curl -sL -o kokoro/model.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.int8.onnx; }; fi
if [ -s fonts/inter-600.woff2 ] && [ -s fonts/inter-700.woff2 ] && [ -s fonts/inter-800.woff2 ]; then ok fonts "fonts/"
else miss fonts "fonts/"; [ "$INSTALL" = --install ] && { mkdir -p fonts && for w in 600 700 800; do curl -sL -o fonts/inter-$w.woff2 "https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.18/files/inter-latin-$w-normal.woff2"; done; }; fi
if ls /opt/pw-browsers/chromium-*/chrome-linux64/chrome ~/.cache/ms-playwright/chromium-*/chrome-linux64/chrome 2>/dev/null | grep -q .; then ok chromium "found"
else miss chromium "run: $RT/venv/bin/playwright install chromium"; fi
if command -v nvidia-smi >/dev/null && cb/bin/python -c "import torch,sys;sys.exit(0 if torch.cuda.is_available() else 1)" 2>/dev/null; then ok gpu "$(nvidia-smi --query-gpu=name,memory.total --format=csv,noheader)"
else miss gpu "CUDA not available to cb/ (voice and music refuse to run on CPU)"; fi
[ "$MISSING" = 0 ] && echo "ALL OK" || echo "some parts missing (run with --install, then check again)"
