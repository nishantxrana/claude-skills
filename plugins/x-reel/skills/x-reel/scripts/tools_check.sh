#!/usr/bin/env bash
# Permanent tool home for reels: ~/reel-tools (override with REEL_TOOLS=/path). Run first in every reel.
#   tools_check.sh                    -> report what is present
#   tools_check.sh --install          -> install only what is missing (run in the background; first full install ~20-30 min, ~28 GB)
#   tools_check.sh --install voice    -> install/repair only the named parts (render voice cbox music fonts)
# Layout: f5/     voice (default narrator): F5-TTS + Demucs + faster-whisper, torch 2.6 cu124 (GPU, runs in fp32)
#         cb/     Chatterbox: speaker-similarity scorer for voice_f5.py takes + fallback narrator (Ruth)
#         venv/   render: playwright, earshot, audio libs
#         uvenv/ (uv) + python/ (uv-managed CPython 3.12 that every env uses) + ace/ACE-Step-1.5/ (music, patched for <=4 GB
#         pre-Ampere GPUs, weights in checkpoints/)   fonts/ (Inter 600/700/800 woff2)
# Model weights for F5-TTS, Chatterbox and Whisper live in ~/.cache/huggingface (permanent). Never install into the session scratchpad.
# Downloads: PyPI can stall at 0 B/s on some networks, so every install retries from a PyPI mirror; torch comes from
# download.pytorch.org (its CUDA 12.4 wheels, ~2.5 GB) with PyPI/mirror as the fallback.
RT="${REEL_TOOLS:-$HOME/reel-tools}"; SKILL="$(cd "$(dirname "$0")/.." && pwd)"; INSTALL="${1:-}"; shift 2>/dev/null; PARTS="$*"
MIRROR="${PIP_MIRROR:-https://pypi.tuna.tsinghua.edu.cn/simple}"; TORCH_IDX=https://download.pytorch.org/whl/cu124
export UV_PYTHON_INSTALL_DIR="$RT/python" UV_PYTHON_PREFERENCE=only-managed UV_HTTP_TIMEOUT="${UV_HTTP_TIMEOUT:-120}"   # envs never sit on the system Python (OS upgrades break them)
mkdir -p "$RT"; cd "$RT"; ok(){ printf "  %-8s OK  %s\n" "$1" "$2"; }; miss(){ printf "  %-8s MISSING  %s\n" "$1" "$2"; MISSING=1; }
want(){ [ "$INSTALL" = --install ] && { [ -z "$PARTS" ] || [[ " $PARTS " == *" $1 "* ]]; }; }
uvboot(){ [ -x uvenv/bin/uv ] || { python3 -m venv uvenv && { timeout 300 uvenv/bin/pip install -q uv || uvenv/bin/pip install -q -i "$MIRROR" uv; }; }; }
mkenv(){ uvboot && { [ -x "$1/bin/python" ] || uvenv/bin/uv venv -q --python 3.12 "$1"; }; }
# A stalled PyPI download never errors (uv waits forever), so: probe once and start with the faster index, and give every
# install a hard time limit (PIP_STEP_TIMEOUT, default 20 min) after which it is retried from the other index.
IDX1=""; IDX2="$MIRROR"
probe(){ [ -n "$PROBED" ] && return; PROBED=1; local u s
  u=$(curl -s --max-time 10 https://pypi.org/pypi/sympy/1.13.1/json | python3 -c "import sys,json;print([f['url'] for f in json.load(sys.stdin)['urls'] if f['url'].endswith('.whl')][0])" 2>/dev/null)
  s=$( [ -n "$u" ] && curl -s -o /dev/null -r 0-2000000 --max-time 12 -w "%{speed_download}" "$u" || echo 0); s=${s%.*}
  if [ "${s:-0}" -lt 300000 ]; then IDX1="$MIRROR"; IDX2=""; echo "  PyPI slow ($((${s:-0}/1024)) KB/s): installing from $MIRROR first"; else echo "  PyPI ok ($((s/1024)) KB/s)"; fi; }
uvi(){ local idx="$1" e="$2"; shift 2; timeout "${PIP_STEP_TIMEOUT:-1200}" uvenv/bin/uv pip install -q --python "$e/bin/python" ${idx:+--index-url "$idx"} "$@"; }
pipi(){ local e="$1"; shift; probe; uvi "$IDX1" "$e" "$@" || { echo "  ($e: ${IDX1:-PyPI} failed or stalled, retrying from ${IDX2:-PyPI})"; uvi "$IDX2" "$e" "$@"; }; }
MISSING=0; echo "reel tools in $RT"
if f5/bin/python -c "import f5_tts,demucs,faster_whisper,librosa,soundfile,torch" 2>/dev/null; then ok voice "f5/ (F5-TTS + Demucs)"
else miss voice "f5/ (F5-TTS + Demucs)"; want voice && { mkenv f5 && pipi f5 sympy==1.13.1 mpmath \
  && { PIP_STEP_TIMEOUT=2400 uvi "$TORCH_IDX" f5 torch==2.6.0 torchaudio==2.6.0 || pipi f5 torch==2.6.0 torchaudio==2.6.0; } \
  && pipi f5 f5-tts demucs faster-whisper soundfile librosa torch==2.6.0 torchaudio==2.6.0 \
  && f5/bin/python -c "from f5_tts.api import F5TTS; F5TTS(model='F5TTS_v1_Base', device='cpu'); from faster_whisper import WhisperModel; WhisperModel('small.en', device='cpu', compute_type='int8'); print('  f5: model weights cached')"; }; fi
if cb/bin/python -c "import chatterbox,faster_whisper,pkg_resources" 2>/dev/null; then ok cbox "cb/ (Chatterbox: similarity scorer + fallback narrator)"
else miss cbox "cb/ (Chatterbox)"; want cbox && { mkenv cb && pipi cb chatterbox-tts faster-whisper "setuptools<81"; }; fi
if venv/bin/python -c "import playwright,soundfile,pyloudnorm,scipy,PIL,parselmouth" 2>/dev/null && [ -x venv/bin/earshot ]; then ok render "venv/"
else miss render "venv/"; want render && { mkenv venv && pipi venv playwright soundfile pyloudnorm scipy pillow praat-parselmouth "earshot @ git+https://github.com/Leonxlnx/earshot"; }; fi
if [ -x ace/ACE-Step-1.5/.venv/bin/python ] && [ -d ace/ACE-Step-1.5/checkpoints/acestep-v15-turbo ] && grep -q ACESTEP_VAE_DTYPE ace/ACE-Step-1.5/acestep/core/generation/handler/memory_utils.py 2>/dev/null; then ok music "ace/ACE-Step-1.5 (patched, weights present)"
else miss music "ace/ACE-Step-1.5"; want music && bash "$SKILL/scripts/ace_setup.sh" "$RT"; fi
if [ -s fonts/inter-600.woff2 ] && [ -s fonts/inter-700.woff2 ] && [ -s fonts/inter-800.woff2 ]; then ok fonts "fonts/"
else miss fonts "fonts/"; want fonts && { mkdir -p fonts && for w in 600 700 800; do curl -sL -o fonts/inter-$w.woff2 "https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.18/files/inter-latin-$w-normal.woff2"; done; }; fi
if ls /opt/pw-browsers/chromium-*/chrome-linux64/chrome ~/.cache/ms-playwright/chromium-*/chrome-linux64/chrome 2>/dev/null | grep -q .; then ok chromium "found"
else miss chromium "run: $RT/venv/bin/playwright install chromium"; fi
if command -v nvidia-smi >/dev/null && f5/bin/python -c "import torch,sys;sys.exit(0 if torch.cuda.is_available() else 1)" 2>/dev/null; then ok gpu "$(nvidia-smi --query-gpu=name,memory.total --format=csv,noheader)"
else miss gpu "CUDA not available to f5/ (voice and music refuse to run on CPU)"; fi
[ "$MISSING" = 0 ] && echo "ALL OK" || echo "some parts missing (run with --install, then check again)"
